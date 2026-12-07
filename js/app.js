/* where-did-i-put-it — the page itself: the rooms screen, the search box, the answer.
 *
 * Every piece of text is written with textContent, never as HTML, so whatever
 * a person types can only ever show up as plain words. */
(function (W) {
  'use strict';
  var E = W.engine, store = W.store, doc = document;
  function $(id) { return doc.getElementById(id); }

  var params = new URLSearchParams(location.search);
  store.init(params.has('nosave'));

  var state = store.load();
  var lang = pickLang();
  var editing = false;        /* the rooms screen was opened from "방 고치기" */
  var current = null;         /* { query, guess } for the answer on screen */

  var POPULAR = {
    ko: ['리모컨', '차 키', '지갑', '휴대폰', '안경', '이어폰', '충전기', '우산', '손톱깎이', '가위', '여권', '머리끈'],
    en: ['remote', 'car keys', 'wallet', 'phone', 'glasses', 'earbuds', 'charger', 'umbrella', 'nail clipper', 'scissors', 'passport', 'hair tie']
  };
  var SHOWN_AT_FIRST = 3;
  var LEVEL_TEXT = { top: 'levelTop', high: 'levelHigh', mid: 'levelMid', low: 'levelLow' };

  function pickLang() {
    var asked = params.get('lang');
    if (asked === 'ko' || asked === 'en') return asked;
    if (state.lang) return state.lang;
    return /^ko\b/i.test(navigator.language || '') ? 'ko' : 'en';
  }
  function t(key, vars) { return W.t(lang, key, vars); }
  function save() { store.save(state); }

  function el(tag, cls, text) {
    var node = doc.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  function button(cls, text) {
    var b = el('button', cls, text);
    b.type = 'button';
    return b;
  }
  function emoji(char) {
    var s = el('span', 'emoji', char);
    s.setAttribute('aria-hidden', 'true');
    return s;
  }
  function empty(node) { while (node.firstChild) node.removeChild(node.firstChild); }
  function show(node, on) { node.hidden = !on; }

  /* ───────── rooms ───────── */

  function presetOf(room) {
    if (room.id.indexOf('p:') !== 0) return null;
    for (var i = 0; i < W.ROOM_PRESETS.length; i++) if (W.ROOM_PRESETS[i][0] === room.type) return W.ROOM_PRESETS[i];
    return null;
  }
  function roomLabel(room) {
    var preset = presetOf(room);
    return preset ? preset[lang === 'ko' ? 1 : 2] : room.name;
  }
  function typeOf(room) { return W.ROOM_TYPES[room.type] || W.ROOM_TYPES.other; }
  function hasRoom(id) { return state.rooms.some(function (r) { return r.id === id; }); }

  function roomNote(room) {
    if (presetOf(room)) return '';
    if (!W.ROOM_TYPES[room.type] || room.type === 'other') return t('roomsUnknown');
    var type = W.ROOM_TYPES[room.type], name = E.norm(room.name);
    if (name === E.norm(type.ko) || name === E.norm(type.en)) return '';
    return t('roomsLike', { type: type[lang] });
  }

  function renderRooms() {
    $('rooms-title').textContent = t(editing ? 'roomsEditTitle' : 'roomsTitle');
    $('rooms-done').textContent = t(editing ? 'roomsSave' : 'roomsStart');

    var presets = $('preset-list');
    empty(presets);
    W.ROOM_PRESETS.forEach(function (p) {
      var id = 'p:' + p[0], on = hasRoom(id);
      var b = button('chip' + (on ? ' on' : ''));
      b.setAttribute('data-type', p[0]);
      b.appendChild(emoji(W.ROOM_TYPES[p[0]].e));
      b.appendChild(el('span', '', p[lang === 'ko' ? 1 : 2]));
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.addEventListener('click', function () { togglePreset(p); });
      presets.appendChild(b);
    });

    var list = $('room-list');
    empty(list);
    state.rooms.forEach(function (room) {
      var li = el('li', 'my-room');
      li.appendChild(emoji(typeOf(room).e));
      var text = el('span', 'my-room-text');
      text.appendChild(el('span', 'my-room-name', roomLabel(room)));
      var note = roomNote(room);
      if (note) text.appendChild(el('span', 'my-room-note', note));
      li.appendChild(text);
      var x = button('x', '×');
      x.setAttribute('aria-label', t('roomsRemove', { name: roomLabel(room) }));
      x.addEventListener('click', function () { removeRoom(room); });
      li.appendChild(x);
      list.appendChild(li);
    });

    $('room-count').textContent = state.rooms.length ? t('roomsCount', { n: state.rooms.length }) : '';
    show($('room-none'), !state.rooms.length);
    if (state.rooms.length) show($('rooms-need'), false);
  }

  function say(text) { $('room-msg').textContent = text; }

  function togglePreset(p) {
    var id = 'p:' + p[0], label = p[lang === 'ko' ? 1 : 2];
    if (hasRoom(id)) {
      state.rooms = state.rooms.filter(function (r) { return r.id !== id; });
      say(t('roomsRemoved', { name: label }));
    } else {
      state.rooms.push({ id: id, name: p[1], type: p[0] });
      say(t('roomsAdded', { name: label }));
    }
    save();
    renderRooms();
    var chip = $('preset-list').querySelector('[data-type="' + p[0] + '"]');      /* the list was redrawn: keep the keyboard where it was */
    if (chip) chip.focus();
  }

  function removeRoom(room) {
    var at = state.rooms.indexOf(room);
    state.rooms = state.rooms.filter(function (r) { return r.id !== room.id; });
    say(t('roomsRemoved', { name: roomLabel(room) }));
    save();
    renderRooms();
    var left = $('room-list').querySelectorAll('.x');
    if (left.length) left[Math.min(at, left.length - 1)].focus(); else $('room-input').focus();
  }

  /* "공부방, 뒷베란다, 2층 화장실" adds three rooms at once. */
  function addTyped(text) {
    var names = String(text).split(/[,，、;\/\n]+/).map(function (s) { return s.replace(/\s+/g, ' ').trim().slice(0, 30); })
      .filter(Boolean);
    var notes = [];
    names.forEach(function (name) {
      var key = E.norm(name), i, p;
      if (!key) return;
      for (i = 0; i < W.ROOM_PRESETS.length; i++) {          /* typing "거실" is the same as tapping 거실 */
        p = W.ROOM_PRESETS[i];
        if (key === E.norm(p[1]) || key === E.norm(p[2])) {
          if (hasRoom('p:' + p[0])) notes.push(t('roomsDuplicate'));
          else { state.rooms.push({ id: 'p:' + p[0], name: p[1], type: p[0] }); notes.push(t('roomsAdded', { name: p[lang === 'ko' ? 1 : 2] })); }
          return;
        }
      }
      if (state.rooms.some(function (r) { return E.norm(roomLabel(r)) === key || E.norm(r.name) === key; })) {
        notes.push(t('roomsDuplicate'));
        return;
      }
      var room = { id: 'c' + state.nextId++, name: name, type: E.classifyRoom(name) };
      state.rooms.push(room);
      var note = roomNote(room);
      notes.push(t('roomsAdded', { name: name }) + (note ? ' (' + note + ')' : ''));
    });
    if (!names.length) return;
    say(notes.join(' '));
    save();
    renderRooms();
  }

  function finishRooms() {
    if (!state.rooms.length) {
      show($('rooms-need'), true);
      $('room-input').focus();
      return;
    }
    E.pruneMemory(state.memory, state.rooms);
    save();
    editing = false;
    openSearch(true);
  }

  function openRooms(focus) {
    show($('view-search'), false);
    show($('view-rooms'), true);
    say('');
    renderRooms();
    if (focus) $('rooms-title').focus();
    window.scrollTo(0, 0);
  }

  /* ───────── search ───────── */

  function openSearch(focus) {
    show($('view-rooms'), false);
    show($('view-search'), true);
    renderSearch();
    window.scrollTo(0, 0);
    if (focus) $('q').focus();
  }

  function chipList(box, words, withEmoji) {
    empty(box);
    words.forEach(function (word) {
      var b = button('chip');
      if (withEmoji) {
        var match = E.resolve(word);
        b.appendChild(emoji(emojiFor(match, W.CATEGORIES[match.cat])));
      }
      b.appendChild(el('span', '', word));
      b.addEventListener('click', function () { $('q').value = word; runSearch(word); });
      box.appendChild(b);
    });
  }

  function renderSearch() {
    $('home-rooms').textContent = state.rooms.map(roomLabel).join(' · ');
    chipList($('popular'), POPULAR[lang], true);
    chipList($('recent'), state.recent, false);
    show($('recent-wrap'), state.recent.length > 0);
    if (current) renderResult(); else show($('result'), false);
    show($('starter'), !current);
  }

  function renderSuggest() {
    var box = $('suggest'), text = $('q').value.trim();
    empty(box);
    var found = text ? E.suggest(text, 6) : [];
    found.forEach(function (s) {
      var b = button('suggest-item');
      b.appendChild(emoji(s.item.e || (W.CATEGORIES[s.item.cat] || {}).e || '🔎'));
      b.appendChild(el('span', '', s.alias));
      b.addEventListener('click', function () { $('q').value = s.alias; runSearch(s.alias); });
      box.appendChild(b);
    });
    show(box, found.length > 0);
  }

  function runSearch(text) {
    var query = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    show($('suggest'), false);
    if (!query) {
      show($('search-msg'), true);
      $('q').focus();
      return;
    }
    show($('search-msg'), false);
    var guess = E.guess(query, state.rooms, state.memory);
    if (guess.match.kind === 'empty') { show($('search-msg'), true); return; }
    current = { query: query, guess: guess };

    var key = query.toLowerCase();
    state.recent = [query].concat(state.recent.filter(function (q) { return q.toLowerCase() !== key; })).slice(0, 8);
    save();

    renderSearch();
    $('result-heading').focus({ preventScroll: true });
    $('result').scrollIntoView({ block: 'start' });
  }

  function emojiFor(match, category) {
    if (match.item && match.item.e) return match.item.e;
    if (category && category.id !== 'misc.generic' && category.e) return category.e;
    return '🔎';
  }

  function noteFor(match, category, query) {
    if (match.slip) return t(match.slip === 'en-keys' ? 'resultSlipEn' : 'resultSlipKo', { typed: match.typed });
    if (match.kind === 'typo') return t('resultTypo', { typed: query, name: match.alias });
    if (match.kind === 'part') return t('resultPart', { typed: query, name: match.alias });
    if (match.kind === 'category') return t('resultCategory', { typed: query, cat: category[lang] });
    if (match.kind === 'none') return t('resultNone', { typed: query });
    return '';
  }

  function roomCard(entry, index) {
    var li = el('li', 'room-card level-' + entry.level);

    var head = el('div', 'card-head');
    head.appendChild(el('span', 'rank', t('resultRank', { n: index + 1 })));
    var name = el('h3', 'room-name');
    name.appendChild(emoji(W.ROOM_TYPES[entry.type].e));
    name.appendChild(el('span', '', roomLabel(entry.room)));
    head.appendChild(name);
    head.appendChild(el('span', 'level', t(LEVEL_TEXT[entry.level])));
    li.appendChild(head);

    var bar = el('div', 'bar'), fill = el('span', 'bar-fill');
    bar.setAttribute('aria-hidden', 'true');
    fill.style.width = Math.max(8, Math.round(entry.rel * 100)) + '%';
    bar.appendChild(fill);
    li.appendChild(bar);

    if (entry.found) li.appendChild(el('p', 'found-before', t('resultFoundBefore', { n: entry.found })));

    li.appendChild(el('p', 'spots-title', t('resultSpots')));
    var spots = el('ol', 'spots');
    entry.spots.forEach(function (spot, i) {
      var item = el('li'), b = button('spot');
      b.appendChild(el('span', 'spot-n', String(i + 1)));
      b.appendChild(el('span', 'spot-text', spot[lang]));
      if (spot.remembered) b.appendChild(el('span', 'spot-tag', t('resultSpotBefore')));
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {          /* tick off a spot once you have looked there */
        var on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      item.appendChild(b);
      spots.appendChild(item);
    });
    li.appendChild(spots);

    var found = button('btn found', t('resultFoundHere'));
    found.addEventListener('click', function () { markFound(entry, li, found); });
    li.appendChild(found);
    return li;
  }

  function renderResult() {
    var guess = current.guess, match = guess.match, query = current.query;
    var cards = $('result-cards'), more = $('more-rooms');

    var heading = $('result-heading');
    empty(heading);
    heading.appendChild(emoji(emojiFor(match, guess.category)));
    heading.appendChild(el('span', '', t('resultHeading', { name: match.item ? match.alias : query })));

    var note = noteFor(match, guess.category, query);
    $('result-note').textContent = note;
    show($('result-note'), !!note);
    show($('result-saved'), false);

    empty(cards);
    guess.ranked.forEach(function (entry, i) {
      var card = roomCard(entry, i);
      if (i >= SHOWN_AT_FIRST) card.hidden = true;
      cards.appendChild(card);
    });

    var extra = guess.ranked.length - SHOWN_AT_FIRST;
    more.textContent = t('resultMore', { n: extra });
    more.setAttribute('aria-expanded', 'false');
    show(more, extra > 0);

    var tips = $('tip-list');
    empty(tips);
    guess.tips.forEach(function (tip) { tips.appendChild(el('li', '', tip[lang])); });
    show($('result-tips'), guess.tips.length > 0);

    show($('result'), true);
  }

  function toggleMore() {
    var more = $('more-rooms'), open = more.getAttribute('aria-expanded') !== 'true';
    Array.prototype.forEach.call($('result-cards').children, function (card, i) {
      if (i >= SHOWN_AT_FIRST) card.hidden = !open;
    });
    more.setAttribute('aria-expanded', open ? 'true' : 'false');
    more.textContent = open ? t('resultLess') : t('resultMore', { n: current.guess.ranked.length - SHOWN_AT_FIRST });
  }

  /* "여기서 찾았어요!" — remember the room now, then offer to remember the exact spot. */
  function markFound(entry, card, foundButton) {
    var match = current.guess.match;
    E.remember(state.memory, match, entry.room.id, null);
    save();

    Array.prototype.forEach.call($('result-cards').children, function (other) { if (other !== card) other.hidden = true; });
    show($('more-rooms'), false);
    show($('result-tips'), false);
    card.classList.add('is-found');

    var saved = $('result-saved');
    saved.textContent = t('resultSaved', { room: roomLabel(entry.room) });
    show(saved, true);

    var box = el('div', 'which');
    box.appendChild(el('p', 'which-q', t('resultWhichSpot')));
    var chips = el('div', 'chips');
    entry.spots.forEach(function (spot) {
      var b = button('chip', spot[lang]);
      b.addEventListener('click', function () {
        E.rememberSpot(state.memory, match, entry.room.id, spot.id);
        save();
        box.remove();
        $('search-again').focus();
      });
      chips.appendChild(b);
    });
    var other = button('chip', t('resultOtherSpot'));
    other.addEventListener('click', function () { box.remove(); $('search-again').focus(); });
    chips.appendChild(other);
    box.appendChild(chips);
    foundButton.replaceWith(box);
  }

  function searchAgain() {
    current = null;
    $('q').value = '';
    renderSearch();
    window.scrollTo(0, 0);
    $('q').focus();
  }

  /* ───────── language, footer ───────── */

  function applyStrings() {
    doc.documentElement.lang = lang;
    doc.title = t('appName');
    Array.prototype.forEach.call(doc.querySelectorAll('[data-i18n]'), function (node) {
      node.textContent = t(node.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(doc.querySelectorAll('[data-i18n-ph]'), function (node) {
      node.placeholder = t(node.getAttribute('data-i18n-ph'));
    });
    var toggle = $('lang');
    toggle.textContent = t('otherLang');
    toggle.setAttribute('aria-label', t('otherLangLabel'));
    toggle.lang = lang === 'ko' ? 'en' : 'ko';

    var stats = E.stats();
    $('know').textContent = t('footerKnow', { items: stats.items.toLocaleString(lang), names: stats.names.toLocaleString(lang) });
    $('version').textContent = 'v' + W.VERSION;
    show($('no-storage'), !store.persistent() && !params.has('nosave'));
  }

  function renderAll() {
    applyStrings();
    if ($('view-rooms').hidden) renderSearch(); else renderRooms();
  }

  function switchLang() {
    lang = lang === 'ko' ? 'en' : 'ko';
    state.lang = lang;
    save();
    say('');
    $('clear-msg').textContent = '';
    renderAll();
  }

  function clearAll() {
    state = store.clear();
    current = null;
    editing = false;
    show($('clear-confirm'), false);
    $('q').value = '';
    applyStrings();
    openRooms(false);
    $('clear-msg').textContent = t('footerCleared');
  }

  /* ───────── wiring ───────── */

  $('lang').addEventListener('click', switchLang);

  $('room-form').addEventListener('submit', function (event) {
    event.preventDefault();
    var input = $('room-input');
    addTyped(input.value);
    input.value = '';
    input.focus();
  });
  $('rooms-done').addEventListener('click', finishRooms);

  $('search-form').addEventListener('submit', function (event) {
    event.preventDefault();
    runSearch($('q').value);
  });
  $('q').addEventListener('input', function () {
    show($('search-msg'), false);
    renderSuggest();
  });
  $('q').addEventListener('keydown', function (event) {
    if (event.key === 'Escape') show($('suggest'), false);
  });
  $('edit-rooms').addEventListener('click', function () { editing = true; openRooms(true); });
  $('clear-recent').addEventListener('click', function () { state.recent = []; save(); renderSearch(); });
  $('more-rooms').addEventListener('click', toggleMore);
  $('search-again').addEventListener('click', searchAgain);

  $('clear-all').addEventListener('click', function () {
    $('clear-msg').textContent = '';
    show($('clear-confirm'), true);
    $('clear-no').focus();
  });
  $('clear-no').addEventListener('click', function () { show($('clear-confirm'), false); $('clear-all').focus(); });
  $('clear-yes').addEventListener('click', clearAll);

  E.build();
  applyStrings();
  if (state.rooms.length) openSearch(false); else openRooms(false);

  /* Offline use: let the browser keep a copy of the app's own files. */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !params.has('nosave')) {
    navigator.serviceWorker.register('sw.js').catch(function () { /* the app works without it */ });
  }
})(typeof globalThis !== 'undefined' ? globalThis.WDIPI : this.WDIPI);
