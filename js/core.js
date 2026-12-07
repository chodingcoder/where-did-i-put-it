/* where-did-i-put-it — shared namespace.
 * Loaded first, both in the browser (plain <script>) and in Node (tests).
 * Everything hangs off one global object so the app works from file:// too. */
(function (root) {
  'use strict';
  var W = (root.WDIPI = root.WDIPI || {});

  W.VERSION = '0.1.0';

  /* Raw item rows, appended by the js/data/items-*.js files.
   * Row format: [koreanNames, englishNames, categoryId, optionalOverrides]
   *   koreanNames / englishNames: 'display name|alias|alias|common typo'
   *   optionalOverrides: { rooms: {roomType: 0..10}, spots: {roomType: [spotId]},
   *                        tips: [tipId], e: 'emoji' } */
  W.rawItems = W.rawItems || [];
  W.addItems = function (rows) {
    for (var i = 0; i < rows.length; i++) W.rawItems.push(rows[i]);
  };
})(typeof globalThis !== 'undefined' ? globalThis : typeof self !== 'undefined' ? self : this);
