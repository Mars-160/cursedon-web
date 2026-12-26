// Cursedon · Panel de admin (creado por Mars).
// Edita los datos de data/*.json, los guarda como borrador en este navegador (localStorage «cur:draft:<archivo>»),
// deja verlos en la página con ?preview=1 y los publica: descarga de archivos o commit directo a GitHub con un token.
(() => {
'use strict';
const FILES = { meta: 'Datos generales', patch: 'Último parche', market: 'Mercado', dailies: 'Diarias', mobs: 'Mobs', route: 'Ruta', items: 'Objetos', loot: 'Botín', forge: 'Forja' };
const SECTIONS = [['general', 'General', ['meta']], ['parche', 'Último parche', ['patch']], ['mercado', 'Mercado', ['market']], ['diarias', 'Diarias', ['dailies']],
  ['objetos', 'Textos de objetos', ['items']], ['avanzado', 'Datos avanzados', ['mobs', 'route', 'items', 'loot', 'forge']], ['publicar', 'Publicar', []]];
const TABS = [['', '(sin enlace)'], ['resumen', 'Inicio'], ['parche', 'Último parche'], ['grimorio', 'Grimorio'], ['forja', 'Forja'], ['build', 'Build'], ['clanes', 'Clanes'],
  ['mercado', 'Mercado'], ['farmeo', 'Farmeo y ruta'], ['progresion', 'Rankings'], ['calendario', 'Calendario']];
const PILLS = [['good', 'Verde'], ['warn', 'Amarillo'], ['crit', 'Rojo'], ['info', 'Azul'], ['dim', 'Gris']];
const orig = {}, cur = {};
let memToken = '', ICONS = [], view = 'general', advFile = 'mobs', obsRows = [], obsExtra = 0, objCat = 'weapons', objQ = '', objMiss = false;

const $ = s => document.querySelector(s);
const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const changed = f => !same(cur[f], orig[f]);
const changedList = () => Object.keys(FILES).filter(changed);
const dumps = o => JSON.stringify(o, null, 1) + '\n';
const getP = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
function setP(o, p, v) {
  const ks = p.split('.'); let a = o;
  for (let i = 0; i < ks.length - 1; i++) { if (a[ks[i]] == null) a[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {}; a = a[ks[i]]; }
  a[ks[ks.length - 1]] = v;
}
let toastT;
function toast(t, ms = 2800) { const el = $('#aToast'); el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, ms); }
function save(f) {
  try { changed(f) ? localStorage.setItem('cur:draft:' + f, JSON.stringify(cur[f])) : localStorage.removeItem('cur:draft:' + f); } catch (e) { toast('No se pudo guardar el borrador en este navegador.'); }
  renderNav();
}
const dmy = iso => String(iso || '').split('-').reverse().join('-');
const today = () => new Date(Date.now() - 5 * 36e5).toISOString().slice(0, 10);

// ---------- campos ----------
function fld(f, p, label, o = {}) {
  const { t = 'text', help = '', opts = null, wide = false, ph = '' } = o, v = getP(cur[f], p);
  const a = `data-f="${f}" data-p="${p}" data-t="${t}"`;
  if (t === 'bool') return `<label class="af chk${wide ? ' wide' : ''}"><input type="checkbox" ${a}${v ? ' checked' : ''}> ${label}</label>`;
  let input;
  if (t === 'area' || t === 'lines') input = `<textarea ${a} placeholder="${esc(ph)}">${esc(t === 'lines' ? (v || []).join('\n') : v)}</textarea>`;
  else if (opts) input = `<select ${a}>${opts.map(([k, l]) => `<option value="${esc(k)}"${String(v) === String(k) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  else input = `<input type="${t === 'num' ? 'number' : t === 'date' ? 'date' : t === 'color' ? 'color' : 'text'}"${t === 'num' ? ' step="any"' : ''} ${a} value="${esc(v)}" placeholder="${esc(ph)}"${t === 'item' ? ' list="itemNames"' : ''}>`;
  return `<label class="af${wide ? ' wide' : ''}">${label}${input}${help ? `<small>${help}</small>` : ''}</label>`;
}
const iconOpts = () => ICONS.map(i => [i, i]);
const tools = (f, p, i, n) => `<div class="tools"><button type="button" data-act="up" data-f="${f}" data-p="${p}" data-i="${i}" aria-label="Subir"${i ? '' : ' disabled'}>↑</button><button type="button" data-act="down" data-f="${f}" data-p="${p}" data-i="${i}" aria-label="Bajar"${i < n - 1 ? '' : ' disabled'}>↓</button><button type="button" data-act="del" data-f="${f}" data-p="${p}" data-i="${i}" aria-label="Quitar">✕</button></div>`;
const addBtn = (f, p, tpl, label) => `<button type="button" class="btn" data-act="add" data-f="${f}" data-p="${p}" data-tpl="${tpl}">${label}</button>`;
const TPL = {
  tile: () => ({ icon: 'x-patch', label: '', value: '', sub: '' }),
  note: () => ({ c: Object.keys(cur.patch.categories)[0], ic: 'x-patch', ac: '#e0525a', imp: Object.keys(cur.patch.impacts)[0], t: 'Nota nueva', d: '', y: '', to: ['', '', ''] }),
  rank: () => ({ title: 'Ranking', icon: 'x-crown', ac: '#e0525a', pill: ['good', 'Sin cambios'], minis: [['', ''], ['', '']], items: [], link: ['', '', ''] }),
  sale: () => ['', '', ''], offer: () => ['', ''],
  day: () => { const d = cur.dailies.days, last = d.length ? d[d.length - 1].d : today(); const nx = new Date(Date.parse(last + 'T00:00:00Z') + 864e5).toISOString().slice(0, 10); return { d: nx, q: Object.keys(cur.dailies.quests).slice(0, 5) }; },
};

// ---------- navegación ----------
function renderNav() {
  const ch = changedList();
  $('#aNav').innerHTML = SECTIONS.map(([k, l, fs]) => {
    const mark = k === 'publicar' ? (ch.length ? `<span class="cnt">${ch.length}</span>` : '') : (fs.some(changed) ? '<span class="dot" title="Con cambios sin publicar"></span>' : '');
    return `<button type="button" data-v="${k}" aria-current="${k === view}">${l}${mark}</button>`;
  }).join('');
}
function render() {
  const y = scrollY;
  $('#aBody').innerHTML = ({ general: vGeneral, parche: vParche, mercado: vMercado, diarias: vDiarias, objetos: vObjetos, avanzado: vAvanzado, publicar: vPublicar })[view]();
  renderNav(); scrollTo(0, y);
}

// ---------- vistas ----------
function vGeneral() {
  const F = 'meta';
  return `<h2>General</h2><p class="lead">Versión de la página, cliente del juego, aviso de Inicio e inicio de sesión con Discord.</p>
  <div class="card"><h3>La página</h3><div class="fgrid2">
    ${fld(F, 'site.version', 'Versión de la página', { ph: '1.0' })}${fld(F, 'site.dataDate', 'Datos al día', { t: 'date' })}${fld(F, 'site.creator', 'Creador')}</div></div>
  <div class="card"><h3>Cliente del juego</h3><div class="fgrid2">
    ${fld(F, 'client.platform', 'Plataforma')}${fld(F, 'client.version', 'Versión', { ph: '0.6.0' })}${fld(F, 'client.build', 'Build (vacío si no se conoce)', { t: 'num' })}</div>
    <p class="note">Sale en la cabecera junto a la fecha del último parche.</p></div>
  <div class="card"><h3>Aviso en Inicio</h3><div class="fgrid2">
    ${fld(F, 'notice.enabled', 'Mostrar el aviso', { t: 'bool', wide: true })}
    ${fld(F, 'notice.type', 'Color', { opts: [['info', 'Azul (información)'], ['warn', 'Amarillo (atención)'], ['good', 'Verde (buena noticia)']] })}
    ${fld(F, 'notice.text', 'Texto', { t: 'area', wide: true, ph: 'Ej.: Salió un parche: estamos revisando los números.', help: 'Admite <b>negrita</b>. Cada jugador puede cerrarlo; vuelve a salir si cambias el texto.' })}</div></div>
  <div class="card"><h3>Inicio de sesión con Discord <span class="pill dim">Preparado</span></h3><div class="fgrid2">
    ${fld(F, 'discord.enabled', 'Mostrar «Entrar con Discord» en la cabecera', { t: 'bool', wide: true })}
    ${fld(F, 'discord.clientId', 'Client ID de tu aplicación de Discord', { wide: true, help: 'Pasos en docs/DISCORD.md. Nadie necesita entrar para usar la página: por ahora solo muestra el nombre y el avatar.' })}</div></div>`;
}

function vParche() {
  const F = 'patch', P = cur.patch, cats = Object.entries(P.categories).map(([k, v]) => [k, v[0]]), imps = Object.entries(P.impacts).map(([k, v]) => [k, v[1]]);
  const note = (n, i) => `<div class="aitem"><div class="ah"><b>${i + 1}. ${esc(n.t || 'Nota')}</b>${tools(F, 'notes', i, P.notes.length)}</div><div class="fgrid2">
    ${fld(F, `notes.${i}.t`, 'Título', { wide: true })}
    ${fld(F, `notes.${i}.c`, 'Tema', { opts: cats })}${fld(F, `notes.${i}.imp`, 'Efecto', { opts: imps })}${fld(F, `notes.${i}.ic`, 'Ícono', { opts: iconOpts() })}${fld(F, `notes.${i}.ac`, 'Color', { t: 'color' })}
    ${fld(F, `notes.${i}.d`, 'Qué cambió', { t: 'area', wide: true })}${fld(F, `notes.${i}.y`, 'Para ti (opcional)', { t: 'area', wide: true })}
    ${fld(F, `notes.${i}.to.0`, 'Enlace: pestaña', { opts: TABS })}${fld(F, `notes.${i}.to.1`, 'Enlace: sección (id)', { ph: 'calc' })}${fld(F, `notes.${i}.to.2`, 'Enlace: texto', { ph: 'Probar tu build' })}</div></div>`;
  const tile = (t, i) => `<div class="aitem"><div class="ah"><b>Ficha ${i + 1}</b>${tools(F, 'tiles', i, P.tiles.length)}</div><div class="fgrid2">
    ${fld(F, `tiles.${i}.icon`, 'Ícono', { opts: iconOpts() })}${fld(F, `tiles.${i}.label`, 'Nombre')}${fld(F, `tiles.${i}.value`, 'Valor')}${fld(F, `tiles.${i}.sub`, 'Detalle')}</div></div>`;
  const rank = (r, i) => `<div class="aitem"><div class="ah"><b>${esc(r.title)}</b>${tools(F, 'ranks', i, P.ranks.length)}</div><div class="fgrid2">
    ${fld(F, `ranks.${i}.title`, 'Título')}${fld(F, `ranks.${i}.icon`, 'Ícono', { opts: iconOpts() })}${fld(F, `ranks.${i}.ac`, 'Color', { t: 'color' })}
    ${fld(F, `ranks.${i}.pill.0`, 'Color de la etiqueta', { opts: PILLS })}${fld(F, `ranks.${i}.pill.1`, 'Etiqueta')}
    ${fld(F, `ranks.${i}.minis.0.0`, 'Dato 1: número')}${fld(F, `ranks.${i}.minis.0.1`, 'Dato 1: texto')}${fld(F, `ranks.${i}.minis.1.0`, 'Dato 2: número')}${fld(F, `ranks.${i}.minis.1.1`, 'Dato 2: texto')}
    ${fld(F, `ranks.${i}.items`, 'Puntos (uno por línea)', { t: 'lines', wide: true })}
    ${fld(F, `ranks.${i}.link.0`, 'Enlace: pestaña', { opts: TABS })}${fld(F, `ranks.${i}.link.1`, 'Enlace: sección (id)')}${fld(F, `ranks.${i}.link.2`, 'Enlace: texto')}</div></div>`;
  return `<h2>Último parche</h2><p class="lead">Lo que se ve en la pestaña «Último parche» y en el aviso de Inicio. Los textos admiten &lt;b&gt;negrita&lt;/b&gt;.</p>
  <div class="abar"><button type="button" class="btn pri" data-act="newpatch">Empezar un parche nuevo</button><span class="note">Pasa el parche actual a «Parche anterior» y deja las notas vacías.</span></div>
  <div class="card"><h3>Datos del parche</h3><div class="fgrid2">
    ${fld(F, 'version', 'Versión', { ph: '0.6.0' })}${fld(F, 'build', 'Build', { t: 'num' })}${fld(F, 'date', 'Fecha', { t: 'date' })}${fld(F, 'title', 'Título', { ph: '0.6.0, nombre del parche' })}
    ${fld(F, 'summary', 'Resumen (aviso de Inicio)', { t: 'area', wide: true })}${fld(F, 'lead', 'Introducción de la pestaña', { t: 'area', wide: true })}
    ${fld(F, 'top', 'Notas visibles antes de «Ver más»', { t: 'num' })}${fld(F, 'moreLabel', 'Texto de «Ver más»', { ph: 'clanes, mercado e interfaz' })}
    ${fld(F, 'source', 'Nota de fuentes', { t: 'area', wide: true })}</div></div>
  <div class="card"><h3>En 30 segundos</h3><div class="alist">${P.tiles.map(tile).join('')}</div>${addBtn(F, 'tiles', 'tile', 'Añadir ficha')}</div>
  <div class="card"><h3>Notas del parche (${P.notes.length})</h3><p class="note">En el orden en que se ven. Primero lo que más afecta los números. Temas y efectos nuevos: en Datos avanzados → patch.</p>
    <div class="alist">${P.notes.map(note).join('')}</div>${addBtn(F, 'notes', 'note', 'Añadir nota')}</div>
  <div class="card"><h3>Qué cambia para tus números</h3><div class="alist">${P.ranks.map(rank).join('')}</div>${addBtn(F, 'ranks', 'rank', 'Añadir tarjeta')}${fld(F, 'ranksNote', 'Nota debajo', { wide: true })}</div>
  <div class="card"><h3>Parche anterior</h3><div class="fgrid2">${fld(F, 'previous.title', 'Título', { wide: true })}${fld(F, 'previous.items', 'Puntos (uno por línea)', { t: 'lines', wide: true })}</div></div>`;
}

function vMercado() {
  const F = 'market', M = cur.market;
  obsRows = [...Object.entries(M.obs), ...Array.from({ length: obsExtra }, () => ['', ''])];
  const sale = (r, i) => `<div class="arow" style="--cols:1.2fr 1fr 1fr auto"><input data-f="${F}" data-p="sales.${i}.0" data-t="text" value="${esc(r[0])}" aria-label="Objeto"><input data-f="${F}" data-p="sales.${i}.1" data-t="text" value="${esc(r[1])}" aria-label="Se vendió a"><input data-f="${F}" data-p="sales.${i}.2" data-t="text" value="${esc(r[2])}" aria-label="No se vendió a"><button type="button" class="mini" data-act="del" data-f="${F}" data-p="sales" data-i="${i}" aria-label="Quitar">✕</button></div>`;
  const offer = (r, i) => `<div class="arow" style="--cols:1fr 1.4fr auto"><input data-f="${F}" data-p="offers.${i}.0" data-t="text" value="${esc(r[0])}" aria-label="Objeto"><input data-f="${F}" data-p="offers.${i}.1" data-t="text" value="${esc(r[1])}" aria-label="Precio pedido"><button type="button" class="mini" data-act="del" data-f="${F}" data-p="offers" data-i="${i}" aria-label="Quitar">✕</button></div>`;
  const obs = ([k, v], i) => `<div class="arow" style="--cols:1fr 2fr auto"><input list="itemNames" data-obs="k" data-i="${i}" value="${esc(k)}" aria-label="Objeto"><textarea data-obs="v" data-i="${i}" aria-label="Nota">${esc(v)}</textarea><button type="button" class="mini" data-act="obsdel" data-i="${i}" aria-label="Quitar">✕</button></div>`;
  return `<h2>Mercado</h2><p class="lead">«Qué se vende y a cuánto», los precios de «¿Cuánto vale una vuelta?» y la nota de mercado de cada ficha.</p>
  <div class="card"><h3>Qué se vende y a cuánto</h3><div class="fgrid2">
    ${fld(F, 'lead', 'Introducción', { t: 'area', wide: true })}${fld(F, 'period', 'Fecha que sale en las fichas', { wide: true, ph: 'Mercado visto del 11 al 21-12-2026.' })}
    ${fld(F, 'sells', 'Se vende (uno por línea)', { t: 'lines', wide: true })}${fld(F, 'nosell', 'Casi no se vende (uno por línea)', { t: 'lines', wide: true })}</div></div>
  <div class="card"><h3>Ventas vistas</h3><p class="note">Objeto · se vendió a · no se vendió a.</p>${M.sales.map(sale).join('')}<div class="abar" style="margin-top:8px">${addBtn(F, 'sales', 'sale', 'Añadir venta')}</div></div>
  <div class="card"><h3>Equipo en venta</h3>${fld(F, 'offersTitle', 'Título', { ph: 'Equipo en venta el 21-12' })}<p class="note">Objeto · precio pedido.</p>${M.offers.map(offer).join('')}<div class="abar" style="margin-top:8px">${addBtn(F, 'offers', 'offer', 'Añadir objeto')}</div></div>
  <div class="card"><h3>¿Cuánto vale una vuelta?</h3><div class="fgrid2">
    ${fld(F, 'value.ess', 'Esencia del Velo', { t: 'num' })}${fld(F, 'value.pel', 'Pelaje', { t: 'num' })}${fld(F, 'value.pla', 'Placa', { t: 'num' })}${fld(F, 'value.fra', 'Fragmento de maná', { t: 'num' })}
    ${fld(F, 'value.note', 'Nota de los precios', { t: 'area', wide: true })}</div></div>
  <div class="card"><h3>Nota de mercado de cada ficha (${obsRows.length})</h3><p class="note">El nombre tiene que ser igual al del objeto. Elige de la lista para no equivocarte.</p>
    ${obsRows.map(obs).join('')}<div class="abar" style="margin-top:8px"><button type="button" class="btn" data-act="obsadd">Añadir nota</button></div></div>`;
}

function vDiarias() {
  const F = 'dailies', D = cur.dailies, codes = Object.entries(D.quests).map(([k, v]) => [k, `${v[0]} (${v[1]} de oro)`]);
  const wd = iso => ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'][new Date(Date.parse(iso + 'T00:00:00Z')).getUTCDay()] || '';
  const day = (d, i) => `<div class="arow" style="--cols:160px repeat(5,1fr) auto"><label class="af"><span>${wd(d.d)}</span><input type="date" data-f="${F}" data-p="days.${i}.d" data-t="date" value="${esc(d.d)}"></label>${d.q.map((c, j) => `<select data-f="${F}" data-p="days.${i}.q.${j}" data-t="text" aria-label="Misión ${j + 1}">${codes.map(([k, l]) => `<option value="${k}"${k === c ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`).join('')}<button type="button" class="mini" data-act="del" data-f="${F}" data-p="days" data-i="${i}" aria-label="Quitar">✕</button></div>`;
  return `<h2>Diarias</h2><p class="lead">Las 5 misiones de cada día. Cambian a las 22:00 de Colombia. La página muestra hoy y los 6 días siguientes.</p>
  <div class="card"><div class="abar">${addBtn(F, 'days', 'day', 'Añadir el día siguiente')}<button type="button" class="btn" data-act="sortdays">Ordenar por fecha</button></div></div>
  <div class="card">${D.days.map(day).join('')}</div>`;
}

// Textos de objetos: qué hace la pasiva (fx), otras notas (note) y el texto del juego (desc).
const OCATS = [['weapons', 'Armas', 4], ['armors', 'Armaduras', 2], ['rings', 'Anillos', 2], ['mounts', 'Monturas', -1], ['materials', 'Materiales', -1]];
const normA = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const txOf = n => ((cur.items.texts || {})[n]) || {};
function objState(k, r) {
  const pc = OCATS.find(c => c[0] === k)[2], p = pc >= 0 ? r[pc] : '', t = txOf(r[0]);
  if (p && !t.fx) return ['warn', 'Falta qué hace'];
  if (t.fx || t.note || t.desc) return ['good', 'Con texto'];
  return ['dim', p ? '' : 'Sin pasiva'];
}
function objList() {
  const [k, , pc] = OCATS.find(c => c[0] === objCat), q = normA(objQ), rows = cur.items[k] || [];
  const list = rows.map((r, i) => [r, i]).filter(([r]) => {
    const t = txOf(r[0]), p = pc >= 0 ? r[pc] : '';
    if (objMiss && !(p && !t.fx)) return false;
    return !q || normA([r[0], p, t.fx, t.note, t.desc].join(' ')).includes(q);
  });
  if (!list.length) return '<p class="note">Nada coincide.</p>';
  return list.map(([r, i]) => {
    const t = txOf(r[0]), [cls, lab] = objState(k, r), n = esc(r[0]);
    return `<details class="card obj"><summary><b>${n}</b>${pc >= 0 && r[pc] ? ` <small>${esc(r[pc])}</small>` : ''}${lab ? ` <span class="pill ${cls}" data-chip="${n}">${lab}</span>` : ` <span class="pill dim" data-chip="${n}" hidden></span>`}</summary>
      <div class="fgrid2">${pc >= 0 ? `<label class="af wide">Nombre de la pasiva<input data-f="items" data-p="${k}.${i}.${pc}" data-t="text" data-pn="${n}" value="${esc(r[pc])}" placeholder="(sin pasiva)"><small>En los báculos, el que se usa al mantener el ataque empieza con «Mantener:».</small></label>` : ''}
        <label class="af wide">Qué hace${pc >= 0 ? ' (la pasiva o la habilidad)' : ''}<textarea data-tx="fx" data-n="${n}" placeholder="Ej.: +3% de oro por cada kill.">${esc(t.fx)}</textarea></label>
        <label class="af wide">Otras notas<textarea data-tx="note" data-n="${n}" placeholder="Cuántos enemigos golpea, cómo escala, cambios del parche…">${esc(t.note)}</textarea></label>
        <label class="af wide">Texto del juego<textarea data-tx="desc" data-n="${n}" placeholder="La descripción tal como sale en el juego.">${esc(t.desc)}</textarea></label></div></details>`;
  }).join('');
}
function objCount() {
  let tot = 0, ok = 0;
  [['weapons', 4], ['armors', 2], ['rings', 2]].forEach(([k, pc]) => (cur.items[k] || []).forEach(r => { if (r[pc]) { tot++; if (txOf(r[0]).fx) ok++; } }));
  return `${ok} de ${tot} pasivas tienen su efecto escrito.`;
}
function vObjetos() {
  return `<h2>Textos de objetos</h2><p class="lead">Lo que sale en el Grimorio debajo de cada objeto: qué hace su pasiva o habilidad, otras notas y el texto del juego. Los jugadores también pueden buscar por estos textos.</p>
  <div class="card"><div class="abar">${OCATS.map(([k, l]) => `<button type="button" class="btn${k === objCat ? ' pri' : ''}" data-act="objcat" data-k="${k}">${l}</button>`).join('')}</div>
    <div class="fgrid2"><label class="af">Buscar<input id="objQ" value="${esc(objQ)}" placeholder="Nombre, pasiva o efecto"></label>
    <label class="af chk"><input type="checkbox" id="objMiss"${objMiss ? ' checked' : ''}> Solo las pasivas que no dicen qué hacen</label></div>
    <p class="note" id="objCnt">${objCount()}</p></div>
  <div id="objList">${objList()}</div>`;
}

function vAvanzado() {
  const opts = Object.keys(FILES).map(k => `<option value="${k}"${k === advFile ? ' selected' : ''}>${k}.json · ${FILES[k]}${changed(k) ? ' (con cambios)' : ''}</option>`).join('');
  const info = cur[advFile] && cur[advFile]._info ? `<p class="note">${esc(cur[advFile]._info)}</p>` : '';
  return `<h2>Datos avanzados</h2><p class="lead">El archivo completo en JSON, para lo que no tiene formulario (mobs, ruta, objetos, botín, forja, temas del parche…). Revisa con «Comprobar» antes de aplicar.</p>
  <div class="card"><div class="abar"><label class="af" style="min-width:280px">Archivo<select id="advSel">${opts}</select></label></div>${info}
    <textarea class="jsonbox" id="advBox" spellcheck="false" aria-label="Contenido JSON">${esc(JSON.stringify(cur[advFile], null, 2))}</textarea>
    <div class="abar"><button type="button" class="btn" data-act="advcheck">Comprobar</button><button type="button" class="btn pri" data-act="advapply">Aplicar</button><button type="button" class="btn danger" data-act="discard" data-f="${advFile}">Descartar mis cambios de este archivo</button></div>
    <div class="vlist" id="advMsg"></div></div>`;
}

function vPublicar() {
  const ch = changedList(), issues = CurValidate.check(cur), errs = issues.filter(x => x.level === 'error');
  const gh = (() => { try { return JSON.parse(localStorage.getItem('cur:gh') || '{}'); } catch (e) { return {}; } })();
  const vl = issues.length ? issues.map(x => `<div class="${x.level}">${x.level === 'error' ? '✕' : '!'} <b>${x.file}.json</b>: ${esc(x.msg)}</div>`).join('') : '<div class="ok">✓ Todos los datos pasan la revisión.</div>';
  const rows = ch.length ? ch.map(f => `<div class="chg"><div><b>data/${f}.json</b> · ${FILES[f]}<br><small>${(dumps(cur[f]).length / 1024).toFixed(1)} KB (antes ${(dumps(orig[f]).length / 1024).toFixed(1)} KB)</small></div><div class="abar"><button type="button" class="btn" data-act="dl" data-f="${f}">Descargar</button><button type="button" class="btn danger" data-act="discard" data-f="${f}">Descartar</button></div></div>`).join('') : '<p class="note">No hay cambios sin publicar.</p>';
  return `<h2>Publicar</h2><p class="lead">Revisa, descarga o sube a GitHub los archivos que cambiaste.</p>
  <div class="card"><h3>Revisión</h3><div class="vlist">${vl}</div></div>
  <div class="card"><h3>Archivos con cambios (${ch.length})</h3><div class="alist">${rows}</div>
    ${ch.length > 1 ? '<div class="abar" style="margin-top:10px"><button type="button" class="btn" data-act="dlall">Descargar todos</button></div>' : ''}
    <p class="note">Opción 1, sin token: descarga los archivos y reemplázalos en la carpeta <code>data/</code> de tu repositorio (en GitHub: «Add file» → «Upload files»).</p></div>
  <div class="card"><h3>Opción 2: publicar directo en GitHub</h3>
    <p class="note">Necesitas un token «fine-grained» solo para el repositorio de la página, con permiso <b>Contents: Read and write</b> (<a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">crear token</a>). El token se usa solo desde este navegador para hablar con GitHub y no se guarda en la página.</p>
    <div class="fgrid2">
      <label class="af">Usuario u organización<input id="ghOwner" value="${esc(gh.owner || '')}" placeholder="Mars"></label>
      <label class="af">Repositorio<input id="ghRepo" value="${esc(gh.repo || '')}" placeholder="cursedon-web"></label>
      <label class="af">Rama<input id="ghBranch" value="${esc(gh.branch || 'main')}"></label>
      <label class="af">Carpeta del proyecto en el repositorio<input id="ghDir" value="${esc(gh.dir || '')}" placeholder="(vacío si está en la raíz)"></label>
      <label class="af wide">Token<input id="ghToken" type="password" autocomplete="off" value="${esc(sessionStorage.getItem('cur:gh:token') || memToken)}"></label>
      <label class="af chk wide"><input type="checkbox" id="ghRemember"${sessionStorage.getItem('cur:gh:token') ? ' checked' : ''}> Recordar el token mientras esta pestaña esté abierta</label>
      <label class="af wide">Mensaje del cambio<input id="ghMsg" value="Datos: actualizados desde el panel de admin"></label></div>
    <div class="abar" style="margin-top:10px"><button type="button" class="btn pri" data-act="gh"${ch.length && !errs.length ? '' : ' disabled'}>Publicar ${ch.length} archivo${ch.length === 1 ? '' : 's'} en GitHub</button>${errs.length ? '<span class="note">Corrige los errores de la revisión antes de publicar.</span>' : ''}</div>
    <div class="vlist" id="ghLog"></div>
    <p class="note">Si la página está en GitHub Pages, se actualiza sola en uno o dos minutos. Los jugadores ven los datos nuevos al volver a abrirla.</p></div>`;
}

// ---------- eventos ----------
function onField(e) {
  const el = e.target;
  if (el.id === 'objQ') { objQ = el.value; $('#objList').innerHTML = objList(); return; }
  if (el.id === 'objMiss') { objMiss = el.checked; $('#objList').innerHTML = objList(); return; }
  if (el.dataset.tx) {
    const n = el.dataset.n, k = el.dataset.tx, T = cur.items.texts || (cur.items.texts = {}), o = Object.assign({}, T[n]), v = el.value.trim();
    if (v) o[k] = v; else delete o[k];
    if (Object.keys(o).length) T[n] = o; else delete T[n];
    save('items'); objChip(n); return;
  }
  if (el.dataset.obs) {
    const i = +el.dataset.i; obsRows[i][el.dataset.obs === 'k' ? 0 : 1] = el.value; syncObs(); return;
  }
  const f = el.dataset.f, p = el.dataset.p, t = el.dataset.t;
  if (!f || !p || !cur[f]) return;
  let v = el.value;
  if (t === 'bool') v = el.checked;
  else if (t === 'num') v = v === '' ? null : Number(v);
  else if (t === 'lines') v = v.split('\n').map(x => x.trim()).filter(Boolean);
  setP(cur[f], p, v); save(f);
  if (el.dataset.pn) objChip(el.dataset.pn);
}
function objChip(n) {
  const k = objCat, r = (cur.items[k] || []).find(x => x[0] === n), el = document.querySelector(`[data-chip="${CSS.escape(n)}"]`);
  if (r && el) { const [cls, lab] = objState(k, r); el.className = 'pill ' + cls; el.textContent = lab; el.hidden = !lab; }
  const c = $('#objCnt'); if (c) c.textContent = objCount();
}
$('#aBody').addEventListener('input', onField);
$('#aBody').addEventListener('change', e => { if (e.target.id === 'advSel') { advFile = e.target.value; render(); } else if (e.target.tagName === 'SELECT' || e.target.type === 'checkbox') onField(e); });
$('#aNav').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; view = b.dataset.v; render(); scrollTo(0, 0); });
$('#aBody').addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, f = b.dataset.f, p = b.dataset.p, i = +b.dataset.i;
  const arr = f && p ? getP(cur[f], p) : null;
  if (act === 'add') { arr.push(TPL[b.dataset.tpl]()); save(f); render(); }
  else if (act === 'del') { if (!confirm('¿Quitar este elemento?')) return; arr.splice(i, 1); save(f); render(); }
  else if (act === 'up' && i > 0) { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; save(f); render(); }
  else if (act === 'down' && i < arr.length - 1) { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; save(f); render(); }
  else if (act === 'objcat') { objCat = b.dataset.k; render(); }
  else if (act === 'obsadd') { obsExtra++; render(); const ins = document.querySelectorAll('[data-obs="k"]'); ins[ins.length - 1]?.focus(); }
  else if (act === 'obsdel') { obsRows.splice(i, 1); syncObs(); render(); }
  else if (act === 'sortdays') { cur.dailies.days.sort((a, b2) => a.d.localeCompare(b2.d)); save('dailies'); render(); }
  else if (act === 'newpatch') {
    if (!confirm('¿Empezar un parche nuevo? El actual pasa a «Parche anterior» y las notas quedan vacías. Puedes deshacerlo con «Descartar» en Publicar.')) return;
    const P = cur.patch;
    P.previous = { title: `Parche anterior: ${dmy(P.date)}, ${P.title}`, items: P.notes.slice(0, 6).map(n => n.t.replace(/\.?$/, '.')) };
    Object.assign(P, { version: '', title: '', summary: '', lead: '', date: today(), notes: [] });
    save('patch'); render(); toast('Listo: completa los datos y añade las notas del parche nuevo.');
  }
  else if (act === 'advcheck' || act === 'advapply') {
    const msg = $('#advMsg');
    let val;
    try { val = JSON.parse($('#advBox').value); } catch (err) { msg.innerHTML = `<div class="error">✕ El JSON no es válido: ${esc(err.message)}</div>`; return; }
    const test = Object.assign({}, cur, { [advFile]: val }), issues = CurValidate.check(test).filter(x => x.file === advFile || (advFile === 'mobs' && x.file === 'route'));
    msg.innerHTML = issues.length ? issues.map(x => `<div class="${x.level}">${x.level === 'error' ? '✕' : '!'} ${esc(x.msg)}</div>`).join('') : '<div class="ok">✓ Sin problemas.</div>';
    if (act === 'advapply') { cur[advFile] = val; save(advFile); toast(`Aplicado a ${advFile}.json (borrador).`); renderNav(); }
  }
  else if (act === 'discard') { if (!confirm(`¿Descartar tus cambios de ${f}.json?`)) return; cur[f] = clone(orig[f]); save(f); render(); toast('Cambios descartados.'); }
  else if (act === 'dl') download(f);
  else if (act === 'dlall') { for (const x of changedList()) { download(x); await new Promise(r => setTimeout(r, 400)); } }
  else if (act === 'gh') publishGH(b);
});
function syncObs() { cur.market.obs = Object.fromEntries(obsRows.filter(r => r[0].trim()).map(r => [r[0].trim(), r[1]])); obsExtra = obsRows.filter(r => !r[0].trim()).length; save('market'); }
function download(f) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([dumps(cur[f])], { type: 'application/json' }));
  a.download = f + '.json'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const b64 = str => { const bytes = new TextEncoder().encode(str); let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(bin); };
async function publishGH(btn) {
  const owner = $('#ghOwner').value.trim(), repo = $('#ghRepo').value.trim(), branch = $('#ghBranch').value.trim() || 'main', dir = $('#ghDir').value.trim().replace(/^\/|\/$/g, ''), token = $('#ghToken').value.trim(), message = $('#ghMsg').value.trim() || 'Datos: actualizados desde el panel de admin';
  const log = $('#ghLog'), line = (cls, t) => log.insertAdjacentHTML('beforeend', `<div class="${cls}">${t}</div>`);
  log.innerHTML = '';
  if (!owner || !repo || !token) { line('error', '✕ Completa usuario, repositorio y token.'); return; }
  localStorage.setItem('cur:gh', JSON.stringify({ owner, repo, branch, dir }));
  $('#ghRemember').checked ? sessionStorage.setItem('cur:gh:token', token) : sessionStorage.removeItem('cur:gh:token');
  btn.disabled = true;
  const H = { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token, 'X-GitHub-Api-Version': '2022-11-28' };
  let ok = 0;
  for (const f of changedList()) {
    const path = (dir ? dir + '/' : '') + 'data/' + f + '.json', url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path}`;
    try {
      let sha;
      const g = await fetch(url + '?ref=' + encodeURIComponent(branch), { headers: H });
      if (g.ok) sha = (await g.json()).sha; else if (g.status !== 404) throw new Error(g.status === 401 ? 'el token no sirve (401)' : g.status === 403 ? 'el token no tiene permiso (403)' : 'GitHub respondió ' + g.status);
      const r = await fetch(url, { method: 'PUT', headers: Object.assign({ 'Content-Type': 'application/json' }, H), body: JSON.stringify({ message: `${message} (${f}.json)`, content: b64(dumps(cur[f])), branch, sha }) });
      if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.message || 'GitHub respondió ' + r.status); }
      orig[f] = clone(cur[f]); localStorage.removeItem('cur:draft:' + f); ok++;
      line('ok', `✓ ${esc(path)} publicado.`);
    } catch (err) { line('error', `✕ ${esc(path)}: ${esc(err.message)}`); }
  }
  btn.disabled = false; renderNav();
  if (ok) toast(`${ok} archivo${ok === 1 ? '' : 's'} publicado${ok === 1 ? '' : 's'} en GitHub.`);
}

// ---------- candado ----------
// El panel solo se abre con un token de GitHub de alguien que puede cambiar el repositorio.
// En un servidor local (node tools/serve.mjs) se abre directo; con ?lock=1 se puede probar el candado.
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !new URLSearchParams(location.search).has('lock');
const ghCfg = () => { try { return JSON.parse(localStorage.getItem('cur:gh') || '{}'); } catch (e) { return {}; } };
async function checkToken(owner, repo, token) {
  let r;
  try {
    r = await fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`, { headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token, 'X-GitHub-Api-Version': '2022-11-28' } });
  } catch (e) { throw new Error('No se pudo hablar con GitHub. Revisa tu conexión.'); }
  if (r.status === 401) throw new Error('El token no sirve: revisa que esté bien copiado y que no haya vencido.');
  if (r.status === 404) throw new Error('No encontré ese repositorio: revisa el usuario y el nombre.');
  if (!r.ok) throw new Error('GitHub respondió ' + r.status + '.');
  const p = (await r.json()).permissions || {};
  if (!(p.push || p.maintain || p.admin)) throw new Error('Ese token no puede cambiar este repositorio.');
}
function showLock() {
  const gh = ghCfg();
  $('#aLock').hidden = false; $('.adm-intro').hidden = true; $('.adm-cols').hidden = true; $('#hdPrev').hidden = true;
  $('#aLock').innerHTML = `<div class="card lock-card"><h2>Panel de admin</h2>
    <p class="lead">Este panel es solo para quien mantiene la página. Si eres jugador, aquí no hay nada que hacer: <a href="./">vuelve a la página</a>.</p>
    <form id="lkForm" class="fgrid2">
      <label class="af">Usuario u organización<input id="lkOwner" value="${esc(gh.owner || '')}" autocomplete="username" required></label>
      <label class="af">Repositorio<input id="lkRepo" value="${esc(gh.repo || '')}" placeholder="cursedon-web" required></label>
      <label class="af wide">Token de GitHub<input id="lkToken" type="password" autocomplete="off" required></label>
      <label class="af chk wide"><input type="checkbox" id="lkRemember"> Recordar el token mientras esta pestaña esté abierta</label>
      <div class="abar wide"><button type="submit" class="btn pri" id="lkGo">Entrar</button></div>
    </form>
    <div class="vlist" id="lkMsg"></div>
    <p class="note">El token solo se manda a GitHub para comprobar que puedes cambiar el repositorio. No se guarda en la página.</p></div>`;
  $('#lkForm').addEventListener('submit', async e => {
    e.preventDefault();
    const owner = $('#lkOwner').value.trim(), repo = $('#lkRepo').value.trim(), token = $('#lkToken').value.trim(), btn = $('#lkGo');
    btn.disabled = true; $('#lkMsg').innerHTML = '<div class="ok">Comprobando con GitHub…</div>';
    try {
      await checkToken(owner, repo, token);
      localStorage.setItem('cur:gh', JSON.stringify(Object.assign({ branch: 'main', dir: '' }, ghCfg(), { owner, repo })));
      memToken = token;
      $('#lkRemember').checked ? sessionStorage.setItem('cur:gh:token', token) : sessionStorage.removeItem('cur:gh:token');
      showApp();
    } catch (err) { $('#lkMsg').innerHTML = `<div class="error">✕ ${esc(err.message)}</div>`; btn.disabled = false; }
  });
}
function showApp() {
  $('#aLock').hidden = true; $('#aLock').innerHTML = ''; $('.adm-intro').hidden = false; $('.adm-cols').hidden = false; $('#hdPrev').hidden = false;
  render();
  if (changedList().length) toast(`Tienes cambios sin publicar en ${changedList().length} archivo${changedList().length === 1 ? '' : 's'}.`, 4000);
}

// ---------- inicio ----------
(async () => {
  try {
    const [data, sprite] = await Promise.all([
      Promise.all(Object.keys(FILES).map(async f => { const r = await fetch('data/' + f + '.json', { cache: 'no-cache' }); if (!r.ok) throw new Error(f); return [f, await r.json()]; })),
      fetch('assets/icons.svg').then(r => r.text())]);
    for (const [f, d] of data) {
      orig[f] = d;
      let dr = null; try { dr = JSON.parse(localStorage.getItem('cur:draft:' + f) || 'null'); } catch (e) {}
      cur[f] = dr || clone(d);
    }
    ICONS = [...sprite.matchAll(/<symbol id="([^"]+)"/g)].map(m => m[1]).sort();
    const names = [...cur.items.materials, ...cur.items.weapons, ...cur.items.armors, ...cur.items.rings, ...cur.items.mounts].map(r => r[0]);
    document.body.insertAdjacentHTML('beforeend', `<datalist id="itemNames">${names.map(n => `<option value="${esc(n)}">`).join('')}</datalist>`);
    const v = location.hash.slice(1); if (SECTIONS.some(s => s[0] === v)) view = v;
    let open = LOCAL;
    if (!open) {
      const gh = ghCfg(), t = sessionStorage.getItem('cur:gh:token');
      if (gh.owner && gh.repo && t) { try { await checkToken(gh.owner, gh.repo, t); memToken = t; open = true; } catch (e) {} }
    }
    open ? showApp() : showLock();
  } catch (e) {
    $('#aLock').hidden = true; $('.adm-cols').hidden = false;
    $('#aBody').innerHTML = `<div class="card"><b>No se pudieron cargar los datos.</b><p class="note">${location.protocol === 'file:' ? 'Abre el panel desde un servidor: <code>node tools/serve.mjs</code> y entra a <code>http://localhost:5173/admin.html</code>.' : 'Revisa tu conexión y vuelve a cargar.'}</p></div>`;
  }
})();
})();
