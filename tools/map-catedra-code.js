// tools/map-catedra-code.js — resolve each scanned catedra name to its finales.json
// code + key (same normalization as cartelera.js) for the finales.md tables.
'use strict';
const fs = require('fs');
const path = require('path');
const dir = path.join(process.env.TEMP || '.', 'opencode');
const scan = JSON.parse(fs.readFileSync(path.join(dir, 'cartelera-scan.json'), 'utf8'));
const finales = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'APP', 'finales', 'finales.json'), 'utf8'));

const ALIASES = {
  'transplante de organos': 'Trasplante de Órganos',
  'seminario en investigacion cientifica': 'Seminarios de Investigación Científica'
};
function normalizeCatedraName(s) {
  if (!s) return '';
  return s.replace(/[\u2013\u2014]/g, '-').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[,\.]/g, '').replace(/\s*-\s*(libre|regular|libres|regulares)\s*$/i, '').replace(/\s+/g, ' ').trim();
}
const normIndex = {};
for (const code of Object.keys(finales)) {
  for (const key of Object.keys(finales[code])) {
    const n = normalizeCatedraName(key);
    if (!normIndex[n]) normIndex[n] = [];
    normIndex[n].push(code + ' / ' + key);
  }
}
for (const name of Object.keys(scan)) {
  const norm = normalizeCatedraName(name);
  let hits = normIndex[norm];
  if (!hits) {
    const alias = ALIASES[norm];
    if (alias) hits = normIndex[normalizeCatedraName(alias)];
  }
  if (!hits) {
    // substring prefix (min 10 chars)
    for (const k of Object.keys(normIndex)) {
      if (k.length >= 10 && norm.indexOf(k) === 0) { hits = normIndex[k]; break; }
    }
  }
  console.log(name + ' => ' + (hits ? hits.join(' ; ') : 'SEM MATCH no finales.json'));
}
