/* where-did-i-put-it — the only place that touches storage.
 *
 * Everything lives in this browser's localStorage under one key. Nothing is
 * ever sent anywhere: this file (like the rest of the app) contains no
 * network code, and the page's Content-Security-Policy forbids connections. */
(function (W) {
  'use strict';
  var KEY = 'wdipi.v1';
  var memoryOnly = null;      /* used when storage is blocked, or with ?nosave */
  var canPersist = true;

  function fresh() {
    return { v: 1, lang: null, rooms: [], nextId: 1, recent: [], memory: { items: {}, cats: {} } };
  }

  function sane(state) {
    var base = fresh();
    if (!state || typeof state !== 'object') return base;
    if (state.lang === 'ko' || state.lang === 'en') base.lang = state.lang;
    if (Array.isArray(state.rooms)) {
      base.rooms = state.rooms.filter(function (r) {
        return r && typeof r.id === 'string' && typeof r.name === 'string' && typeof r.type === 'string';
      }).map(function (r) { return { id: r.id, name: r.name.slice(0, 40), type: r.type }; });
    }
    if (typeof state.nextId === 'number' && state.nextId > 0) base.nextId = Math.floor(state.nextId);
    base.rooms.forEach(function (r) {
      var n = parseInt(r.id.slice(1), 10);
      if (n >= base.nextId) base.nextId = n + 1;
    });
    if (Array.isArray(state.recent)) {
      base.recent = state.recent.filter(function (s) { return typeof s === 'string'; }).slice(0, 8);
    }
    if (state.memory && typeof state.memory === 'object') {
      if (state.memory.items && typeof state.memory.items === 'object') base.memory.items = state.memory.items;
      if (state.memory.cats && typeof state.memory.cats === 'object') base.memory.cats = state.memory.cats;
    }
    return base;
  }

  W.store = {
    /* Call once at startup. noSave = keep everything in memory (used by tests and ?nosave). */
    init: function (noSave) {
      if (noSave) { canPersist = false; memoryOnly = fresh(); return; }
      try {
        var probe = KEY + '.probe';
        localStorage.setItem(probe, '1');
        localStorage.removeItem(probe);
      } catch (e) {
        canPersist = false;
        memoryOnly = fresh();
      }
    },
    persistent: function () { return canPersist; },
    load: function () {
      if (!canPersist) return sane(memoryOnly);
      try { return sane(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return fresh(); }
    },
    save: function (state) {
      if (!canPersist) { memoryOnly = sane(state); return; }
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { memoryOnly = sane(state); canPersist = false; }
    },
    clear: function () {
      memoryOnly = fresh();
      if (canPersist) { try { localStorage.removeItem(KEY); } catch (e) { /* nothing to clear */ } }
      return fresh();
    }
  };
})(typeof globalThis !== 'undefined' ? globalThis.WDIPI : this.WDIPI);
