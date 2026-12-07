/* Loads the knowledge base and the engine into Node, the same way the page does. */
'use strict';
const path = require('path');
const root = path.resolve(__dirname, '..');
for (const file of require('./files.js').engine) require(path.join(root, file));
module.exports = globalThis.WDIPI;
