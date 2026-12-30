// Fragmentos del Grimorio · La página como Actividad de Discord (desde la 1.9).
// Discord abre la Actividad en https://<id de la app>.discordsays.com, que sirve grimorix.org a través de su proxy
// (Developer Portal → Activities → URL Mappings: «/» → grimorix.org). boot.js carga este módulo solo ahí.
// Hace tres cosas:
//   1) el saludo con Discord (Embedded App SDK): sin él, Discord no termina de abrir la Actividad;
//   2) guarda los datos de la sesión (frame_id, instance_id…) para que una página nueva del Grimorio
//      (por ejemplo /objetos/) vuelva a saludar aunque su dirección no los traiga;
//   3) abre los enlaces a otros sitios con el aviso de Discord (dentro de la Actividad no se puede salir sin él),
//      y los de la propia guía (/objetos/…, /jefes/…) dentro de la app, sin recargar: Discord prefiere una sola página.
// Nada de esto corre en grimorix.org normal.
const CLAVES = ['frame_id', 'instance_id', 'platform', 'guild_id', 'channel_id', 'location_id', 'custom_id', 'referrer_id', 'mobile_app_version'];
const GUARDA = 'grim:actividad';
document.documentElement.classList.add('en-discord');

function recuperarSesion() {
  const q = new URLSearchParams(location.search);
  try {
    if (q.get('frame_id') && q.get('instance_id') && q.get('platform')) {
      const datos = Object.fromEntries(CLAVES.filter(k => q.get(k)).map(k => [k, q.get(k)]));
      // Quién abrió la Actividad (Discord): el SDK le responde a esa dirección (document.referrer).
      let ref = ''; try { ref = document.referrer ? new URL(document.referrer).origin : ''; } catch (e) {}
      datos._origen = ref === location.origin ? '' : ref;
      sessionStorage.setItem(GUARDA, JSON.stringify(datos));
      return true;
    }
    const prev = JSON.parse(sessionStorage.getItem(GUARDA) || 'null');
    if (!prev) return false;
    const u = new URL(location.href);
    for (const [k, v] of Object.entries(prev)) if (k !== '_origen') u.searchParams.set(k, v);
    history.replaceState(history.state, '', u); // el SDK lee estos datos de la dirección al crearse
    // Tras pasar de una página de la guía a otra, document.referrer es la propia guía y el saludo no llegaría a Discord.
    let ref = ''; try { ref = document.referrer ? new URL(document.referrer).origin : ''; } catch (e) {}
    if (ref === location.origin) Object.defineProperty(document, 'referrer', { configurable: true, get: () => prev._origen ? prev._origen + '/' : '' });
    return true;
  } catch (e) { return false; }
}

let sdk = null;
const pendientes = [];
function abrirFuera(url) {
  if (sdk) sdk.commands.openExternalLink({ url }).catch(() => {});
  else pendientes.push(url);
}
// Enlaces a otros sitios (incluido grimorix.org fuera de la Actividad): con el aviso de Discord.
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href]');
  if (!a || e.defaultPrevented) return;
  let u; try { u = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
  if (!/^https?:$/.test(u.protocol)) return;
  if (u.origin === location.origin) {
    // Otra página de la guía: se abre dentro de la app si la conoce (35-direcciones.js → irA).
    if (u.pathname !== location.pathname && typeof window.irA === 'function' && window.irA(u.pathname)) e.preventDefault();
    return;
  }
  e.preventDefault();
  abrirFuera(u.href);
}, true);

(async () => {
  if (!recuperarSesion()) { console.info('Grimorio: sin datos de sesión de Discord; se ve como página normal.'); return; }
  let id = '';
  try { const meta = await (await fetch('data/meta.json', { cache: 'no-cache' })).json(); id = (meta.discord && meta.discord.clientId) || ''; } catch (e) {}
  if (!id) { console.warn('Grimorio: falta discord.clientId en data/meta.json; la Actividad no puede saludar a Discord.'); return; }
  try {
    const { DiscordSDK } = await import('./lib/discord-sdk.js');
    const s = new DiscordSDK(id, { disableConsoleLogOverride: true });
    await s.ready();
    sdk = s;
    document.documentElement.classList.add('en-discord-listo');
    while (pendientes.length) abrirFuera(pendientes.shift());
  } catch (e) { console.warn('Grimorio: no se pudo conectar con Discord.', e); }
})();
