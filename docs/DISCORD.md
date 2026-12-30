# Fragmentos del Grimorio en Discord (1.9)

La app de Discord «Fragmentos del Grimorio» (ID `1587568904220184630`) hace cuatro cosas, todas desde el mismo proyecto de Cloudflare Pages que sirve grimorix.org y sin servidor encendido. La guía paso a paso para configurarla está en el doc «Guía: Fragmentos del Grimorio en Discord»; aquí va la referencia técnica.

| Pieza | Archivos | Qué necesita |
| --- | --- | --- |
| Tarjetas al pegar enlaces | `tools/discord-tarjetas.mjs`, `tools/paginas.mjs`, `img/og/`, `img/ic/` | Nada: salen al publicar. Interruptor `discord.embeds` en `data/meta.json` |
| Bot con comandos | `functions/api/discord.js`, `dist/bot/`, `tools/discord-comandos.mjs`, `.github/workflows/discord-comandos.yml` | Clave pública en `meta.json`, «Interactions Endpoint URL» en el portal, token del bot en el secreto `DISCORD_BOT_TOKEN` de GitHub |
| Avisos automáticos | `tools/discord-aviso.mjs`, `.github/workflows/discord-avisos.yml` | Webhook del canal en el secreto `DISCORD_WEBHOOK_URL` de GitHub |
| El Grimorio como Actividad | `js/discord-actividad.js`, `js/lib/discord-sdk.js`, `_headers` (frame-ancestors) | Actividades encendidas y URL Mapping `/` → `grimorix.org` en el portal |

**Lo que nunca va en un archivo ni en un chat:** el token del bot, el Client Secret (no se usa) y la dirección del webhook. El ID de la aplicación y la clave pública son públicos.

## Tarjetas al pegar enlaces

- Cada página (portada, 168 páginas propias) lleva `<script id="discord:component-embed" type="application/json">` con un contenedor de componentes (texto, imagen, botones de enlace). Discord la lee sin ejecutar nada; el navegador tampoco la ejecuta (es un bloque de datos, la CSP no la bloquea). Límite de Discord: 3.000 bytes; las nuestras pesan de 0,4 a 1 KB.
- Si una tarjeta no valida, Discord vuelve a la vista previa normal (`og:title`, `og:description`, `og:image`, `twitter:card summary_large_image`). Para apagarlas todas: panel → General → Discord → «Tarjetas especiales al pegar enlaces» (`discord.embeds: false`) y publicar.
- Imágenes 1200 × 630 propias por objeto, bestia e índice en `img/og/` y miniaturas 160 × 160 en `img/ic/`. No se generan al publicar: se dibujan con `node tools/arte/lista.mjs > /tmp/tarjetas.json` y `python3 tools/arte/tarjetas.py /tmp/tarjetas.json` (Pillow, fontTools y rsvg-convert) y se suben. Un objeto nuevo o renombrado sin imagen usa `img/og.jpg`.
- Discord guarda la vista previa unos 30 minutos; para ver un cambio al momento, añade `?v=2` al enlace. Revisar: <https://discord.com/developers/embeds>.

## Bot (interacciones por HTTP)

- Cloudflare Pages ejecuta `functions/api/discord.js` en `https://grimorix.org/api/discord` (Pages Functions; la carpeta `functions/` va en la raíz del repositorio, no en `dist/`).
- Comprueba la firma Ed25519 de cada mensaje con la **clave pública** (`meta.json` → `discord.publicKey`, o la variable `DISCORD_PUBLIC_KEY` de Cloudflare si se define). Sin firma válida responde 401; al PING de Discord responde PONG.
- Comandos: `/objeto`, `/jefe`, `/bestia` y `/buscar` (con autocompletado), `/grimorio` y `/parche`; todos con la opción `privado`. Funcionan en la cuenta del jugador (`integration_types` 1) y en servidores que añadan la app (0), en canales, el mensaje directo con la app y otros mensajes directos (`contexts` 0, 1, 2).
- Las respuestas son mensajes con componentes (`IS_COMPONENTS_V2`) que se generan al publicar en `dist/bot/` (`indice.json`, `f/<tipo>/<slug>.json`, `portada.json`, `parche.json`): el bot dice lo mismo que la página.
- Registrar o cambiar los comandos: GitHub → Actions → «Registrar los comandos del bot de Discord» → Run workflow (también corre solo si cambia `tools/discord-comandos.json` o `.mjs`). Conserva el comando de entrada de la Actividad si existe.
- La lista de comandos está en `tools/discord-comandos.json`. **Plan B** si GitHub Actions no corre: `tools/discord-comandos.ps1` desde Windows (PowerShell, sin Node): en la carpeta del repositorio, `powershell -ExecutionPolicy Bypass -File tools\discord-comandos.ps1` y pegar el token cuando lo pida (no se ve ni se guarda). Hace lo mismo que el flujo.
- En servidores que apagan «Usar aplicaciones externas», las respuestas de quien tiene la app en su cuenta solo las ve esa persona.

## Avisos automáticos

- Al subir `data/meta.json` con una `site.version` nueva, el flujo «Avisar en Discord de cada versión nueva» espera a que grimorix.org sirva esa versión y publica una tarjeta con la entrada de `CHANGELOG.md`: el primer párrafo (para jugadores) y los puntos en negrita.
- Escribe ese primer párrafo de cada versión pensando en los jugadores: es lo que se lee en Discord.
- «Run workflow» vuelve a avisar la versión actual. Sin el secreto `DISCORD_WEBHOOK_URL` no hace nada.
- El secreto puede tener varias direcciones, una por línea (por ejemplo el servidor de Fragmentos y el del clan): avisa en todas y nunca imprime las direcciones.

## Actividad

- Discord abre la Actividad en `https://1587568904220184630.discordsays.com`, que sirve grimorix.org por su proxy (URL Mapping `/` → `grimorix.org`).
- `js/boot.js` carga `js/discord-actividad.js` solo en `*.discordsays.com`. El módulo saluda a Discord con el SDK (`js/lib/discord-sdk.js`, Embedded App SDK 2.5.0, MIT), guarda los datos de la sesión para las páginas siguientes, abre los enlaces de la guía dentro de la app (`irA` en `35-direcciones.js`) y los de otros sitios con el aviso de Discord. Dentro de la Actividad se ocultan «Entrar con Discord» y el enlace para añadir la app.
- `_headers` deja mostrar la página en un marco solo a la propia página y a Discord (`frame-ancestors`); el panel nunca.
- Mientras la app no esté verificada, la Actividad solo la ven el dueño, su equipo y los «testers» invitados, y en servidores de menos de 25 miembros. Verificar la app exige verificar la identidad del dueño (Stripe) y es obligatorio al pasar de 100 servidores.

## Inicio de sesión con Discord

- Flujo OAuth2 con `response_type=token` y el permiso `identify` (nombre, id y avatar). Vuelve a `auth/discord.html`, que comprueba el `state`, pide `users/@me` y guarda nombre y avatar en el navegador. El token queda en `sessionStorage`.
- En el portal, **OAuth2 → Redirects** debe tener `https://grimorix.org/auth/discord.html` (y `http://localhost:5173/auth/discord.html` para probar en local).
- Se enciende en el panel → General → Discord → «Mostrar Entrar con Discord».
