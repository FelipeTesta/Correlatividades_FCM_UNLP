#!/usr/bin/env node
// validate-catedras.js — sanity-check catedra resolution for the Cartelera page.
// Simulates cartelera.js resolveCatedraForCode logic over finales.json +
// CARTELERA_IDS + aliases + fallbacks, and reports every subject whose
// deduped catedra count is NOT exactly 1 resolved option.
//
// Usage: node tools/validate-catedras.js [--verbose]
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const VERBOSE = process.argv.includes("--verbose");

// ---------- Load data ----------
const finales = JSON.parse(
  fs.readFileSync(path.join(ROOT, "APP/finales/finales.json"), "utf8")
);

const idsSrc = fs.readFileSync(path.join(ROOT, "APP/cartelera_ids.js"), "utf8");
const CARTELERA_IDS = vm.runInNewContext(idsSrc + "\nCARTELERA_IDS", {}, { timeout: 5000 });

const matSrc = fs.readFileSync(path.join(ROOT, "APP/materias.js"), "utf8");
const materias = vm.runInNewContext(matSrc + "\nmaterias", {}, { timeout: 5000 });

// Extract plain object literals from cartelera.js without executing it (DOM refs).
const cartSrc = fs.readFileSync(path.join(ROOT, "APP/cartelera.js"), "utf8");
function extractLiteral(declName) {
  let idx = cartSrc.indexOf("const " + declName + " =");
  if (idx === -1) idx = cartSrc.indexOf("var " + declName + " =");
  if (idx === -1) idx = cartSrc.indexOf("let " + declName + " =");
  if (idx === -1) throw new Error("declaration not found: " + declName);
  const start = cartSrc.indexOf("{", idx);
  let depth = 0;
  let end = -1;
  let inStr = null;
  for (let i = start; i < cartSrc.length; i++) {
    const ch = cartSrc[i];
    if (inStr) {
      if (ch === "\\") { i++; continue; }
      if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'") { inStr = ch; continue; }
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) { end = i; break; }
    }
  }
  if (end === -1) throw new Error("unbalanced literal: " + declName);
  return vm.runInNewContext("(" + cartSrc.slice(start, end + 1) + ")", {}, { timeout: 5000 });
}
const CARTELERA_ALIASES = extractLiteral("CARTELERA_ALIASES");
const CARTELERA_FALLBACK_CATEDRAS = extractLiteral("CARTELERA_FALLBACK_CATEDRAS");

// ---------- Replicate cartelera.js resolution (keep in sync!) ----------
var _NORM_INDEX = null;

function normalizeCatedraName(s) {
  if (!s) return "";
  return s
    .replace(/[\u2013\u2014]/g, "-")
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[,\.]/g, "")
    .replace(/\s*-\s*(libre|regular|libres|regulares)\s*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveCatedraId(name) {
  if (!name) return null;
  if (CARTELERA_IDS[name]) return CARTELERA_IDS[name];
  var norm = normalizeCatedraName(name);
  if (!norm) return null;
  if (CARTELERA_ALIASES[norm] && CARTELERA_IDS[CARTELERA_ALIASES[norm]]) {
    return CARTELERA_IDS[CARTELERA_ALIASES[norm]];
  }
  if (!_NORM_INDEX) {
    _NORM_INDEX = {};
    Object.keys(CARTELERA_IDS).forEach(function (k) {
      _NORM_INDEX[normalizeCatedraName(k)] = CARTELERA_IDS[k];
    });
  }
  if (_NORM_INDEX[norm]) return _NORM_INDEX[norm];
  var keys = Object.keys(_NORM_INDEX);
  for (var i = 0; i < keys.length; i++) {
    if (keys[i].length >= 10 && norm.indexOf(keys[i]) === 0) {
      return _NORM_INDEX[keys[i]];
    }
  }
  return null;
}

function dedupeCatedraNames(names) {
  var byId = {};
  var order = [];
  (names || []).forEach(function (n) {
    var rid = resolveCatedraId(n);
    var key = (rid === null || rid === undefined) ? "__null_" + n : String(rid);
    if (!byId[key]) {
      byId[key] = { name: n, id: rid };
      order.push(key);
    }
  });
  return order.map(function (k) { return byId[k]; });
}

// ---------- Analyze ----------
const materiaByCode = {};
materias.forEach((m) => { materiaByCode[m.codigo] = m; });

function analyzeCode(code, rawNames, source) {
  const dedup = dedupeCatedraNames(rawNames);
  const distinctIds = {};
  const unresolved = [];
  dedup.forEach((d) => {
    if (d.id === null || d.id === undefined) unresolved.push(d.name);
    else distinctIds[d.id] = true;
  });
  const m = materiaByCode[code];
  return {
    code,
    source, // "finales" | "fallback"
    nombre: m ? m.nombre : "(código fora de materias.js)",
    categoria: m ? m.categoria : "?",
    anio: m ? m.anio : "?",
    rawCount: rawNames.length,
    options: dedup,          // deduped {name, id}
    distinctIdCount: Object.keys(distinctIds).length,
    unresolved,              // names that resolve to no cartelera ID
    // exactly what resolveCatedraForCode() does:
    needsSelection: unresolved.length > 0 || Object.keys(distinctIds).length !== 1,
  };
}

const results = [];
const seen = {};

Object.keys(finales).forEach((code) => {
  seen[code] = true;
  results.push(analyzeCode(code, Object.keys(finales[code]), "finales"));
});

Object.keys(CARTELERA_FALLBACK_CATEDRAS).forEach((code) => {
  if (seen[code]) return; // finales.json wins; fallback unused
  results.push(analyzeCode(code, CARTELERA_FALLBACK_CATEDRAS[code], "fallback"));
});

// ---------- Classify ----------
const ok = [];
const multi = [];       // >1 distinct resolved IDs (or >1 deduped option)
const unresolvedOnly = []; // 1 deduped option but it does not resolve -> selector with a single button
const noMateria = [];

results.forEach((r) => {
  if (!materiaByCode[r.code]) noMateria.push(r);
  if (r.unresolved.length > 0 && r.options.length === 1) unresolvedOnly.push(r);
  else if (r.options.length > 1) multi.push(r);
  else ok.push(r);
});

const optativasBad = results.filter(
  (r) => r.categoria === "optativa" && (r.options.length !== 1 || r.unresolved.length > 0)
);

// materias with no cartelera data at all (non-optativa)
const noDataObl = materias.filter(
  (m) => m.categoria !== "optativa" && !seen[m.codigo] && !CARTELERA_FALLBACK_CATEDRAS[m.codigo]
);

// ---------- Report ----------
function fmtOpt(r) {
  return r.options
    .map((o) => (o.id === null ? o.name + " [SEM ID]" : o.name + " → " + o.id))
    .join(" | ");
}

console.log("=== VALIDAÇÃO DE CÁTEDRAS (cartelera) ===");
console.log("códigos analisados: " + results.length + " (finales.json: " + Object.keys(finales).length + ")");
console.log("OK (exatamente 1 cátedra resolvida): " + ok.length);
console.log("");

console.log("--- A) Nomes de cátedra que NÃO resolvem para ID (gatilham o seletor mesmo com 1 opção) ---");
if (unresolvedOnly.length === 0) console.log("  (nenhum)");
unresolvedOnly.forEach((r) => {
  console.log("  " + r.code + " [" + r.anio + "º " + r.categoria + "] " + r.nombre + " (" + r.source + ")");
  r.unresolved.forEach((n) => console.log("      sem ID: \"" + n + "\""));
});
console.log("");

console.log("--- B) Múltiplas opções deduped (>1) ---");
if (multi.length === 0) console.log("  (nenhum)");
multi.forEach((r) => {
  console.log("  " + r.code + " [" + r.anio + "º " + r.categoria + "] " + r.nombre + " (" + r.source + "): " + r.options.length + " opções");
  if (VERBOSE) r.options.forEach((o) => console.log("      " + (o.id === null ? o.name + " [SEM ID]" : o.name + " → " + o.id)));
  else console.log("      " + fmtOpt(r));
});
console.log("");

console.log("--- C) Optativas com ≠1 cátedra (esperado: todas com 1) ---");
if (optativasBad.length === 0) console.log("  (nenhuma)");
optativasBad.forEach((r) => {
  console.log("  " + r.code + " [" + r.anio + "º] " + r.nombre + ": " + fmtOpt(r));
});
console.log("");

console.log("--- D) Códigos em finales.json/fallback sem entrada em materias.js ---");
if (noMateria.length === 0) console.log("  (nenhum)");
noMateria.forEach((r) => console.log("  " + r.code + " (" + r.source + "): " + fmtOpt(r)));
console.log("");

console.log("--- E) Matérias obrigatórias sem dados de cátedra (não estão em finales.json nem fallback) ---");
if (noDataObl.length === 0) console.log("  (nenhuma)");
noDataObl.forEach((m) => console.log("  " + m.codigo + " [" + m.anio + "º] " + m.nombre));
console.log("");

// Informatica spotlight (user-reported regression)
console.log("--- F) Matérias com 'inform' no nome (verificação do report do usuário) ---");
results
  .filter((r) => /inform/i.test(r.nombre) || r.options.some((o) => /inform/i.test(o.name)))
  .forEach((r) => {
    console.log("  " + r.code + " [" + r.anio + "º " + r.categoria + "] " + r.nombre + " → " + fmtOpt(r) + (r.needsSelection ? "  ⚠ needsSelection" : "  ✓ auto"));
  });