# Estructura del código

## Cómo arranca

1. `index.html` trae el marcado de las 10 pestañas (todas en la misma página) y al final `js/boot.js`.
2. `boot.js` lee los 9 archivos de `data/` (o los borradores del panel con `?preview=1`), mete los íconos de `assets/icons.svg` en la página y carga `js/app.js`, que es la unión de los scripts de `js/app/` en orden (`node tools/build.mjs`; al publicar lo hace `node tools/dist.mjs`, que también revisa los datos y arma `dist/` para Cloudflare Pages). Con `?dev=1` carga los archivos sueltos de `APP_SCRIPTS` (`async=false`), y si `js/app.js` no está, también.
3. Los scripts de `js/app/` son scripts clásicos que comparten el ámbito global: lo que declara uno (`const`, `function`) lo usan los siguientes. Por eso el número del nombre importa.
4. `99-arranque.js` dibuja todo y abre la pestaña del enlace (`#build`, `#grimorio`…). La navegación es por `#` y no necesita configurar el servidor.

## Archivos de `js/app/`

| Archivo | Contenido |
|---|---|
| `01-utilidades.js` | `$`, formato de números (`f`, `pc`), redondeo del juego (`rh`), textos, `sget`/`sset` para `localStorage` |
| `02-datos-del-juego.js` | Lee `DATA` y arma `MOBS`, `M`, `STOPS`, `MATS`, `W`, `ARM`, `RING`, `MOUNT`, botín, forja (`SM`, `REC`), diarias e índice `ALL` |
| `03-render.js` | Íconos de objetos, fichas (`tile`), barras, tablas |
| `10-inicio.js` | Datos de `meta.json` (cabecera, pie, aviso), «Hoy» y consejos |
| `11-grimorio.js` | Bestiario y Botín |
| `12-farmeo.js` | Planificador de vueltas por hora y «¿Cuánto vale una vuelta?» |
| `13-experiencia.js` | Bienvenida, «Saltar al contenido», atajo `/` |
| `14-mapa.js` | Mapa SVG de la ruta |
| `15-objetos.js` | Catálogo del Grimorio |
| `16-forja.js` | Simulador de forja, recetas, ganancia de forjar |
| `18-build.js` | Build: fórmulas 0.6.0 (`stats`, rareza de arma, armadura y anillo), estilos, reparto óptimo, comparadores, pociones, compartir |
| `19-clanes.js` | Calculadoras del Heraldo y de la guerra por zonas |
| `20-rankings.js` | Curva de XP y «¿Cuánto me falta?» |
| `21-calendario.js` | Diarias y eventos |
| `22-ver-mas.js` | Botones «Ver más» de tablas largas |
| `23-ficha.js` | Ficha de cada objeto (diálogo) |
| `24-buscador.js` | Buscador de Inicio y del Grimorio |
| `25-navegacion.js` | Pestañas, capítulos del Grimorio, enlaces viejos (`#objetos`, `#mobs`, `#drops`) y enlaces con build (`#build?b=CUR1…`) |
| `26-parche.js` | Último parche desde `patch.json` |
| `27-tooltip.js` | Tooltips |
| `28-procesion.js` | Calculadora de la Procesión de las Tres Cenizas |
| `29-pociones.js` | Grimorio → Pociones: recetas de Maika, vendedores, curación y botín |
| `30-jefes.js` | Páginas de jefes (`#jefe-<id>`), tarjetas del Bestiario y búsqueda |
| `31-tier.js` | Grimorio → Tier list (daño, armaduras, pasivas) |
| `32-forja-tengo.js` | Forja → Con lo que tengo (búsqueda de recetas) |
| `33-mapa-cofres.js` | Grimorio → Mapa del mundo (imagen `img/mapa-mundo.webp` sacada del terreno del cliente) con zoom, arrastre y marcadores de cofres, secretos, fogatas y jefes |
| `34-portada.js` | Portada: ascuas del canvas sobre la ilustración y «Fragmento del día» (objeto o bestia y consejo, según el día de Colombia; consejos en `FRAG_TIPS`) |
| `99-arranque.js` | Dibuja todo al cargar |

## Convenciones

- Textos para jugadores en español neutro, sin jerga técnica. Números con punto de miles y coma decimal (`f()`).
- Nada de arte del juego: solo ilustraciones e íconos propios.
- Claves de `localStorage`: `cur:<nombre>`. Borradores del panel: `cur:draft:<archivo>`.
- **Códigos de build** (`CUR1.nivel.FUE.DES.CON.INT.arma.rareza.mejora.armadura.anillo`): usan la posición de cada objeto en `items.json`. Si se agregan o reordenan armas, armaduras o anillos, los códigos viejos apuntarán a otro objeto: conviene añadir al final o pasar a `CUR2` con nombres.

## Añadir una pestaña

1. En `index.html`: el enlace en `<nav class="wrap tabs">` y la `<section id="nueva" class="view" hidden>`.
2. Añade `'nueva'` a `VIEWS` en `25-navegacion.js`.
3. Su código en un archivo nuevo de `js/app/` (por ejemplo `34-nueva.js`), agrégalo a `APP_SCRIPTS` en `boot.js`, corre `node tools/build.mjs` y sube `VERSION` en `sw.js`.

## Estilo visual (1.6.1, «grimorio de medianoche»)

- Fondo negro (`--bg`, con grano y manchas hechos con SVG en `--grain` y `--blot`); cabecera y pie como bandas negras con bordes y remaches de bronce.
- Todo lo que se lee va en folios morados (`.card`, `dialog`): color `--panel`, borde de bronce y una segunda regla dorada por dentro. Lo que va dentro de un folio (fichas, herramientas, avisos) es un pozo más oscuro (`--panel2`, `--well`).
- Bronce envejecido (`--bronze`) en bordes, medallones, botones y controles; dorado (`--gold`) para títulos, reglas, foco y el botón marcado; morado vivo (`--acc`) para lo seleccionado (botón principal, capítulo abierto, números de paso); barras con `--bar` (bronce a dorado). Tinta: `--ink`, `--mute`, `--dim`. Los colores de rareza (`--rc`, `--rr`, `--re`, `--rl`) no cambian.
- Tipos: Grenze Gotisch para títulos grandes (marca, `h1`, `h2`, capítulos, jefes, letras de la tier list) y Alegreya para todo lo demás; los números de tablas y fichas van con cifras alineadas (`lining-nums tabular-nums`). Los archivos están en `assets/fonts/` (licencia OFL, sin pedir nada a Google).
- Esquinas casi rectas (2–3 px): son páginas y metal, no botones de app.

## Archivos del repositorio (1.7.0)

| Archivo | Para qué |
|---|---|
| `_headers` | Cabeceras HTTP de Cloudflare Pages: seguridad y `noindex` del panel |
| `robots.txt`, `sitemap.xml` | Qué pueden leer los buscadores y dónde está la página |
| `tools/dist.mjs` | Revisa los datos, une el código y arma `dist/` (lo que publica Cloudflare) |
| `tools/serve.mjs --dist` | Sirve `dist/` como Cloudflare, con las cabeceras de `_headers` |
| `.node-version` | Versión de Node que usa Cloudflare al construir (22) |
| `.editorconfig`, `.gitattributes` | Mismo formato y saltos de línea (LF) en cualquier editor y en Windows |
| `.github/workflows/pages.yml` | Copia en GitHub Pages durante la mudanza; luego, solo la redirección |
| `.github/dependabot.yml` | Avisa cada mes si hay versiones nuevas de las acciones de GitHub |
| `.github/ISSUE_TEMPLATE/` | Formularios «Error en la guía» e «Idea para la guía» |
| `LICENSE`, `SECURITY.md` | Derechos del contenido y cómo avisar de un fallo de seguridad |

La página no usa `eval` ni scripts dentro del HTML: la política de contenido de `_headers` los bloquea. Los scripts van siempre en archivos `.js` y los botones se conectan con `addEventListener`.

## Direcciones propias (1.8)

| Archivo | Para qué |
|---|---|
| `tools/modelo.mjs` | Carga en Node el mismo modelo de datos de la app (`01-utilidades.js`, `02-datos-del-juego.js` y la lista `BOSSES` de `30-jefes.js`) |
| `tools/paginas.mjs` | Genera `/objetos/<slug>/`, `/jefes/<id>/`, `/bestiario/<slug>/`, los tres índices y el `sitemap.xml` dentro de `dist/` |
| `js/app/35-direcciones.js` | Abre la ficha de la dirección al cargar (`<meta name="grimorio:abrir">`), vuelve a `/#pestaña` al navegar y pone «Copiar enlace» |
| `js/app/02-datos-del-juego.js` | `slugOf`, `urlItem`, `urlBoss`, `urlMob`: las mismas cuentas para la app y para el armado |
| `img/og/jefes/*.jpg` | Imagen al compartir de cada jefe (1200 × 630) |

Cada página propia es `index.html` con `<base href="/">`, su título, descripción, canónico, `og:*`, migas de pan en JSON-LD y un resumen en HTML (`#prerender`) que la app quita al arrancar. `show(vista)` en `25-navegacion.js` acepta una vista para dibujarla sin cambiar la dirección.

## Datos estructurados (1.8.1)

`index.html` lleva un `<script type="application/ld+json" id="ld">` con el sitio (`#sitio`), su autor (`#mars`), el videojuego Cursedon (`#cursedon`) y la portada. `tools/paginas.mjs` lo reemplaza en cada página propia por los mismos nodos más la página (`WebPage` o `CollectionPage` en los índices), su tema (`Thing`), las migas (`BreadcrumbList`) y, en los índices, la lista (`ItemList`). Es un bloque de datos, no un script: la política de contenido no lo bloquea. Para revisarlo: <https://search.google.com/test/rich-results> o <https://validator.schema.org/>.

## Discord (1.9)

| Archivo | Para qué |
|---|---|
| `tools/fichas.mjs` | Fichas de objetos, jefes y bestias en texto simple: una sola fuente para las páginas propias, las tarjetas de Discord, el bot y las imágenes |
| `tools/discord-tarjetas.mjs` | Tarjetas con componentes de Discord: la del enlace (`<script id="discord:component-embed">`, ≤ 3.000 bytes) y las respuestas del bot (`dist/bot/`) |
| `functions/api/discord.js` | El bot: Cloudflare Pages Functions en `/api/discord`, firma Ed25519, comandos y autocompletado |
| `tools/discord-comandos.mjs` + `.github/workflows/discord-comandos.yml` | Registra los comandos con el token guardado en los secretos de GitHub |
| `tools/discord-aviso.mjs` + `.github/workflows/discord-avisos.yml` | Publica cada versión nueva en el webhook del canal de anuncios |
| `js/discord-actividad.js`, `js/lib/discord-sdk.js` | La página como Actividad de Discord (solo se cargan en `*.discordsays.com`) |
| `tools/arte/lista.mjs`, `tools/arte/tarjetas.py` | Dibujan `img/og/objetos`, `img/og/bestiario`, `img/og/indices` (1200 × 630) e `img/ic/` (160 × 160). Se corren a mano |

`irA(ruta)` en `35-direcciones.js` abre `/`, los índices y cada ficha sin recargar (la usa la Actividad). Referencia completa en `docs/DISCORD.md`.

