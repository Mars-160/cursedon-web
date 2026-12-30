// Cursedon · Validación de los datos (data/*.json).
// La usan el panel de admin (en el navegador) y tools/validate-data.mjs (en Node / GitHub Actions).
(function (root) {
  'use strict';
  const DATE = /^\d{4}-\d{2}-\d{2}$/;
  const isStr = v => typeof v === 'string';
  const isNum = v => typeof v === 'number' && isFinite(v);
  const isArr = Array.isArray;
  const isObj = v => v && typeof v === 'object' && !isArr(v);
  const okDate = v => isStr(v) && DATE.test(v) && !isNaN(Date.parse(v + 'T00:00:00Z'));

  function check(all) {
    const out = [];
    const err = (file, msg) => out.push({ file, level: 'error', msg });
    const warn = (file, msg) => out.push({ file, level: 'warn', msg });
    const need = (file, cond, msg) => { if (!cond) err(file, msg); return cond; };

    const meta = all.meta;
    if (need('meta', isObj(meta), 'No es un objeto.')) {
      need('meta', isObj(meta.site) && isStr(meta.site.version) && meta.site.version.trim(), 'Falta la versión de la página (site.version).');
      need('meta', isObj(meta.site) && okDate(meta.site.dataDate), 'La fecha de los datos (site.dataDate) debe ser AAAA-MM-DD.');
      need('meta', isObj(meta.site) && isStr(meta.site.creator) && meta.site.creator.trim(), 'Falta el creador (site.creator).');
      need('meta', isObj(meta.client) && isStr(meta.client.version) && (meta.client.build == null || isNum(meta.client.build)), 'Cliente: versión (texto) y build (número o vacío).');
      if (isObj(meta.notice)) {
        need('meta', ['info', 'warn', 'good'].includes(meta.notice.type), 'El tipo de aviso debe ser info, warn o good.');
        if (meta.notice.enabled && !(meta.notice.text || '').trim()) warn('meta', 'El aviso está encendido pero no tiene texto: no se va a mostrar.');
      }
      if (isObj(meta.discord) && meta.discord.enabled && !(meta.discord.clientId || '').trim()) warn('meta', 'Discord está encendido sin clientId: el botón no se va a mostrar.');
      if (isObj(meta.discord) && meta.discord.clientId && !/^\d{17,20}$/.test(String(meta.discord.clientId).trim())) need('meta', false, 'discord.clientId debe ser el ID de la aplicación: solo números (17 a 20).');
      if (isObj(meta.discord) && meta.discord.publicKey && !/^[0-9a-f]{64}$/i.test(String(meta.discord.publicKey).trim())) need('meta', false, 'discord.publicKey debe ser la clave pública de Discord: 64 letras y números (0-9, a-f).');
    }

    const p = all.patch;
    if (need('patch', isObj(p), 'No es un objeto.')) {
      need('patch', okDate(p.date), 'La fecha del parche debe ser AAAA-MM-DD.');
      need('patch', isStr(p.title) && p.title.trim(), 'Falta el título del parche.');
      need('patch', isStr(p.version) && p.version.trim(), 'Falta la versión del parche.');
      need('patch', p.build == null || isNum(p.build), 'El build del parche debe ser un número (o quedar vacío si no se conoce).');
      need('patch', isNum(p.top) && p.top > 0, '«Notas visibles» debe ser un número mayor que 0.');
      const cats = isObj(p.categories) ? p.categories : {}, imps = isObj(p.impacts) ? p.impacts : {};
      need('patch', Object.keys(cats).length > 0, 'Faltan las categorías de las notas.');
      if (need('patch', isArr(p.notes), 'Las notas deben ser una lista.')) {
        p.notes.forEach((n, i) => {
          const w = `Nota ${i + 1}`;
          need('patch', isStr(n.t) && n.t.trim(), `${w}: falta el título.`);
          need('patch', isStr(n.d), `${w}: falta la descripción.`);
          need('patch', n.c in cats, `${w}: la categoría «${n.c}» no existe.`);
          need('patch', n.imp in imps, `${w}: el efecto «${n.imp}» no existe.`);
          if (n.to && (!isArr(n.to) || n.to.length !== 3)) err('patch', `${w}: el enlace debe tener pestaña, sección y texto.`);
        });
        if (!p.notes.length) warn('patch', 'El parche no tiene notas.');
      }
      if (need('patch', isArr(p.tiles), 'Las fichas deben ser una lista.')) p.tiles.forEach((t, i) => need('patch', isStr(t.label) && isStr(t.value), `Ficha ${i + 1}: faltan nombre o valor.`));
      if (need('patch', isArr(p.ranks), 'Los rankings deben ser una lista.')) p.ranks.forEach((r, i) => need('patch', isStr(r.title) && isArr(r.items) && isArr(r.pill) && r.pill.length === 2, `Ranking ${i + 1}: faltan título, etiqueta o puntos.`));
    }

    const mk = all.market;
    if (need('market', isObj(mk), 'No es un objeto.')) {
      if (mk.obs !== undefined) need('market', isObj(mk.obs) && Object.values(mk.obs).every(isStr), 'Las notas por objeto deben ser textos.');
      ['sells', 'nosell'].forEach(k => { if (mk[k] !== undefined) need('market', isArr(mk[k]) && mk[k].every(isStr), `«${k}» debe ser una lista de textos.`); });
      need('market', isObj(mk.value) && ['ess', 'pel', 'pla', 'fra'].every(k => isNum(mk.value[k]) && mk.value[k] >= 0), 'Los precios de «¿Cuánto vale una vuelta?» deben ser números.');
      if (all.items && isObj(mk.obs)) {
        const names = new Set([...(all.items.materials || []), ...(all.items.weapons || []), ...(all.items.armors || []), ...(all.items.rings || []), ...(all.items.mounts || [])].map(r => r[0]));
        Object.keys(mk.obs).forEach(k => { if (!names.has(k)) warn('market', `La nota de «${k}» no coincide con ningún objeto: no se va a ver en ninguna ficha.`); });
      }
    }

    const dl = all.dailies;
    if (need('dailies', isObj(dl) && isObj(dl.quests) && isArr(dl.days), 'Faltan las misiones o los días.')) {
      let prev = '';
      dl.days.forEach((d, i) => {
        const w = `Día ${i + 1} (${d && d.d})`;
        if (!need('dailies', d && okDate(d.d), `${w}: fecha inválida.`)) return;
        if (prev && d.d <= prev) err('dailies', `${w}: las fechas deben ir en orden y sin repetirse.`);
        prev = d.d;
        need('dailies', isArr(d.q) && d.q.length === 5, `${w}: debe tener 5 misiones.`);
        (d.q || []).forEach(c => need('dailies', c in dl.quests, `${w}: la misión «${c}» no existe.`));
      });
    }

    const mb = all.mobs;
    if (need('mobs', isObj(mb) && isArr(mb.mobs), 'Falta la lista de mobs.')) {
      const seen = new Set();
      mb.mobs.forEach((m, i) => {
        const w = `Mob ${i + 1} (${m && m.n})`;
        need('mobs', isStr(m.k) && !seen.has(m.k), `${w}: la clave «${m.k}» falta o se repite.`); seen.add(m.k);
        need('mobs', isStr(m.n) && isNum(m.xp) && isArr(m.o) && m.o.length === 2, `${w}: faltan nombre, XP u oro.`);
      });
      const rt = all.route;
      if (need('route', isObj(rt) && isArr(rt.stops) && isNum(rt.lap) && isObj(rt.respawn), 'Faltan paradas, minutos por vuelta o reapariciones.')) {
        rt.stops.forEach((s, i) => (s.mobs || []).forEach(([k, n]) => need('route', seen.has(k) && isNum(n), `Parada ${i + 1}: el mob «${k}» no existe o su cantidad no es un número.`)));
      }
    }

    const it = all.items;
    if (need('items', isObj(it), 'No es un objeto.')) {
      const rows = (k, len) => need('items', isArr(it[k]) && it[k].every(r => isArr(r) && r.length === len && isStr(r[0])), `«${k}»: cada fila debe tener ${len} columnas y un nombre.`);
      rows('materials', 7); rows('weapons', 7); rows('armors', 5); rows('rings', 5); rows('mounts', 3);
      if (it.texts !== undefined && need('items', isObj(it.texts), '«texts» debe ser un objeto: nombre del objeto → { fx, note, desc }.')) {
        const names = new Set(['materials', 'weapons', 'armors', 'rings', 'mounts'].flatMap(k => (isArr(it[k]) ? it[k] : []).map(r => r[0])));
        Object.entries(it.texts).forEach(([n, t]) => {
          if (!names.has(n)) warn('items', `Textos de «${n}»: no hay ningún objeto con ese nombre.`);
          if (need('items', isObj(t), `Textos de «${n}»: deben ser un objeto.`)) Object.entries(t).forEach(([k, v]) => {
            need('items', ['fx', 'note', 'desc'].includes(k), `Textos de «${n}»: «${k}» no se usa (solo fx, note y desc).`);
            need('items', isStr(v), `Textos de «${n}»: «${k}» debe ser texto.`);
          });
        });
      }
    }
    const lt = all.loot;
    if (need('loot', isObj(lt) && isArr(lt.tables) && isArr(lt.lootKeys) && isArr(lt.rare) && isArr(lt.perLap), 'Faltan tablas de botín.')) {
      need('loot', lt.tables.length === lt.lootKeys.length, 'Cada tabla de botín necesita su mob en lootKeys.');
    }
    const fg = all.forge;
    need('forge', isObj(fg) && isObj(fg.smiths) && isArr(fg.recipes), 'Faltan herreros o recetas.');
    return out;
  }

  const api = { check };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CurValidate = api;
})(typeof self !== 'undefined' ? self : this);
