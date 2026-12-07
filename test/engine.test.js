/* How the engine reads what people type, and how it ranks their rooms. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const W = require('../scripts/load.js');
const E = W.engine;

const home = (...names) => names.map((name, i) => ({ id: 'r' + (i + 1), name, type: E.classifyRoom(name) }));
const top = (query, rooms, memory) => E.guess(query, rooms, memory || {}).ranked[0].room.name;
const order = (query, rooms, memory) => E.guess(query, rooms, memory || {}).ranked.map((r) => r.room.name);
const nameOf = (query) => { const m = E.resolve(query); return m.item ? m.item.ko[0] : null; };

test('the example from the brief: a hammer in a home with a workshop', () => {
  const rooms = home('거실', '안방', '주방', '화장실', '현관', '베란다', '작업실');
  const guess = E.guess('망치', rooms, {});
  assert.equal(guess.ranked[0].room.name, '작업실');
  assert.equal(guess.ranked[0].level, 'top');
  assert.ok(guess.ranked[0].spots.some((s) => s.ko === '공구함'));
  assert.equal(guess.ranked.length, rooms.length, 'every room is ranked');
  assert.ok(guess.tips.length > 0);
});

test('without a workshop the hammer falls back to the next sensible rooms', () => {
  const rooms = home('거실', '안방', '주방', '화장실', '현관', '베란다', '다용도실');
  const first3 = order('망치', rooms).slice(0, 3);
  assert.deepEqual(first3.sort(), ['다용도실', '베란다', '현관'].sort());
  assert.equal(top('망치', home('거실', '안방', '창고')), '창고');
  assert.equal(top('망치', home('거실', '안방')), '거실', 'even a home with no obvious place gets an answer');
});

test('names, nicknames, abbreviations and whole sentences are understood', () => {
  assert.equal(nameOf('리모컨'), '리모컨');
  assert.equal(nameOf('리모콘'), '리모컨');
  assert.equal(nameOf('티비 리모컨'), '리모컨');
  assert.equal(nameOf('장도리'), '망치');
  assert.equal(nameOf('폰'), '휴대폰');
  assert.equal(nameOf('내 안경 어디있지?'), '안경');
  assert.equal(nameOf('차키를 잃어버렸어요'), '차 키');
  assert.equal(nameOf('손톱깍기'), '손톱깎이');
  assert.equal(nameOf('hammer'), '망치');
  assert.equal(nameOf('Where are my car keys?'), '차 키');
  assert.equal(nameOf('REMOTE'), '리모컨');
  assert.equal(nameOf('nail clippers'), '손톱깎이');
});

test('typos are forgiven, and the answer says so', () => {
  let m = E.resolve('망티');
  assert.equal(m.kind, 'typo');
  assert.equal(m.item.ko[0], '망치');
  m = E.resolve('hamer');
  assert.equal(m.kind, 'typo');
  assert.equal(m.item.ko[0], '망치');
  assert.equal(E.resolve('망치').kind, 'exact');
});

test('typing with the keyboard in the wrong language still works', () => {
  let m = E.resolve('flahzjs');                       /* 리모컨 typed on English keys */
  assert.equal(m.slip, 'en-keys');
  assert.equal(m.typed, '리모컨');
  assert.equal(m.item.ko[0], '리모컨');
  m = E.resolve('ㅗ므ㅡㄷㄱ');                          /* hammer typed on Korean keys */
  assert.equal(m.slip, 'ko-keys');
  assert.equal(m.item.ko[0], '망치');
  assert.equal(E.qwertyToHangul('dkssudgktpdy'), '안녕하세요');
  assert.equal(E.hangulToQwerty('ㅗ디ㅣㅐ'), 'hello');
});

test('a longer description falls back to the thing it contains', () => {
  const m = E.resolve('파란색 아이패드 충전기');
  assert.ok(m.item, 'something was recognised');
  assert.equal(W.CATEGORIES[m.cat].id, 'elec.charger');
});

test('things nobody listed are still placed by what kind of thing they are', () => {
  let m = E.resolve('무선충전거치대');
  assert.equal(m.kind, 'category');
  assert.equal(m.cat, 'elec.charger');
  m = E.resolve('쀍쀍이');
  assert.equal(m.kind, 'none');
  assert.equal(m.cat, 'misc.generic');
  const guess = E.guess('쀍쀍이', home('거실', '안방', '주방'), {});
  assert.equal(guess.ranked.length, 3, 'unknown things still get a ranked answer');
  assert.ok(guess.ranked[0].spots.length > 0);
  assert.equal(E.guess('   ', home('거실'), {}).match.kind, 'empty');
});

test('room names people actually type are understood', () => {
  const cases = {
    '거실': 'living', '리빙룸': 'living', 'Living Room': 'living',
    '안방': 'master', '큰방': 'master', 'master bedroom': 'master',
    '작은방': 'bedroom', '손님방': 'bedroom', '내 방': 'bedroom', 'guest room': 'bedroom',
    '아이방': 'kids', '딸 방': 'kids', 'nursery': 'kids',
    '서재': 'study', '공부방': 'study', '컴퓨터방': 'study', 'home office': 'study',
    '작업실': 'workshop', '공방': 'workshop', 'workshop': 'workshop',
    '주방': 'kitchen', '부엌': 'kitchen', 'kitchen': 'kitchen',
    '화장실': 'bathroom', '욕실': 'bathroom', '안방 화장실': 'bathroom', '2층 화장실': 'bathroom', 'bathroom': 'bathroom',
    '현관': 'entrance', '신발장': 'entrance', 'mudroom': 'entrance',
    '베란다': 'balcony', '뒷베란다': 'balcony', '발코니': 'balcony', 'balcony': 'balcony',
    '다용도실': 'utility', '세탁실': 'utility', 'laundry room': 'utility',
    '창고': 'storage', '다락': 'storage', '팬트리': 'storage', 'attic': 'storage', 'basement': 'storage',
    '옷방': 'dressing', '드레스룸': 'dressing', 'closet': 'dressing',
    '차고': 'garage', 'garage': 'garage',
    '차': 'car', '자동차': 'car', 'car': 'car',
    '마당': 'yard', '옥상': 'yard', 'garden': 'yard',
    '우주선 조종실': 'other', 'zzz': 'other'
  };
  for (const [name, type] of Object.entries(cases)) assert.equal(E.classifyRoom(name), type, name);
});

test('two rooms of one kind share that kind of room\'s odds', () => {
  const one = E.guess('리모컨', home('거실', '안방'), {}).ranked;
  const two = E.guess('리모컨', home('거실', '안방', '작은방', '손님방'), {}).ranked;
  assert.equal(one[0].room.name, '거실');
  assert.equal(two[0].room.name, '거실');
  const small = two.filter((r) => r.type === 'bedroom');
  assert.equal(small.length, 2);
  assert.equal(small[0].score, small[1].score, 'the two small bedrooms are equally likely');
});

test('a room the engine has never heard of is still a candidate', () => {
  const ranked = E.guess('리모컨', home('거실', '우주선 조종실'), {}).ranked;
  assert.equal(ranked.length, 2);
  assert.ok(ranked[1].score > 0);
  assert.ok(ranked[1].spots.length > 0);
});

test('"found it here" teaches the engine about this home', () => {
  const rooms = home('거실', '안방', '주방', '작업실', '창고');
  const memory = { items: {}, cats: {} };
  assert.equal(top('망치', rooms, memory), '작업실');

  const storage = rooms.find((r) => r.name === '창고');
  const match = E.guess('망치', rooms, memory).match;
  E.remember(memory, match, storage.id, null);
  E.rememberSpot(memory, match, storage.id, 'storage_deep');

  const again = E.guess('장도리', rooms, memory);                  /* another name for the same thing */
  assert.equal(again.ranked[0].room.name, '창고');
  assert.equal(again.ranked[0].found, 1);
  assert.equal(again.ranked[0].spots[0].id, 'storage_deep', 'the remembered spot comes first');
  assert.equal(again.ranked[0].spots[0].remembered, true);

  /* a different tool is nudged the same way, but only a little */
  assert.equal(top('드라이버', rooms, memory), '작업실');
  const before = E.guess('드라이버', rooms, { items: {}, cats: {} }).ranked.find((r) => r.room.name === '창고').score;
  const after = E.guess('드라이버', rooms, memory).ranked.find((r) => r.room.name === '창고').score;
  assert.ok(after > before);

  /* things nobody listed can be learned too */
  const odd = E.guess('쀍쀍이', rooms, memory).match;
  E.remember(memory, odd, storage.id, null);
  assert.equal(top('쀍쀍이', rooms, memory), '창고');
});

test('forgetting a room forgets what was found there', () => {
  const rooms = home('거실', '창고');
  const memory = { items: {}, cats: {} };
  E.remember(memory, E.resolve('망치'), 'r2', 'storage_shelf');
  E.pruneMemory(memory, [rooms[0]]);
  assert.deepEqual(memory, { items: {}, cats: {} });
});

test('an item\'s own room list is not outranked by rooms it never mentions', () => {
  /* 교복 lists the kid's room and bedrooms; its category alone would send it to storage */
  assert.equal(top('교복', home('거실', '안방', '창고', '현관')), '안방');
  assert.equal(top('교복', home('거실', '안방', '아이방', '창고')), '아이방');
});

test('suggestions start with what was typed', () => {
  const names = E.suggest('리모', 5).map((s) => s.alias);
  assert.ok(names.includes('리모컨'));
  assert.ok(names.every((n) => E.norm(n).includes('리모')));
  assert.deepEqual(E.suggest('', 5), []);
  assert.ok(E.suggest('ham', 5).some((s) => s.item.ko[0] === '망치'));
});

test('the engine answers quickly', () => {
  const rooms = home('거실', '안방', '작은방', '주방', '화장실', '현관', '베란다');
  const started = Date.now();
  for (const q of ['망치', '리모콘', 'flahzjs', '무선충전거치대', '쀍쀍이', '내 안경 어디있지?', 'unicorn night light', '망티', '파란색 아이패드 충전기', 'hamer']) {
    for (let i = 0; i < 5; i++) E.guess(q, rooms, {});
  }
  assert.ok(Date.now() - started < 3000, `50 answers took ${Date.now() - started} ms`);
});
