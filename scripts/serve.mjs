#!/usr/bin/env node
// Local preview: node scripts/serve.mjs, then open http://localhost:4323
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
createServer(async (req, res) => {
  const clean = normalize(decodeURIComponent((req.url || '/').split('?')[0])).replace(/^[\\/]+/, '');
  if (clean.split(sep).includes('..')) return res.writeHead(400).end();
  let file = join(root, clean);
  try {
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(Number(process.env.PORT) || 4323, '127.0.0.1', () => console.log('Portfolio: http://localhost:4323'));
