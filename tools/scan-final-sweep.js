// tools/scan-final-sweep.js — exhaustive sweep: fetch every Oct-Dec 2026 finals-related
// pub body and flag Feb/Mar/Apr dates in 2-digit-year ("11/2/27") or 4-digit ("2027") form.
'use strict';
const fs = require('fs');
const path = require('path');
const dir = path.join(process.env.TEMP || '.', 'opencode');
const scan = JSON.parse(fs.readFileSync(path.join(dir, 'cartelera-scan.json'), 'utf8'));
const kw = /final|mesa|examen|cronograma/i;

// collect candidates: finals-related, published Oct-Dec 2026
const cands = [];
for (const [name, v] of Object.entries(scan)) {
  if (!v.cards) continue;
  for (const c of v.cards) {
    const t = (c.title || '') + ' ' + (c.summary || '');
    if (!kw.test(t)) continue;
    const m = (c.date || '').match(/(\d{2})\/(\d{2})\/(\d{4})/);
    if (!m) continue;
    const y = +m[3], mo = +m[2];
    if (y === 2026 && mo >= 10) cands.push({ name, ...c });
  }
}
console.log('Candidates to sweep:', cands.length);

// date patterns: 4-digit 2027, or 2-digit /27 with Feb/Mar/Apr month context
const re4 = /2027/g;
const re27 = /(\d{1,2})\/(\d{1,2})\/27\b/g; // 11/2/27 style
const monthRe = /(febrero|marzo|abril|feb|mar|abr)/gi;

(async () => {
  const flagged = [];
  for (const c of cands) {
    try {
      const r = await fetch(c.link, { signal: AbortSignal.timeout(30000) });
      const html = await r.text();
      const text = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ')
        .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
      const has4 = re4.test(text); re4.lastIndex = 0;
      const has27 = re27.test(text); re27.lastIndex = 0;
      const hasMonth = monthRe.test(text); monthRe.lastIndex = 0;
      if ((has4 || has27) && hasMonth) {
        flagged.push({ name: c.name, date: c.date, title: c.title, summary: c.summary, link: c.link, has4, has27 });
        console.log('FLAG', c.name, '|', c.date, '|', (c.title || '').slice(0, 45), '| 4dig=' + has4, '27dig=' + has27);
      }
    } catch (e) {
      console.log('ERR', c.link, e.message);
    }
  }
  console.log('\nTotal flagged:', flagged.length);
  fs.writeFileSync(path.join(dir, 'final-sweep.json'), JSON.stringify(flagged, null, 2));
})();
