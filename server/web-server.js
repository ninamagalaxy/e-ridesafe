const fs = require('fs');
const http = require('http');
const path = require('path');
const { toKeyErrorResponse } = require('./keygen');
const { answer, safeError } = require('./ai');
const ROOT = path.resolve(__dirname, '..');

function loadEnv() { const file = path.join(ROOT, '.env'); if (!fs.existsSync(file)) return; for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) { const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/); if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, ''); } }
function send(res, status, body, type = 'application/json; charset=utf-8') { res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' }); res.end(type.startsWith('application/json') ? JSON.stringify(body) : body); }
function contentType(file) { return { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png' }[path.extname(file)] || 'application/octet-stream'; }
loadEnv();
const server = http.createServer((req, res) => { if (req.method === 'GET' && req.url === '/health') return send(res, 200, { ok: true }); if (req.method === 'POST' && req.url === '/api/ask') { let raw = ''; req.on('data', (chunk) => { raw += chunk; if (raw.length > 12000) req.destroy(); }); return req.on('end', async () => { try { const message = JSON.parse(raw).message; if (typeof message !== 'string' || !message.trim()) return send(res, 400, { error: { message: 'Please enter a question.', fix: 'Send a non-empty message.' } }); return send(res, 200, { answer: await answer(message.trim()) }); } catch (error) { const body = error?.fix ? toKeyErrorResponse(error) : safeError(error); return send(res, 502, body); } }); } if (req.method !== 'GET') return send(res, 404, { error: { message: 'That route was not found.' } }); const requested = req.url.split('?')[0] === '/' ? '/index.html' : req.url.split('?')[0]; const file = path.resolve(ROOT, `.${requested}`); if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return send(res, 404, 'Not found', 'text/plain; charset=utf-8'); return send(res, 200, fs.readFileSync(file), contentType(file)); });
const port = Number(process.env.ERIDESAFE_PORT || 3000); server.listen(port, '127.0.0.1', () => console.log(`E-RideSafe is running at http://127.0.0.1:${port}`));
