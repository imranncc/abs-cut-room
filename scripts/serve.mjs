import http from 'node:http';
import fs from 'node:fs/promises';
import {extname} from 'node:path';
import {pathToFileURL} from 'node:url';

const assets = new Set([
  'index.html', 'owner.html', 'essays.css', 'owner.css', 'app.js',
  'owner.js', 'comments.js', 'essays.js', 'essay-model.js', 'review-model.js',
  'revision-model.js', 'demo.js', 'demo-store.js', 'activities.json',
  'responses.json', 'robots.txt'
]);
const types = {'.html':'text/html', '.js':'text/javascript', '.json':'application/json', '.css':'text/css'};

export function preview() {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const name = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
      if (!assets.has(name) || !['GET', 'HEAD'].includes(req.method)) throw Error();
      const file = new URL('../public/' + name, import.meta.url);
      if (!(await fs.lstat(file)).isFile()) throw Error();
      const data = await fs.readFile(file);
      res.writeHead(200, {
        'Content-Type': (types[extname(name)] || 'text/plain') + '; charset=utf-8',
        'Cache-Control': 'no-store',
        'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; form-action 'none'; frame-ancestors 'none'",
        'Referrer-Policy': 'no-referrer'
      });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  });
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  preview().listen(4173, '127.0.0.1', () => console.log('Preview at http://127.0.0.1:4173'));
}
