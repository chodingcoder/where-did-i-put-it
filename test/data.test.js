/* The knowledge base must be consistent: every id that is mentioned exists. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const W = require('../scripts/load.js');
const E = W.engine;
E.build();

const roomTypes = Object.keys(W.ROOM_TYPES);
const isRoomKey = (k) => roomTypes.includes(k) || k === 'beds' || k === '*';
const words = (s) => String(s || '').split(/\s+/).filter(Boolean);

test('room types have names in both languages and spots that exist', () => {
  for (const [id, type] of Object.entries(W.ROOM_TYPES)) {
    assert.ok(type.ko && type.en && type.e, `${id} needs ko, en and an emoji`);
    for (const spot of words(type.spots)) assert.ok(W.SPOTS[spot], `${id}: unknown spot ${spot}`);
  }
  assert.ok(W.ROOM_TYPES.other, 'the fallback room type "other" exists');
});

test('room presets point at real room types, each once', () => {
  const seen = new Set();
  for (const [type, ko, en] of W.ROOM_PRESETS) {
    assert.ok(W.ROOM_TYPES[type], `preset ${ko}: unknown type ${type}`);
    assert.ok(ko && en);
    assert.ok(!seen.has(type), `preset type ${type} appears twice`);
    seen.add(type);
    assert.equal(E.classifyRoom(ko), type, `typing "${ko}" must be understood as ${type}`);
    assert.equal(E.classifyRoom(en), type, `typing "${en}" must be understood as ${type}`);
  }
});

test('spots and tips are written in both languages', () => {
  for (const [id, pair] of Object.entries(W.SPOTS)) assert.ok(pair[0] && pair[1], `spot ${id}`);
  for (const [id, pair] of Object.entries(W.TIPS)) assert.ok(pair[0] && pair[1], `tip ${id}`);
  for (const [spot, homes] of Object.entries(W.SPOT_ROOMS)) {
    assert.ok(W.SPOTS[spot], `SPOT_ROOMS: unknown spot ${spot}`);
    for (const type of homes) assert.ok(W.ROOM_TYPES[type], `SPOT_ROOMS ${spot}: unknown room type ${type}`);
  }
});

test('categories only mention rooms, spots and tips that exist', () => {
  for (const cat of Object.values(W.CATEGORIES)) {
    assert.ok(cat.ko && cat.en, `${cat.id} needs a name in both languages`);
    assert.ok(cat.rooms['*'] != null, `${cat.id} needs a default weight`);
    for (const [room, weight] of Object.entries(cat.rooms)) {
      assert.ok(room === '*' || W.ROOM_TYPES[room], `${cat.id}: unknown room ${room}`);
      assert.ok(weight >= 0 && weight <= 10, `${cat.id}: weight for ${room} out of range`);
    }
    for (const [room, spots] of Object.entries(cat.spots)) {
      assert.ok(room === '*' || W.ROOM_TYPES[room], `${cat.id}: spots for unknown room ${room}`);
      for (const spot of spots) assert.ok(W.SPOTS[spot], `${cat.id}: unknown spot ${spot}`);
    }
    for (const tip of cat.tips) assert.ok(W.TIPS[tip], `${cat.id}: unknown tip ${tip}`);
  }
  assert.ok(W.CATEGORIES['misc.generic'], 'the fallback category exists');
});

test('every item row is well formed', () => {
  for (const row of W.rawItems) {
    const label = row[0];
    assert.ok(typeof row[0] === 'string' && row[0].trim(), 'korean names missing');
    assert.ok(typeof row[1] === 'string' && row[1].trim(), `${label}: english names missing`);
    assert.ok(W.CATEGORIES[row[2]], `${label}: unknown category ${row[2]}`);
    assert.notEqual(row[2], 'misc.generic', `${label}: items must have a real category`);
    const opt = row[3];
    if (!opt) continue;
    for (const key of Object.keys(opt)) assert.ok(['e', 'rooms', 'adjust', 'spots', 'tips'].includes(key), `${label}: unknown option ${key}`);
    assert.ok(!(opt.rooms && opt.adjust), `${label}: use rooms or adjust, not both`);
    for (const part of ['rooms', 'adjust']) {
      for (const [room, weight] of Object.entries(opt[part] || {})) {
        assert.ok(isRoomKey(room), `${label}: ${part} has unknown room ${room}`);
        assert.ok(weight >= 0 && weight <= 10, `${label}: ${part}.${room} out of range`);
      }
    }
    for (const [room, spots] of Object.entries(opt.spots || {})) {
      assert.ok(isRoomKey(room), `${label}: spots for unknown room ${room}`);
      for (const spot of words(spots)) assert.ok(W.SPOTS[spot], `${label}: unknown spot ${spot}`);
    }
    for (const tip of words(opt.tips)) assert.ok(W.TIPS[tip], `${label}: unknown tip ${tip}`);
  }
});

test('one name points at one item, and item keys are unique', () => {
  const owner = new Map(), keys = new Set(), clashes = [];
  W.rawItems.forEach((row, index) => {
    const seenHere = new Set();
    for (const name of `${row[0]}|${row[1]}`.split('|')) {
      const key = E.norm(name);
      assert.ok(key, `${row[0]}: empty name`);
      if (seenHere.has(key)) clashes.push(`"${name}" twice in the row ${row[0].split('|')[0]}`);
      else if (owner.has(key)) clashes.push(`"${name}" in both ${W.rawItems[owner.get(key)][0].split('|')[0]} and ${row[0].split('|')[0]}`);
      seenHere.add(key);
      if (!owner.has(key)) owner.set(key, index);
    }
  });
  assert.deepEqual(clashes, [], 'run `npm run dedupe` to see and fix clashes');
  for (const item of E.items()) {
    assert.ok(!keys.has(item.key), `two items share the key ${item.key}`);
    keys.add(item.key);
  }
});

test('the knowledge base is as large as the README says', () => {
  const stats = E.stats();
  assert.ok(stats.items >= 2600, `items: ${stats.items}`);
  assert.ok(stats.names >= 19000, `names: ${stats.names}`);
  assert.ok(stats.categories >= 60, `categories: ${stats.categories}`);
  assert.ok(stats.spots >= 170, `spots: ${stats.spots}`);
});

test('keyword rules point at real categories and compile', () => {
  for (const [cat, ko, en] of W.KEYWORDS) {
    assert.ok(W.CATEGORIES[cat], `keyword rule for unknown category ${cat}`);
    if (ko) assert.doesNotThrow(() => new RegExp(ko));
    if (en) assert.doesNotThrow(() => new RegExp(en));
  }
});
