# Estructura del código

## Cómo arranca

1. `index.html` trae el marcado de las 10 pestañas (todas en la misma página) y al final `js/boot.js`.
2. `boot.js` lee los 9 archivos de `data/` (o los borradores del panel con `?preview=1`), mete los íconos de `assets/icons.svg` en la página y carga los scripts de `js/app/` **en orden** (`async=false`).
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
| `17-mercado.js` | Tendero y «Qué se vende y a cuánto» |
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
| `99-arranque.js` | Dibuja todo al cargar |

## Convenciones

- Textos para jugadores en español neutro, sin jerga técnica. Números con punto de miles y coma decimal (`f()`).
- Nada de arte del juego: solo ilustraciones e íconos propios.
- Claves de `localStorage`: `cur:<nombre>`. Borradores del panel: `cur:draft:<archivo>`.
- **Códigos de build** (`CUR1.nivel.FUE.DES.CON.INT.arma.rareza.mejora.armadura.anillo`): usan la posición de cada objeto en `items.json`. Si se agregan o reordenan armas, armaduras o anillos, los códigos viejos apuntarán a otro objeto: conviene añadir al final o pasar a `CUR2` con nombres.

## Añadir una pestaña

1. En `index.html`: el enlace en `<nav class="wrap tabs">` y la `<section id="nueva" class="view" hidden>`.
2. Añade `'nueva'` a `VIEWS` en `25-navegacion.js`.
3. Su código en un archivo nuevo de `js/app/` (por ejemplo `28-nueva.js`), agrégalo a `APP_SCRIPTS` en `boot.js` y a `SHELL` en `sw.js`, y sube `VERSION` en `sw.js`.
