/* The lists of files in index.html, sw.js and scripts/files.js must agree, and so must the version numbers. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const files = require('../scripts/files.js');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const W = require('../scripts/load.js');
require('../js/i18n.js');

const scripts = files.engine.concat(files.ui);

test('index.html loads exactly the scripts in scripts/files.js, in that order', () => {
  const inPage = [...read('index.html').matchAll(/<script src="([^"]+)" defer><\/script>/g)].map((m) => m[1]);
  assert.deepEqual(inPage, scripts);
});

test('every data file in js/data is loaded', () => {
  const onDisk = fs.readdirSync(path.join(root, 'js/data')).map((f) => 'js/data/' + f).sort();
  assert.deepEqual(scripts.filter((f) => f.startsWith('js/data/')).sort(), onDisk);
});

test('the offline worker saves every file the page needs, and each one exists', () => {
  const sw = read('sw.js');
  const saved = [...sw.slice(sw.indexOf('var FILES'), sw.indexOf('];')).matchAll(/'([^']+)'/g)].map((m) => m[1]);
  const html = read('index.html');
  const needed = scripts.concat([...html.matchAll(/<link[^>]+href="([^"]+)"/g)].map((m) => m[1]), ['index.html', './']);
  for (const file of needed) assert.ok(saved.includes(file), `sw.js does not save ${file}`);
  for (const file of saved) if (file !== './') assert.ok(fs.existsSync(path.join(root, file)), `sw.js saves a missing file: ${file}`);
  const manifest = JSON.parse(read('manifest.webmanifest'));
  for (const icon of manifest.icons) {
    assert.ok(fs.existsSync(path.join(root, icon.src)), `manifest icon missing: ${icon.src}`);
    assert.ok(saved.includes(icon.src), `sw.js does not save ${icon.src}`);
  }
});

test('one version number everywhere', () => {
  const version = JSON.parse(read('package.json')).version;
  assert.equal(W.VERSION, version, 'js/core.js');
  assert.equal((read('sw.js').match(/var VERSION = '([^']+)'/) || [])[1], version, 'sw.js');
  assert.ok(read('CHANGELOG.md').includes(`## ${version}`), 'CHANGELOG.md has an entry for this version');
});

test('both languages have the same sentences, and every one is used', () => {
  const ko = Object.keys(W.I18N.ko).sort(), en = Object.keys(W.I18N.en).sort();
  assert.deepEqual(ko, en);
  const html = read('index.html'), app = read('js/app.js');
  for (const m of html.matchAll(/data-i18n(?:-ph)?="([^"]+)"/g)) assert.ok(W.I18N.ko[m[1]], `index.html uses a missing sentence: ${m[1]}`);
  for (const m of app.matchAll(/\bt\('([A-Za-z]+)'/g)) assert.ok(W.I18N.ko[m[1]], `app.js uses a missing sentence: ${m[1]}`);
  for (const key of ko) {
    const used = html.includes(`"${key}"`) || app.includes(`'${key}'`);
    assert.ok(used, `sentence ${key} is never shown`);
  }
});

test('Korean particles follow the word before them', () => {
  assert.equal(W.particle('망치', '을'), '를');
  assert.equal(W.particle('리모컨', '을'), '을');
  assert.equal(W.particle('리모컨', '으로'), '으로');
  assert.equal(W.particle('연필', '으로'), '로');
  assert.equal(W.particle('가위', '으로'), '로');
  assert.equal(W.particle('hammer', '으로'), '로');
  assert.equal(W.t('ko', 'resultTypo', { typed: '망티', name: '망치' }), '‘망티’를 ‘망치’로 알아들었어요.');
  assert.equal(W.t('ko', 'resultTypo', { typed: '리모콘', name: '리모컨' }), '‘리모콘’을 ‘리모컨’으로 알아들었어요.');
  assert.equal(W.t('en', 'resultRank', { n: 2 }), 'No. 2');
  assert.equal(W.t('ko', 'noSuchKey'), 'noSuchKey');
});

test('the often-lost shortcuts on the search screen are all known things', () => {
  const app = read('js/app.js');
  const block = app.slice(app.indexOf('var POPULAR'), app.indexOf('};', app.indexOf('var POPULAR')));
  const words = [...block.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  assert.ok(words.length >= 20);
  for (const word of words) assert.equal(W.engine.resolve(word).kind, 'exact', word);
});
