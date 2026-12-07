/* The promise on the first screen — "your information is protected" — checked against the code.
 * Rooms, searches and found-it memory may only ever be written to this browser's own storage. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const files = require('../scripts/files.js');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

const pageScripts = files.engine.concat(files.ui);
const shipped = ['index.html', 'css/style.css', 'sw.js', 'manifest.webmanifest'].concat(pageScripts);

/* every way a web page can talk to the outside world */
const NETWORK = [
  /\bfetch\s*\(/, /XMLHttpRequest/, /sendBeacon/, /\bWebSocket\b/, /\bEventSource\b/, /RTCPeerConnection/,
  /\bimport\s*\(/, /importScripts/, /\.src\s*=/, /new\s+Image\b/, /\bpostMessage\b/, /window\.open/,
  /document\.cookie/, /indexedDB/, /BroadcastChannel/, /navigator\.(geolocation|clipboard|share|credentials)/
];

test('the page\'s own scripts contain no way to send anything anywhere', () => {
  for (const file of pageScripts) {
    const code = read(file);
    for (const pattern of NETWORK) assert.ok(!pattern.test(code), `${file} contains ${pattern}`);
  }
});

test('no shipped file mentions an outside address', () => {
  for (const file of shipped) {
    const text = read(file);
    assert.ok(!/https?:\/\/|\/\/[a-z0-9-]+\.[a-z]{2,}/i.test(text), `${file} mentions an outside address`);
  }
});

test('only store.js touches storage, and only this browser\'s localStorage', () => {
  for (const file of pageScripts) {
    const code = read(file).replace(/\/\*[\s\S]*?\*\//g, '');
    if (file === 'js/store.js') {
      assert.ok(/localStorage/.test(code));
      assert.ok(!/sessionStorage/.test(code));
    } else {
      assert.ok(!/localStorage|sessionStorage/.test(code), `${file} touches storage directly`);
    }
  }
});

test('the page forbids connections, outside resources and inline code', () => {
  const html = read('index.html');
  const csp = (html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || '';
  assert.ok(csp, 'a Content-Security-Policy is set');
  const rule = (name) => (csp.split(';').map((s) => s.trim()).find((s) => s.startsWith(name + ' ')) || '').slice(name.length + 1);
  assert.equal(rule('default-src'), "'none'");
  assert.equal(rule('connect-src'), "'none'");
  assert.equal(rule('script-src'), "'self'");
  assert.equal(rule('style-src'), "'self'");
  assert.equal(rule('form-action'), "'none'");
  assert.ok(!/unsafe-inline|unsafe-eval|\*/.test(csp), 'no loopholes in the policy');

  assert.ok(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), 'no inline <script>');
  assert.ok(!/<style[\s>]/i.test(html), 'no inline <style>');
  assert.ok(!/\sstyle\s*=/i.test(html), 'no style attributes');
  assert.ok(!/\son[a-z]+\s*=/i.test(html), 'no inline event handlers');
  for (const m of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    assert.ok(!/^(?:[a-z]+:)?\/\//i.test(m[1]) && !m[1].startsWith('data:'), `outside resource: ${m[1]}`);
  }
});

test('the page never builds HTML out of what a person typed', () => {
  for (const file of files.ui) {
    const code = read(file);
    assert.ok(!/innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\s*\(|new\s+Function/.test(code), `${file} builds HTML or code from strings`);
  }
});

test('the offline worker only fetches this app\'s own files, with GET', () => {
  const code = read('sw.js').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.equal((code.match(/\bfetch\s*\(/g) || []).length, 1, 'exactly one fetch call');
  assert.ok(/fetch\(request\)/.test(code), 'it re-fetches the very request the page made');
  assert.ok(/request\.method !== 'GET' \|\| url\.origin !== self\.location\.origin\) return;/.test(code), 'other requests are left alone');
  assert.ok(!/XMLHttpRequest|sendBeacon|WebSocket|importScripts|postMessage|indexedDB/.test(code));
});

test('the privacy promise is on the page in both languages, word for word', () => {
  const W = require('../scripts/load.js');
  require('../js/i18n.js');
  assert.equal(W.I18N.ko.privacyHeadline, '안심하세요! 당신의 정보는 보호받습니다!');
  assert.equal(W.I18N.ko.resultDisclaimer, '틀릴 확률도 있습니다');
  assert.ok(W.I18N.en.privacyHeadline && W.I18N.en.resultDisclaimer);
  const html = read('index.html'), css = read('css/style.css');
  assert.ok(/class="privacy-head"[^>]*data-i18n="privacyHeadline"/.test(html));
  assert.ok(/id="disclaimer"[^>]*data-i18n="resultDisclaimer"/.test(html));
  assert.ok(/--lime:\s*#4e9a06/.test(css) && /\.privacy-head\s*\{[^}]*color:\s*var\(--lime\)/.test(css), 'the promise is green');
  assert.ok(/--red:\s*#d32f2f/.test(css) && /\.disclaimer\s*\{[^}]*color:\s*var\(--red\)/.test(css), 'the warning is red');
});
