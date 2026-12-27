# Cambios

## 1.3.0 · pociones en el Grimorio (26-12-2026)

- Grimorio: capítulo nuevo «Pociones», con ilustración propia. Trae las 8 recetas de alquimia de Maika en tarjetas (sustancias, precio y efecto), en qué fórmulas va cada sustancia, quién vende las pociones de vida y maná, una tabla de cuánto cura cada poción según tu vida y tu maná (sin mejora y con las mejoras de Maika) y qué mobs las sueltan.
- Comprobado en el cliente 0.6.0: nombres, efectos y precios de Maika (6, 7, 35.000, 5.000 y 15.000), curación base (25, 27 y 29), pilas de 50 y +15% durante 5 min.
- Los buscadores encuentran las pociones por nombre o por sustancia. Nuevo acceso «Recetas de pociones» en Inicio.
- Forja: la tarjeta de alquimia ya no repite la tabla y lleva al Grimorio. Mercado: enlaces a la calculadora y a las recetas.

## 1.2.1 · nombre de la fogata (26-12-2026)

- La fogata nueva de la 0.6.0 se llama en el juego «Camino del Rey Orco»; está en el sitio de Nhal'Kor, a ~80 m de la colonia orca (comprobado en los archivos del cliente: no existía en la 0.5.9).

## 1.2.0 · cliente 0.6.0 (25-12-2026)

- Datos del cliente PC 0.6.0 (build del 24-12-2026): versión del cliente, parche nuevo con 21 cambios y notas de la 0.5.9 como anterior. La build puede quedar vacía si no se conoce (el chip no la muestra).
- Nueva tarjeta «La Procesión de las Tres Cenizas» en Farmeo y ruta: calculadora (nivel, jugadores en el grupo, XP por vuelta) con XP por victoria, vueltas equivalentes, vida del jefe y XP del grupo; cuándo y dónde sale, la pelea, los acertijos y el premio. También en el buscador de herramientas, en Inicio y en Rankings («Una Procesión te da»).
- La rareza ahora sube los atributos de armaduras, armas y anillos (×1,1 / ×1,25 / ×1,4 con mínimo +1 / +2 / +3). Build tiene rareza de la armadura y del anillo; las fichas muestran los atributos por rareza. El código de build pasa a 13 partes y los códigos viejos de 11 siguen cargando (armadura y anillo legendarios).
- Objetos nuevos: Espada y Báculo del Trino Juramento, Armadura de las Tres Cenizas y Anillo del Juramento de las Tres Cenizas (al final de la lista para no romper códigos de build).
- Todas las pasivas tienen su efecto escrito (ya no queda ningún «efecto por confirmar»). La pasiva del Hacha del Heraldo se llama «Ascuas del Heraldo».
- Forja: el Arco del Velo se forja en Torven (Físico 3, Ligero 2); las recetas de la Espada del Velo se ajustaron para que no salga el Arco.
- Bestiario, Mercado y Clanes: árboles y guardianes, oro del mercado por bajas, compras por paquetes, Heraldo con una tirada por semana.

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
