// Fragmentos del Grimorio · Una página con dirección propia por objeto, jefe y bestia (desde la 1.8).
// La llama tools/dist.mjs al publicar. Cada página es la misma app (index.html) con:
//   - su título, descripción, enlace canónico y vista previa para Discord (og:*),
//   - <base href="/"> para que la app cargue igual desde /objetos/<slug>/,
//   - <meta name="grimorio:abrir"> para que la app abra la ficha al cargar (js/app/35-direcciones.js),
//   - un resumen en HTML (#prerender) que leen los buscadores; la app lo quita al arrancar,
//   - datos estructurados en JSON-LD (no es un script que se ejecute: la política de contenido no lo bloquea):
//     el sitio, Mars y el videojuego Cursedon (los mismos nodos de la portada), la página, su tema y las migas de pan.
// También escribe /objetos/, /jefes/ y /bestiario/ (índices con todos los enlaces) y el sitemap.xml completo.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { cargarModelo } from './modelo.mjs';

const SUFIJO = ' | Fragmentos del Grimorio';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const corta = (s, n = 158) => { s = String(s).replace(/\s+/g, ' ').trim(); if (s.length <= n) return s; const c = s.slice(0, n - 1); return c.slice(0, c.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…'; };
const punto = s => { s = String(s || '').trim(); return !s ? '' : /[.!?…»]$/.test(s) ? s : s + '.'; };

export async function generarPaginas(root, out) {
  const m = await cargarModelo(root);
  const { ALL, M, OTH, MDROP, MOBPAGE, MOB_LIST, BOSSES, SITE_URL, urlItem, urlBoss, urlMob, pasOf, atxt, f, norm, RN, AF } = m;
  const DATA_ITEMS = JSON.parse(await readFile(join(root, 'data/items.json'), 'utf8'));
  const META = JSON.parse(await readFile(join(root, 'data/meta.json'), 'utf8'));
  const fecha = (META.site && META.site.dataDate) || META.dataDate || new Date().toISOString().slice(0, 10);
  const base = await readFile(join(out, 'index.html'), 'utf8');
  // Nodos comunes de los datos estructurados de la portada (sitio, autor, videojuego): las páginas los repiten con el mismo @id.
  const ldMatch = base.match(/<script type="application\/ld\+json" id="ld">([\s\S]*?)<\/script>/);
  if (!ldMatch) throw new Error('tools/paginas.mjs: index.html no tiene <script type="application/ld+json" id="ld">.');
  const LD_COMUN = JSON.parse(ldMatch[1].replace(/<\\\//g, '</'))['@graph'].filter(n => n['@type'] !== 'WebPage');
  const ID = k => SITE_URL + '#' + k;
  const rel = url => '/' + url.slice(SITE_URL.length); // https://grimorix.org/objetos/x/ → /objetos/x/
  const num = v => typeof v === 'number' ? f(v) : Array.isArray(v) ? `${f(v[0])}–${f(v[1])}` : String(v);
  const BOSS_BY_ID = Object.fromEntries(BOSSES.map(b => [b.id, b]));
  const urls = [{ loc: SITE_URL, prio: '1.0' }];

  // Quién suelta cada objeto (bestias y jefes), para enlazar las páginas entre sí.
  const SUELTAN = {};
  for (const [k, rows] of Object.entries(MDROP)) for (const [item] of rows) {
    const key = norm(item.replace(/\s*\(.*\)$/, ''));
    const url = urlMob(k);
    if (!url) continue;
    const nombre = MOBPAGE[k] ? (BOSS_BY_ID[MOBPAGE[k]] || {}).n || k : (MOB_LIST.find(x => x.k === k) || {}).n || k;
    (SUELTAN[key] = SUELTAN[key] || new Map()).set(url, nombre);
  }
  const itemLink = n => { const it = m.findItem(n); return it ? `<a href="${rel(urlItem(it.n))}">${esc(n)}</a>` : esc(n); };

  // Reemplaza en el HTML base; si un trozo no está, el armado falla (mejor que publicar páginas rotas).
  function pagina({ url, titulo, desc, abrir, migas, cuerpo, imagen, imagenAlt, tema, lista }) {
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
    reps.push(['</head>', `<meta name="grimorio:abrir" content="${esc(abrir)}">\n</head>`]);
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
  const dl = filas => `<dl class="pre-dl">${filas.filter(([, v]) => v !== '' && v != null).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const INICIO = ['Inicio', SITE_URL];
  const IDX = {
    objetos: ['Objetos', SITE_URL + 'objetos/'],
    jefes: ['Jefes', SITE_URL + 'jefes/'],
    bestiario: ['Bestiario', SITE_URL + 'bestiario/'],
  };

  // ---------- Objetos ----------
  const TIPO = { Material: 'material', Arma: 'arma', Armadura: 'armadura', Anillo: 'anillo', Montura: 'montura', 'Poción': 'poción' };
  for (const it of ALL) {
    const r = it.r, url = urlItem(it.n), k = norm(it.n), P = pasOf(r);
    const tipo = TIPO[it.t] || it.t.toLowerCase();
    const sueltan = [...(SUELTAN[k] || new Map()).entries()];
    const usa = [DATA_ITEMS.upgradeUse && DATA_ITEMS.upgradeUse[k], DATA_ITEMS.missions && DATA_ITEMS.missions[k]].filter(Boolean);
    const rango = DATA_ITEMS.range && DATA_ITEMS.range[it.n];
    const filas = [['Tipo', esc(it.t + (it.t === 'Material' && r.r ? ' ' + RN[r.r].toLowerCase() : ''))]];
    let lead = `${it.n}: ${tipo}${it.t === 'Material' && r.r ? ' ' + RN[r.r].toLowerCase() : ''} de Cursedon.`;
    if (it.t === 'Arma') {
      lead += ` ${f(r.d)} de daño, un golpe cada ${f(r.cd, 1)} s${rango ? `, alcance ${f(rango, 1)} m` : ''}.`;
      filas.push(['Daño', f(r.d)], ['Un golpe cada', f(r.cd, 1) + ' s'], ['Alcance', rango ? f(rango, 1) + ' m' : '']);
      if (r.a && Object.keys(r.a).length) filas.push(['Atributos', esc(atxt(r.a))]);
    } else if (it.t === 'Armadura' || it.t === 'Anillo') {
      if (r.a && Object.keys(r.a).length) { lead += ` ${atxt(r.a)}.`; filas.push(['Atributos', esc(atxt(r.a))]); }
    } else if (it.t === 'Material' && r.a && Object.keys(r.a).length) {
      const af = Object.entries(r.a).map(([a, v]) => `${AF[a] || a} ${v}`).join(', ');
      lead += ` Afinidades de forja: ${af}.`;
      filas.push(['Afinidades de forja', esc(af)]);
    }
    if (P.name || P.fx) {
      lead += ` ${P.lab || 'Pasiva'}${P.name ? ` «${P.name}»` : ''}${P.fx ? `: ${punto(P.fx)}` : '.'}`;
      filas.push([P.lab || 'Pasiva', `${P.name ? `<b>${esc(P.name)}</b>` : ''}${P.name && P.fx ? '. ' : ''}${esc(P.fx)}`]);
    }
    if (r.src) { lead += ` Se consigue: ${punto(r.src)}`; filas.push(['Se consigue', esc(r.src)]); }
    if (sueltan.length) filas.push(['Lo sueltan', sueltan.map(([u, n]) => `<a href="${rel(u)}">${esc(n)}</a>`).join(', ')]);
    if (usa.length) filas.push(['Se usa en', esc(usa.join(' '))]);
    const cuerpo = `<h1>${esc(it.n)}</h1>\n<p class="lead">${esc(lead)}</p>\n${dl(filas)}${P.note ? `\n<p>${esc(P.note)}</p>` : ''}${P.desc ? `\n<blockquote class="lore">${esc(P.desc)}<cite>Texto del juego</cite></blockquote>` : ''}`;
    await escribir(url, pagina({ url, titulo: `${it.n}: ${tipo} de Cursedon`, desc: corta(lead), abrir: 'objeto:' + k, migas: [INICIO, IDX.objetos, [it.n, url]], cuerpo, tema: { name: it.n, description: lead } }), '0.6');
  }

  // ---------- Jefes ----------
  for (const b of BOSSES) {
    const url = urlBoss(b.id), s = b.st || {};
    const og = existsSync(join(root, 'img/og/jefes', b.id + '.jpg')) ? `${SITE_URL}img/og/jefes/${b.id}.jpg` : '';
    const filas = [['Zona', esc(b.zone)], ['Nivel', s.lvl != null ? esc(num(s.lvl)) : ''], ['Vida', s.hp != null ? esc(num(s.hp)) : ''],
      ['XP', s.xp != null ? esc(num(s.xp)) : ''], ['Oro', s.o != null ? esc(num(s.o) + (s.ou ? ' ' + s.ou : '')) : ''], ['Reaparece', s.r ? esc(s.r) : ''],
      ['Botín', (b.loot || []).map(([n, w]) => `${itemLink(n)} <span class="note">${esc(w)}</span>`).join('; ')]];
    const li = (t, a) => a && a.length ? `\n<h2>${t}</h2>\n<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    const cuerpo = `<h1>${esc(b.n)}</h1>\n<p class="lead">${esc(b.lead)}</p>\n${dl(filas)}${li('Dónde y cuándo', b.how)}${li('Cómo pelea', b.mech)}${li('Consejos para vencerlo', b.tips)}`;
    await escribir(url, pagina({ url, titulo: `${b.n}: jefe de Cursedon`, desc: corta(b.lead), abrir: 'jefe:' + b.id, migas: [INICIO, IDX.jefes, [b.n, url]], cuerpo, imagen: og, imagenAlt: `Ilustración de la guía: ${b.n}`, tema: { name: b.n, description: b.lead } }), '0.7');
  }

  // ---------- Bestias ----------
  for (const x of MOB_LIST) {
    const url = urlMob(x.k), mob = M[x.k] || OTH.find(o => o.k === x.k);
    const zona = x.zone;
    const drops = (MDROP[x.k] || []).map(([n]) => itemLink(n.replace(/\s*\(.*\)$/, '')));
    let lead = `${x.n}: bestia de Cursedon (${zona}).`;
    if (mob.m) lead += ` Nivel ${mob.m}, ${f(mob.b)} de vida base`; else if (mob.b) lead += ` ${f(mob.b)} de vida`;
    if (mob.xp != null) lead += `, ${f(mob.xp)} XP`;
    if (mob.o) lead += ` y ${num(mob.o)} de oro por kill`;
    lead += '.';
    if (mob.r) lead += ` Reaparece: ${punto(mob.r)}`;
    if ((MDROP[x.k] || []).length) lead += ` Suelta ${(MDROP[x.k] || []).map(([n]) => n.replace(/\s*\(.*\)$/, '')).slice(0, 4).join(', ')}${MDROP[x.k].length > 4 ? ' y más' : ''}.`;
    const filas = [['Zona', esc(x.zone)], ['Nivel', mob.m ? String(mob.m) : ''], ['Vida', mob.b ? f(mob.b) + (mob.m ? ' (base, sube con tu nivel)' : '') : ''],
      ['XP', mob.xp != null ? f(mob.xp) : ''], ['Oro', mob.o ? esc(num(mob.o)) : ''], ['Reaparece', mob.r ? esc(mob.r) : ''], ['Suelta', drops.join(', ')]];
    const cuerpo = `<h1>${esc(x.n)}</h1>\n<p class="lead">${esc(lead)}</p>\n${dl(filas)}${mob.note ? `\n<p>${esc(mob.note)}</p>` : ''}`;
    await escribir(url, pagina({ url, titulo: `${x.n}: bestia de Cursedon`, desc: corta(lead), abrir: 'bestia:' + x.k, migas: [INICIO, IDX.bestiario, [x.n, url]], cuerpo, tema: { name: x.n, description: lead } }), '0.5');
  }

  // ---------- Índices ----------
  const grupos = Object.keys(TIPO).map(t => [t, ALL.filter(it => it.t === t)]).filter(([, a]) => a.length);
  const PLURAL = { Material: 'Materiales', Arma: 'Armas', Armadura: 'Armaduras', Anillo: 'Anillos', Montura: 'Monturas', 'Poción': 'Pociones' };
  const idxObj = `<h1>Objetos de Cursedon</h1>\n<p class="lead">Las ${ALL.length} fichas del Grimorio: materiales, armas, armaduras, anillos, monturas y pociones, con sus números, de dónde salen y quién los suelta.</p>\n` +
    grupos.map(([t, a]) => `<h2>${PLURAL[t]}</h2>\n<ul class="pre-list">${a.map(it => `<li><a href="${rel(urlItem(it.n))}">${esc(it.n)}</a></li>`).join('')}</ul>`).join('\n');
  await escribir(IDX.objetos[1], pagina({ url: IDX.objetos[1], titulo: 'Objetos de Cursedon', desc: corta(`Las ${ALL.length} fichas de objetos de Cursedon: armas, armaduras, anillos, materiales, monturas y pociones, con sus números, de dónde salen y quién los suelta.`), abrir: 'indice:objetos', migas: [INICIO, IDX.objetos], cuerpo: idxObj, lista: ALL.map(it => [it.n, urlItem(it.n)]) }), '0.8');
  const idxJef = `<h1>Jefes de Cursedon</h1>\n<p class="lead">Los ${BOSSES.length} jefes del Grimorio: dónde salen, cómo pelean y qué sueltan.</p>\n<ul class="pre-list wide">${BOSSES.map(b => `<li><a href="${rel(urlBoss(b.id))}">${esc(b.n)}</a> <span class="note">${esc(b.lead)}</span></li>`).join('')}</ul>`;
  await escribir(IDX.jefes[1], pagina({ url: IDX.jefes[1], titulo: 'Jefes de Cursedon', desc: corta(`Los ${BOSSES.length} jefes de Cursedon: dónde salen, cómo pelean, qué sueltan y consejos para vencerlos.`), abrir: 'indice:jefes', migas: [INICIO, IDX.jefes], cuerpo: idxJef, lista: BOSSES.map(b => [b.n, urlBoss(b.id)]) }), '0.8');
  const zonas = [...new Set(MOB_LIST.map(x => x.zone.replace(/:.*/, '')))];
  const idxBes = `<h1>Bestiario de Cursedon</h1>\n<p class="lead">Las ${MOB_LIST.length} bestias del Grimorio con su vida, XP, oro y botín. Los jefes tienen su propia página en <a href="/jefes/">Jefes</a>.</p>\n` +
    zonas.map(z => `<h2>${esc(z)}</h2>\n<ul class="pre-list">${MOB_LIST.filter(x => x.zone.replace(/:.*/, '') === z).map(x => `<li><a href="${rel(urlMob(x.k))}">${esc(x.n)}</a></li>`).join('')}</ul>`).join('\n');
  await escribir(IDX.bestiario[1], pagina({ url: IDX.bestiario[1], titulo: 'Bestiario de Cursedon', desc: corta(`Las ${MOB_LIST.length} bestias de Cursedon con su vida, XP, oro, reaparición y botín, por zona.`), abrir: 'indice:bestiario', migas: [INICIO, IDX.bestiario], cuerpo: idxBes, lista: MOB_LIST.map(x => [x.n, urlMob(x.k)]) }), '0.8');

  // ---------- sitemap.xml ----------
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u.loc}</loc><lastmod>${fecha}</lastmod><priority>${u.prio}</priority></url>`).join('\n')}\n</urlset>\n`;
  await writeFile(join(out, 'sitemap.xml'), xml);
  return { objetos: ALL.length, jefes: BOSSES.length, bestias: MOB_LIST.length, total: urls.length };
}
