// Fragmentos del Grimorio · Publica en Discord cada versión nueva de la página (desde la 1.9).
// Lo corre el flujo «Avisar en Discord de cada versión nueva» de GitHub Actions cuando cambia data/meta.json.
// Solo publica si cambió site.version (los cambios del panel que no suben la versión no avisan).
// Espera a que Cloudflare termine de publicar (lee https://grimorix.org/data/meta.json) y manda al webhook
// guardado en los secretos del repositorio (DISCORD_WEBHOOK_URL) una tarjeta con las novedades de CHANGELOG.md.
// El secreto puede tener varias direcciones, una por línea (por ejemplo tu servidor y el del clan): avisa en todas.
// La URL del webhook NUNCA va en un archivo ni en el chat: con ella cualquiera puede escribir en ese canal.
//
//   node tools/discord-aviso.mjs --evento push      (lo que hace el flujo al subir cambios)
//   node tools/discord-aviso.mjs --evento manual    (botón «Run workflow»: avisa la versión actual)
//   node tools/discord-aviso.mjs --evento manual --version 1.9.0   (o VERSION_AVISO=1.9.0: avisa esa versión)
//   node tools/discord-aviso.mjs --mostrar          (solo imprime el mensaje, sin enviar)
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const EVENTO = arg('--evento', 'manual'), MOSTRAR = process.argv.includes('--mostrar');
const META = JSON.parse(await readFile(new URL('../data/meta.json', import.meta.url), 'utf8'));
const SITE = String(META.site.url || 'https://grimorix.org/').replace(/\/?$/, '/');
// Versión a anunciar: la de data/meta.json, o la que se elija al lanzar el flujo a mano (VERSION_AVISO, ej. 1.9.0).
const ELEGIDA = EVENTO === 'push' ? '' : String(process.env.VERSION_AVISO || arg('--version', '') || '').trim();
if (ELEGIDA && !/^\d+\.\d+\.\d+$/.test(ELEGIDA)) { console.error(`✗ «${ELEGIDA.slice(0, 20)}» no es una versión (ejemplo: 1.9.0).`); process.exit(1); }
const VERSION = ELEGIDA || String(META.site.version || '').trim();
const md = s => String(s ?? '').replace(/([*_~`|\\])/g, '\\$1');
const corta = (s, n) => { s = String(s).replace(/\s+/g, ' ').trim(); return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…'; };

function versionAnterior() {
  try { return JSON.parse(execFileSync('git', ['show', 'HEAD~1:data/meta.json'], { encoding: 'utf8' })).site.version; } catch (e) { return null; }
}

const TECNICOS = /^(Para mantener|Archivos|Código|Pruebas|Repositorio)/i;
// La entrada de CHANGELOG.md de esta versión: «## 1.9.0 · título (fecha)», un párrafo para jugadores y la lista.
export function novedades(changelog, version) {
  const lineas = changelog.split('\n');
  const ini = lineas.findIndex(l => l.startsWith('## ') && l.slice(3).trim().split(/[\s·]/)[0] === version);
  if (ini < 0) return null;
  let fin = lineas.findIndex((l, i) => i > ini && l.startsWith('## '));
  if (fin < 0) fin = lineas.length;
  let titulo = lineas[ini].slice(3).replace(version, '').replace(/^\s*·\s*/, '').replace(/\s*\([^)]*\)\s*$/, '').trim();
  titulo = titulo.charAt(0).toUpperCase() + titulo.slice(1);
  const cuerpo = lineas.slice(ini + 1, fin);
  const parrafo = [], puntos = [];
  for (const l of cuerpo) {
    if (/^\s*-\s+/.test(l)) {
      const t = l.replace(/^\s*-\s+/, '').replace(/`([^`]+)`/g, '$1');
      const m = t.match(/^\*\*([^*]+?)\*\*:?\s*(.*)$/);
      if (m && TECNICOS.test(m[1])) continue; // puntos para quien mantiene la página: no van al aviso
      puntos.push(m ? `- **${m[1].replace(/:$/, '')}:** ${corta(m[2].split(/(?<=\.)\s/)[0], 180)}` : `- ${corta(t, 200)}`);
    } else if (l.trim() && !puntos.length) parrafo.push(l.trim());
  }
  return { titulo, resumen: parrafo.join(' '), puntos };
}

function tarjeta(n) {
  const fecha = META.site.dataDate ? String(META.site.dataDate).split('-').reverse().join('-') : '';
  const instalar = META.discord && META.discord.clientId ? `https://discord.com/oauth2/authorize?client_id=${META.discord.clientId}` : '';
  let puntos = n.puntos.slice(0, 8).join('\n');
  if (puntos.length > 2400) puntos = corta(puntos, 2400);
  return {
    type: 17, accent_color: 0xdcb35c, components: [
      { type: 12, items: [{ media: { url: `${SITE}img/og.jpg?v=${encodeURIComponent(VERSION)}` }, description: 'Fragmentos del Grimorio, guía no oficial de Cursedon' }] },
      { type: 10, content: `## Fragmentos del Grimorio ${md(VERSION)}\n-# ${md(n.titulo || 'Versión nueva')}${fecha ? ` · datos al ${fecha}` : ''}${n.resumen ? `\n${corta(n.resumen, 700)}` : ''}` },
      ...(puntos ? [{ type: 10, content: puntos }] : []),
      { type: 14, divider: true, spacing: 1 },
      { type: 1, components: [{ type: 2, style: 5, label: 'Abrir el Grimorio', url: SITE }, ...(instalar ? [{ type: 2, style: 5, label: 'Añadir la app a Discord', url: instalar }] : [])] },
    ],
  };
}

// Respaldo con un embed clásico, por si un webhook no acepta componentes.
function embedClasico(n) {
  return {
    title: `Fragmentos del Grimorio ${VERSION}`, url: SITE, color: 0xdcb35c,
    description: corta([n.titulo, n.resumen, n.puntos.slice(0, 8).join('\n')].filter(Boolean).join('\n\n'), 3900),
    image: { url: `${SITE}img/og.jpg?v=${encodeURIComponent(VERSION)}` }, footer: { text: 'Guía no oficial de Cursedon, por Mars · grimorix.org' },
  };
}

async function esperarPublicacion() {
  for (let i = 0; i < 36; i++) { // hasta 12 minutos
    try {
      const r = await fetch(`${SITE}data/meta.json?aviso=${Date.now()}`, { headers: { 'cache-control': 'no-cache' } });
      if (r.ok && String((await r.json()).site.version) === VERSION) { console.log(`✓ grimorix.org ya sirve la ${VERSION}`); return true; }
    } catch (e) { /* reintenta */ }
    await new Promise(r => setTimeout(r, 20000));
  }
  console.log(`· grimorix.org todavía no muestra la ${VERSION} después de 12 minutos: aviso igual.`);
  return false;
}

async function main() {
  if (EVENTO === 'push') {
    const antes = versionAnterior();
    if (antes === VERSION) { console.log(`· La versión sigue en ${VERSION}: no hay nada que avisar.`); return; }
    console.log(`Versión nueva: ${antes || '¿?'} → ${VERSION}`);
  }
  const n = novedades(await readFile(new URL('../CHANGELOG.md', import.meta.url), 'utf8'), VERSION);
  if (!n && ELEGIDA) { console.error(`✗ CHANGELOG.md no tiene la versión ${VERSION}.`); process.exit(1); }
  if (!n) console.log(`· CHANGELOG.md no tiene la ${VERSION}: aviso sin novedades.`);
  const nov = n || { titulo: '', resumen: '', puntos: [] };
  const mensaje = { username: 'Fragmentos del Grimorio', avatar_url: `${SITE}icons/icon-512.png`, flags: 1 << 15, components: [tarjeta(nov)], allowed_mentions: { parse: [] } };
  if (MOSTRAR) { console.log(JSON.stringify(mensaje, null, 2)); return; }
  const urls = String(process.env.DISCORD_WEBHOOK_URL || '').split(/[\s,]+/).filter(Boolean);
  if (!urls.length) { console.log('· No hay DISCORD_WEBHOOK_URL en los secretos del repositorio: no aviso. Pasos en docs/DISCORD.md.'); return; }
  const WEBHOOK = /^https:\/\/(?:ptb\.|canary\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/;
  urls.forEach((u, i) => { if (!WEBHOOK.test(u)) throw new Error(`La dirección ${i + 1} de DISCORD_WEBHOOK_URL no parece la de un webhook de Discord.`); });
  if (EVENTO === 'push') await esperarPublicacion();
  let fallos = 0;
  for (const [i, url] of urls.entries()) {
    const canal = urls.length > 1 ? ` (canal ${i + 1} de ${urls.length})` : ''; // nunca se imprime la dirección: es secreta
    let r = await fetch(url + '?wait=true&with_components=true', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(mensaje) });
    if (r.status === 400) {
      console.log(`· Discord no aceptó la tarjeta con componentes${canal} (${await r.text()}); mando el formato clásico.`);
      r = await fetch(url + '?wait=true', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: mensaje.username, avatar_url: mensaje.avatar_url, embeds: [embedClasico(nov)], allowed_mentions: { parse: [] } }) });
    }
    if (r.ok) console.log(`✓ Aviso de la ${VERSION} publicado${canal}.`);
    else { fallos++; console.error(`✗ Discord respondió ${r.status}${canal}: ${await r.text()}`); }
  }
  if (fallos) throw new Error(`${fallos} de ${urls.length} avisos no se publicaron (¿borraron ese webhook?).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch(e => { console.error('✗ ' + e.message); process.exit(1); });
