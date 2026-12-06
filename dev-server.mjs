import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

// Explicit public-file list; source control, rules, and local files stay private.
const publicFiles = new Map([
  ['/', ['index.html', 'text/html']], ['/index.html', ['index.html', 'text/html']],
  ...['app.js', 'game-core.js', 'firebase-config.js', 'questions.js', 'vendor/qrcode.js'].map(file => ['/' + file, [file, 'text/javascript']]),
  ['/styles.css', ['styles.css', 'text/css']]
]);
const args = process.argv.slice(2);
let host = '127.0.0.1';
let built = false;
let port = 4173;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--built') built = true;
  else if (args[i] === '--host' && args[i + 1]) host = args[++i];
  else if (args[i] === '--port' && args[i + 1]) port = Number(args[++i]);
  else {
    console.error('Usage: npm start -- [--built] [--host ADDRESS] [--port PORT]');
    process.exit(1);
  }
}
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('Choose a port between 1 and 65535.');
  process.exit(1);
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end('Method not allowed');
    return;
  }

  let pathname;
  try {
    pathname = new URL(request.url, 'http://localhost').pathname;
  } catch {
    response.writeHead(400);
    response.end('Invalid request');
    return;
  }
  if (pathname === '/favicon.ico') {
    response.writeHead(204);
    response.end();
    return;
  }
  if (!publicFiles.has(pathname)) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }

  try {
    const [file, contentType] = publicFiles.get(pathname);
    const content = await readFile(new URL((built ? './dist/' : './') + file, import.meta.url));
    response.writeHead(200, {
      'Content-Type': contentType + '; charset=utf-8',
      'Content-Length': content.length,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch (error) {
    console.error('Could not read game asset:', error.message);
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Could not load the game. Check the terminal for details.');
  }
});

server.on('error', error => {
  console.error(error.code === 'EADDRINUSE'
    ? `Port ${port} is in use. Try npm start -- --port ${port === 65535 ? 4173 : port + 1}`
    : `Could not start the game: ${error.message}`);
  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log(`Imposter game: http://${host === '0.0.0.0' ? 'localhost' : host}:${port}/`);
  if (host === '0.0.0.0') console.log('For another device, use this computer\'s local IP address in the URL.');
  console.log('Keep this terminal open. Press Ctrl+C to stop.');
});
