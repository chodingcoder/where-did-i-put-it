#!/usr/bin/env node
/* Prints how much the app knows: `npm run stats`. */
'use strict';
const W = require('./load.js');
const stats = W.engine.stats();
const perCategory = {};
for (const item of W.engine.items()) perCategory[item.cat] = (perCategory[item.cat] || 0) + 1;

console.log(`things      ${stats.items.toLocaleString('en')}`);
console.log(`names       ${stats.names.toLocaleString('en')}`);
console.log(`categories  ${stats.categories}`);
console.log(`spots       ${stats.spots}`);
console.log(`room kinds  ${Object.keys(W.ROOM_TYPES).length}`);
console.log(`tips        ${Object.keys(W.TIPS).length}`);
if (process.argv.includes('--categories')) {
  console.log('');
  Object.entries(perCategory).sort((a, b) => b[1] - a[1]).forEach(([id, n]) => {
    console.log(`${String(n).padStart(5)}  ${id}  ${W.CATEGORIES[id].en}`);
  });
}
