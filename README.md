# Fragmentos del Grimorio

Guía no oficial de **Cursedon** escrita por **Mars**: el Grimorio (objetos, mobs y botín), calculadora de build, forja, clanes, ruta de farmeo y calendario; el mercado y los rankings están dentro del Grimorio, con datos sacados del cliente del juego (PC 0.6.0).

Es una página web estática: **un clic y funciona**, sin cuentas ni registro. Se puede instalar en el celular como app y sigue funcionando sin conexión.

> Guía hecha por un jugador. No es oficial ni está afiliada a los creadores de Cursedon.

## Qué tiene

| Pestaña | Para qué sirve |
|---|---|
| Inicio | Buscador, herramientas, consejos, «Hoy» y aviso del último parche |
| Último parche | Notas del parche por tema y qué cambia en cada ranking |
| Grimorio | Objetos (con ficha de cada uno), Bestiario con jefes, Botín, Pociones, Tier list, Mapa del mundo, Rankings y Mercado |
| Forja | Simulador exacto, recetas y si conviene forjar para vender |
| Build | Estilos, reparto de puntos, ficha de daño y aguante, comparadores, pociones y compartir build |
| Clanes | Heraldo del Clan, tesoro, contratos y guerra por zonas |
| Farmeo y ruta | Ruta recomendada, ritmo por hora, valor de una vuelta y qué hay fuera de la ruta |
| Calendario | Diarias predichas, reinicios y eventos |

Además: **panel de admin** (`admin.html`, sin enlace en la página y cerrado con tu token de GitHub) para actualizar los datos sin tocar código, e **inicio de sesión con Discord** preparado y apagado.

## Probarlo en tu computador

Necesitas [Node.js](https://nodejs.org) 18 o más nuevo. En la carpeta del proyecto:

```bash
node tools/serve.mjs
```

Abre <http://localhost:5173> (la página) y <http://localhost:5173/admin.html> (el panel).
Abrir `index.html` con doble clic no funciona: el navegador no deja leer los datos así.

## Actualizar los datos

Todo lo que cambia con los parches y el mercado está en `data/*.json`. La forma fácil es el panel de admin: editas, miras el resultado con «Ver con mis cambios» y publicas (descargando los archivos o directo a GitHub con un token). Detalle en [docs/DATOS.md](docs/DATOS.md).

Antes de subir cambios hechos a mano:

```bash
node tools/validate-data.mjs
node tools/build.mjs     # solo si cambiaste algo en js/app/
```

El flujo de GitHub también une el código al publicar, así que `js/app.js` nunca queda viejo.

## Publicarlo gratis

Opciones y pasos en [docs/DESPLIEGUE.md](docs/DESPLIEGUE.md). La recomendada es **GitHub Pages**: ya viene el flujo `.github/workflows/pages.yml`, que revisa los datos y publica en cada cambio.

## Estructura

```
index.html            la página (marcado de las 10 pestañas)
admin.html            panel de admin
css/                  estilos (app.css y admin.css)
js/boot.js            carga los datos, los íconos y el código (js/app.js)
js/app.js             todo el código en un solo archivo (sale de js/app/ con node tools/build.mjs)
js/app/               el código de cada pestaña (01 … 99, en ese orden; ?dev=1 los carga sueltos)
js/admin/             el panel de admin
js/auth/discord.js    inicio de sesión con Discord (apagado)
js/lib/               validación de datos y etiquetas de tablas en celular
data/                 los datos del juego en JSON
assets/icons.svg      íconos propios
assets/fonts/         tipos Grenze Gotisch y Alegreya (licencia OFL), servidos desde la página
img/                  ilustraciones propias (ningún arte del juego)
sw.js, manifest.webmanifest, icons/   app instalable y sin conexión
tools/                servidor local, validador de datos y unión del código
docs/                 despliegue, datos, Discord y estructura del código
```

Más detalle del código en [docs/ESTRUCTURA.md](docs/ESTRUCTURA.md). Inicio de sesión con Discord: [docs/DISCORD.md](docs/DISCORD.md).

## Créditos

Creado por **Mars**, jugador de Cursedon. ¿Viste un error o tienes una idea? Búscalo en el juego como Mars.

Licencia: por definir.
