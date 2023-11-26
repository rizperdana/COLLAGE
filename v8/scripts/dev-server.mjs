import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = '/COLLAGE/';
const SITE_ROOT = resolve(fileURLToPath(new URL('../site/', import.meta.url)));
const HOST = '127.0.0.1';
const PORT = Number(process.env.PORT || 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function send(res, status, body = '', headers = {}) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', ...headers });
  res.end(body);
}

async function handle(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return send(res, 405, 'Method Not Allowed', { Allow: 'GET, HEAD' });
  }
  let url;
  try {
    url = new URL(req.url, `http://${HOST}:${PORT}`);
  } catch {
    return send(res, 400, 'Bad Request');
  }
  if (url.pathname === '/' || url.pathname === '/COLLAGE') {
    return send(res, 302, '', { Location: BASE });
  }
  if (!url.pathname.startsWith(BASE)) {
    return send(res, 404, 'Not Found');
  }
  let decoded;
  try {
    decoded = decodeURIComponent(url.pathname.slice(BASE.length));
  } catch {
    return send(res, 400, 'Bad Request');
  }
  if (decoded.includes('\0') || decoded.includes('\\')) {
    return send(res, 404, 'Not Found');
  }
  const candidate = resolve(SITE_ROOT, decoded || 'index.html');
  if (candidate !== SITE_ROOT && !candidate.startsWith(SITE_ROOT + sep)) {
    return send(res, 404, 'Not Found');
  }
  try {
    let file = candidate;
    let info = await stat(file);
    if (info.isDirectory()) {
      file = resolve(file, 'index.html');
      info = await stat(file);
    }
    if (!info.isFile()) throw new Error('not a file');
    const type = MIME[extname(file).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': info.size,
      'Cache-Control': 'no-store',
    });
    if (req.method === 'HEAD') return res.end();
    createReadStream(file).pipe(res);
  } catch {
    send(res, 404, 'Not Found');
  }
}

export function startServer({ port = PORT, host = HOST } = {}) {
  const server = createServer((req, res) => {
    handle(req, res).catch(() => send(res, 500, 'Internal Server Error'));
  });
  return new Promise((ok, fail) => {
    server.once('error', fail);
    server.listen(port, host, () => ok(server));
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = await startServer();
  console.log(`COLLAGE dev server: http://${HOST}:${server.address().port}${BASE}`);
}
