// Cursedon · Revisa los datos antes de publicar: node tools/validate-data.mjs
// Sale con error si algún archivo de data/ está roto (lo usa también GitHub Actions).
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { check } = require('../js/lib/validate-data.js');
const FILES = ['meta', 'patch', 'market', 'dailies', 'mobs', 'route', 'items', 'loot', 'forge'];
const dir = fileURLToPath(new URL('../data/', import.meta.url));

const all = {};
let broken = 0;
for (const f of FILES) {
  try { all[f] = JSON.parse(await readFile(dir + f + '.json', 'utf8')); }
  catch (e) { console.error(`✕ data/${f}.json no se pudo leer: ${e.message}`); broken++; }
}
if (broken) process.exit(1);
const issues = check(all);
for (const x of issues) console[x.level === 'error' ? 'error' : 'warn'](`${x.level === 'error' ? '✕' : '!'} data/${x.file}.json: ${x.msg}`);
const errors = issues.filter(x => x.level === 'error').length;
console.log(errors ? `\n${errors} error(es). Corrígelos antes de publicar.` : `✓ Datos correctos (${FILES.length} archivos${issues.length ? `, ${issues.length} aviso(s)` : ''}).`);
process.exit(errors ? 1 : 0);
