// Fragmentos del Grimorio · Carga en Node el mismo modelo de datos que usa la página.
// Ejecuta js/app/01-utilidades.js y js/app/02-datos-del-juego.js con los data/*.json, más la lista de jefes de
// js/app/30-jefes.js, sin navegador. Así las páginas que genera tools/paginas.mjs dicen lo mismo que la app.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import vm from 'node:vm';

const DATA_FILES = ['meta', 'patch', 'market', 'dailies', 'mobs', 'route', 'items', 'loot', 'forge'];

export async function cargarModelo(root) {
  const DATA = {};
  for (const k of DATA_FILES) DATA[k] = JSON.parse(await readFile(join(root, 'data', k + '.json'), 'utf8'));
  const util = await readFile(join(root, 'js/app/01-utilidades.js'), 'utf8');
  const datos = await readFile(join(root, 'js/app/02-datos-del-juego.js'), 'utf8');
  const jefes = await readFile(join(root, 'js/app/30-jefes.js'), 'utf8');
  // La lista de jefes es un arreglo de datos simples: de «const BOSSES=[» a la primera línea «];».
  const ini = jefes.indexOf('const BOSSES=[');
  const fin = jefes.indexOf('\n];', ini);
  if (ini < 0 || fin < 0) throw new Error('No encontré la lista BOSSES en js/app/30-jefes.js.');
  const bosses = jefes.slice(ini, fin + 3);
  const sandbox = {
    DATA,
    console,
    document: { querySelector: () => null, querySelectorAll: () => [] },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  };
  vm.createContext(sandbox);
  const salida = `;({ ALL, M, MOBS, OTH, MDROP, MOBPAGE, MOB_LIST, MOB_SLUG, BOSSES, SITE_URL, slugOf, urlItem, urlBoss, urlMob,
    pasOf, atxt, findItem, f, norm, RN, AF, itemIcon, MOBI, MOBX, MAT })`;
  return vm.runInContext(`${util}\n${datos}\n${bosses}\n${salida}`, sandbox, { filename: 'modelo.js' });
}
