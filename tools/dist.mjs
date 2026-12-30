// Fragmentos del Grimorio · Prepara la carpeta dist/ que publica Cloudflare Pages: node tools/dist.mjs
// 1. Revisa los datos (tools/validate-data.mjs): si hay un error, se detiene y Cloudflare deja la versión anterior.
// 2. Une el código en js/app.js (tools/build.mjs).
// 3. Copia a dist/ solo los archivos de la página. Quedan fuera docs/, tools/, README, CHANGELOG, .github/ y redirect/.
// 4. Genera una página con dirección propia por objeto, jefe y bestia, sus índices y el sitemap.xml (tools/paginas.mjs).
// En Cloudflare: comando de compilación «node tools/dist.mjs», carpeta de salida «dist».
// --base /carpeta/ : si la página no vive en la raíz del dominio (la copia de GitHub Pages usa --base /cursedon-web/).
import { execFileSync } from 'node:child_process';
import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generarPaginas } from './paginas.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT = join(ROOT, 'dist');
const FILES = ['index.html', '404.html', 'admin.html', 'favicon.svg', 'favicon.ico', 'manifest.webmanifest', 'robots.txt', 'sitemap.xml', 'sw.js', '_headers', '_redirects'];
const DIRS = ['assets', 'auth', 'css', 'data', 'icons', 'img', 'js'];
const argBase = process.argv.indexOf('--base'), BASE = argBase > 0 ? ('/' + process.argv[argBase + 1] + '/').replace(/\/+/g, '/') : '/';
const MAX_FILE = 25 * 1024 * 1024, MAX_COUNT = 20000; // límites del plan gratis de Cloudflare Pages

for (const tool of ['validate-data.mjs', 'build.mjs']) execFileSync(process.execPath, [join(ROOT, 'tools', tool)], { stdio: 'inherit', cwd: ROOT });

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT);
const skipDot = src => !src.slice(ROOT.length).split(/[\\/]/).some(p => p.startsWith('.'));
for (const f of FILES) if (existsSync(join(ROOT, f))) await cp(join(ROOT, f), join(OUT, f));
for (const d of DIRS) await cp(join(ROOT, d), join(OUT, d), { recursive: true, filter: skipDot });

// La página de error se sirve en cualquier dirección (por ejemplo /algo/que/no/existe): sus enlaces parten de la raíz.
const nf = join(OUT, '404.html');
await writeFile(nf, (await readFile(nf, 'utf8')).replaceAll('href="./"', `href="${BASE}"`).replaceAll('href="favicon.svg"', `href="${BASE}favicon.svg"`).replaceAll('href="favicon.ico"', `href="${BASE}favicon.ico"`).replaceAll('url(assets/', `url(${BASE}assets/`));

// Páginas propias (/objetos/…, /jefes/…, /bestiario/…): solo donde la página vive en la raíz del dominio.
const pags = BASE === '/' ? await generarPaginas(ROOT, OUT) : null;
if (pags) {
  console.log(`✓ Páginas propias: ${pags.objetos} objetos, ${pags.jefes} jefes, ${pags.bestias} bestias y 3 índices (sitemap con ${pags.total} direcciones)`);
  console.log(pags.embeds ? `✓ Tarjetas de Discord al pegar enlaces: ${pags.tarjetas}${pags.sinTarjeta.length ? ` (sin tarjeta por tamaño: ${pags.sinTarjeta.length})` : ''}` : '· Tarjetas de Discord apagadas en data/meta.json (discord.embeds: false)');
  console.log(`✓ Bot de Discord: ${pags.fichasBot} fichas en dist/bot/`);
}

let count = 0, bytes = 0;
const walk = async dir => {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { await walk(p); continue; }
    const s = (await stat(p)).size; count++; bytes += s;
    if (s > MAX_FILE) throw new Error(`${relative(OUT, p)} pesa más de 25 MiB: Cloudflare Pages no lo acepta.`);
  }
};
await walk(OUT);
if (count > MAX_COUNT) throw new Error(`dist/ tiene ${count} archivos: el plan gratis acepta hasta ${MAX_COUNT}.`);
console.log(`✓ dist/: ${count} archivos, ${(bytes / 1024 / 1024).toFixed(2)} MB, lista para publicar${BASE === '/' ? '' : ' en ' + BASE}`);
