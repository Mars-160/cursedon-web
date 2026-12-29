# Dónde publicar la página (gratis)

La página es estática (HTML, CSS, JS y JSON): no necesita servidor ni base de datos. Por eso puede estar en un hosting gratis que **no se duerme**: abre al instante a cualquier hora.

Datos revisados el 22-12-2026. Los planes gratis cambian: revisa el enlace de cada uno antes de decidir.

| Opción | Gratis | Ancho de banda | Lo bueno | Lo malo |
|---|---|---|---|---|
| **GitHub Pages** (recomendada) | Sí, con repositorio público | Límite blando de 100 GB al mes | Todo en el mismo lugar que el código; el flujo ya viene listo; el panel de admin publica directo ahí | El repositorio tiene que ser público en el plan gratis; no es para sitios comerciales |
| **Cloudflare Pages** | Sí | Ilimitado | El más generoso y rápido en todo el mundo | Una cuenta más; 500 publicaciones al mes |
| **Render (Static Site)** | Sí | Cuenta contra el ancho de banda incluido del plan | Es donde está tecnificate-cio; los sitios estáticos no se duermen | El ancho de banda gratis es más limitado |
| Netlify | Sí, con 300 créditos al mes | El ancho de banda gasta créditos (unos 15 GB al mes como mucho) | Fácil | Límite duro: si se acaban los créditos, la página se cae hasta el mes siguiente |

Referencias: [límites de GitHub Pages](https://docs.github.com/pages/getting-started-with-github-pages/github-pages-limits) · [planes de Cloudflare Pages](https://pages.cloudflare.com/) · [Render gratis](https://render.com/docs/free) · [precios de Netlify](https://www.netlify.com/pricing/).

Con ~600 KB por primera visita (imágenes incluidas) y la caché del navegador y del modo app, 100 GB alcanzan para decenas de miles de visitas al mes.

## GitHub Pages, paso a paso

1. Crea un repositorio **público** en GitHub (por ejemplo `cursedon-web`) y sube todos los archivos de esta carpeta (incluidas las carpetas ocultas `.github` y el archivo `.nojekyll`).
2. En el repositorio: **Settings → Pages → Build and deployment → Source: «GitHub Actions»**.
3. Listo: cada vez que subes un cambio a `main`, el flujo `.github/workflows/pages.yml` revisa los datos y publica. La primera vez tarda unos minutos.
4. La página queda en `https://<tu-usuario>.github.io/cursedon-web/`. El panel, en `…/cursedon-web/admin.html`: no tiene enlace en la página y pide tu token de GitHub para entrar.

Si un cambio de datos tiene un error, el flujo se detiene y la página sigue con la versión anterior: no se rompe.

### Dominio propio: grimorix.com

Con el flujo de GitHub Actions no hace falta archivo `CNAME`: el dominio se pone en la configuración del repositorio.

1. Compra el dominio en un registrador (Namecheap, Porkbun, Cloudflare, GoDaddy…).
2. **Verifícalo en tu cuenta** (evita que otro lo use): GitHub → tu foto → Settings → Pages → «Add a domain» → escribe `grimorix.com`. GitHub te da un registro TXT (`_github-pages-challenge-Mars-160` y un valor): créalo en el registrador, espera unos minutos y pulsa «Verify».
3. En el registrador, en la zona DNS de `grimorix.com`:
   - 4 registros **A** con host `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - (Opcional, IPv6) 4 registros **AAAA** con host `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
   - 1 registro **CNAME** con host `www` y valor `mars-160.github.io`.
   - Borra cualquier otro registro A, AAAA o CNAME de `@` o `www` que traiga el registrador («parking»). No uses comodines (`*`).
4. En el repositorio: Settings → Pages → Custom domain → `grimorix.com` → Save. Espera a que diga que el DNS está bien (puede tardar de minutos a 24 h).
5. Marca «Enforce HTTPS» cuando GitHub lo deje (el certificado tarda un rato).

Después, `https://mars-160.github.io/cursedon-web/` redirige solo a `https://grimorix.com/`. Lo que cada jugador tenía guardado en el navegador (build, ritmo, inventario de la forja) no pasa al dominio nuevo, porque el navegador lo guarda por dirección: avisa en Discord. Si usas Discord para iniciar sesión, cambia también la dirección de retorno (docs/DISCORD.md). El panel queda en `https://grimorix.com/admin.html`.

## Cloudflare Pages, paso a paso

1. Sube el proyecto a GitHub (pasos 1 de arriba).
2. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**, elige el repositorio.
3. Build command: vacío. Build output directory: `/`.
4. Opcional: como «build command» pon `node tools/validate-data.mjs` para que no publique datos rotos.

## Después de publicar

- **Código, estilos o imágenes:** sube `VERSION` en `sw.js` (por ejemplo `cursedon-1.0.1`) para que los jugadores con la app instalada reciban la versión nueva.
- **Datos:** no hace falta tocar `sw.js`; los datos siempre se piden primero a la red.
