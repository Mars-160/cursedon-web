// Fragmentos del Grimorio · Une el código de la página en un solo archivo: node tools/build.mjs
// Lee la lista de scripts de js/boot.js (APP_SCRIPTS), los pega en orden en js/app.js y avisa si el resultado no se puede leer.
// La página carga js/app.js (una sola descarga). Con ?dev=1 en la dirección carga los archivos sueltos, para trabajar en el código.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import vm from 'node:vm';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const boot = await readFile(resolve(ROOT, 'js/boot.js'), 'utf8');
const list = [...boot.match(/const APP_SCRIPTS = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
let out = '// Fragmentos del Grimorio · código de la página en un solo archivo (creado por Mars).\n// No se edita a mano: sale de js/app/*.js con «node tools/build.mjs».\n';
for (const f of list) out += `\n// ===== ${f} =====\n` + (await readFile(resolve(ROOT, f), 'utf8')).trimEnd() + '\n';
new vm.Script(out, { filename: 'js/app.js' }); // falla aquí si hay un error de sintaxis o un nombre declarado dos veces
await writeFile(resolve(ROOT, 'js/app.js'), out);
console.log(`✓ js/app.js: ${list.length} archivos, ${(out.length / 1024).toFixed(1)} KB`);
