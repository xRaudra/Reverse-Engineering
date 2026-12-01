import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const root = resolve('dist');
const port = Number(process.env.PORT || 3100);
const types = {
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (path === '/resume') {
      response.writeHead(308, { location: '/about' }).end();
      return;
    }
    const file = resolve(root, '.' + (path === '/' ? '/index.html' : extname(path) ? path : path.replace(/\/$/, '') + '.html'));
    if (!file.startsWith(root + sep) || !Object.hasOwn(types, extname(file))) {
      response.writeHead(404).end();
      return;
    }
    const contents = await readFile(file);
    response.writeHead(200, { 'content-type': types[extname(file)] }).end(request.method === 'HEAD' ? undefined : contents);
  } catch (error) {
    if (error.code === 'ENOENT') {
      const fallback = await readFile(resolve(root, '404.html')).catch(() => 'Page not found. Run npm run build first.');
      response.writeHead(404, { 'content-type': types['.html'] }).end(fallback);
      return;
    }
    response.writeHead(400).end('Invalid request');
  }
}).listen(port, '127.0.0.1', () => console.log(`Preview at http://localhost:${port}`));
