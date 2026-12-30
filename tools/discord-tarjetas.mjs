// Fragmentos del Grimorio · Tarjetas de Discord hechas con componentes (desde la 1.9).
// Dos usos, con el mismo dibujo:
//   1) Tarjeta al pegar un enlace: <script id="discord:component-embed" type="application/json"> en cada página.
//      Discord la lee sin ejecutar nada (no es un script; la política de contenido no la bloquea). Máximo 3.000 bytes.
//      Si falla, Discord usa la vista previa de siempre (og:title, og:description, og:image).
//   2) Respuestas del bot (functions/api/discord.js): bot/f/<tipo>/<slug>.json, bot/portada.json y bot/parche.json,
//      más bot/indice.json para el autocompletado. Mensajes con IS_COMPONENTS_V2: hasta 40 componentes y 4.000 caracteres.
// Referencia: https://docs.discord.com/developers/link-previews/component-embeds y /components/reference.
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { corta } from './fichas.mjs';

const ORO = 0xdcb35c;
// Color del borde: número entre 0 y 0xFFFFFF. Acepta '#d6a640' o un número ya hecho (antes un número se leía como
// texto hexadecimal y salía fuera de rango: Discord rechazaba /grimorio, /parche y las tarjetas de portada e índices).
const color = h => { const n = typeof h === 'number' ? h : parseInt(String(h || '').replace('#', ''), 16); return Number.isInteger(n) && n >= 0 && n <= 0xffffff ? n : ORO; };
const md = s => String(s ?? '').replace(/([*_~`|\\])/g, '\\$1'); // texto tal cual dentro del markdown de Discord
const texto = content => ({ type: 10, content });
const sep = () => ({ type: 14, divider: true, spacing: 1 });
const boton = (label, url) => ({ type: 2, style: 5, label: label.slice(0, 80), url });
const fila = (...b) => ({ type: 1, components: b.filter(Boolean).slice(0, 5) });
const galeria = (url, alt) => ({ type: 12, items: [{ media: { url }, description: String(alt).slice(0, 1024) }] });
const seccion = (contenidos, imagen, alt) => ({ type: 9, components: contenidos.slice(0, 3).map(texto), accessory: { type: 11, media: { url: imagen }, description: String(alt).slice(0, 1024) } });
const cabecera = (n, sub) => `## ${md(n)}\n-# ${md(sub)}`;
const lineaDatos = datos => datos.map(([k, v]) => `**${md(k)}** ${md(v)}`).join(' · ');
const nombres = (lista, max = 4) => { const n = lista.map(x => md(x[0])); return n.length > max ? `${n.slice(0, max).join(', ')} y ${n.length - max} más` : n.join(', '); };
const enlaces = (lista, max = 8) => { const a = lista.slice(0, max).map(([n, u]) => u ? `[${md(n)}](${u})` : md(n)); return lista.length > max ? `${a.join(', ')} y ${lista.length - max} más` : a.join(', '); };
const lineaPasiva = (p, largo) => p ? `✦ **${md(p.lab)}${p.name ? ` «${md(p.name)}»` : ''}**${p.fx ? `: ${md(corta(p.fx, largo))}` : ''}` : '';
const contenedor = (acento, componentes) => ({ type: 17, accent_color: color(acento), components: componentes.filter(Boolean) });
const INDICE_TXT = { objeto: 'Todos los objetos', jefe: 'Todos los jefes', bestia: 'Todo el bestiario' };
const ABRIR_TXT = { objeto: 'Abrir en el Grimorio', jefe: 'Abrir su página', bestia: 'Abrir su ficha' };

export const bytes = o => Buffer.byteLength(JSON.stringify(o), 'utf8');
export const instalarUrl = META => { const id = META.discord && META.discord.clientId; return id ? `https://discord.com/oauth2/authorize?client_id=${id}` : ''; };

// Cuenta componentes y caracteres de texto (para comprobar los límites de Discord).
export function medir(c) {
  let n = 0, txt = 0, malos = 0;
  (function rec(x) {
    if (!x || typeof x !== 'object') return; if (Array.isArray(x)) return x.forEach(rec);
    if (typeof x.type === 'number') n++;
    if (x.type === 10) txt += x.content.length;
    if ('accent_color' in x && !(Number.isInteger(x.accent_color) && x.accent_color >= 0 && x.accent_color <= 0xffffff)) malos++;
    if (x.type === 2 && (x.style !== 5 || !/^https:\/\//.test(x.url || '') || !x.label || x.label.length > 80)) malos++;
    rec(x.components); rec(x.accessory);
  })(c);
  return { componentes: n, texto: txt, malos };
}

// ---------- Tarjeta al pegar un enlace (máx. 3.000 bytes) ----------
export function tarjetaEnlace(fi) {
  const acento = fi.tipo === 'objeto' ? (fi.arte.marco || fi.arte.acento) : fi.arte.acento;
  const intentos = [
    { lead: 220, pasiva: 200, extra: true },
    { lead: 140, pasiva: 120, extra: true },
    { lead: 0, pasiva: 90, extra: false },
  ];
  for (const o of intentos) {
    const lineas = [cabecera(fi.n, fi.etiqueta)];
    if (fi.datos.length) lineas.push(lineaDatos(fi.datos));
    if (fi.tipo === 'objeto') {
      if (fi.pasiva) lineas.push(lineaPasiva(fi.pasiva, o.pasiva));
      if (o.extra && fi.sueltan.length) lineas.push(`**Lo sueltan:** ${nombres(fi.sueltan)}`);
      else if (o.extra && fi.src) lineas.push(`**Se consigue:** ${md(corta(fi.src, 140))}`);
    } else if (fi.tipo === 'jefe') {
      if (o.lead) lineas.push(md(corta(fi.lead, o.lead)));
      if (o.extra && fi.botin.length) lineas.push(`**Botín:** ${nombres(fi.botin)}`);
    } else {
      if (o.extra && fi.suelta.length) lineas.push(`**Suelta:** ${nombres(fi.suelta)}`);
    }
    const c = contenedor(acento, [
      fi.og ? galeria(fi.og, `${fi.n}, ${fi.etiqueta.toLowerCase()}`) : null,
      texto(lineas.join('\n')),
      fila(boton(ABRIR_TXT[fi.tipo], fi.url), boton(INDICE_TXT[fi.tipo], fi.indice)),
    ]);
    if (bytes({ component: c }) <= 2900) return c;
  }
  return null; // no cabe: la página queda con la vista previa de siempre
}

// ---------- Respuesta del bot (más completa) ----------
export function tarjetaBot(fi) {
  const acento = fi.tipo === 'objeto' ? (fi.arte.marco || fi.arte.acento) : fi.arte.acento;
  const cab = cabecera(fi.n, fi.etiqueta), datos = fi.datos.length ? lineaDatos(fi.datos) : '';
  const miniatura = fi.ic && !(fi.tipo === 'jefe' && fi.og); // el jefe ya lleva su ilustración grande arriba
  const arriba = miniatura ? seccion([cab, datos].filter(Boolean), fi.ic, fi.n) : texto([cab, datos].filter(Boolean).join('\n'));
  const partes = [];
  if (fi.tipo === 'objeto') {
    const det = [];
    if (fi.pasiva) det.push(lineaPasiva(fi.pasiva, 600));
    if (fi.src) det.push(`**Se consigue:** ${md(fi.src)}`);
    if (fi.sueltan.length) det.push(`**Lo sueltan:** ${enlaces(fi.sueltan)}`);
    if (fi.usa) det.push(`**Se usa en:** ${md(corta(fi.usa, 400))}`);
    if (fi.nota) det.push(`-# ${md(corta(fi.nota, 300))}`);
    if (det.length) partes.push(texto(det.join('\n')));
    if (fi.lore) partes.push(texto(`> *${md(corta(fi.lore, 400))}*\n-# Texto del juego`));
  } else if (fi.tipo === 'jefe') {
    if (fi.og) partes.unshift(galeria(fi.og, `Ilustración de la guía: ${fi.n}`));
    partes.push(texto(md(fi.lead)));
    if (fi.botin.length) partes.push(texto(`**Botín:** ${fi.botin.slice(0, 8).map(([n, u, w]) => `${u ? `[${md(n)}](${u})` : md(n)}${w ? ` (${md(w)})` : ''}`).join(', ')}`));
    if (fi.tips.length) partes.push(texto(`**Consejos para vencerlo**\n${fi.tips.slice(0, 4).map(t => `- ${md(corta(t, 260))}`).join('\n')}`));
  } else {
    const det = [];
    if (fi.suelta.length) det.push(`**Suelta:** ${enlaces(fi.suelta)}`);
    const re = fi.filas.find(x => x.k === 'Reaparece');
    if (re && re.v) det.push(`**Reaparece:** ${md(re.v)}`);
    if (fi.nota) det.push(`-# ${md(corta(fi.nota, 300))}`);
    if (det.length) partes.push(texto(det.join('\n')));
  }
  const galeriaArriba = partes[0] && partes[0].type === 12 ? partes.shift() : null;
  return contenedor(acento, [galeriaArriba, arriba, ...partes, sep(), fila(boton(ABRIR_TXT[fi.tipo], fi.url), boton(INDICE_TXT[fi.tipo], fi.indice))]);
}

// ---------- Portada, índices y parche ----------
export function tarjetaPortada(ctx) {
  const { SITE_URL, META, cuentas, instalar } = ctx;
  const cli = META.client ? `${META.client.platform || 'PC'} ${META.client.version}` : '';
  return contenedor(ORO, [
    galeria(SITE_URL + 'img/og.jpg', 'Fragmentos del Grimorio, guía no oficial de Cursedon'),
    texto(`${cabecera('Fragmentos del Grimorio', 'Guía no oficial de Cursedon, por Mars')}\nObjetos, jefes, bestiario, botín, forja y builds del RPG de acción y fantasía oscura: **${cuentas.objetos}** objetos, **${cuentas.jefes}** jefes y **${cuentas.bestias}** bestias${cli ? `, con los datos del cliente ${md(cli)}` : ''}.`),
    fila(boton('Abrir el Grimorio', SITE_URL), boton('Objetos', SITE_URL + 'objetos/'), boton('Jefes', SITE_URL + 'jefes/'), boton('Bestiario', SITE_URL + 'bestiario/'), instalar ? boton('Añadir a Discord', instalar) : null),
  ]);
}

export function tarjetaIndice(tipo, ctx) {
  const { SITE_URL, cuentas, instalar, og } = ctx;
  const T = {
    objeto: ['Objetos de Cursedon', `Las ${cuentas.objetos} fichas del Grimorio: armas, armaduras, anillos, materiales, monturas y pociones, con sus números, de dónde salen y quién los suelta.`, SITE_URL + 'objetos/'],
    jefe: ['Jefes de Cursedon', `Los ${cuentas.jefes} jefes del Grimorio: dónde salen, cómo pelean, qué sueltan y consejos para vencerlos.`, SITE_URL + 'jefes/'],
    bestia: ['Bestiario de Cursedon', `Las ${cuentas.bestias} bestias del Grimorio con su vida, XP, oro, reaparición y botín, por zona.`, SITE_URL + 'bestiario/'],
  }[tipo];
  return contenedor(ORO, [
    og ? galeria(og, T[0]) : null,
    texto(`${cabecera(T[0], 'Fragmentos del Grimorio, guía no oficial por Mars')}\n${md(T[1])}`),
    fila(boton('Ver la lista', T[2]), boton('Abrir el Grimorio', SITE_URL), instalar ? boton('Añadir a Discord', instalar) : null),
  ]);
}

const sinHtml = s => String(s || '').replace(/<\/?b>/g, '**').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
const dmy = iso => String(iso || '').split('-').reverse().join('-');
export function tarjetaParche(PATCH, ctx) {
  const { SITE_URL, META } = ctx;
  const sub = `Cliente ${(META.client && META.client.platform) || 'PC'} ${PATCH.version}${PATCH.date ? ` del ${dmy(PATCH.date)}` : ''}`;
  const tiles = (PATCH.tiles || []).map(t => `**${md(t.value)}** ${md(t.label)}: ${md(t.sub)}`).join('\n');
  const notas = (PATCH.notes || []).slice(0, 8).map(n => `- ${sinHtml(n.t)}`).join('\n');
  return contenedor(ORO, [
    texto(`${cabecera(sinHtml(PATCH.title || PATCH.version), sub)}\n${corta(sinHtml(PATCH.summary), 600)}`),
    tiles ? texto(tiles) : null,
    notas ? texto(`**Lo que cambió**\n${notas}`) : null,
    sep(),
    fila(boton('Ver el parche completo', SITE_URL + '#parche'), boton('Abrir el Grimorio', SITE_URL)),
  ]);
}

// ---------- Archivos del bot ----------
export async function escribirBot(out, F, ctx) {
  const todas = [...F.objetos, ...F.jefes, ...F.bestias];
  const sub = fi => fi.tipo === 'objeto' ? fi.tipoTxt : fi.tipo === 'jefe' ? `Jefe · ${fi.zona}` : `Bestia · ${fi.zona}`;
  const indice = {
    v: (ctx.META.site && ctx.META.site.version) || '', fecha: F.fecha, sitio: ctx.SITE_URL, instalar: ctx.instalar,
    fichas: todas.map(fi => [`${fi.tipo}/${fi.slug}`, fi.tipo, fi.n, sub(fi), fi.buscar]),
  };
  await mkdir(join(out, 'bot'), { recursive: true });
  await writeFile(join(out, 'bot/indice.json'), JSON.stringify(indice));
  for (const t of ['objeto', 'jefe', 'bestia']) await mkdir(join(out, 'bot/f', t), { recursive: true });
  const problemas = [];
  for (const fi of todas) {
    const c = tarjetaBot(fi), med = medir(c);
    if (med.componentes > 40 || med.texto > 4000 || med.malos) problemas.push(`${fi.tipo}/${fi.slug}: ${med.componentes} componentes, ${med.texto} caracteres, ${med.malos} valores no válidos`);
    await writeFile(join(out, 'bot/f', fi.tipo, fi.slug + '.json'), JSON.stringify({ c }));
  }
  for (const [nombre, c] of [['portada', tarjetaPortada(ctx)], ['parche', tarjetaParche(F.PATCH, ctx)]]) {
    const med = medir(c);
    if (med.componentes > 40 || med.texto > 4000 || med.malos) problemas.push(`${nombre}: ${med.componentes} componentes, ${med.texto} caracteres, ${med.malos} valores no válidos`);
    await writeFile(join(out, `bot/${nombre}.json`), JSON.stringify({ c }));
  }
  if (problemas.length) throw new Error('tools/discord-tarjetas.mjs: respuestas del bot fuera de los límites de Discord:\n' + problemas.join('\n'));
  return todas.length;
}
