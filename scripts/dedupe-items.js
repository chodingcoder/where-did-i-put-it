#!/usr/bin/env node
/* One name must point at one item. This tool walks the item files in load
 * order and, when a later row reuses a name an earlier row already owns,
 * removes that name from the later row (the earlier owner keeps it).
 *
 *   node scripts/dedupe-items.js          report only
 *   node scripts/dedupe-items.js --write  rewrite the files
 *
 * items-core.js is hand-tuned and never rewritten; it only claims names first. */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const files = require('./files.js').engine.filter((f) => /items-/.test(f));
const write = process.argv.includes('--write');
const norm = (s) => s.normalize('NFC').toLowerCase().replace(/[\s\-_.'’‘`"“”·,\/()\[\]!?~:;+&*#@]+/g, '');
const q = (s) => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";

const owner = new Map();
let removed = 0, dropped = 0, renamed = 0;
const log = [];

/* core first, by simply loading it */
globalThis.WDIPI = { rawItems: [], addItems(rows) { this.rawItems.push(...rows); } };
require(path.join(root, 'js/data/items-core.js'));
for (const row of globalThis.WDIPI.rawItems) {
  for (const name of `${row[0]}|${row[1]}`.split('|')) {
    const k = norm(name);
    if (owner.has(k)) log.push(`core: "${name}" appears twice (first in "${owner.get(k)}")`);
    else owner.set(k, row[0].split('|')[0]);
  }
}

for (const file of files) {
  if (/items-core/.test(file)) continue;
  const full = path.join(root, file);
  const lines = fs.readFileSync(full, 'utf8').split('\n');
  const out = [];
  for (const line of lines) {
    const m = line.match(/^(\s*)(\[.*\])(,?)\s*$/);
    if (!m) { out.push(line); continue; }
    let row;
    try { row = new Function('return ' + m[2])(); } catch (e) { log.push(`${file}: cannot parse: ${line.trim().slice(0, 80)}`); out.push(line); continue; }
    if (!Array.isArray(row) || typeof row[0] !== 'string') { out.push(line); continue; }
    const keep = [[], []];
    const mine = new Set();
    [0, 1].forEach((n) => {
      for (const name of row[n].split('|').map((s) => s.trim()).filter(Boolean)) {
        const k = norm(name);
        if (!k || mine.has(k)) { removed++; continue; }
        if (owner.has(k)) { removed++; log.push(`${path.basename(file)}: "${name}" (in "${row[0].split('|')[0]}") already belongs to "${owner.get(k)}"`); continue; }
        mine.add(k);
        keep[n].push(name);
      }
    });
    if (!keep[0].length || !keep[1].length) {
      dropped++;
      log.push(`${path.basename(file)}: DROPPED "${row[0].split('|')[0]}" — nothing unique left (ko ${keep[0].length}, en ${keep[1].length})`);
      continue;
    }
    if (keep[0][0] !== row[0].split('|')[0].trim()) renamed++;
    for (const k of mine) owner.set(k, keep[0][0]);
    const opt = row[3] ? ', ' + JSON.stringify(row[3]).replace(/"([a-z*]+)":/g, '$1: ').replace(/,(?=\S)/g, ', ').replace(/\{/g, '{ ').replace(/\}/g, ' }') : '';
    out.push(`${m[1]}[${q(keep[0].join('|'))}, ${q(keep[1].join('|'))}, ${q(row[2])}${opt}]${m[3]}`);
  }
  if (write) fs.writeFileSync(full, out.join('\n'));
}

if (process.argv.includes('--verbose') || !write) console.log(log.join('\n'));
console.log(`\nnames removed: ${removed}, rows dropped: ${dropped}, rows whose display name changed: ${renamed}, names owned: ${owner.size}`);
if (!write) console.log('(report only — run with --write to apply)');
