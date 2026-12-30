// Fragmentos del Grimorio · Lista de tarjetas para dibujar (la usa tools/arte/tarjetas.py).
// Uso: node tools/arte/lista.mjs > /tmp/tarjetas.json
// Saca de tools/fichas.mjs el nombre, la etiqueta, los números, la pasiva y el ícono de cada objeto y bestia,
// y la lista de jefes (sus imágenes ya existen en img/og/jefes/; aquí solo se recortan en cuadrado).
import { cargarFichas } from '../fichas.mjs';
const F = await cargarFichas(process.cwd());
const fila = fi => ({
  tipo: fi.tipo, slug: fi.slug, n: fi.n, etiqueta: fi.etiqueta, datos: fi.datos,
  pasiva: fi.pasiva ? (fi.pasiva.name || fi.pasiva.lab) : '',
  extra: fi.tipo === 'objeto' ? (fi.sueltan.length ? 'Lo sueltan: ' + fi.sueltan.map(x => x[0]).join(', ') : fi.src ? 'Se consigue: ' + fi.src : '')
    : fi.tipo === 'bestia' ? (fi.suelta.length ? 'Suelta: ' + fi.suelta.map(x => x[0]).join(', ') : '') : '',
  arte: fi.arte,
});
process.stdout.write(JSON.stringify({
  objetos: F.objetos.map(fila), bestias: F.bestias.map(fila), jefes: F.jefes.map(fi => ({ slug: fi.slug, n: fi.n, acento: fi.arte.acento })),
  cuentas: { objetos: F.objetos.length, jefes: F.jefes.length, bestias: F.bestias.length },
}));
