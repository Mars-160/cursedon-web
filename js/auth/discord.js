// Cursedon · Inicio de sesión con Discord (preparado y APAGADO por defecto).
// Se activa en data/meta.json: "discord": { "enabled": true, "clientId": "<id de tu aplicación de Discord>" }.
// Pasos en docs/DISCORD.md. Por ahora solo muestra el nombre y el avatar del jugador;
// más adelante servirá para guardar builds o aportes con su cuenta. Nadie necesita entrar para usar la página.
const CurDiscord = (() => {
  const cfg = (window.DATA && DATA.meta && DATA.meta.discord) || {};
  const KEY_USER = 'cur:discord:user', KEY_TOKEN = 'cur:discord:token', KEY_STATE = 'cur:discord:state';
  const enActividad = /\.discordsays\.com$/.test(location.hostname); // dentro de Discord ya se sabe quién es
  const enabled = () => !!(cfg.enabled && cfg.clientId) && !enActividad;
  const base = () => location.href.split('#')[0].split('?')[0].replace(/[^/]*$/, '');
  const redirectUri = () => base() + 'auth/discord.html';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function login() {
    const state = Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(36)).join('');
    sessionStorage.setItem(KEY_STATE, state);
    const u = new URL('https://discord.com/oauth2/authorize');
    u.search = new URLSearchParams({ client_id: cfg.clientId, response_type: 'token', redirect_uri: redirectUri(),
      scope: (cfg.scopes || ['identify']).join(' '), state }).toString();
    location.href = u.toString();
  }
  function user() { try { return JSON.parse(localStorage.getItem(KEY_USER) || 'null'); } catch (e) { return null; } }
  function logout() { localStorage.removeItem(KEY_USER); sessionStorage.removeItem(KEY_TOKEN); render(); }
  function avatar(u) {
    if (u.avatar) return `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=64`;
    let i = 0; try { i = Number((BigInt(u.id) >> 22n) % 6n); } catch (e) {}
    return `https://cdn.discordapp.com/embed/avatars/${i}.png`;
  }
  function render() {
    const el = document.getElementById('hdAuth');
    if (!el) return;
    if (!enabled()) { el.hidden = true; el.innerHTML = ''; return; }
    el.hidden = false;
    const u = user();
    el.innerHTML = u
      ? `<img src="${avatar(u)}" alt=""><span>${esc(u.global_name || u.username)}</span><button type="button" class="btn sm" id="dcOut">Salir</button>`
      : `<button type="button" class="btn discord" id="dcIn">Entrar con Discord</button>`;
    const bin = el.querySelector('#dcIn'), bout = el.querySelector('#dcOut');
    if (bin) bin.addEventListener('click', login);
    if (bout) bout.addEventListener('click', logout);
  }
  render();
  // Enlace del pie «Añadir la app a Discord» (cuenta o servidor), con el Client ID de data/meta.json.
  const add = document.getElementById('dcApp');
  if (add && cfg.clientId) add.href = 'https://discord.com/oauth2/authorize?client_id=' + encodeURIComponent(cfg.clientId);
  return { enabled, login, logout, user, redirectUri };
})();
