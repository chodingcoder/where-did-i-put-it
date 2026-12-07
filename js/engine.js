/* where-did-i-put-it — the guessing engine. No DOM, no network, no storage:
 * give it a name and a list of rooms, get back a ranked list of places.
 *
 *   W.engine.classifyRoom('공부방')            → 'study'
 *   W.engine.resolve('리모콘')                  → { kind: 'exact', item: {...}, ... }
 *   W.engine.guess('망치', rooms, memory)       → { match, ranked: [...], tips: [...] }
 */
(function (W) {
  'use strict';
  var E = (W.engine = {});

  /* ───────── text helpers ───────── */

  var PUNCT = /[\s\-_.'’‘`"“”·,\/()\[\]!?~:;+&*#@]+/g;
  function norm(s) {
    return String(s == null ? '' : s).normalize('NFC').toLowerCase().replace(PUNCT, '');
  }
  E.norm = norm;

  var CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  var JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
  var JONG = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
  var VV = { 'ㅗㅏ': 'ㅘ', 'ㅗㅐ': 'ㅙ', 'ㅗㅣ': 'ㅚ', 'ㅜㅓ': 'ㅝ', 'ㅜㅔ': 'ㅞ', 'ㅜㅣ': 'ㅟ', 'ㅡㅣ': 'ㅢ' };
  var CC = { 'ㄱㅅ': 'ㄳ', 'ㄴㅈ': 'ㄵ', 'ㄴㅎ': 'ㄶ', 'ㄹㄱ': 'ㄺ', 'ㄹㅁ': 'ㄻ', 'ㄹㅂ': 'ㄼ', 'ㄹㅅ': 'ㄽ', 'ㄹㅌ': 'ㄾ', 'ㄹㅍ': 'ㄿ', 'ㄹㅎ': 'ㅀ', 'ㅂㅅ': 'ㅄ' };
  var VV_SPLIT = {}, CC_SPLIT = {};
  Object.keys(VV).forEach(function (k) { VV_SPLIT[VV[k]] = k; });
  Object.keys(CC).forEach(function (k) { CC_SPLIT[CC[k]] = k; });

  function isHangulSyllable(code) { return code >= 0xac00 && code <= 0xd7a3; }
  function hasHangul(s) { return /[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(s); }

  /* '망치' → 'ㅁㅏㅇㅊㅣ' */
  function jamo(s) {
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var code = s.charCodeAt(i);
      if (isHangulSyllable(code)) {
        var n = code - 0xac00;
        out += CHO[Math.floor(n / 588)] + JUNG[Math.floor((n % 588) / 28)];
        if (n % 28) out += JONG[n % 28];
      } else out += s[i];
    }
    return out;
  }
  E.jamo = jamo;

  /* Sounds people mix up when spelling: ㅐ/ㅔ, ㅙ/ㅚ/ㅞ, plain/tense consonants. */
  var FOLD = { 'ㅐ': 'ㅔ', 'ㅒ': 'ㅖ', 'ㅙ': 'ㅞ', 'ㅚ': 'ㅞ', 'ㄲ': 'ㄱ', 'ㄸ': 'ㄷ', 'ㅃ': 'ㅂ', 'ㅆ': 'ㅅ', 'ㅉ': 'ㅈ' };
  function fold(j) {
    var out = '';
    for (var i = 0; i < j.length; i++) out += FOLD[j[i]] || j[i];
    return out;
  }

  /* Optimal-string-alignment distance (insert, delete, substitute, swap), capped at max. */
  function distance(a, b, max) {
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > max) return max + 1;
    var prev2 = null, prev = new Array(lb + 1), cur, i, j;
    for (j = 0; j <= lb; j++) prev[j] = j;
    for (i = 1; i <= la; i++) {
      cur = new Array(lb + 1);
      cur[0] = i;
      var rowMin = cur[0];
      for (j = 1; j <= lb; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        var v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
        cur[j] = v;
        if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) return max + 1;
      prev2 = prev;
      prev = cur;
    }
    return prev[lb];
  }
  E.distance = distance;

  /* ───────── keyboard-layout slips ───────── */

  var KEY2JAMO = {
    q: 'ㅂ', w: 'ㅈ', e: 'ㄷ', r: 'ㄱ', t: 'ㅅ', y: 'ㅛ', u: 'ㅕ', i: 'ㅑ', o: 'ㅐ', p: 'ㅔ',
    a: 'ㅁ', s: 'ㄴ', d: 'ㅇ', f: 'ㄹ', g: 'ㅎ', h: 'ㅗ', j: 'ㅓ', k: 'ㅏ', l: 'ㅣ',
    z: 'ㅋ', x: 'ㅌ', c: 'ㅊ', v: 'ㅍ', b: 'ㅠ', n: 'ㅜ', m: 'ㅡ',
    Q: 'ㅃ', W: 'ㅉ', E: 'ㄸ', R: 'ㄲ', T: 'ㅆ', O: 'ㅒ', P: 'ㅖ'
  };
  var JAMO2KEY = {};
  Object.keys(KEY2JAMO).forEach(function (k) { JAMO2KEY[KEY2JAMO[k]] = k; });

  /* Korean typed with the keyboard still in English mode: 'flahzjs' → '리모컨' */
  function qwertyToHangul(text) {
    var out = '', cho = '', jung = '', jong = '';
    function flush() {
      if (cho && jung) {
        out += String.fromCharCode(0xac00 + (CHO.indexOf(cho) * 21 + JUNG.indexOf(jung)) * 28 + (jong ? JONG.indexOf(jong) : 0));
      } else out += cho + jung + jong;
      cho = jung = jong = '';
    }
    for (var i = 0; i < text.length; i++) {
      var ch = KEY2JAMO[text[i]] || KEY2JAMO[text[i].toLowerCase()] || text[i];
      if (JUNG.indexOf(ch) >= 0) {
        if (jong) {
          var parts = CC_SPLIT[jong], next;
          if (parts) { jong = parts[0]; next = parts[1]; } else { next = jong; jong = ''; }
          flush();
          cho = next;
          jung = ch;
        } else if (jung) {
          if (VV[jung + ch]) jung = VV[jung + ch];
          else { flush(); jung = ch; }
        } else jung = ch;
      } else if (CHO.indexOf(ch) >= 0) {
        if (!cho && !jung) cho = ch;
        else if (!jung || !cho) { flush(); cho = ch; }
        else if (!jong) {
          if (JONG.indexOf(ch) > 0) jong = ch;
          else { flush(); cho = ch; }
        } else if (CC[jong + ch]) jong = CC[jong + ch];
        else { flush(); cho = ch; }
      } else {
        flush();
        out += ch;
      }
    }
    flush();
    return out;
  }
  E.qwertyToHangul = qwertyToHangul;

  /* English typed with the keyboard still in Korean mode: 'ㅗ므ㅡㄷㄱ' → 'hammer' */
  function hangulToQwerty(text) {
    var j = jamo(text.normalize('NFC')), out = '';
    for (var i = 0; i < j.length; i++) {
      var ch = j[i], split = VV_SPLIT[ch] || CC_SPLIT[ch];
      if (split) out += (JAMO2KEY[split[0]] || '') + (JAMO2KEY[split[1]] || '');
      else out += JAMO2KEY[ch] || ch;
    }
    return out;
  }
  E.hangulToQwerty = hangulToQwerty;

  /* ───────── index ───────── */

  var items = [], aliasMap = null, aliases = [], foldMap = null;
  var roomAlias = null, roomAliasList = [];

  function splitNames(text) {
    return String(text || '').split('|').map(function (s) { return s.trim(); }).filter(Boolean);
  }

  /* Two ways for an item to differ from its category:
   *   rooms:  "this item lives in these rooms". Rooms it does not mention keep the
   *           category's weight but can never outrank a room it does mention (cap).
   *           "bedroom" speaks for the main bedroom too, and the other way round.
   *   adjust: "like its category, except in these rooms". Everything else is untouched. */
  function ownRooms(rooms) {
    if (!rooms) return null;
    var w = {}, low = Infinity;
    Object.keys(rooms).forEach(function (k) { w[k] = rooms[k]; });
    if (w.beds != null) {
      if (w.master == null) w.master = w.beds;
      if (w.bedroom == null) w.bedroom = w.beds;
      delete w.beds;
    }
    if (w.bedroom != null && w.master == null) w.master = w.bedroom;
    if (w.master != null && w.bedroom == null) w.bedroom = Math.round(w.master * 8) / 10;
    Object.keys(w).forEach(function (k) { if (k !== '*' && w[k] > 0 && w[k] < low) low = w[k]; });
    return { w: w, cap: low === Infinity ? 0 : low * 0.8 };
  }

  E.build = function () {
    if (aliasMap) return;
    aliasMap = new Map();
    foldMap = new Map();
    items = [];
    aliases = [];
    W.rawItems.forEach(function (row, idx) {
      var opt = row[3] || {};
      var item = {
        id: idx,
        ko: splitNames(row[0]),
        en: splitNames(row[1]),
        cat: row[2],
        e: opt.e || null,
        rooms: ownRooms(opt.rooms),
        adjust: opt.adjust || null,
        spots: opt.spots ? W.parseSpots(opt.spots) : null,
        tips: opt.tips ? opt.tips.split(/\s+/).filter(Boolean) : null
      };
      item.key = 'i:' + norm(item.en[0]);
      items.push(item);
      item.ko.concat(item.en).forEach(function (name, n) {
        var key = norm(name);
        if (!key || aliasMap.has(key)) return;           /* first writer wins */
        aliasMap.set(key, idx);
        var korean = hasHangul(key);
        var j = korean ? jamo(key) : key;
        var f = korean ? fold(j) : j;
        if (!foldMap.has(f)) foldMap.set(f, aliases.length);
        aliases.push({ key: key, text: name, item: idx, korean: korean, jamo: j, primary: n === 0 || n === item.ko.length });
      });
    });

    roomAlias = new Map();
    roomAliasList = [];
    Object.keys(W.ROOM_TYPES).forEach(function (type) {
      splitNames(W.ROOM_TYPES[type].names).forEach(function (name) {
        var key = norm(name);
        if (!key || roomAlias.has(key)) return;
        roomAlias.set(key, type);
        roomAliasList.push({ key: key, type: type });
      });
    });
    roomAliasList.sort(function (a, b) { return b.key.length - a.key.length; });
  };

  E.stats = function () {
    E.build();
    return { items: items.length, names: aliases.length, categories: Object.keys(W.CATEGORIES).length - 1, spots: Object.keys(W.SPOTS).length };
  };
  E.items = function () { E.build(); return items; };

  /* ───────── rooms ───────── */

  /* Generic words that only count when they are the whole name. */
  var ROOM_EXACT_ONLY = { room: 1, work: 1, shop: 1, store: 1, bath: 1, den: 1, entry: 1, hall: 1, master: 1, study: 1, office: 1, car: 1, van: 1, roof: 1 };

  E.classifyRoom = function (name) {
    E.build();
    var key = norm(name).replace(/[0-9０-９]+/g, '').replace(/(번|호|층)$/, '');
    if (!key) return 'other';
    if (roomAlias.has(key)) return roomAlias.get(key);
    var korean = hasHangul(key), best = null, i, a;
    for (i = 0; i < roomAliasList.length; i++) {              /* longest alias first */
      a = roomAliasList[i];
      if (a.key.length < (hasHangul(a.key) ? 2 : 4) || ROOM_EXACT_ONLY[a.key]) continue;
      if (key.length > a.key.length && key.slice(-a.key.length) === a.key) return a.type;   /* '안방 화장실' → bathroom */
      if (!best && key.indexOf(a.key) >= 0) best = a.type;
    }
    if (best) return best;
    if (korean && /방$/.test(key)) return 'bedroom';
    return 'other';
  };

  /* ───────── finding the item ───────── */

  function hit(kind, alias, extra) {
    var item = items[alias.item], out = { kind: kind, item: item, cat: item.cat, alias: alias.text, key: item.key };
    if (extra) Object.keys(extra).forEach(function (k) { out[k] = extra[k]; });
    return out;
  }
  var aliasByKey = null;
  function lookup(key) {
    if (!aliasByKey) {
      aliasByKey = new Map();
      aliases.forEach(function (a) { aliasByKey.set(a.key, a); });
    }
    return aliasByKey.get(key) || null;
  }

  /* "내 안경 어디 있지?" → ["안경"],  "where are my car keys" → ["car keys", "car key"] */
  var KO_TAIL = /(이|가|을|를|은|는|도|좀|요)?\s*(어디|어딨|어딧|못\s*찾|잃어|없어|사라|찾아|찾고|찾는|안\s*보|둔\s*곳|뒀|두었|놨|놓았|놓고|분실).*$/;
  var KO_HEAD = /^(내|제|우리|우리집|저희|엄마|아빠|아이|애기|남편|아내|와이프|할머니|할아버지|동생|형|누나|언니|오빠)\s+/;
  var EN_HEAD = /^(where\s+(is|are|did\s+i\s+(put|leave))|where's|wheres|i\s+(lost|can't\s+find|cant\s+find|cannot\s+find|misplaced)|have\s+you\s+seen|find|lost|missing)\s+/;
  var EN_FILLER = /\b(my|the|a|an|our|his|her|their|your|some|this|that|old|new|little|small|big)\b/g;

  function singular(word) {
    if (word.length > 4 && /ies$/.test(word)) return word.slice(0, -3) + 'y';
    if (word.length > 4 && /(ses|xes|zes|ches|shes)$/.test(word)) return word.slice(0, -2);
    if (word.length > 3 && /s$/.test(word) && !/ss$/.test(word)) return word.slice(0, -1);
    return word;
  }

  /* Every form worth looking up, plus `core`: the name with the chatter stripped. */
  function variants(raw) {
    var forms = [], seen = {}, core = '', words = [];
    function add(s) { var k = norm(s); if (k && !seen[k]) { seen[k] = 1; forms.push(k); } return k; }
    var text = String(raw).normalize('NFC').toLowerCase().trim();
    add(text);
    if (hasHangul(text)) {
      var t = text.replace(KO_TAIL, '').trim();
      add(t);
      var h = t.replace(KO_HEAD, '').trim();
      core = add(h) || add(t) || norm(text);
      [t, h].forEach(function (s) {
        add(s.replace(/(이|가|을|를|은|는|도|들|랑|이랑|하고)$/, ''));
        add(s.replace(/\s*(한\s*짝|한\s*쪽|하나|한\s*개|한\s*장|한\s*켤레)$/, ''));
      });
    } else {
      var e = text.replace(/[?!.]+$/g, '').replace(EN_HEAD, '').replace(EN_FILLER, ' ').replace(/\s+/g, ' ').trim();
      core = add(e) || norm(text);
      words = e.split(' ').filter(Boolean);
      if (words.length) add(words.slice(0, -1).concat(singular(words[words.length - 1])).join(' '));
    }
    return { forms: forms, core: core, words: words };
  }

  function containsMatch(key, korean, words) {
    if (korean) {
      var bestSuffix = null, bestInside = null, i, a;
      for (i = 0; i < aliases.length; i++) {
        a = aliases[i];
        if (!a.korean || a.key.length < 2 || a.key.length >= key.length) continue;
        if (key.slice(-a.key.length) === a.key) {
          if (!bestSuffix || a.key.length > bestSuffix.key.length) bestSuffix = a;
        } else if (a.key.length >= 3 && key.indexOf(a.key) >= 0) {
          if (!bestInside || a.key.length > bestInside.key.length) bestInside = a;
        }
      }
      /* Korean puts the head noun last: '아이패드 충전기' is a charger, not a tablet. */
      return bestSuffix || bestInside;
    }
    /* English: try word groups, the ones ending at the last word first, longest first. */
    var n = words.length, len, start, alias;
    for (len = Math.min(n - 1, 4); len >= 1; len--) {
      start = n - len;
      alias = lookup(norm(words.slice(start).join(''))) || lookup(norm(words.slice(start, n - 1).concat(singular(words[n - 1])).join('')));
      if (alias && alias.key.length >= 3) return alias;
    }
    for (len = Math.min(n - 1, 4); len >= 1; len--) {
      for (start = n - len - 1; start >= 0; start--) {
        alias = lookup(norm(words.slice(start, start + len).join('')));
        if (alias && alias.key.length >= 4) return alias;
      }
    }
    return null;
  }

  function fuzzyMatch(key, korean) {
    var q = korean ? jamo(key) : key, len = q.length, max;
    if (korean) max = len <= 4 ? 0 : len <= 8 ? 1 : len <= 14 ? 2 : 3;
    else max = len <= 3 ? 0 : len <= 6 ? 1 : 2;
    if (!max) return null;
    var best = null, bestD = max + 1, i, a, d;
    for (i = 0; i < aliases.length; i++) {
      a = aliases[i];
      if (a.korean !== korean || Math.abs(a.jamo.length - len) > max) continue;
      /* A short alias should not swallow a typo budget meant for a long word. */
      if (a.jamo.length <= (korean ? 4 : 3)) continue;
      d = distance(q, a.jamo, Math.min(max, bestD));
      if (d < bestD || (d === bestD && best && a.primary && !best.primary)) {
        best = a;
        bestD = d;
        if (d === 0) break;
      }
    }
    return best && bestD <= max ? best : null;
  }

  function keywordCategory(text, key, korean) {
    var rules = W.KEYWORDS || [], i;
    if (!rules._compiled) {
      for (i = 0; i < rules.length; i++) {
        rules[i].ko = new RegExp(rules[i][1]);
        rules[i].en = new RegExp('(^|[^a-z])(' + rules[i][2] + ')([^a-z]|$)');
      }
      rules._compiled = true;
    }
    for (i = 0; i < rules.length; i++) {
      if (korean ? rules[i].ko.test(key) : rules[i].en.test(text)) return rules[i][0];
    }
    return null;
  }

  function resolveText(raw) {
    var text = String(raw || '').normalize('NFC').toLowerCase().trim();
    var v = variants(text), forms = v.forms, i, alias;
    if (!forms.length) return { kind: 'empty', item: null, cat: null, key: null };
    var key = forms[0], core = v.core || key, korean = hasHangul(core);

    for (i = 0; i < forms.length; i++) {
      alias = lookup(forms[i]);
      if (alias) return hit('exact', alias);
    }
    /* same word, common spelling slip (지우게 → 지우개) */
    for (i = 0; i < forms.length; i++) {
      if (!hasHangul(forms[i])) continue;
      var idx = foldMap.get(fold(jamo(forms[i])));
      if (idx !== undefined) return hit('typo', aliases[idx]);
    }

    /* a one-slip typo of a whole name beats a partial match */
    var near = fuzzyMatch(core, korean);
    if (near && distance(korean ? jamo(core) : core, near.jamo, 1) <= 1) return hit('typo', near);

    alias = containsMatch(core, korean, v.words);
    if (alias) return hit('part', alias);
    if (near) return hit('typo', near);

    var cat = keywordCategory(text, core, korean);
    if (cat) return { kind: 'category', item: null, cat: cat, key: 'q:' + core };
    return { kind: 'none', item: null, cat: 'misc.generic', key: 'q:' + core };
  }

  function strong(r) { return r.kind === 'exact' || r.kind === 'typo' || r.kind === 'part'; }

  E.resolve = function (raw) {
    E.build();
    var text = String(raw || '').trim();
    var r = resolveText(text), other, converted;
    if (r.kind === 'empty' || strong(r)) return r;
    if (/^[a-zA-Z\s]+$/.test(text)) {
      converted = qwertyToHangul(text.replace(/\s+/g, ''));
      if (/^[가-힣]+$/.test(converted)) {
        other = resolveText(converted);
        if (strong(other)) { other.typed = converted; other.slip = 'en-keys'; return other; }
      }
    } else if (hasHangul(text) && !/[a-zA-Z]/.test(text)) {
      converted = hangulToQwerty(text.replace(/\s+/g, ''));
      if (/^[a-z]{3,}$/i.test(converted)) {
        other = resolveText(converted);
        if (other.kind === 'exact') { other.typed = converted.toLowerCase(); other.slip = 'ko-keys'; return other; }
      }
    }
    return r;
  };

  /* ───────── suggestions while typing ───────── */

  E.suggest = function (prefix, limit) {
    E.build();
    var key = norm(prefix), out = [], seen = {}, pass, i, a;
    limit = limit || 6;
    if (!key) return out;
    for (pass = 0; pass < 2 && out.length < limit; pass++) {
      for (i = 0; i < aliases.length && out.length < limit; i++) {
        a = aliases[i];
        if (seen[a.item]) continue;
        var at = a.key.indexOf(key);
        if (pass === 0 ? at !== 0 : at <= 0) continue;
        seen[a.item] = 1;
        out.push({ item: items[a.item], alias: a.text });
      }
    }
    return out;
  };

  /* ───────── ranking rooms ───────── */

  function uniq(list) {
    var seen = {}, out = [];
    list.forEach(function (x) { if (x && !seen[x]) { seen[x] = 1; out.push(x); } });
    return out;
  }
  function weave(a, b) {
    var out = [], i;
    for (i = 0; i < Math.max(a.length, b.length); i++) {
      if (i < a.length) out.push(a[i]);
      if (i < b.length) out.push(b[i]);
    }
    return out;
  }
  function fitsRoom(spot, type) {
    var homes = W.SPOT_ROOMS[spot];
    return !homes || homes.indexOf(type) >= 0;
  }

  function spotsFor(item, cat, type, remembered) {
    var own = item && item.spots, list;
    var roomDefault = W.ROOM_TYPES[type].spots.split(/\s+/);
    if (own && own[type]) list = own[type].slice();
    else {
      var fits = function (s) { return fitsRoom(s, type); };
      var forRoom = cat.spots[type] || [];
      var catGeneral = (cat.spots['*'] || []).filter(fits);
      if (own && own['*']) list = weave(forRoom, own['*'].filter(fits));      /* the room's usual spot, then the item's own habit, … */
      else list = forRoom.length ? forRoom.slice() : catGeneral;
      list = uniq(list);
      if (list.length < 3) list = uniq(list.concat(catGeneral));
      if (list.length < 3) list = uniq(list.concat(roomDefault));
    }
    if (remembered) {
      var mine = Object.keys(remembered).sort(function (a, b) { return remembered[b] - remembered[a]; });
      list = uniq(mine.concat(list));
    }
    return list.filter(function (s) { return W.SPOTS[s]; }).slice(0, 4).map(function (s) {
      return { id: s, ko: W.SPOTS[s][0], en: W.SPOTS[s][1], remembered: !!(remembered && remembered[s]) };
    });
  }

  /* rooms:  [{ id, name, type }]
   * memory: { items: { key: { roomId: { n, spots: { spotId: n } } } }, cats: { catId: { roomId: n } } } */
  E.guess = function (query, rooms, memory) {
    E.build();
    var match = E.resolve(query);
    if (match.kind === 'empty') return { match: match, ranked: [], tips: [] };
    var cat = W.CATEGORIES[match.cat] || W.CATEGORIES['misc.generic'];
    var item = match.item;
    var memItem = (memory && memory.items && memory.items[match.key]) || {};
    var memCat = (memory && memory.cats && memory.cats[cat.id]) || {};

    var perType = {};
    rooms.forEach(function (r) { perType[r.type] = (perType[r.type] || 0) + 1; });

    var ranked = rooms.map(function (room, order) {
      var type = W.ROOM_TYPES[room.type] ? room.type : 'other';
      var own = item && item.rooms, adjust = item && item.adjust, base;
      if (own && own.w[type] != null) base = own.w[type];
      else {
        if (adjust && adjust[type] != null) base = adjust[type];
        else if (cat.rooms[type] != null) base = cat.rooms[type];
        else base = type === 'other' ? Math.max(1.5, cat.rooms['*']) : cat.rooms['*'];
        if (own) base = own.w['*'] != null ? own.w['*'] : Math.min(base, own.cap);
      }

      var score = base / Math.sqrt(perType[room.type]);          /* three bedrooms share the bedroom's odds */
      var mem = memItem[room.id], found = mem ? mem.n : 0;
      if (found) score = Math.max(score, 3) * (1 + Math.min(found, 5));
      if (memCat[room.id]) score *= 1 + 0.12 * Math.min(memCat[room.id], 5);

      return { room: room, type: type, score: score, found: found, order: order, spots: spotsFor(item, cat, type, mem && mem.spots) };
    });

    ranked.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
    var top = ranked.length ? ranked[0].score : 1, total = 0;
    ranked.forEach(function (r) { total += r.score; });
    ranked.forEach(function (r, i) {
      r.rel = top ? r.score / top : 0;
      r.share = total ? r.score / total : 0;
      r.level = i === 0 ? 'top' : r.rel >= 0.75 ? 'high' : r.rel >= 0.45 ? 'mid' : 'low';
    });

    var tipIds = uniq((item && item.tips) || cat.tips).slice(0, 3);
    return {
      match: match,
      category: cat,
      ranked: ranked,
      tips: tipIds.filter(function (t) { return W.TIPS[t]; }).map(function (t) { return { id: t, ko: W.TIPS[t][0], en: W.TIPS[t][1] }; })
    };
  };

  /* Record "I found it here" in a memory object (the caller persists it). */
  E.remember = function (memory, match, roomId, spotId) {
    memory.items = memory.items || {};
    memory.cats = memory.cats || {};
    var perItem = (memory.items[match.key] = memory.items[match.key] || {});
    var slot = (perItem[roomId] = perItem[roomId] || { n: 0, spots: {} });
    slot.n += 1;
    if (spotId) slot.spots[spotId] = (slot.spots[spotId] || 0) + 1;
    if (match.cat) {
      var perCat = (memory.cats[match.cat] = memory.cats[match.cat] || {});
      perCat[roomId] = (perCat[roomId] || 0) + 1;
    }
    return memory;
  };

  /* Add the exact spot to a find that E.remember already counted. */
  E.rememberSpot = function (memory, match, roomId, spotId) {
    var slot = memory.items && memory.items[match.key] && memory.items[match.key][roomId];
    if (slot && spotId) slot.spots[spotId] = (slot.spots[spotId] || 0) + 1;
    return memory;
  };

  /* Forget finds that point at rooms the home no longer has. */
  E.pruneMemory = function (memory, rooms) {
    var alive = {};
    rooms.forEach(function (r) { alive[r.id] = 1; });
    ['items', 'cats'].forEach(function (part) {
      var group = memory[part] || {};
      Object.keys(group).forEach(function (key) {
        Object.keys(group[key]).forEach(function (roomId) { if (!alive[roomId]) delete group[key][roomId]; });
        if (!Object.keys(group[key]).length) delete group[key];
      });
    });
    return memory;
  };
})(typeof globalThis !== 'undefined' ? globalThis.WDIPI : this.WDIPI);
