#!/usr/bin/env node
// fix-mojibake.js — detect & repair double-encoded UTF-8 (mojibake) in text files.
//
// The classic mangling: UTF-8 bytes were read as CP1252/Latin-1 and re-saved as
// UTF-8, so one accented letter becomes a character pair (e.g. o-acute stored as
// U+00C3 U+00B3, em dash as U+00E2 U+20AC U+201D) or with a raw C1 control for
// CP1252-undefined bytes (e.g. A-acute U+00C3 U+0081, arrow U+00E2 U+2020 U+0090).
// Repair: map each character of a non-ASCII run back to its original byte
// (CP1252 high range + Latin-1), then decode those bytes as strict UTF-8.
//
// Runs that do NOT decode to valid UTF-8 are legitimate text (real "é", "→",
// emoji, ...) and are left untouched.
//
// Usage: node tools/fix-mojibake.js [--apply]   (default: dry-run)
"use strict";

const fs = require("fs");
const path = require("path");

const APPLY = process.argv.includes("--apply");

// CP1252 0x80-0x9F block: code point -> byte (inverse of the mangling)
const CP1252_HI = {
  0x20ac: 0x80, 0x201a: 0x82, 0x0192: 0x83, 0x201e: 0x84, 0x2026: 0x85,
  0x2020: 0x86, 0x2021: 0x87, 0x02c6: 0x88, 0x2030: 0x89, 0x0160: 0x8a,
  0x2039: 0x8b, 0x0152: 0x8c, 0x017d: 0x8e, 0x2018: 0x91, 0x2019: 0x92,
  0x201c: 0x93, 0x201d: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97,
  0x02dc: 0x98, 0x2122: 0x99, 0x0161: 0x9a, 0x203a: 0x9b, 0x0153: 0x9c,
  0x017e: 0x9e, 0x0178: 0x9f
};

function runToBytes(run) {
  const bytes = [];
  for (const ch of run) {
    const cp = ch.codePointAt(0);
    if (CP1252_HI[cp] !== undefined) { bytes.push(CP1252_HI[cp]); continue; }
    // Raw C1 controls (U+0080-U+009F): cp1252 leaves bytes 0x81/0x8D/0x8F/0x90/0x9D
    // undefined, and the mangling tool stored them raw — round-trip them as-is.
    if (cp >= 0x80 && cp <= 0x9f) { bytes.push(cp); continue; }
    if (cp >= 0xa0 && cp <= 0xff) { bytes.push(cp); continue; }
    return null; // unmapped char (>0xFF, e.g. emoji/arrow/CJK) -> legitimate text
  }
  return bytes;
}

function decodeRun(run) {
  const bytes = runToBytes(run);
  if (!bytes) return { status: "legit" };
  const out = Buffer.from(bytes).toString("utf8");
  if (out.includes("\ufffd")) return { status: "ambiguous" }; // invalid UTF-8
  if (out === run) return { status: "noop" };
  return { status: "fix", out };
}

const EXT = /\.(css|js|html|json|md)$/i;
const SKIP_DIRS = new Set([".git", "node_modules", "REF"]);

function walk(dir, acc) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (SKIP_DIRS.has(e.name)) continue;
      walk(path.join(dir, e.name), acc);
    } else if (EXT.test(e.name)) {
      acc.push(path.join(dir, e.name));
    }
  }
  return acc;
}

let totalRuns = 0;
let totalFiles = 0;
const warnings = [];

const SELF = path.resolve(__filename);
for (const file of walk(".", [])) {
  if (path.resolve(file) === SELF) continue; // don't "fix" this script's own examples
  const src = fs.readFileSync(file, "utf8");
  if (!/[^\x00-\x7f]/.test(src)) continue; // pure ASCII

  let fileFixes = 0;
  const repaired = src.replace(/[^\x00-\x7f]+/g, (run) => {
    const r = decodeRun(run);
    if (r.status === "fix") {
      fileFixes++;
      console.log("  " + JSON.stringify(run) + " -> " + JSON.stringify(r.out) + "   [" + file + "]");
      return r.out;
    }
    if (r.status === "ambiguous") {
      warnings.push(file + ": ambiguous run " + JSON.stringify(run) + " (left as-is)");
    }
    return run; // legit / ambiguous / noop -> untouched
  });

  if (fileFixes > 0) {
    totalFiles++;
    totalRuns += fileFixes;
    if (APPLY) fs.writeFileSync(file, repaired, "utf8");
    console.log((APPLY ? "FIXED  " : "WOULD FIX ") + file + ": " + fileFixes + " run(s)");
  }
}

console.log(
  (APPLY ? "APPLIED" : "DRY-RUN") +
  " — " + totalRuns + " mojibake run(s) in " + totalFiles + " file(s)"
);
warnings.forEach((w) => console.warn("WARN: " + w));
if (!APPLY && totalRuns > 0) console.log("Re-run with --apply to write changes.");