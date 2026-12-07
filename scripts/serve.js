#!/usr/bin/env node
/* A tiny local web server for trying the app: `npm start`, then open the address it prints.
 * It listens on this computer only (127.0.0.1) and serves just this folder. */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const port = Number(process.argv[2] || process.env.PORT || 8080);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.md': 'text/markdown; charset=utf-8'
};

http.createServer((request, response) => {
  let name;
  try { name = decodeURIComponent(request.url.split('?')[0]); } catch (e) { name = '/'; }
  if (name.endsWith('/')) name += 'index.html';
  const file = path.join(root, name);
  if (file !== root && !file.startsWith(root + path.sep)) { response.writeHead(403).end('Forbidden'); return; }
  fs.readFile(file, (error, body) => {
    if (error) { response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found'); return; }
    response.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    response.end(body);
  });
}).listen(port, '127.0.0.1', () => {
  console.log(`where-did-i-put-it → http://127.0.0.1:${port}/`);
});
