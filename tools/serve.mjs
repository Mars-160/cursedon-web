// Fragmentos del Grimorio · Servidor local sin dependencias: node tools/serve.mjs [puerto] [--dist]
// Sirve la carpeta del proyecto en http://localhost:5173 (los navegadores no dejan leer data/*.json abriendo el archivo directo).
// Con --dist sirve dist/ (antes: node tools/dist.mjs) como lo hace Cloudflare Pages: quita el .html de las direcciones
// (/admin.html pasa a /admin) y no muestra _headers. En los dos modos aplica las cabeceras de _headers, para probarlas aquí.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const DIST = args.includes('--dist');
const PROJECT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const ROOT = DIST ? join(PROJECT, 'dist') : PROJECT;
const PORT = Number(args.find(a => /^\d+$/.test(a)) || process.env.PORT || 5173);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.xml': 'application/xml; charset=utf-8' };

if (DIST && !existsSync(ROOT)) { console.error('No existe dist/. Primero ejecuta: node tools/dist.mjs'); process.exit(1); }

// _headers: bloques «ruta» + líneas con sangría «Nombre: valor» (o «! Nombre» para quitar una cabecera).
// Las reglas con dirección completa (https://…) son para *.pages.dev y aquí no se aplican.
const RULES = [];
for (const raw of (await readFile(join(ROOT, '_headers'), 'utf8').catch(() => '')).split(/\r?\n/)) {
  const line = raw.trim();
  if (!line || line.startsWith('#')) continue;
  if (!/^\s/.test(raw)) { RULES.push({ re: /^https?:/.test(line) ? null : new RegExp('^' + line.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/:\w+/g, '[^/]+') + '$'), set: [] }); continue; }
  const rule = RULES[RULES.length - 1];
  if (!rule) continue;
  if (line.startsWith('!')) rule.set.push([null, line.slice(1).trim().toLowerCase()]);
  else { const i = line.indexOf(':'); rule.set.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]); }
}
const headersFor = path => {
  const out = {};
  for (const r of RULES) if (r.re && r.re.test(path)) for (const [k, v] of r.set) {
    if (k === null) { for (const key of Object.keys(out)) if (key.toLowerCase() === v) delete out[key]; continue; }
    out[k] = out[k] ? out[k] + ', ' + v : v;
  }
  return out;
};
const isFile = async f => { const s = await stat(f).catch(() => null); return !!(s && s.isFile()); };

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    let path = decodeURIComponent(url.pathname);
    if (DIST && path.endsWith('.html')) { // como Cloudflare: /admin.html → /admin y /index.html → /
      const to = path.endsWith('/index.html') ? path.slice(0, -'index.html'.length) : path.slice(0, -'.html'.length);
      res.writeHead(308, { Location: to + url.search }).end(); return;
    }
    let file = normalize(join(ROOT, path.endsWith('/') ? path + 'index.html' : path));
    if (file !== ROOT && !file.startsWith(ROOT + sep)) { res.writeHead(403).end('Prohibido'); return; }
    if (DIST && !(await isFile(file)) && !extname(file) && await isFile(file + '.html')) file += '.html';
    if (DIST && !path.endsWith('/') && !(await isFile(file)) && await isFile(join(file, 'index.html'))) { // como Cloudflare: /objetos/x → /objetos/x/
      res.writeHead(308, { Location: path + '/' + url.search }).end(); return;
    }
    if (!(await isFile(file)) || (DIST && file === join(ROOT, '_headers'))) {
      res.writeHead(404, { 'Content-Type': TYPES['.html'], ...headersFor(path) }).end(await readFile(join(ROOT, '404.html')).catch(() => 'No encontrado'));
      return;
    }
    res.writeHead(200, { 'Content-Type': TYPES[extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache', ...headersFor(path) });
    res.end(await readFile(file));
  } catch (e) {
    res.writeHead(500).end('Error del servidor');
  }
}).listen(PORT, () => {
  console.log(`Fragmentos del Grimorio listo en http://localhost:${PORT}${DIST ? ' (dist/, como Cloudflare)' : ''}  · panel de admin: http://localhost:${PORT}/admin${DIST ? '' : '.html'}`);
});
