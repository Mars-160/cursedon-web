# Cursedon · Datos del juego

Guía de la comunidad de **Cursedon** creada por **Mars**: el Grimorio (objetos, mobs y botín), calculadora de build, forja, clanes, mercado, ruta de farmeo, rankings y calendario, con datos sacados del cliente del juego (PC 0.5.9).

Es una página web estática: **un clic y funciona**, sin cuentas ni registro. Se puede instalar en el celular como app y sigue funcionando sin conexión.

> Guía hecha por un jugador. No es oficial ni está afiliada a los creadores de Cursedon.

## Qué tiene

| Pestaña | Para qué sirve |
|---|---|
| Inicio | Buscador, herramientas, consejos, «Hoy» y aviso del último parche |
| Último parche | Notas del parche por tema y qué cambia en cada ranking |
| Grimorio | Objetos (con ficha de cada uno), Bestiario y Botín |
| Forja | Simulador exacto, recetas y si conviene forjar para vender |
| Build | Estilos, reparto de puntos, ficha de daño y aguante, comparadores, pociones y compartir build |
| Clanes | Heraldo del Clan, tesoro, contratos y guerra por zonas |
| Mercado | Tendero, qué se vende y a cuánto, gastos y reglas |
| Farmeo y ruta | Ruta recomendada, ritmo por hora, valor de una vuelta y qué hay fuera de la ruta |
| Rankings | Cuánto te falta para tu nivel meta |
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
```

## Publicarlo gratis

Opciones y pasos en [docs/DESPLIEGUE.md](docs/DESPLIEGUE.md). La recomendada es **GitHub Pages**: ya viene el flujo `.github/workflows/pages.yml`, que revisa los datos y publica en cada cambio.

## Estructura

```
index.html            la página (marcado de las 10 pestañas)
admin.html            panel de admin
css/                  estilos (app.css y admin.css)
js/boot.js            carga los datos, los íconos y el código en orden
js/app/               el código de cada pestaña (01 … 99, se ejecutan en ese orden)
js/admin/             el panel de admin
js/auth/discord.js    inicio de sesión con Discord (apagado)
js/lib/               validación de datos y etiquetas de tablas en celular
data/                 los datos del juego en JSON
assets/icons.svg      íconos propios
img/                  ilustraciones propias (ningún arte del juego)
sw.js, manifest.webmanifest, icons/   app instalable y sin conexión
tools/                servidor local y validador de datos
docs/                 despliegue, datos, Discord y estructura del código
```

Más detalle del código en [docs/ESTRUCTURA.md](docs/ESTRUCTURA.md). Inicio de sesión con Discord: [docs/DISCORD.md](docs/DISCORD.md).

## Créditos

Creado por **Mars**, jugador de Cursedon. ¿Viste un error o tienes una idea? Búscalo en el juego como Mars.

Licencia: por definir.
