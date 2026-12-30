# Despliegue: Cloudflare Pages y grimorix.org

La página es estática (HTML, CSS, JS y JSON). Desde la 1.7.0 la publica **Cloudflare Pages** unido a este repositorio de GitHub, en **https://grimorix.org**. La copia de GitHub Pages (`mars-160.github.io/cursedon-web`) queda solo para llevar a los jugadores a la dirección nueva.

Datos revisados el 29-12-2026 en la documentación de Cloudflare y GitHub (enlaces al final).

## Cómo se publica

1. Subes un cambio a `main` (con GitHub Desktop o desde el panel de admin).
2. Cloudflare lo ve y ejecuta `node tools/dist.mjs`:
   - revisa los datos (`tools/validate-data.mjs`); si hay un error, se detiene y la página sigue con la versión anterior;
   - une el código en `js/app.js` (`tools/build.mjs`);
   - copia a `dist/` solo los archivos de la página (fuera quedan `docs/`, `tools/`, `README.md`, `CHANGELOG.md`, `.github/` y `redirect/`);
   - genera una página por objeto, jefe y bestia, los índices `/objetos/`, `/jefes/` y `/bestiario/` y el `sitemap.xml` (`tools/paginas.mjs`), con la tarjeta de Discord de cada página y las fichas del bot (`dist/bot/`). Como se generan en cada publicación, siempre coinciden con los datos.
3. Cloudflare publica `dist/` en su red y, aparte, la carpeta `functions/` de la raíz del repositorio (el bot de Discord en `/api/discord`, con Pages Functions). Tarda uno o dos minutos.

## Configuración del proyecto en Cloudflare

| Campo | Valor |
|---|---|
| Repositorio | `Mars-160/cursedon-web` |
| Rama de producción | `main` |
| Framework preset | None |
| Build command | `node tools/dist.mjs` |
| Build output directory | `dist` |
| Root directory | vacío |
| Node.js | 22 (lo fija `.node-version`) |
| Build watch paths, excluir | `docs/*`, `*.md`, `redirect/*`, `.github/*` |
| Preview branches | None (no hace falta: solo se trabaja en `main`) |
| Dominios | `grimorix.org` en el proyecto; `www.grimorix.org` redirige con un Bulk Redirect |
| Dominio registrado en | Spaceship (servidores de nombres cambiados a los dos de Cloudflare, DNSSEC apagado en Spaceship) |

Plan gratis: 500 publicaciones al mes, una a la vez, hasta 20.000 archivos y 25 MiB por archivo. Desde la 1.9, `dist/` tiene unos 760 archivos y 32 MB (cada página propia es una copia de `index.html` con su resumen, más las imágenes de las tarjetas de Discord). Pages Functions (el bot) entra en el plan gratis de Workers: 100.000 peticiones al día. El panel publica todo en un solo commit, así que cada publicación del panel gasta una sola publicación de Cloudflare.

## Cabeceras (`_headers`)

Cloudflare lee `_headers` de `dist/` y no lo sirve. Pone:

- seguridad en todas las páginas: `Content-Security-Policy` (solo archivos propios, más `api.github.com` para el panel, Discord para el inicio de sesión y Web Analytics de Cloudflare; `frame-ancestors` deja mostrarla en un marco solo a la propia página y a Discord, para la Actividad), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` y `Strict-Transport-Security`;
- el panel nunca dentro de un marco (`frame-ancestors 'none'`);
- `X-Robots-Tag: noindex` en el panel, en `auth/`, en `bot/` y en la dirección `*.pages.dev`.
- Las respuestas del bot (`/api/discord`) no pasan por `_headers`: las arma la función.

Si Discord no puede guardar la «Interactions Endpoint URL», revisa que **Bot Fight Mode** (Cloudflare → Security → Bots) esté apagado: bloquea los mensajes de Discord.

Si un día agregas algo que se carga de otro sitio (una imagen, un script), agrégalo a la política o el navegador lo bloquea. Pruébalo antes con `node tools/dist.mjs` y `node tools/serve.mjs --dist`, que aplica las mismas cabeceras.

Cloudflare quita el `.html` de las direcciones: `/admin.html` lleva a `/admin` y `/index.html` a `/`. Los enlaces viejos siguen funcionando.

## Panel de admin

- Dirección: `https://grimorix.org/admin` (guárdala en favoritos; la página no la enlaza).
- Usuario y repositorio vienen rellenados desde `data/meta.json` (`site.repo`). Solo pegas el token.
- Token: «fine-grained», solo para `Mars-160/cursedon-web`, permiso **Contents: Read and write**, con vencimiento. Se crea en GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens.
- Lo guardado en el navegador depende de la dirección: en grimorix.org el panel empieza sin borradores ni datos guardados.

## Después de cambiar código, estilos o imágenes

Sube `VERSION` en `sw.js` (por ejemplo `grimorio-1.7.1`) para que quien tiene la app instalada reciba la versión nueva. Para cambios de datos no hace falta: los datos siempre se piden primero a la red.

## La dirección vieja de GitHub Pages

Desde el 29-12-2026 (mudanza terminada), `.github/workflows/pages.yml` publica en GitHub Pages solo `redirect/`: una página que lleva a `https://grimorix.org/` conservando la sección (`#forja`, `#build`…) y un service worker que borra la copia guardada de la versión vieja. Ese flujo corre solo si cambia `redirect/` o el propio flujo.

No cambies el nombre del repositorio mientras la redirección haga falta: GitHub no redirige las direcciones de GitHub Pages cuando se renombra un repositorio, y el enlace viejo dejaría de funcionar.

## Referencias

- [Cloudflare Pages: Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/) y [configuración de compilación](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Dominios propios en Pages](https://developers.cloudflare.com/pages/configuration/custom-domains/) y [redirigir www al dominio](https://developers.cloudflare.com/pages/how-to/www-redirect/)
- [Archivo _headers](https://developers.cloudflare.com/pages/configuration/headers/), [límites](https://developers.cloudflare.com/pages/platform/limits/), [build watch paths](https://developers.cloudflare.com/pages/configuration/build-watch-paths/)
- [Cómo sirve Pages las direcciones](https://developers.cloudflare.com/pages/configuration/serving-pages/)
- [Renombrar un repositorio de GitHub](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository)
- [Spaceship: usar servidores de nombres de otro proveedor](https://www.spaceship.com/knowledgebase/connect-domain-custom-nameservers/)
