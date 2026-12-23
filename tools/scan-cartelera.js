// tools/scan-cartelera.js — Recon: fetch all cartelera cátedra pages and dump
// publications mentioning finals (fechas de examen / finales / mesas).
// Usage: node tools/scan-cartelera.js [out.json]
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

// Load CARTELERA_IDS from APP/cartelera_ids.js (it's a plain JS const assignment)
const idsSrc = fs.readFileSync(path.join(ROOT, 'APP', 'cartelera_ids.js'), 'utf8');
const CARTELERA_IDS = eval(idsSrc.replace(/^const\s+/, 'var ').replace(/;\s*$/, '') + '; CARTELERA_IDS');

const BASE = 'https://cartelera.med.unlp.edu.ar';

function parseCards(html) {
  const cards = [];
  const cardRe = /<article class="card home-publication[\s\S]*?<\/article>/g;
  let m;
  while ((m = cardRe.exec(html)) !== null) {
    const c = m[0];
    const tag = (c.match(/home-publication-badge[^>]*>([^<]*)</) || [])[1]?.trim() || null;
    const dateM = c.match(/<time[^>]*>(\d{2}\/\d{2}\/\d{4})<\/time>/);
    const titleM = c.match(/<h3 class="card-title"[^>]*>\s*<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    const summaryM = c.match(/<p class="home-publication-summary">([\s\S]*?)<\/p>/);
    const title = titleM ? titleM[2].replace(/<[^>]+>/g, '').trim() : null;
    const link = titleM ? titleM[1] : null;
    const summary = summaryM ? summaryM[1].replace(/<[^>]+>/g, '').trim() : null;
    cards.push({
      tag,
      date: dateM ? dateM[1] : null,
      title,
      link: link ? (link.startsWith('http') ? link : BASE + link) : null,
      summary
    });
  }
  return cards;
}

(async () => {
  const out = {};
  const entries = Object.entries(CARTELERA_IDS);
  let done = 0;
  for (const [name, id] of entries) {
    try {
      const res = await fetch(BASE + '/catedra/' + id, { signal: AbortSignal.timeout(30000) });
      const html = await res.text();
      const cards = parseCards(html);
      out[name] = { id, status: res.status, count: cards.length, cards };
      console.log(`[${++done}/${entries.length}] ${name} (id ${id}): ${cards.length} pubs`);
    } catch (e) {
      out[name] = { id, error: String(e.message || e) };
      console.log(`[${++done}/${entries.length}] ${name} (id ${id}): ERROR ${e.message || e}`);
    }
  }
  const outPath = process.argv[2] || path.join(process.env.TEMP || '.', 'cartelera-scan.json');
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2));
  console.log('\nSaved: ' + outPath);
})().catch(e => { console.error('FATAL', e); process.exit(1); });
