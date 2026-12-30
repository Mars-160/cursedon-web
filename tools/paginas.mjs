// Fragmentos del Grimorio · Una página con dirección propia por objeto, jefe y bestia (desde la 1.8).
// La llama tools/dist.mjs al publicar. Cada página es la misma app (index.html) con:
//   - su título, descripción, enlace canónico y vista previa (og:*), con imagen propia si existe en img/og/,
//   - <base href="/"> para que la app cargue igual desde /objetos/<slug>/,
//   - <meta name="grimorio:abrir"> para que la app abra la ficha al cargar (js/app/35-direcciones.js),
//   - un resumen en HTML (#prerender) que leen los buscadores; la app lo quita al arrancar,
//   - datos estructurados en JSON-LD (no es un script que se ejecute: la política de contenido no lo bloquea),
//   - desde la 1.9, la tarjeta de Discord al pegar el enlace (<script id="discord:component-embed">, también datos).
// También escribe /objetos/, /jefes/ y /bestiario/ (índices), el sitemap.xml y los archivos del bot (bot/).
// Los textos salen de tools/fichas.mjs; las tarjetas de Discord, de tools/discord-tarjetas.mjs.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { cargarFichas, corta } from './fichas.mjs';
import { tarjetaEnlace, tarjetaPortada, tarjetaIndice, escribirBot, instalarUrl, bytes, medir } from './discord-tarjetas.mjs';

const SUFIJO = ' | Fragmentos del Grimorio';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// JSON dentro de <script>: nada de «</» que cierre la etiqueta antes de tiempo.
const jsonEnScript = o => JSON.stringify(o).replace(/<\//g, '<\\/');

export async function generarPaginas(root, out) {
  const F = await cargarFichas(root);
  const { META, SITE_URL, fecha, m } = F;
  const embeds = !(META.discord && META.discord.embeds === false); // interruptor en el panel: Discord → Tarjetas al pegar enlaces
  const instalar = instalarUrl(META);
  const cuentas = { objetos: F.objetos.length, jefes: F.jefes.length, bestias: F.bestias.length };
  const imgIdx = n => existsSync(join(root, `img/og/indices/${n}.jpg`)) ? `${SITE_URL}img/og/indices/${n}.jpg` : '';
  const ctx = { SITE_URL, META, cuentas, instalar };
  const base = await readFile(join(out, 'index.html'), 'utf8');
  // Nodos comunes de los datos estructurados de la portada (sitio, autor, videojuego): las páginas los repiten con el mismo @id.
  const ldMatch = base.match(/<script type="application\/ld\+json" id="ld">([\s\S]*?)<\/script>/);
  if (!ldMatch) throw new Error('tools/paginas.mjs: index.html no tiene <script type="application/ld+json" id="ld">.');
  const LD_COMUN = JSON.parse(ldMatch[1].replace(/<\\\//g, '</'))['@graph'].filter(n => n['@type'] !== 'WebPage');
  const ID = k => SITE_URL + '#' + k;
  const rel = url => '/' + url.slice(SITE_URL.length); // https://grimorix.org/objetos/x/ → /objetos/x/
  const urls = [{ loc: SITE_URL, prio: '1.0' }];
  let tarjetas = 0, sinTarjeta = [];

  // Reemplaza en el HTML base; si un trozo no está, el armado falla (mejor que publicar páginas rotas).
  function pagina({ url, titulo, desc, abrir, migas, cuerpo, imagen, imagenAlt, tema, lista, tarjeta }) {
    const reps = [
      ['<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="/">'],
      [/<title>[^<]*<\/title>/, `<title>${esc(titulo + SUFIJO)}</title>`],
      [/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`],
      [/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(titulo)}">`],
      [/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`],
      [/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`],
      [/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`],
      [/<meta property="og:type" content="[^"]*">/, '<meta property="og:type" content="article">'],
    ];
    if (imagen) reps.push([/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${imagen}">`],
      [/<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${esc(imagenAlt || titulo)}">`]);
    const img = imagen || SITE_URL + 'img/og.jpg';
    const nodos = [...LD_COMUN,
      { '@type': lista ? 'CollectionPage' : 'WebPage', '@id': url + '#pagina', url, name: titulo + SUFIJO, description: desc, inLanguage: 'es',
        isPartOf: { '@id': ID('sitio') }, about: tema ? [{ '@id': url + '#tema' }, { '@id': ID('cursedon') }] : { '@id': ID('cursedon') },
        author: { '@id': ID('mars') }, dateModified: fecha, breadcrumb: { '@id': url + '#migas' },
        primaryImageOfPage: { '@type': 'ImageObject', url: img }, ...(lista ? { mainEntity: { '@id': url + '#lista' } } : {}) },
      { '@type': 'BreadcrumbList', '@id': url + '#migas', itemListElement: migas.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: u })) }];
    if (tema) nodos.push({ '@type': 'Thing', '@id': url + '#tema', name: tema.name, description: tema.description, url, ...(imagen ? { image: imagen } : {}) });
    if (lista) nodos.push({ '@type': 'ItemList', '@id': url + '#lista', numberOfItems: lista.length, itemListElement: lista.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, url: u })) });
    const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': nodos }).replace(/</g, '\\u003c');
    reps.push([/<script type="application\/ld\+json" id="ld">[\s\S]*?<\/script>/, `<script type="application/ld+json" id="ld">${ld}</script>`]);
    let cabeza = `<meta name="grimorio:abrir" content="${esc(abrir)}">`;
    if (tarjeta && medir(tarjeta).malos) throw new Error(`tools/paginas.mjs: la tarjeta de Discord de ${url} tiene valores que Discord no acepta.`);
    if (embeds && tarjeta) { cabeza += `\n<script id="discord:component-embed" type="application/json">${jsonEnScript({ component: tarjeta })}</script>`; tarjetas++; }
    else if (embeds) sinTarjeta.push(url);
    reps.push(['</head>', `${cabeza}\n</head>`]);
    const crumbs = migas.map(([n, u], i) => i === migas.length - 1 ? `<span aria-current="page">${esc(n)}</span>` : `<a href="${rel(u)}">${esc(n)}</a>`).join(' <span aria-hidden="true">›</span> ');
    reps.push(['<main class="wrap">', `<main class="wrap">\n<section class="prerender card" id="prerender">\n<nav class="crumbs" aria-label="Estás en">${crumbs}</nav>\n${cuerpo}\n</section>`]);
    let html = base;
    for (const [a, b] of reps) {
      const antes = html;
      html = html.replace(a, () => b); // con función: un «$» en el texto no se toma como patrón
      if (html === antes) throw new Error(`tools/paginas.mjs: no encontré «${a}» en index.html.`);
    }
    return html;
  }
  async function escribir(url, html, prio) {
    const dir = join(out, ...rel(url).split('/').filter(Boolean));
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, 'index.html'), html);
    urls.push({ loc: url, prio });
  }
  // Filas de la ficha (tools/fichas.mjs) como HTML.
  const enlace = ([n, u]) => u ? `<a href="${rel(u)}">${esc(n)}</a>` : esc(n);
  const valor = x => x.pasiva ? `${x.pasiva.name ? `<b>${esc(x.pasiva.name)}</b>` : ''}${x.pasiva.name && x.pasiva.fx ? '. ' : ''}${esc(x.pasiva.fx)}`
    : x.enlaces ? x.enlaces.map(enlace).join(', ')
    : x.botin ? x.botin.map(([n, u, w]) => `${enlace([n, u])} <span class="note">${esc(w)}</span>`).join('; ')
    : esc(x.v);
  const dl = filas => `<dl class="pre-dl">${filas.map(x => [x.k, valor(x)]).filter(([, v]) => v !== '' && v != null).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const INICIO = ['Inicio', SITE_URL];
  const IDX = {
    objetos: ['Objetos', SITE_URL + 'objetos/'],
    jefes: ['Jefes', SITE_URL + 'jefes/'],
    bestiario: ['Bestiario', SITE_URL + 'bestiario/'],
  };

  // ---------- Objetos ----------
  for (const fi of F.objetos) {
    const cuerpo = `<h1>${esc(fi.n)}</h1>\n<p class="lead">${esc(fi.lead)}</p>\n${dl(fi.filas)}${fi.nota ? `\n<p>${esc(fi.nota)}</p>` : ''}${fi.lore ? `\n<blockquote class="lore">${esc(fi.lore)}<cite>Texto del juego</cite></blockquote>` : ''}`;
    const tipo = fi.etiqueta.replace(/ de Cursedon$/, '').toLowerCase();
    await escribir(fi.url, pagina({ url: fi.url, titulo: `${fi.n}: ${tipo.replace(/^(material) .*/, '$1')} de Cursedon`, desc: corta(fi.lead), abrir: 'objeto:' + fi.clave,
      migas: [INICIO, IDX.objetos, [fi.n, fi.url]], cuerpo, imagen: fi.og, imagenAlt: `${fi.n}, ${tipo} de Cursedon`, tema: { name: fi.n, description: fi.lead }, tarjeta: tarjetaEnlace(fi) }), '0.6');
  }

  // ---------- Jefes ----------
  for (const fi of F.jefes) {
    const li = (t, a) => a && a.length ? `\n<h2>${t}</h2>\n<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    const cuerpo = `<h1>${esc(fi.n)}</h1>\n<p class="lead">${esc(fi.lead)}</p>\n${dl(fi.filas)}${li('Dónde y cuándo', fi.how)}${li('Cómo pelea', fi.mech)}${li('Consejos para vencerlo', fi.tips)}`;
    await escribir(fi.url, pagina({ url: fi.url, titulo: `${fi.n}: jefe de Cursedon`, desc: corta(fi.lead), abrir: 'jefe:' + fi.slug, migas: [INICIO, IDX.jefes, [fi.n, fi.url]], cuerpo,
      imagen: fi.og, imagenAlt: `Ilustración de la guía: ${fi.n}`, tema: { name: fi.n, description: fi.lead }, tarjeta: tarjetaEnlace(fi) }), '0.7');
  }

  // ---------- Bestias ----------
  for (const fi of F.bestias) {
    const cuerpo = `<h1>${esc(fi.n)}</h1>\n<p class="lead">${esc(fi.lead)}</p>\n${dl(fi.filas)}${fi.nota ? `\n<p>${esc(fi.nota)}</p>` : ''}`;
    await escribir(fi.url, pagina({ url: fi.url, titulo: `${fi.n}: bestia de Cursedon`, desc: corta(fi.lead), abrir: 'bestia:' + fi.clave, migas: [INICIO, IDX.bestiario, [fi.n, fi.url]], cuerpo,
      imagen: fi.og, imagenAlt: `${fi.n}, bestia de Cursedon`, tema: { name: fi.n, description: fi.lead }, tarjeta: tarjetaEnlace(fi) }), '0.5');
  }

  // ---------- Índices ----------
  const TIPOS = ['Material', 'Arma', 'Armadura', 'Anillo', 'Montura', 'Poción'];
  const PLURAL = { Material: 'Materiales', Arma: 'Armas', Armadura: 'Armaduras', Anillo: 'Anillos', Montura: 'Monturas', 'Poción': 'Pociones' };
  const grupos = TIPOS.map(t => [t, F.objetos.filter(fi => fi.t === t)]).filter(([, a]) => a.length);
  const idxObj = `<h1>Objetos de Cursedon</h1>\n<p class="lead">Las ${cuentas.objetos} fichas del Grimorio: materiales, armas, armaduras, anillos, monturas y pociones, con sus números, de dónde salen y quién los suelta.</p>\n` +
    grupos.map(([t, a]) => `<h2>${PLURAL[t]}</h2>\n<ul class="pre-list">${a.map(fi => `<li><a href="${rel(fi.url)}">${esc(fi.n)}</a></li>`).join('')}</ul>`).join('\n');
  await escribir(IDX.objetos[1], pagina({ url: IDX.objetos[1], titulo: 'Objetos de Cursedon', desc: corta(`Las ${cuentas.objetos} fichas de objetos de Cursedon: armas, armaduras, anillos, materiales, monturas y pociones, con sus números, de dónde salen y quién los suelta.`),
    abrir: 'indice:objetos', migas: [INICIO, IDX.objetos], cuerpo: idxObj, lista: F.objetos.map(fi => [fi.n, fi.url]), imagen: imgIdx('objetos'), imagenAlt: 'Objetos de Cursedon', tarjeta: tarjetaIndice('objeto', { ...ctx, og: imgIdx('objetos') }) }), '0.8');
  const idxJef = `<h1>Jefes de Cursedon</h1>\n<p class="lead">Los ${cuentas.jefes} jefes del Grimorio: dónde salen, cómo pelean y qué sueltan.</p>\n<ul class="pre-list wide">${F.jefes.map(fi => `<li><a href="${rel(fi.url)}">${esc(fi.n)}</a> <span class="note">${esc(fi.lead)}</span></li>`).join('')}</ul>`;
  await escribir(IDX.jefes[1], pagina({ url: IDX.jefes[1], titulo: 'Jefes de Cursedon', desc: corta(`Los ${cuentas.jefes} jefes de Cursedon: dónde salen, cómo pelean, qué sueltan y consejos para vencerlos.`),
    abrir: 'indice:jefes', migas: [INICIO, IDX.jefes], cuerpo: idxJef, lista: F.jefes.map(fi => [fi.n, fi.url]), imagen: imgIdx('jefes'), imagenAlt: 'Jefes de Cursedon', tarjeta: tarjetaIndice('jefe', { ...ctx, og: imgIdx('jefes') }) }), '0.8');
  const zonas = [...new Set(F.bestias.map(fi => fi.zona.replace(/:.*/, '')))];
  const idxBes = `<h1>Bestiario de Cursedon</h1>\n<p class="lead">Las ${cuentas.bestias} bestias del Grimorio con su vida, XP, oro y botín. Los jefes tienen su propia página en <a href="/jefes/">Jefes</a>.</p>\n` +
    zonas.map(z => `<h2>${esc(z)}</h2>\n<ul class="pre-list">${F.bestias.filter(fi => fi.zona.replace(/:.*/, '') === z).map(fi => `<li><a href="${rel(fi.url)}">${esc(fi.n)}</a></li>`).join('')}</ul>`).join('\n');
  await escribir(IDX.bestiario[1], pagina({ url: IDX.bestiario[1], titulo: 'Bestiario de Cursedon', desc: corta(`Las ${cuentas.bestias} bestias de Cursedon con su vida, XP, oro, reaparición y botín, por zona.`),
    abrir: 'indice:bestiario', migas: [INICIO, IDX.bestiario], cuerpo: idxBes, lista: F.bestias.map(fi => [fi.n, fi.url]), imagen: imgIdx('bestiario'), imagenAlt: 'Bestiario de Cursedon', tarjeta: tarjetaIndice('bestia', { ...ctx, og: imgIdx('bestiario') }) }), '0.8');

  // ---------- Portada: su tarjeta de Discord (después de copiar index.html a las demás páginas) ----------
  if (embeds) {
    const t = tarjetaPortada(ctx);
    if (bytes({ component: t }) > 2900 || medir(t).malos) throw new Error('tools/paginas.mjs: la tarjeta de Discord de la portada pasa de 2.900 bytes o tiene valores que Discord no acepta.');
    const home = base.replace('</head>', () => `<script id="discord:component-embed" type="application/json">${jsonEnScript({ component: t })}</script>\n</head>`);
    await writeFile(join(out, 'index.html'), home);
    tarjetas++;
  }

  // ---------- Archivos del bot (functions/api/discord.js los lee) ----------
  const fichasBot = await escribirBot(out, F, ctx);

  // ---------- sitemap.xml ----------
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u.loc}</loc><lastmod>${fecha}</lastmod><priority>${u.prio}</priority></url>`).join('\n')}\n</urlset>\n`;
  await writeFile(join(out, 'sitemap.xml'), xml);
  return { objetos: cuentas.objetos, jefes: cuentas.jefes, bestias: cuentas.bestias, total: urls.length, tarjetas, sinTarjeta, fichasBot, embeds };
}
