/* Saving and loading: everything stays in one place, and broken data cannot break the app. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');

function fakeStorage() {
  const data = new Map();
  return {
    data,
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => { data.set(k, String(v)); },
    removeItem: (k) => { data.delete(k); }
  };
}
function freshStore(storage) {
  Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true, writable: true });
  globalThis.WDIPI = globalThis.WDIPI || {};
  delete require.cache[require.resolve('../js/store.js')];
  require('../js/store.js');
  return globalThis.WDIPI.store;
}

test('a first visit starts empty', () => {
  const store = freshStore(fakeStorage());
  store.init(false);
  assert.deepEqual(store.load(), { v: 1, lang: null, rooms: [], nextId: 1, recent: [], memory: { items: {}, cats: {} } });
  assert.equal(store.persistent(), true);
});

test('everything is kept under one key and comes back the same', () => {
  const storage = fakeStorage();
  const store = freshStore(storage);
  store.init(false);
  const state = store.load();
  state.lang = 'ko';
  state.rooms.push({ id: 'p:living', name: '거실', type: 'living' }, { id: 'c1', name: '공부방', type: 'study' });
  state.nextId = 2;
  state.recent = ['망치'];
  state.memory.items['i:hammer'] = { 'c1': { n: 1, spots: {} } };
  store.save(state);
  assert.deepEqual([...storage.data.keys()], ['wdipi.v1']);
  assert.deepEqual(store.load(), state);
});

test('"erase all my data" leaves nothing behind', () => {
  const storage = fakeStorage();
  const store = freshStore(storage);
  store.init(false);
  const state = store.load();
  state.rooms.push({ id: 'p:living', name: '거실', type: 'living' });
  store.save(state);
  const after = store.clear();
  assert.equal(storage.data.size, 0);
  assert.deepEqual(after.rooms, []);
  assert.deepEqual(store.load().rooms, []);
});

test('damaged saved data is repaired instead of crashing', () => {
  const storage = fakeStorage();
  const store = freshStore(storage);
  store.init(false);
  storage.setItem('wdipi.v1', '{not json');
  assert.deepEqual(store.load().rooms, []);
  storage.setItem('wdipi.v1', JSON.stringify({ lang: 'xx', rooms: [{ id: 'c7', name: 'x'.repeat(90), type: 'study' }, { bad: 1 }, null], recent: [1, 'a'], memory: 5 }));
  const state = store.load();
  assert.equal(state.lang, null);
  assert.equal(state.rooms.length, 1);
  assert.equal(state.rooms[0].name.length, 40);
  assert.equal(state.nextId, 8, 'new rooms never reuse an id');
  assert.deepEqual(state.recent, ['a']);
  assert.deepEqual(state.memory, { items: {}, cats: {} });
});

test('with storage blocked, or with ?nosave, the app still works for the visit', () => {
  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() {} };
  let store = freshStore(blocked);
  store.init(false);
  assert.equal(store.persistent(), false);
  const state = store.load();
  state.rooms.push({ id: 'p:living', name: '거실', type: 'living' });
  store.save(state);
  assert.equal(store.load().rooms.length, 1);

  const storage = fakeStorage();
  store = freshStore(storage);
  store.init(true);
  store.save({ rooms: [{ id: 'p:living', name: '거실', type: 'living' }] });
  assert.equal(storage.data.size, 0, '?nosave writes nothing');
  assert.equal(store.load().rooms.length, 1);
});
