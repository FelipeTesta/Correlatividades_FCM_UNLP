// tools/add-cartelera-2027.js — Add 2027 final-exam dates scraped from the cartelera
// into APP/finales/finales.json.
//
// Source: each cátedra's own cartelera publication (title/body/PDF). Dates were read
// manually from the publication text (see REF notes in LOG.md). Labels use DD/MM to
// match fetch-finales.js conventions; the `fecha` field is authoritative.
//
// Usage:
//   node tools/add-cartelera-2027.js          -> dry-run (report, no write)
//   node tools/add-cartelera-2027.js --write  -> apply
//
// Idempotent: skips dates already present; re-sorts each catedra array after merge.
'use strict';
const fs = require('fs');
const path = require('path');

const FINALES_PATH = path.join(__dirname, '..', 'APP', 'finales', 'finales.json');

// date -> DD/MM label
function label(f) { return f.slice(8, 10) + '/' + f.slice(5, 7); }

// Each entry: code + catedra key (must match finales.json exactly) + ISO dates.
// MI291 intentionally NOT populated (see report: mirrors MI191 historically but
// shared-schedule assumption unconfirmed). Trasplante Libre not populated (modality
// unspecified in publication). Ciencias Exactas Libre only gets the Feb mesa
// (publication marks Feb as "regulares y libres", Mar/Apr as "regulares").
const UPDATES = [
  { code: 'A0001', catedra: 'Anatomía B', dates: ['2027-02-10', '2027-02-24', '2027-03-10', '2027-03-22', '2027-04-05'] },
  { code: 'B0001', catedra: 'Bioquímica y Biología Molecular', dates: ['2027-02-16', '2027-03-02', '2027-03-10', '2027-03-17', '2027-04-06'] },
  { code: 'BIOL9', catedra: 'Biología', dates: ['2027-02-11'] },
  { code: 'CE001', catedra: 'Ciencias Exactas - Regular', dates: ['2027-02-12', '2027-02-26', '2027-03-12', '2027-03-19', '2027-04-09'] },
  { code: 'CE001', catedra: 'Ciencias Exactas - Libre', dates: ['2027-02-12'] },
  { code: 'CS001', catedra: 'Ciencias Sociales y medicina', dates: ['2027-02-16', '2027-03-02', '2027-03-16', '2027-03-23', '2027-04-06'] },
  { code: 'C1001', catedra: 'Cirugía A', dates: ['2027-02-10', '2027-02-24', '2027-03-10', '2027-03-17', '2027-04-07'] },
  { code: 'C1001', catedra: 'Cirugía C', dates: ['2027-02-11', '2027-02-25', '2027-03-11', '2027-03-18', '2027-04-08'] },
  { code: 'C1001', catedra: 'Cirugía E', dates: ['2027-02-12', '2027-02-26', '2027-03-12', '2027-03-19', '2027-04-09'] },
  { code: 'D0001', catedra: 'Dermatología', dates: ['2027-02-11', '2027-02-24', '2027-03-10', '2027-03-18', '2027-04-08'] },
  { code: 'F9001', catedra: 'Farmacología Básica', dates: ['2027-02-10', '2027-02-24', '2027-03-10', '2027-03-17', '2027-04-05'] },
  { code: 'FB001', catedra: 'Fisiología y Física Biológica', dates: ['2027-02-16', '2027-03-02', '2027-03-16', '2027-03-23', '2027-04-06'] },
  { code: 'I0001', catedra: 'Infectología', dates: ['2027-02-11', '2027-02-25', '2027-03-11', '2027-03-18', '2027-04-08'] },
  { code: 'IFM02', catedra: 'Informática Médica', dates: ['2027-02-13', '2027-02-27', '2027-03-13', '2027-03-20', '2027-04-10'] },
  { code: 'IMD01', catedra: 'Ingles Médico-Regular', dates: ['2027-02-12', '2027-02-26', '2027-03-15', '2027-03-22', '2027-04-05'] },
  { code: 'IMD01', catedra: 'Ingles Médico-Libre', dates: ['2027-02-12', '2027-02-26', '2027-03-15', '2027-03-22', '2027-04-05'] },
  { code: 'IM001', catedra: 'Inmunología-Regular', dates: ['2027-02-15', '2027-03-01', '2027-03-15', '2027-03-22', '2027-04-05'] },
  { code: 'IM001', catedra: 'Inmunología-Libre', dates: ['2027-02-15', '2027-03-01', '2027-03-15', '2027-03-22', '2027-04-05'] },
  { code: 'MI191', catedra: 'Medicina Interna A', dates: ['2027-02-11', '2027-02-25', '2027-03-11', '2027-03-18', '2027-04-08'] },
  { code: 'MI191', catedra: 'Medicina Interna B', dates: ['2027-02-16', '2027-03-02', '2027-03-16', '2027-03-23', '2027-04-06'] },
  { code: 'MI191', catedra: 'Medicina Interna C', dates: ['2027-02-16', '2027-02-24', '2027-03-16', '2027-03-18', '2027-04-06'] },
  { code: 'MI191', catedra: 'Medicina Interna D', dates: ['2027-02-10', '2027-02-24', '2027-03-10', '2027-03-17', '2027-04-07'] },
  { code: 'MI191', catedra: 'Medicina Interna E', dates: ['2027-02-11', '2027-02-25', '2027-03-11', '2027-03-18', '2027-04-08'] },
  { code: 'MI191', catedra: 'Medicina Interna F', dates: ['2027-02-11', '2027-02-24', '2027-03-10', '2027-03-17', '2027-04-06'] },
  { code: 'M0001', catedra: 'Microbiología y Parasitología', dates: ['2027-02-10', '2027-02-24', '2027-03-10', '2027-03-17', '2027-04-09'] },
  { code: 'N0001', catedra: 'Neurología', dates: ['2027-02-16', '2027-03-02', '2027-03-16', '2027-03-23', '2027-04-06'] },
  { code: 'O0001', catedra: 'Otorrinolaringología', dates: ['2027-02-11', '2027-02-25', '2027-03-11', '2027-03-18', '2027-04-08'] },
  { code: 'PT001', catedra: 'Patología B', dates: ['2027-02-15', '2027-03-01', '2027-03-15', '2027-03-22', '2027-04-05'] },
  { code: 'PD001', catedra: 'Pediatría A', dates: ['2027-02-16', '2027-03-02', '2027-03-16', '2027-03-23', '2027-04-06'] },
  { code: 'TX001', catedra: 'Toxicología', dates: ['2027-02-10', '2027-02-24', '2027-03-10', '2027-03-17', '2027-04-07'] },
  { code: 'T0100', catedra: 'Transplante de Órganos-Regular', dates: ['2027-02-11', '2027-02-25', '2027-03-11', '2027-03-18', '2027-04-08'] },
];

const finales = JSON.parse(fs.readFileSync(FINALES_PATH, 'utf8'));
const write = process.argv.includes('--write');
let addedTotal = 0, skippedTotal = 0, missingKey = 0;

for (const u of UPDATES) {
  if (!finales[u.code]) { console.log('!! MISSING CODE:', u.code); missingKey++; continue; }
  if (!finales[u.code][u.catedra]) { console.log('!! MISSING CATEDRA KEY:', u.code, '->', JSON.stringify(u.catedra)); missingKey++; continue; }
  const arr = finales[u.code][u.catedra];
  const have = new Set(arr.map(d => d.fecha));
  let added = 0;
  for (const d of u.dates) {
    if (have.has(d)) { skippedTotal++; continue; }
    arr.push({ fecha: d, label: label(d) });
    added++; addedTotal++;
  }
  arr.sort((a, b) => a.fecha < b.fecha ? -1 : a.fecha > b.fecha ? 1 : 0);
  console.log((added ? '+ADD ' : '=skip') + ' ' + u.code + ' / ' + u.catedra + ': +' + added + ' (now ' + arr.length + ')');
}

console.log('\nAdded:', addedTotal, '| Skipped (already present):', skippedTotal, '| Missing keys:', missingKey);

if (write) {
  fs.writeFileSync(FINALES_PATH, JSON.stringify(finales, null, 2) + '\n', 'utf8');
  console.log('WRITTEN:', FINALES_PATH);
} else {
  console.log('DRY RUN — no changes written. Use --write to apply.');
}
