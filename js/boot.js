// Fragmentos del Grimorio · Cargador de la página (creado por Mars).
// 1) Lee los datos del juego (data/*.json). 2) Pone los íconos. 3) Carga el código en orden.
// Con ?preview=1 usa los borradores del panel de admin guardados en este navegador.
(() => {
'use strict';
const DATA_FILES = ['meta', 'patch', 'mobs', 'route', 'items', 'loot', 'forge', 'market', 'dailies'];
const APP_SCRIPTS = [
  'js/app/01-utilidades.js',
  'js/app/02-datos-del-juego.js',
  'js/app/03-render.js',
  'js/app/10-inicio.js',
  'js/app/11-grimorio.js',
  'js/app/12-farmeo.js',
  'js/app/13-experiencia.js',
  'js/app/14-mapa.js',
  'js/app/15-objetos.js',
  'js/app/16-forja.js',
  'js/app/18-build.js',
  'js/app/19-clanes.js',
  'js/app/20-rankings.js',
  'js/app/21-calendario.js',
  'js/app/22-ver-mas.js',
  'js/app/23-ficha.js',
  'js/app/24-buscador.js',
  'js/app/25-navegacion.js',
  'js/app/26-parche.js',
  'js/app/27-tooltip.js',
  'js/app/28-procesion.js',
  'js/app/29-pociones.js',
  'js/app/30-jefes.js',
  'js/app/31-tier.js',
  'js/app/32-forja-tengo.js',
  'js/app/33-mapa-cofres.js',
  'js/app/34-portada.js',
  'js/app/35-direcciones.js',
  'js/app/99-arranque.js',
  'js/auth/discord.js'
];
const params = new URLSearchParams(location.search);
const preview = params.has('preview');
// js/app.js es la unión de APP_SCRIPTS (node tools/build.mjs); con ?dev=1 se cargan los archivos sueltos.
const BUNDLE = params.has('dev') ? null : 'js/app.js';
const boot = document.getElementById('boot');
// Dentro de Discord (Actividad, en <id>.discordsays.com): saludo con Discord y enlaces externos (js/discord-actividad.js).
if (/\.discordsays\.com$/.test(location.hostname)) {
  const m = document.createElement('script'); m.type = 'module'; m.src = 'js/discord-actividad.js'; document.head.appendChild(m);
}

function fail(err) {
  console.error(err);
  const local = location.protocol === 'file:';
  boot.classList.add('err');
  boot.innerHTML = local
    ? '<b>Abre el aplicativo desde un servidor</b><span>Los navegadores no dejan leer los datos abriendo el archivo directo.<br>En la carpeta del proyecto ejecuta <code>node tools/serve.mjs</code> y entra a <code>http://localhost:5173</code>.</span>'
    : '<b>No se pudieron cargar los datos</b><span>Revisa tu conexión y vuelve a cargar la página.</span><button class="btn" type="button" id="bootRetry">Volver a cargar</button>';
  const retry = document.getElementById('bootRetry');
  if (retry) retry.addEventListener('click', () => location.reload()); // sin onclick en el HTML: lo exige la política de seguridad
}

async function readJSON(name) {
  if (preview) {
    try { const t = localStorage.getItem('cur:draft:' + name); if (t) return JSON.parse(t); } catch (e) {}
  }
  const r = await fetch('data/' + name + '.json', { cache: 'no-cache' });
  if (!r.ok) throw new Error('data/' + name + '.json: ' + r.status);
  return r.json();
}

function loadScripts(list) {
  return new Promise((resolve, reject) => {
    let left = list.length;
    for (const src of list) {
      const el = document.createElement('script');
      el.src = src; el.async = false;  // se ejecutan en orden
      el.onload = () => { if (--left === 0) resolve(); };
      el.onerror = () => reject(new Error('No cargó ' + src));
      document.body.appendChild(el);
    }
  });
}

(async () => {
  const [entries, sprite] = await Promise.all([
    Promise.all(DATA_FILES.map(async n => [n, await readJSON(n)])),
    fetch('assets/icons.svg').then(r => { if (!r.ok) throw new Error('assets/icons.svg'); return r.text(); })
  ]);
  window.DATA = Object.fromEntries(entries);
  document.body.insertAdjacentHTML('afterbegin', sprite);
  if (preview) document.getElementById('previewBar').hidden = false;
  // Si js/app.js no está (por ejemplo, no se subió), se cargan los archivos sueltos.
  if (BUNDLE) await loadScripts([BUNDLE]).catch(() => loadScripts(APP_SCRIPTS));
  else await loadScripts(APP_SCRIPTS);
  boot.remove();
})().catch(fail);

// Modo app instalable y sin conexión (solo en https o localhost, y no dentro de otra página).
let top = true; try { top = window.top === window; } catch (e) { top = false; }
if ('serviceWorker' in navigator && top && !preview && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
})();
