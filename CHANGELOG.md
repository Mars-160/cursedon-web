# Cambios

## 1.1.1 · panel de admin cerrado (22-12-2026)

- La página ya no tiene enlace al panel de admin.
- El panel pide usuario, repositorio y token de GitHub para entrar, y comprueba con GitHub que ese token puede cambiar el repositorio. En local (`localhost`) abre directo; `?lock=1` prueba el candado.
- Antes tampoco se podía cambiar la página sin token: los borradores solo vivían en el navegador de quien los hacía.

## 1.1.0 · efectos de los objetos (22-12-2026)

- Grimorio: cada arma, armadura y anillo muestra su pasiva o habilidad y qué hace, en las tarjetas, en la tabla («Pasiva y efecto») y en la ficha (sección «Qué hace», con otras notas y el texto del juego cuando lo hay).
- El buscador del Grimorio y el de Inicio también encuentran objetos por su efecto (por ejemplo «quemar» u «oro por cada kill»).
- Si una pasiva todavía no tiene su efecto escrito, se ve como «efecto por confirmar».
- Datos: `items.json` tiene `texts` (por objeto: `fx`, `note` y `desc`). Los nombres de las pasivas quedan sin detalles entre paréntesis; los detalles pasaron a `texts`.
- Panel de admin: sección nueva «Textos de objetos» para escribir qué hace cada pasiva, otras notas y el texto del juego, con filtro de las que faltan.
- El validador revisa los textos de los objetos.

## 1.0.0 · aplicativo web (22-12-2026)

Primera versión como página web, a partir del dashboard 1.0 (un solo HTML).

- Proyecto separado en archivos: HTML, CSS, íconos, 22 scripts por pestaña y 9 archivos de datos en `data/`.
- Los datos del juego, el último parche, el mercado, las diarias y los textos de versión se leen de JSON: se actualizan sin tocar código.
- Panel de admin (`admin.html`): editores de datos generales, parche, mercado y diarias; JSON avanzado con revisión; borradores en el navegador; vista previa con `?preview=1`; descarga de archivos o publicación directa en GitHub con token.
- Aviso opcional arriba de Inicio, editable desde el panel.
- App instalable y sin conexión (manifiesto, íconos y service worker).
- Inicio de sesión con Discord preparado y apagado.
- Herramientas: servidor local sin dependencias (`tools/serve.mjs`) y validador de datos (`tools/validate-data.mjs`).
- Flujo de GitHub Actions para publicar en GitHub Pages revisando los datos.
- Documentación: despliegue, datos, Discord y estructura del código.

Creado por Mars.
