/* The script load order, in one place. index.html, sw.js and the tests all
 * follow this list (test/build.test.js checks that they agree). */
'use strict';
module.exports = {
  /* knowledge + engine: everything the tests need, no DOM */
  engine: [
    'js/core.js',
    'js/data/places.js',
    'js/data/categories.js',
    'js/data/keywords.js',
    'js/data/items-core.js',
    'js/data/items-family-misc.js',
    'js/data/items-kitchen-home.js',
    'js/data/items-tech-office.js',
    'js/data/items-tools-outdoor.js',
    'js/data/items-wear-care.js',
    'js/engine.js'
  ],
  /* the page itself */
  ui: ['js/i18n.js', 'js/store.js', 'js/app.js']
};
