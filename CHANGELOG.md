# Cambios

## 1.9.1 · arreglo de las tarjetas de Discord (30-12-2026)

`/grimorio` y `/parche` ya responden en Discord, y la portada y los índices de objetos, jefes y bestiario vuelven a mostrar su tarjeta al pegar el enlace.

- **Color del borde:** esas tarjetas salían con un color fuera del rango que acepta Discord y la respuesta se rechazaba («no respondió a tiempo»). Las fichas de objetos, jefes y bestias no tenían el problema.
- **Para mantenerla:** al publicar se revisan el color, los botones y los límites de todas las tarjetas (337); si alguna no vale, la publicación se detiene en vez de subir algo que Discord rechace.

## 1.9.0 · el Grimorio llega a Discord (30-12-2026)

Ahora el Grimorio también vive en Discord. Al pegar un enlace de la guía sale una tarjeta con imagen propia, los números clave y botones. Con la app «Fragmentos del Grimorio» en tu cuenta puedes pedir `/objeto`, `/jefe` o `/bestia` en cualquier chat y elegir de una lista mientras escribes. Y la guía entera se puede abrir dentro de Discord para mirarla en grupo.

- **Tarjetas al pegar enlaces:** cada página (portada, 126 objetos, 13 jefes, 26 bestias e índices) lleva su tarjeta de Discord con componentes, y cada objeto, bestia e índice su imagen de 1200 × 630 con su ícono, nombre y números. Interruptor en el panel por si algún día Discord no la muestra.
- **Bot con comandos:** `/objeto`, `/jefe`, `/bestia` y `/buscar` con autocompletado sin tildes, más `/grimorio` y `/parche`; opción `privado` para que solo lo vea quien pregunta. Funciona en la cuenta de cada jugador y en los servidores que añadan la app. Corre gratis en el mismo proyecto de Cloudflare (Pages Functions, `/api/discord`) y responde con las mismas fichas que la página.
- **Avisos automáticos:** cada versión nueva se publica sola en el canal de anuncios que elijas (webhook), cuando Cloudflare ya la sirve.
- **El Grimorio como Actividad:** se abre dentro de Discord (canal de voz o chat). Los enlaces de la guía se abren sin recargar y los de otros sitios con el aviso de Discord.
- **Página:** enlace «Añadir la app a tu cuenta o servidor» en el pie; el panel tiene la sección Discord con la clave pública y el interruptor de las tarjetas; `_headers` deja mostrar la página en un marco solo a Discord (el panel nunca).
- **Para mantenerla:** `tools/fichas.mjs` es la fuente única de las páginas propias, las tarjetas y el bot (las 168 páginas quedan idénticas); las imágenes se dibujan con `tools/arte/`. Referencia en `docs/DISCORD.md`. La lista de comandos vive en `tools/discord-comandos.json`; si GitHub Actions no corre, `tools/discord-comandos.ps1` los registra desde Windows.

## 1.8.2 · ícono para el buscador (29-12-2026)

- **Ícono nuevo:** losa cuadrada morada con borde dorado, lomo de bronce y la luna del sello. Se lee en 16 px y sobre fondos claros u oscuros, como el círculo donde Google muestra el ícono junto al resultado.
- **Archivos:** `favicon.svg` (misma dirección, dibujo nuevo), `favicon.ico` en la raíz (16, 32 y 48 px; lo piden Bing, DuckDuckGo y muchos navegadores sin mirar el HTML) e `icons/favicon-192.png` (múltiplo de 48, como recomienda Google). Enlazados en la portada, las páginas propias, el panel, la 404 y el retorno de Discord.
- **Vista previa grande:** `<meta name="robots" content="max-image-preview:large">` deja que Google muestre la imagen de la página en grande cuando la use.

## 1.8.1 · datos estructurados para Google (29-12-2026)

- **Datos estructurados (JSON-LD, schema.org):** la portada le dice a Google que el sitio se llama «Fragmentos del Grimorio», que lo escribe Mars y que trata del videojuego **Cursedon** (RPG de acción y fantasía oscura, PC). Cada página propia repite esos datos y suma los suyos: la página, su tema (el objeto, el jefe o la bestia), la fecha de los datos y las migas de pan; los índices llevan la lista de sus enlaces. Ayuda a que Google entienda «Cursedon» como el juego y no como «cursed».
- **Portada:** título «Cursedon: guía de objetos, jefes, forja y builds | Fragmentos del Grimorio» y descripción que empieza por el juego.

## 1.8.0 · una dirección propia para cada objeto, jefe y bestia (29-12-2026)

- **Direcciones propias:** cada objeto tiene su página en `grimorix.org/objetos/<nombre>/` (126), cada jefe en `grimorix.org/jefes/<id>/` (13) y cada bestia en `grimorix.org/bestiario/<nombre>/` (26), más los índices `/objetos/`, `/jefes/` y `/bestiario/`. Al abrir una, la guía carga con esa ficha o ese jefe ya abierto.
- **Para buscadores y Discord:** cada página tiene su título, descripción, enlace canónico, vista previa y migas de pan, y un resumen en HTML que se lee sin JavaScript. El `sitemap.xml` lista las 169 direcciones. Los jefes tienen su propia imagen al compartir (`img/og/jefes/`).
- **«Copiar enlace»** en las fichas de objetos y bestias y en las páginas de jefes.
- Desde una dirección propia, las pestañas cambian sin recargar y la dirección vuelve a la de siempre (`/#forja`, `/#grimorio`…). Al cerrar la ficha queda en `/#grimorio`.
- Las páginas se generan solas en cada publicación de Cloudflare (`tools/paginas.mjs`, con el mismo modelo de datos que la app: `tools/modelo.mjs`), así que siempre dicen lo mismo que los datos publicados.
- Pie: enlaces a los tres índices del Grimorio.

## 1.7.1 · dominio grimorix.org (29-12-2026)

- La dirección de la página es **https://grimorix.org** (dominio comprado en Spaceship). Cambian el enlace canónico, la vista previa de enlaces (`og:image`), `robots.txt`, `sitemap.xml`, `meta.json` (`site.domain` y `site.url`), la redirección del enlace viejo de GitHub Pages, el README, la licencia y la documentación. `grimorix.com` ya no se usa.

## 1.7.0 · lista para Cloudflare Pages y grimorix.com (29-12-2026)

- **Publicación en Cloudflare Pages:** `node tools/dist.mjs` revisa los datos, une el código y arma `dist/` solo con los archivos de la página. Si los datos tienen un error, no publica. `.node-version` fija Node 22.
- **Cabeceras de seguridad** (`_headers`): política de contenido, sin marcos de otros sitios, HTTPS obligatorio y el panel, `auth/` y `*.pages.dev` fuera de los buscadores. `robots.txt` y `sitemap.xml` apuntan a grimorix.com.
- **Panel de admin:** publica todos los archivos cambiados en **un solo commit** (antes uno por archivo): una sola publicación de Cloudflare por cambio y nunca a medias. Usuario y repositorio ya vienen puestos (`site.repo` en `meta.json`); solo pides el token.
- **Dirección nueva:** enlace canónico y vista previa de enlaces (`og:image`) en `https://grimorix.com/`.
- **Compatibilidad con Cloudflare:** la app sin conexión ya no guarda `index.html` aparte (Cloudflare lo redirige a `/`); el panel se reconoce también como `/admin`; la página de error usa enlaces desde la raíz.
- Sin scripts dentro del HTML: el retorno de Discord pasa a `js/auth/discord-return.js` y el botón «Volver a cargar» usa `addEventListener`.
- **Repositorio más ordenado:** README nuevo, `LICENSE`, `SECURITY.md`, `.editorconfig`, `.gitattributes`, Dependabot para las acciones de GitHub y formularios de issues. `tools/serve.mjs --dist` sirve la página como Cloudflare para probarla.
- La copia de GitHub Pages sigue igual mientras dura la mudanza (ahora publica la misma `dist/`).

## 1.6.3 · portada que cabe en pantallas bajas (29-12-2026)

- En portátiles y en Windows con la escala al 125–150% (ventanas de unos 600–730 px de alto) la portada se salía de la pantalla y se veía «con zoom». Ahora el título, el texto, el botón y el buscador se ajustan también al alto de la ventana: el grimorio abierto entero cabe desde 1340 × 600.
- Cabecera más baja (97 px en vez de 131); con poca altura se oculta la línea «Guía no oficial…», que sigue en la portada y en el pie.
- Los banners de las demás pestañas y de los jefes también se acortan en ventanas bajas.
- Arreglo: algunas reglas de la portada de la 1.6.2 no se aplicaban (pesaba más una regla vieja).

## 1.6.2 · portada como grimorio abierto (29-12-2026)

- **Portada nueva:** un grimorio abierto, con tapas oscuras, esquineras y lomo de bronce. En la página izquierda va el título, el texto y el buscador; en la derecha, la ilustración con ascuas doradas que suben y runas que brillan (se quedan quietas si el jugador pide menos movimiento, y se pausan cuando la portada no se ve).
- **Texto con voz de grimorio:** «Los antiguos secretos de un mago, arrancados al Velo y ordenados en un libro…». El crédito dice «Páginas halladas y ordenadas por Mars» y el buscador pregunta «¿Qué buscas en el Grimorio?». El aviso de la PBE queda solo en el pie.
- **Botón «Abrir el Grimorio»** en dorado, junto al buscador.
- **Fragmento del día:** una hoja arrancada debajo de la portada, con una pieza del Grimorio (un objeto con su pasiva o una bestia con su XP y su botín más raro, un día cada uno) y un consejo del escriba con enlace a su sección. Cambia cada día a medianoche de Colombia.
- **Accesos de Inicio con nombres de fantasía** («Los señores del Velo», «El yunque de tu bolsa»…) y el nombre de siempre debajo, en pequeño.
- **Frases de los banners** de Grimorio, Forja, Build, Clanes, Farmeo, Calendario y Guía con el mismo tono; los datos y las calculadoras siguen igual de claros.

## 1.6.1 · paleta negra, morada, bronce y dorado (29-12-2026)

- **Colores nuevos, a pedido de Mars:** fondo negro; folios morados (tapas del grimorio) con la doble regla dorada; bronce envejecido en bordes, remaches, medallones y botones; dorado en títulos y en lo elegido (botones marcados, cinta de la pestaña abierta). El morado vivo marca lo seleccionado (botón principal, capítulo abierto, números de paso) y las barras van de bronce a dorado. Mismo diseño, tipos y estructura de la 1.6.0; los colores de rareza no cambian.
- Sello, favicon, íconos de la app y vista previa de enlaces (`img/og.jpg`) con la paleta nueva.

## 1.6.0 · Fragmentos del Grimorio (29-12-2026)

- **Nombre nuevo:** la página se llama **Fragmentos del Grimorio**, guía no oficial de Cursedon escrita por Mars. Título, cabecera, pie, app instalable, panel de admin, página de error y la vista previa de enlaces (`img/og.jpg`, para Discord y WhatsApp).
- **Rediseño «grimorio sobre piedra»:** folios de vitela oscura con tinta dorada y doble regla, sobre un fondo de piedra; cabecera y pie como bandas de hierro con remaches; la pestaña abierta es una pestaña de libro con su cinta roja. Tipos nuevos, Grenze Gotisch para los títulos y Alegreya para el texto, servidos desde la propia página. Portada como frontispicio: el título grande en vitela y la ilustración como lámina. Los accesos de Inicio son un índice. Sello nuevo (una hoja rota del grimorio con su luna) en el logo, el favicon y los íconos de la app. Los colores de rareza siguen iguales.
- **Más rápida:** todo el código va en un solo archivo (`js/app.js`, 1 descarga en vez de 28), los tipos ya no se piden a Google (funcionan sin conexión) y se quitaron estilos repetidos y animaciones de entrada.
- **Dominio:** preparado para `grimorix.com` (pasos en `docs/DESPLIEGUE.md`).
- **Correcciones (revisión contra los docs y el cliente 0.6.0):** el Hacha del Heraldo recarga 1,1 s (la ficha del Heraldo decía 1,5); La Luna ya se reclama con el clan en nivel 10; la Procesión se va a los ~4 min si nadie la mira (no «dura 14 min»); el licántropo cuenta lobos muertos, no la misión de las pieles, y él y Nhal'Kor salen una sola vez; escalones del tesoro del clan (500.000 / 2.000.000 / 5.000.000) y sus botones; la calculadora del Heraldo aplica el tope del 20% de su vida por pelea (5 peleas como mínimo); el pie ya no menciona datos del mercado.

## 1.5.2 · botín completo con rareza y «¿Qué quieres forjar?» (29-12-2026)

- **Forja:** la primera opción del simulador es «¿Qué quieres forjar?». Eliges el objeto (agrupados por herrero, con los ocultos marcados) y se cargan su herrero y su mejor receta. Botones para cambiar entre «Con la ruta», «Más barata», «Solo para usarla» y «Con lo que tengo» (busca la mejor mezcla con tu bolsa). Muestra sus afinidades obligatorias o el catalizador que pide, y una ficha con la probabilidad de sacarlo con la rareza máxima. «Probar» en las recetas y en «Forja con lo que tengo» también marca el objetivo.
- **Botín de todos los enemigos, sacado del cliente 0.6.0:** las 31 tablas de botín con la probabilidad de cada objeto, su cantidad y la rareza con la que cae (común, rara, épica y legendaria). La rareza se tira en ese orden y lo que sobra es legendaria (comprobado en el código del juego).
- **Bestiario:** ficha de cada mob (toca su nombre) con vida y golpe a tu nivel, XP, oro, reaparición y todo su botín: probabilidad por kill, rareza al caer, legendaria por kill y kills de media. Tabla nueva «Otros enemigos» con los 21 de la Costa, el campamento goblin y los eventos (vida, XP y oro de sus datos), y los buscadores los encuentran.
- **Botín:** tabla nueva con todo el equipo que cae (29 drops), su rareza y cuántos kills hacen falta para sacarlo legendario.
- **Fichas de armas, armaduras y anillos:** «Dónde se consigue» lista cada enemigo que lo suelta con su probabilidad y rareza. Las armas suman el alcance (metros del golpe, flechas o a distancia) y el daño por segundo en cada rareza.
- **Correcciones:** la Daga de Aventurero y el Anillo de Embestida caen 0 o 1 unidad, así que por kill son 15% y 10% (antes decía 30% y 20%). La Daga puede salir legendaria (9%) más que épica (1%) por cómo se tira la rareza.

## 1.5.1 · forja revisada contra el cliente 0.6.0 (29-12-2026)

- **Comprobado en los archivos del juego:** los perfiles de los 3 herreros (resultados, afinidades, obligatorias, masa mínima, catalizadores, multiplicadores, bandas de rareza, costos y mejoras), los 35 materiales (rareza, afinidades, catalizador y prioridad, precio y pila) y el código de la forja (umbral de la mitad, exponente 2, desempates). Todo coincide con lo que usa la página. También coinciden daño, recarga y precio de todas las armas, armaduras y anillos.
- **Correcciones:** botín por vuelta exacto (Esencia arcana 0,75, Glándula 0,35, Acero 4,55, Hierro tosco 2,45, Fragmento del corazón 0,25; antes iban redondeados), así que las vueltas de las recetas ahora se calculan solas y cuadran (por ejemplo, Colmillo de las Profundidades 5,7 y Explorador 16); el Hacha del Heraldo ya muestra lo que paga el tendero (450 de base, 2.700 legendaria); el total de recetas ya no dice 24 (son 25).
- **Simulador:** muestra las afinidades y el catalizador de cada material, avisa qué catalizador no cuenta por prioridad, dice cuánto subir cada material para llegar a la masa 25 (legendaria segura) y explica por qué no sale cada uno de los demás resultados (afinidad que falta, masa mínima, catalizador que pide).
- **Mejoras de armas:** calculadora nueva de +X a +Y (oro, material y daño de tu arma con su rareza), con la opción de hacer +1 a +3 con Valhen. La tabla sale de los datos del juego. Nueva herramienta en Inicio.
- **Forja con lo que tengo:** búsqueda nueva en dos pasos que asegura un material para cada afinidad obligatoria y prueba más rellenos: ahora encuentra recetas que antes se le escapaban (Báculo de Sangre 100%, Arco de Sangre 98,6%, Arco de Oscuridad 64%, Escarcha 90,5%, Llama Carmesí 99,3% con la bolsa de ejemplo) y tarda ~1 s. Opción nueva «como mucho 1» de Pelaje, Placa y Fragmento de maná, y columna «Te alcanza para» con cuántas veces puedes repetir la receta.
- **Recetas:** el Arco de Oscuridad tiene receta con la ruta (98 Hierro tosco + 35 Acero + 1 Fragmento de maná, 58,7%, 40 vueltas). Lo que paga el tendero se calcula del objeto.
- **¿Forjar para vender?:** el precio de venta por defecto es el doble del tendero (lo que sugiere el juego), sin precios del mercado. Nueva ficha «Para no perder».
- La tabla de rareza por masa deja elegir Valhen; la fórmula paso a paso suma la masa mínima, los desempates y la rareza.

## 1.5.0 · mapa del mundo nuevo, Rankings y Mercado en el Grimorio (29-12-2026)

- **Grimorio → Mapa, rehecho desde el terreno del juego:** relieve, suelos, mar, los tres ríos, los árboles y las casas salen de los datos del cliente 0.6.0 (las alturas coinciden con las del juego). Se mueve arrastrando, se acerca con la rueda, pellizcando, con doble clic o con los botones, y tiene pantalla completa. Los cofres, secretos, fogatas y jefes van en su sitio exacto, con nombres de zonas del propio juego que aparecen al acercar, cuadrícula de 100 m opcional y coordenadas bajo el ratón. Tocar un lugar de la lista lo centra en el mapa; «Verlo en el mapa» desde la página de un jefe también.
- **Rankings y Mercado pasan al Grimorio** como capítulos (ya no son pestañas de arriba; los enlaces viejos `#mercado` y `#progresion` siguen funcionando). Hay accesos en Inicio.
- **Mercado, solo lo básico:** cómo publicar, pedidos de compra, intercambio y protecciones, cómo paga el tendero y las formas de conseguir oro. Se quitaron la calculadora del tendero y todo lo que hablaba del comportamiento del mercado: qué se vende y a cuánto, ventas vistas, equipo en venta, reglas de venta, la nota de mercado de las fichas y el consejo de Inicio. «¿Cuánto vale una vuelta?» arranca con lo que paga el tendero y cada uno pone sus precios. `data/market.json` queda solo con esos precios por defecto y en el panel de admin la sección se llama «Valor de una vuelta».
- Portada nueva del capítulo Mapa, sacada del mapa real.

## 1.4.0 · jefes, tier lists, forja con lo que tengo, mapa y guía (29-12-2026)

- **Páginas de jefes** (no están en el menú: se abren desde el Bestiario, los buscadores y los enlaces, con la dirección `#jefe-<nombre>`): Nigromante del Velo, Salamandra abisal, Rey Goblin, Darkrass, Campeón de Akatosh, Nigromante de Veta Muerta, Gorvak, Nhal'Kor, Licántropo, la Procesión de las Tres Cenizas, Heraldo del Clan, Jefe del Saco y Hyoika. Cada una con ilustración propia, vida, golpe, XP, oro, nivel y reaparición (leídos de los datos de cada enemigo del cliente 0.6.0), dónde y cuándo sale, cómo pelea, consejos, botín e historia contada a partir de los textos del juego. El Nigromante y la Salamandra calculan vida y golpe a tu nivel.
- **Grimorio → Tier list:** daño por segundo de cada arma legendaria a nivel 60 (con la fórmula de Build), armaduras por sus atributos en legendaria y las pasivas que más valen, con su porqué. Filtro por estilo.
- **Grimorio → Mapa:** los 21 cofres, los secretos, las fogatas de viaje y los jefes con sus coordenadas, filtros y ficha de cada punto.
- **Forja → Con lo que tengo:** pones tus materiales y busca la mejor receta de cada objeto (hasta 3 materiales, máxima probabilidad del objeto con la rareza máxima, gastando lo menos posible). Opción para no gastar material de mejoras.
- **Guía para empezar** (`#guia`): el orden de las zonas, las primeras armas gratis, las reglas que conviene saber y los errores que cuestan XP u oro.
- **Inicio:** accesos rápidos a todo lo nuevo y 5 herramientas más.
- Correcciones con los docs del proyecto (27 y 28-12): la rareza sube los atributos solo de armaduras y anillos (Build y fichas ya no suben los de las armas); Hacha del Heraldo con recarga 1,1 s (nota nueva en el parche); recetas de la Espada del Velo (55 Colmillo + 9 Esencia arcana + 5 Cristal) y del Arco del Velo (100 Paja + 1 Piel + 10 Esencia arcana, 95%); la Procesión (no se va si la miran, mejor sitio para esperarla, montado también sale, mundo online en PC, el ritual y el juramento, botín 40/45/15); mecánica exacta del Báculo del Trino; rareza al conseguir anillos y objetos de la Procesión en sus fichas.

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
