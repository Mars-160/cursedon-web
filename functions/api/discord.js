// Fragmentos del Grimorio · Bot de Discord por interacciones HTTP (desde la 1.9).
// Cloudflare Pages ejecuta este archivo en https://grimorix.org/api/discord (Pages Functions, plan gratis).
// Discord manda aquí cada comando (/objeto, /jefe, /bestia, /buscar, /grimorio, /parche) y cada letra del
// autocompletado. No hay servidor encendido ni token: solo se comprueba la firma de Discord con la CLAVE PÚBLICA
// de la app (pública, en data/meta.json → discord.publicKey, o en la variable DISCORD_PUBLIC_KEY de Cloudflare).
// Las respuestas son las fichas que genera tools/discord-tarjetas.mjs al publicar (dist/bot/…), así que el bot
// dice siempre lo mismo que la página. Referencia: https://docs.discord.com/developers/interactions/receiving-and-responding

const IS_COMPONENTS_V2 = 1 << 15, EPHEMERAL = 1 << 6;
const TIPO_DE = { objeto: 'objeto', jefe: 'jefe', bestia: 'bestia' };

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const hexBytes = h => new Uint8Array((h.match(/.{2}/g) || []).map(b => parseInt(b, 16)));

// Archivos estáticos del propio sitio (los mismos que publica Cloudflare), con una caché corta por proceso.
const cache = new Map();
async function estatico(env, request, ruta, seg = 60) {
  const hit = cache.get(ruta);
  if (hit && Date.now() - hit.t < seg * 1000) return hit.v;
  const res = await env.ASSETS.fetch(new URL(ruta, request.url));
  if (!res.ok) return null;
  const v = await res.json();
  cache.set(ruta, { t: Date.now(), v });
  return v;
}

async function clavePublica(env, request) {
  if (env.DISCORD_PUBLIC_KEY) return String(env.DISCORD_PUBLIC_KEY).trim();
  const meta = await estatico(env, request, '/data/meta.json', 300);
  return meta && meta.discord && meta.discord.publicKey ? String(meta.discord.publicKey).trim() : '';
}

// Firma Ed25519 de Discord: cabeceras X-Signature-Ed25519 y X-Signature-Timestamp sobre «timestamp + cuerpo».
async function firmaValida(request, cuerpo, clave) {
  const firma = request.headers.get('x-signature-ed25519'), hora = request.headers.get('x-signature-timestamp');
  if (!firma || !hora || !/^[0-9a-f]{64}$/i.test(clave) || !/^[0-9a-f]{128}$/i.test(firma)) return false;
  const datos = new TextEncoder().encode(hora + cuerpo);
  for (const alg of [{ name: 'Ed25519' }, { name: 'NODE-ED25519', namedCurve: 'NODE-ED25519' }]) {
    try {
      const k = await crypto.subtle.importKey('raw', hexBytes(clave), alg, false, ['verify']);
      return await crypto.subtle.verify(alg.name === 'Ed25519' ? 'Ed25519' : alg, k, hexBytes(firma), datos);
    } catch (e) { /* prueba el nombre viejo del algoritmo */ }
  }
  return false;
}

// Búsqueda: todas las palabras deben estar; primero el nombre exacto, luego lo que empieza igual.
function buscar(indice, q, tipo) {
  const t = norm(q), pal = t.split(' ').filter(Boolean);
  const lista = indice.fichas.filter(f => !tipo || f[1] === tipo);
  if (!pal.length) return lista.slice(0, 25);
  const res = [];
  for (const f of lista) {
    const n = norm(f[2]), b = f[4] || n;
    if (!pal.every(p => b.includes(p))) continue;
    const s = n === t ? 0 : n.startsWith(t) ? 1 : n.split(' ').some(w => w.startsWith(pal[0])) ? 2 : 3;
    res.push([s, n.length, f]);
  }
  return res.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
}

const opcion = (data, nombre) => ((data.options || []).find(o => o.name === nombre) || {}).value;
const mensaje = (c, privado) => json({ type: 4, data: { flags: IS_COMPONENTS_V2 | (privado ? EPHEMERAL : 0), components: [c], allowed_mentions: { parse: [] } } });
const aviso = txt => mensaje({ type: 17, accent_color: 0xdcb35c, components: [{ type: 10, content: txt }] }, true);

async function comando(data, env, request) {
  const privado = opcion(data, 'privado') === true;
  if (data.name === 'grimorio' || data.name === 'parche') {
    const f = await estatico(env, request, `/bot/${data.name === 'grimorio' ? 'portada' : 'parche'}.json`);
    return f ? mensaje(f.c, privado) : aviso('El Grimorio no responde ahora mismo. Prueba en un rato o entra a https://grimorix.org');
  }
  const indice = await estatico(env, request, '/bot/indice.json');
  if (!indice) return aviso('El Grimorio no responde ahora mismo. Prueba en un rato o entra a https://grimorix.org');
  const tipo = TIPO_DE[data.name] || null, q = String(opcion(data, data.name === 'buscar' ? 'texto' : 'nombre') || '');
  // Si eligió de la lista, el valor es la clave exacta (objeto/hacha-del-heraldo); si escribió a mano, se busca.
  let f = indice.fichas.find(x => x[0] === q && (!tipo || x[1] === tipo));
  if (!f) f = buscar(indice, q, tipo)[0];
  if (!f) return aviso(`No encontré «${q.slice(0, 80)}» en el Grimorio. Prueba con \`/buscar\` o mira la lista en ${indice.sitio}`);
  const ficha = await estatico(env, request, `/bot/f/${f[0]}.json`);
  return ficha ? mensaje(ficha.c, privado) : aviso('No pude abrir esa ficha. Prueba en un rato.');
}

async function autocompletar(data, env, request) {
  const indice = await estatico(env, request, '/bot/indice.json');
  const foco = (data.options || []).find(o => o.focused) || {};
  const tipo = TIPO_DE[data.name] || null;
  const choices = indice ? buscar(indice, foco.value || '', tipo).slice(0, 25).map(f => ({ name: `${f[2]} · ${f[3]}`.slice(0, 100), value: f[0].slice(0, 100) })) : [];
  return json({ type: 8, data: { choices } });
}

export async function onRequestPost({ request, env }) {
  const cuerpo = await request.text();
  const clave = await clavePublica(env, request);
  if (!clave) return new Response('Falta la clave pública de Discord (data/meta.json → discord.publicKey).', { status: 500 });
  if (!(await firmaValida(request, cuerpo, clave))) return new Response('Firma no válida.', { status: 401 });
  let i;
  try { i = JSON.parse(cuerpo); } catch (e) { return new Response('Cuerpo no válido.', { status: 400 }); }
  if (i.type === 1) return json({ type: 1 }); // PING: Discord comprueba la dirección al guardarla en el portal
  if (i.type === 2) return comando(i.data || {}, env, request);
  if (i.type === 4) return autocompletar(i.data || {}, env, request);
  return aviso('Esa acción no la conozco todavía.');
}

export function onRequestGet() {
  return new Response('Fragmentos del Grimorio: aquí responde el bot de Discord (solo acepta los mensajes firmados de Discord).', { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
