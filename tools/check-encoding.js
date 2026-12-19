#!/usr/bin/env node
// check-encoding.js — scan for encoding leftovers: raw C1 control chars
// (U+0080-U+009F, mojibake artifacts) and double-encoded UTF-8 suspects.
// Usage: node tools/check-encoding.js
"use strict";
const fs = require("fs");
const path = require("path");

function walk(dir, acc) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "REF"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (/\.(css|js|html|json|md)$/i.test(e.name)) acc.push(p);
  }
  return acc;
}

// Raw C1 controls should never appear in legitimate source text.
const C1 = /[\u0080-\u009f]/g;
// Classic double-encoding signatures: U+00C2/U+00C3 + continuation-range char,
// or U+00E2/U+00F0 + CP1252-mapped chars (see SUSPECT regex below).
const SUSPECT = /[\u00c2-\u00c3][\u0080-\u00bf]|[\u00e2\u00f0][\u0080-\u00bf\u20ac\u201a\u201e\u2026\u2020\u2021\u02c6\u2030\u0160\u2039\u0152\u017d\u2018\u2019\u201c\u201d\u2022\u2013\u2014\u02dc\u2122\u0161\u203a\u0153\u017e\u0178]/g;

let bad = 0;
for (const f of walk(".", [])) {
  const s = fs.readFileSync(f, "utf8");
  const c1 = s.match(C1) || [];
  const suspect = s.match(SUSPECT) || [];
  if (c1.length || suspect.length) {
    console.log(f, "C1:", c1.length, "suspect:", suspect.length);
    c1.slice(0, 5).forEach((ch) => {
      const i = s.indexOf(ch);
      console.log("   U+" + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, "0") + " @", i, JSON.stringify(s.substring(Math.max(0, i - 30), i + 30)));
    });
    bad++;
  }
}
console.log(bad === 0 ? "LIMPO: sem resíduos C1/mojibake no repositório" : bad + " arquivo(s) com resíduo");