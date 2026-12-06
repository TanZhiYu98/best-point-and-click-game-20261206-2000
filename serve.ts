import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('./game/', import.meta.url);
const rootPath = fileURLToPath(root);
const types = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
]);
const port = Number(process.env.PORT ?? 8080);

createServer(async (request, response) => {
  try {
    const route = new URL(request.url ?? '/', 'http://localhost').pathname;
    const path = fileURLToPath(new URL(route === '/' ? 'index.html' : `.${route}`, root));
    const type = types.get(extname(path));
    if (!path.startsWith(rootPath.endsWith(sep) ? rootPath : rootPath + sep) || !type) {
      response.writeHead(404).end();
      return;
    }
    const body = await readFile(path);
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' }).end(body);
  } catch {
    response.writeHead(404).end();
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Fogbell Landing is running at http://127.0.0.1:${port}/`);
});
