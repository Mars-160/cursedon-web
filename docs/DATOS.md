# Cómo actualizar los datos

Todo lo que cambia con los parches o con el mercado vive en `data/`. El código lee esos archivos al abrir la página, así que actualizar datos **no requiere tocar código**.

| Archivo | Qué tiene | Dónde se ve |
|---|---|---|
| `meta.json` | Nombre y versión de la página, fecha de los datos, creador, dominio previsto (`site.domain`), cliente del juego, aviso de Inicio, Discord | Cabecera, Inicio y pie |
| `patch.json` | El último parche: título, fichas, notas, rankings y parche anterior | Último parche y aviso de Inicio |
| `market.json` | Precios por defecto de «¿Cuánto vale una vuelta?» (vienen con lo que paga el tendero). La página ya no muestra datos del mercado | Farmeo |
| `dailies.json` | Las diarias predichas de cada día | Inicio («Hoy») y Calendario |
| `mobs.json` | Mobs de la Arboleda | Bestiario, Build, Farmeo |
| `route.json` | Paradas de la ruta, reaparición y minutos por vuelta | Farmeo y ruta |
| `items.json` | Materiales, armas, armaduras, anillos y monturas, y en `texts` qué hace cada pasiva, otras notas y el texto del juego | Grimorio, Build y Forja |
| `loot.json` | Botín de cada mob de la ruta, drops raros y lo que suelta una vuelta; en `drops`, el botín completo de todos los enemigos con la rareza al caer, y en `others`, los enemigos fuera de la ruta | Botín, Bestiario, fichas y Farmeo |
| `forge.json` | Herreros (con sus mejoras en `ups`), recetas y catalizadores | Forja |

Cada archivo empieza con un campo `_info` que explica sus columnas.

## Con el panel de admin (lo normal)

1. Abre `https://grimorix.org/admin` escribiendo la dirección (la página no tiene enlace al panel; guárdala en favoritos). En la página publicada pide tu token de GitHub (usuario y repositorio ya vienen puestos): solo entra alguien que puede cambiar el repositorio. En local (`node tools/serve.mjs`) abre directo.
2. Edita en General, Último parche, Valor de una vuelta, Diarias o **Textos de objetos** (qué hace cada pasiva; con «Solo las pasivas que no dicen qué hacen» ves las que faltan). Para lo demás está **Datos avanzados** (el JSON completo, con «Comprobar» antes de «Aplicar»).
3. Tus cambios quedan como **borrador en tu navegador**. Nadie más los ve.
4. **Ver con mis cambios** abre la página con tus borradores (sale una franja amarilla arriba).
5. **Publicar** revisa los datos y te deja:
   - **Descargar** los archivos cambiados y subirlos a la carpeta `data/` del repositorio (en GitHub: «Add file → Upload files»), o
   - **Publicar en GitHub** directo, con un token «fine-grained» solo para ese repositorio y permiso *Contents: Read and write*. El token solo se usa desde tu navegador para hablar con GitHub.

«Publicar en GitHub» sube todos los archivos cambiados en un solo commit. Cloudflare Pages vuelve a publicar la página sola en uno o dos minutos (si los datos tienen un error, no publica y queda la versión anterior).

### Cuando sale un parche nuevo

1. Último parche → **Empezar un parche nuevo** (el actual pasa a «Parche anterior»).
2. Completa versión, build, fecha, título, resumen e introducción; las 4 fichas de «En 30 segundos»; las notas (primero lo que más afecta los números) y las 3 tarjetas de rankings.
3. General → cliente del juego (versión y build) y «Datos al día».
4. Si cambiaron mobs, objetos, botín o forja: Datos avanzados.
5. Opcional: un aviso en Inicio («Salió el parche X: revisando los números»).

## A mano

Puedes editar los JSON con cualquier editor. Antes de subir:

```bash
node tools/validate-data.mjs
```

GitHub Actions hace la misma revisión antes de publicar y no publica si hay errores.

## Lo que el navegador de cada jugador guarda

Solo ajustes, nunca datos personales: el ritmo de farmeo, el bonus de zona, el build (estilo, puntos, equipo), la vista del catálogo, el último capítulo del Grimorio, si cerró la bienvenida o el aviso. Todo con claves `cur:…` en `localStorage`. Los borradores del panel usan `cur:draft:<archivo>`.

## Direcciones propias y nombres

Desde la 1.8, la dirección de cada objeto y bestia sale de su nombre (`Hacha del Heraldo` → `/objetos/hacha-del-heraldo/`); la de cada jefe, de su id en `js/app/30-jefes.js`. Si cambias el nombre de un objeto en el panel, su dirección cambia y el enlace viejo deja de funcionar: corrige nombres solo cuando haga falta.
