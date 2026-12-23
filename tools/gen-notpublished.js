// tools/gen-notpublished.js — for each scanned catedra WITHOUT 2027 dates, print the
// most recent finals-related publication (hint for next week's re-verification).
'use strict';
const fs = require('fs');
const path = require('path');
const dir = path.join(process.env.TEMP || '.', 'opencode');
const scan = JSON.parse(fs.readFileSync(path.join(dir, 'cartelera-scan.json'), 'utf8'));

// catedras that published 2027 dates (by CARTELERA_IDS key name)
const PUBLISHED = new Set([
  'Anatomía B', 'Bioquímica y Biología Molecular', 'Biología', 'Ciencias Exactas',
  'Ciencias Sociales y Medicina', 'Cirugía A', 'Cirugía C', 'Cirugía E', 'Dermatología',
  'Farmacología Básica', 'Fisiología y Física Biológica', 'Infectología', 'Informática Médica',
  'Inglés Médico', 'Inmunología', 'Medicina Interna A', 'Medicina Interna B',
  'Medicina Interna C', 'Medicina Interna D', 'Medicina Interna E', 'Medicina Interna F',
  'Microbiología y Parasitología', 'Neurología', 'Otorrinolaringología', 'Patología B',
  'Pediatría A', 'Toxicología', 'Trasplante de Órganos'
]);

const kw = /final|examen|mesa/i;
for (const [name, v] of Object.entries(scan)) {
  if (PUBLISHED.has(name)) continue;
  if (!v.cards) continue;
  let latest = null;
  for (const c of v.cards) {
    const t = (c.title || '') + ' ' + (c.summary || '');
    if (!kw.test(t)) continue;
    const m = (c.date || '').match(/(\d{2})\/(\d{2})\/(\d{4})/);
    if (!m) continue;
    const iso = m[3] + '-' + m[2] + '-' + m[1];
    if (!latest || iso > latest.iso) latest = { iso, title: c.title, summary: c.summary };
  }
  console.log(name + ' (id ' + v.id + ') | ' + (latest ? latest.iso + ' | ' + (latest.title || '').slice(0, 55) + ' | ' + (latest.summary || '').slice(0, 40) : '— nenhuma pub de finais'));
}
