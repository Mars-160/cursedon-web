# Inicio de sesión con Discord (preparado, apagado)

La página funciona sin cuentas. El inicio de sesión con Discord ya está programado para activarlo cuando haga falta. Hoy, al entrar, el jugador solo ve su nombre y su avatar en la cabecera; más adelante servirá para guardar builds en la nube, aportar precios del mercado o dar permisos de admin por cuenta de Discord.

## Cómo funciona

- Usa el flujo OAuth2 de Discord con `response_type=token` y el permiso `identify` (solo nombre, id y avatar; nada de correo ni servidores).
- Discord vuelve a `auth/discord.html` con el token. Esa página comprueba el `state` (para evitar inicios de sesión falsos), pide `https://discord.com/api/users/@me` y guarda el nombre y el avatar en el navegador.
- El token queda en `sessionStorage` (se borra al cerrar la pestaña) y no se envía a ningún servidor propio, porque no hay.
- Código: `js/auth/discord.js` (botón y estado) y `auth/discord.html` (retorno).

## Activarlo

1. Entra a <https://discord.com/developers/applications> → **New Application** (por ejemplo «Cursedon Datos»).
2. En **OAuth2 → Redirects**, añade la dirección exacta de retorno de tu página publicada:
   - La página: `https://grimorix.org/auth/discord.html` (Cloudflare la abre como `/auth/discord`; el inicio de sesión funciona igual)
   - En local, para probar: `http://localhost:5173/auth/discord.html`
3. Copia el **Client ID** (OAuth2 → Client information). El *Client Secret* **no** se usa ni se pone en ningún archivo.
4. En el panel de admin → General → «Inicio de sesión con Discord»: pega el Client ID y marca «Mostrar Entrar con Discord». Publica `meta.json`.

## Por probar al activarlo

- Que la consulta a `users/@me` funcione desde el navegador con tu dominio (Discord la permite desde páginas web en la mayoría de los casos; si no, hará falta un pequeño servidor, por ejemplo un Cloudflare Worker gratis).
- Para guardar datos de cada jugador (builds en la nube, aportes) sí hará falta un backend: Cloudflare Workers + D1, o Supabase, ambos con plan gratis.
