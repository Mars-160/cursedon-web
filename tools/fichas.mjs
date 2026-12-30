// Fragmentos del Grimorio · Fichas de objetos, jefes y bestias en texto simple (desde la 1.9).
// Una sola fuente para todo lo que se genera al publicar: las páginas propias (tools/paginas.mjs),
// las tarjetas de Discord al pegar un enlace, las respuestas del bot (tools/discord-tarjetas.mjs)
// y la lista para dibujar las imágenes de las tarjetas (tools/arte/lista.mjs).
// Los textos salen del mismo modelo que usa la página (tools/modelo.mjs), así que dicen lo mismo que la app.
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { cargarModelo } from './modelo.mjs';

export const corta = (s, n = 158) => { s = String(s).replace(/\s+/g, ' ').trim(); if (s.length <= n) return s; const c = s.slice(0, n - 1); return c.slice(0, c.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…'; };
export const punto = s => { s = String(s || '').trim(); return !s ? '' : /[.!?…»]$/.test(s) ? s : s + '.'; };
// Colores de rareza de css/app.css (--rc, --rr, --re, --rl).
export const RAREZA = { c: '#7a7f78', r: '#45b864', e: '#a26ff0', l: '#c28f27' };
const TIPO = { Material: 'material', Arma: 'arma', Armadura: 'armadura', Anillo: 'anillo', Montura: 'montura', 'Poción': 'poción' };

export async function cargarFichas(root) {
  const m = await cargarModelo(root);
  const { ALL, M, OTH, MDROP, MOBPAGE, MOB_LIST, MOB_SLUG, BOSSES, SITE_URL, slugOf, urlItem, urlBoss, urlMob, pasOf, atxt, f, norm, RN, AF } = m;
  const DATA_ITEMS = JSON.parse(await readFile(join(root, 'data/items.json'), 'utf8'));
  const META = JSON.parse(await readFile(join(root, 'data/meta.json'), 'utf8'));
  const PATCH = JSON.parse(await readFile(join(root, 'data/patch.json'), 'utf8'));
  const fecha = (META.site && META.site.dataDate) || META.dataDate || new Date().toISOString().slice(0, 10);
  const num = v => typeof v === 'number' ? f(v) : Array.isArray(v) ? `${f(v[0])}–${f(v[1])}` : String(v);
  const BOSS_BY_ID = Object.fromEntries(BOSSES.map(b => [b.id, b]));
  // Imagen propia si existe en el repositorio (las dibuja tools/arte/tarjetas.py); si no, nada.
  const img = rel => existsSync(join(root, rel)) ? SITE_URL + rel : null;

  // Ícono de la app (glifo del sprite y colores) para dibujar las tarjetas.
  const arteDe = html => {
    const g = (html.match(/href="#([^"]+)"/) || [])[1] || 'x-bag';
    const ac = (html.match(/--ac:(#[0-9a-f]{6})/i) || [])[1] || '#d6a640';
    const fr = (html.match(/--fr:var\(--r([crel])\)/) || [])[1];
    return { glifo: g, acento: ac, marco: fr ? RAREZA[fr] : null };
  };

  // Quién suelta cada objeto (bestias y jefes), para enlazar las fichas entre sí.
  const SUELTAN = {};
  for (const [k, rows] of Object.entries(MDROP)) for (const [item] of rows) {
    const key = norm(item.replace(/\s*\(.*\)$/, ''));
    const url = urlMob(k);
    if (!url) continue;
    const nombre = MOBPAGE[k] ? (BOSS_BY_ID[MOBPAGE[k]] || {}).n || k : (MOB_LIST.find(x => x.k === k) || {}).n || k;
    (SUELTAN[key] = SUELTAN[key] || new Map()).set(url, nombre);
  }
  const enlaceObjeto = n => { const it = m.findItem(n); return [n, it ? urlItem(it.n) : null]; };

  // ---------- Objetos ----------
  const objetos = ALL.map(it => {
    const r = it.r, url = urlItem(it.n), k = norm(it.n), P = pasOf(r), slug = slugOf(it.n);
    const rar = it.t === 'Material' && r.r ? r.r : null;
    const tipo = TIPO[it.t] || it.t.toLowerCase();
    const tipoTxt = it.t + (rar ? ' ' + RN[rar].toLowerCase() : '');
    const sueltan = [...(SUELTAN[k] || new Map()).entries()].map(([u, n]) => [n, u]);
    const usa = [DATA_ITEMS.upgradeUse && DATA_ITEMS.upgradeUse[k], DATA_ITEMS.missions && DATA_ITEMS.missions[k]].filter(Boolean).join(' ');
    const rango = DATA_ITEMS.range && DATA_ITEMS.range[it.n];
    const filas = [{ k: 'Tipo', v: tipoTxt }];
    const datos = []; // los números más importantes, para la línea corta de las tarjetas
    let lead = `${it.n}: ${tipo}${rar ? ' ' + RN[rar].toLowerCase() : ''} de Cursedon.`;
    if (it.t === 'Arma') {
      lead += ` ${f(r.d)} de daño, un golpe cada ${f(r.cd, 1)} s${rango ? `, alcance ${f(rango, 1)} m` : ''}.`;
      filas.push({ k: 'Daño', v: f(r.d) }, { k: 'Un golpe cada', v: f(r.cd, 1) + ' s' }, { k: 'Alcance', v: rango ? f(rango, 1) + ' m' : '' });
      datos.push(['Daño', f(r.d)], ['Golpe', `cada ${f(r.cd, 1)} s`]);
      if (rango) datos.push(['Alcance', f(rango, 1) + ' m']);
      if (r.a && Object.keys(r.a).length) { filas.push({ k: 'Atributos', v: atxt(r.a) }); datos.push(['Atributos', atxt(r.a)]); }
    } else if (it.t === 'Armadura' || it.t === 'Anillo') {
      if (r.a && Object.keys(r.a).length) { lead += ` ${atxt(r.a)}.`; filas.push({ k: 'Atributos', v: atxt(r.a) }); datos.push(['Atributos', atxt(r.a)]); }
    } else if (it.t === 'Material' && r.a && Object.keys(r.a).length) {
      const af = Object.entries(r.a).map(([a, v]) => `${AF[a] || a} ${v}`).join(', ');
      lead += ` Afinidades de forja: ${af}.`;
      filas.push({ k: 'Afinidades de forja', v: af });
      datos.push(['Forja', af]);
    }
    if (it.t === 'Montura' && r.b) datos.push(['Precio', f(r.b) + ' de oro']);
    let pasiva = null;
    if (P.name || P.fx) {
      lead += ` ${P.lab || 'Pasiva'}${P.name ? ` «${P.name}»` : ''}${P.fx ? `: ${punto(P.fx)}` : '.'}`;
      pasiva = { lab: P.lab || 'Pasiva', name: P.name || '', fx: P.fx || '' };
      filas.push({ k: pasiva.lab, pasiva });
    }
    if (r.src) { lead += ` Se consigue: ${punto(r.src)}`; filas.push({ k: 'Se consigue', v: r.src }); }
    if (sueltan.length) filas.push({ k: 'Lo sueltan', enlaces: sueltan });
    if (usa) filas.push({ k: 'Se usa en', v: usa });
    return {
      tipo: 'objeto', slug, clave: k, n: it.n, t: it.t, tipoTxt, rar, url, lead, filas, datos, pasiva,
      src: r.src || '', sueltan, usa, nota: P.note || '', lore: P.desc || '',
      etiqueta: `${it.t}${rar ? ' ' + RN[rar].toLowerCase() : ''} de Cursedon`,
      arte: arteDe(m.itemIcon(it.n, rar)),
      og: img(`img/og/objetos/${slug}.jpg`), ic: img(`img/ic/objetos/${slug}.png`),
      indice: SITE_URL + 'objetos/', buscar: norm([it.n, it.t, P.name || ''].join(' ')),
    };
  });

  // ---------- Jefes ----------
  const jefes = BOSSES.map(b => {
    const url = urlBoss(b.id), s = b.st || {};
    const filas = [{ k: 'Zona', v: b.zone }, { k: 'Nivel', v: s.lvl != null ? num(s.lvl) : '' }, { k: 'Vida', v: s.hp != null ? num(s.hp) : '' },
      { k: 'XP', v: s.xp != null ? num(s.xp) : '' }, { k: 'Oro', v: s.o != null ? num(s.o) + (s.ou ? ' ' + s.ou : '') : '' }, { k: 'Reaparece', v: s.r || '' },
      { k: 'Botín', botin: (b.loot || []).map(([n, w]) => [...enlaceObjeto(n), w]) }];
    const datos = [];
    if (s.lvl != null) datos.push(['Nivel', num(s.lvl)]);
    if (s.hp != null) datos.push(['Vida', num(s.hp)]);
    if (s.xp != null) datos.push(['XP', num(s.xp)]);
    if (s.o != null) datos.push(['Oro', num(s.o) + (s.ou ? ' ' + s.ou : '')]);
    return {
      tipo: 'jefe', slug: b.id, clave: b.id, n: b.n, zona: b.zone, url, lead: b.lead, filas, datos,
      how: b.how || [], mech: b.mech || [], tips: b.tips || [], botin: (b.loot || []).map(([n, w]) => [...enlaceObjeto(n), w]),
      etiqueta: 'Jefe de Cursedon', arte: { glifo: 'x-crown', acento: b.c || '#dcb35c', marco: b.c || null },
      og: img(`img/og/jefes/${b.id}.jpg`), ic: null,
      indice: SITE_URL + 'jefes/', buscar: norm([b.n, b.alias || '', b.zone, 'jefe'].join(' ')),
    };
  });

  // ---------- Bestias ----------
  const bestias = MOB_LIST.map(x => {
    const url = urlMob(x.k), mob = M[x.k] || OTH.find(o => o.k === x.k), slug = MOB_SLUG[x.k];
    const drops = (MDROP[x.k] || []).map(([n]) => n.replace(/\s*\(.*\)$/, ''));
    let lead = `${x.n}: bestia de Cursedon (${x.zone}).`;
    if (mob.m) lead += ` Nivel ${mob.m}, ${f(mob.b)} de vida base`; else if (mob.b) lead += ` ${f(mob.b)} de vida`;
    if (mob.xp != null) lead += `, ${f(mob.xp)} XP`;
    if (mob.o) lead += ` y ${num(mob.o)} de oro por kill`;
    lead += '.';
    if (mob.r) lead += ` Reaparece: ${punto(mob.r)}`;
    if (drops.length) lead += ` Suelta ${drops.slice(0, 4).join(', ')}${drops.length > 4 ? ' y más' : ''}.`;
    const filas = [{ k: 'Zona', v: x.zone }, { k: 'Nivel', v: mob.m ? String(mob.m) : '' }, { k: 'Vida', v: mob.b ? f(mob.b) + (mob.m ? ' (base, sube con tu nivel)' : '') : '' },
      { k: 'XP', v: mob.xp != null ? f(mob.xp) : '' }, { k: 'Oro', v: mob.o ? num(mob.o) : '' }, { k: 'Reaparece', v: mob.r || '' },
      { k: 'Suelta', enlaces: drops.map(enlaceObjeto) }];
    const datos = [];
    if (mob.m) datos.push(['Nivel', String(mob.m)]);
    if (mob.b) datos.push(['Vida', f(mob.b) + (mob.m ? ' base' : '')]);
    if (mob.xp != null) datos.push(['XP', f(mob.xp)]);
    if (mob.o) datos.push(['Oro', num(mob.o)]);
    return {
      tipo: 'bestia', slug, clave: x.k, n: x.n, zona: x.zone, url, lead, filas, datos, suelta: drops.map(enlaceObjeto), nota: mob.note || '',
      etiqueta: `Bestia de Cursedon · ${x.zone.replace(/:.*/, '')}`,
      arte: { glifo: m.MOBI[x.k] || m.MOBX[x.k] || 'x-kill', acento: '#e0525a', marco: null },
      og: img(`img/og/bestiario/${slug}.jpg`), ic: img(`img/ic/bestiario/${slug}.png`),
      indice: SITE_URL + 'bestiario/', buscar: norm([x.n, x.zone, 'bestia'].join(' ')),
    };
  });

  return { m, META, PATCH, DATA_ITEMS, fecha, SITE_URL, objetos, jefes, bestias, norm, f };
}
