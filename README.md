# Fragmentos del Grimorio

**La guía no oficial de Cursedon, escrita por Mars.** Objetos, bestias, botín, forja, build, clanes y farmeo del RPG de fantasía oscura Cursedon, ordenados como un grimorio.

**Abrir la guía: <https://grimorix.org>**

![Fragmentos del Grimorio: un grimorio abierto con el título y la ilustración de la portada](img/og.jpg)

> Guía hecha por un jugador. No es oficial ni está afiliada a los creadores de Cursedon. Los datos salen del cliente del juego (PC 0.6.0, PBE).

## Qué hay dentro

| Sección | Para qué sirve |
|---|---|
| Inicio | Buscador, accesos rápidos, «Fragmento del día» y aviso del último parche |
| Último parche | Notas del parche por tema y qué cambia en cada ranking |
| Grimorio | Objetos con su ficha, bestiario y jefes, botín con rareza, pociones, tier list, mapa del mundo, rankings y cómo funciona el oro |
| Forja | Simulador exacto, «¿Qué quieres forjar?», forja con lo que tengo y mejoras de armas |
| Build | Estilos, reparto de puntos, daño y aguante, comparadores y compartir la build |
| Clanes | Heraldo del Clan, tesoro, contratos y guerra por zonas |
| Farmeo y ruta | Ruta recomendada, ritmo por hora y la Procesión de las Tres Cenizas |
| Calendario | Diarias, reinicios y eventos |

Cada objeto, jefe y bestia tiene su propia dirección para compartir, por ejemplo `grimorix.org/objetos/hacha-del-heraldo/` o `grimorix.org/jefes/nigromante/`, con índices en [/objetos/](https://grimorix.org/objetos/), [/jefes/](https://grimorix.org/jefes/) y [/bestiario/](https://grimorix.org/bestiario/).

Sin cuentas obligatorias. Se puede instalar en el celular como app y sigue funcionando sin conexión.

**En Discord:** al pegar un enlace de la guía sale una tarjeta con imagen y botones; la app «Fragmentos del Grimorio» responde `/objeto`, `/jefe`, `/bestia`, `/buscar`, `/grimorio` y `/parche` en cualquier chat si la añades a tu cuenta, y la guía entera se abre como Actividad. [Añadir la app](https://discord.com/oauth2/authorize?client_id=1587568904220184630).

## Cómo está hecha

Una página estática: HTML, CSS, JavaScript sin librerías y los datos del juego en `data/*.json`. No hay servidor propio ni base de datos.

- **Publicación:** Cloudflare Pages construye la página con `node tools/dist.mjs` en cada cambio de `main` y la sirve en grimorix.org. Si los datos tienen un error, no publica y queda la versión anterior.
- **Direcciones propias:** al publicar, `tools/paginas.mjs` genera una página por objeto, jefe y bestia (título, descripción, vista previa y un resumen en HTML para buscadores) y el `sitemap.xml`. La app abre la ficha que corresponde.
- **Datos:** se editan en el panel de admin (`/admin`, sin enlace en la página). Se abre solo con un token de GitHub de quien puede cambiar este repositorio, y publica todos los archivos cambiados en un solo commit.
- **Discord:** el bot corre en el mismo proyecto de Cloudflare (`functions/api/discord.js`, Pages Functions) y responde con fichas generadas al publicar; los avisos de versión nueva y el registro de comandos los hacen flujos de GitHub Actions con secretos del repositorio. Detalle en `docs/DISCORD.md`.
- **Cabeceras de seguridad** en `_headers` (política de contenido, marcos solo de la propia página y de Discord, sin indexar el panel).

## Probarla en tu computador

Necesitas [Node.js](https://nodejs.org) 20 o más nuevo (Cloudflare usa la 22, ver `.node-version`).

```bash
node tools/serve.mjs            # la carpeta tal cual: http://localhost:5173 y /admin.html
node tools/dist.mjs             # revisa los datos, une el código y arma dist/
node tools/serve.mjs --dist     # dist/ como la sirve Cloudflare, con las cabeceras de _headers
```

Abrir `index.html` con doble clic no funciona: el navegador no deja leer los datos así.

## Estructura

```
index.html, admin.html, 404.html   la página, el panel y la página de error
_headers                           cabeceras HTTP para Cloudflare Pages
css/  js/  data/                   estilos, código y datos del juego
js/app/                            el código de cada sección; se une en js/app.js (node tools/build.mjs)
assets/  img/  icons/              íconos, tipos (licencia OFL) e ilustraciones propias
sw.js, manifest.webmanifest        app instalable y sin conexión
tools/                             servidor local, revisión de datos, unión del código, páginas propias y armado de dist/
docs/                              despliegue, datos, Discord y estructura del código
```

Detalle en [docs/ESTRUCTURA.md](docs/ESTRUCTURA.md), [docs/DATOS.md](docs/DATOS.md) y [docs/DESPLIEGUE.md](docs/DESPLIEGUE.md). Los cambios de cada versión están en [CHANGELOG.md](CHANGELOG.md).

## Errores e ideas

¿Un dato equivocado o algo que no funciona? Abre un issue con el formulario «Error en la guía». Si es un fallo de seguridad, sigue [SECURITY.md](SECURITY.md).

## Créditos y licencia

Creada por **Mars**, jugador de Cursedon. Código, textos e ilustraciones: todos los derechos reservados, ver [LICENSE](LICENSE). Las fuentes de `assets/fonts/` tienen su propia licencia (SIL Open Font License).
