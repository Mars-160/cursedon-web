// Fragmentos del Grimorio · Retorno de Discord (auth/discord.html). Va en un archivo aparte para cumplir la
// política de seguridad de _headers (script-src 'self': sin scripts dentro del HTML).
// Discord vuelve aquí con el token en el fragmento (#access_token=…). Se comprueba el «state»,
// se lee quién es el jugador y se vuelve al Inicio. El token no sale de este navegador.
(async () => {
  const p = new URLSearchParams(location.hash.slice(1)), msg = document.getElementById('msg');
  try {
    const state = sessionStorage.getItem('cur:discord:state');
    sessionStorage.removeItem('cur:discord:state');
    history.replaceState(null, '', location.pathname);
    if (p.get('error')) throw new Error(p.get('error_description') || p.get('error'));
    const token = p.get('access_token');
    if (!token || !state || p.get('state') !== state) throw new Error('La respuesta de Discord no es válida. Vuelve a intentarlo.');
    const r = await fetch('https://discord.com/api/users/@me', { headers: { Authorization: 'Bearer ' + token } });
    if (!r.ok) throw new Error('Discord respondió ' + r.status + '.');
    const u = await r.json();
    localStorage.setItem('cur:discord:user', JSON.stringify({ id: u.id, username: u.username, global_name: u.global_name, avatar: u.avatar }));
    sessionStorage.setItem('cur:discord:token', token);
    location.replace('../#resumen');
  } catch (e) {
    msg.classList.add('err');
    msg.innerHTML = '<b>No se pudo entrar con Discord</b><span>' + String(e.message).replace(/</g, '&lt;') + '</span><a class="btn" href="../">Volver a la página</a>';
  }
})();
