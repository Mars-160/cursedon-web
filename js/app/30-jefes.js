// Cursedon · Páginas de jefes. No están en el menú: se abren desde el Bestiario y los buscadores (#jefe-<id>).
/* ---------- JEFES ---------- */
// Datos: cliente 0.6.0 (vida, XP, oro, nivel y golpe base leídos de los datos de cada enemigo) y docs del proyecto.
// La historia está contada con palabras de la guía a partir de los textos del juego; las citas son cortas y textuales.
const BOSSES=[
 {id:'nigromante',n:'Nigromante del Velo',alias:'nigro nigromante velo corazon',zone:'Arboleda del Velo',tag:'Jefe',c:'#62d18a',pos:[641,1306],mk:'nigro',
  lead:'El jefe que se esconde bajo el Corazón del Velo. Da 59.000 XP por kill: es el centro de la ruta de farmeo.',
  st:{lvl:36,xp:59000,o:[200,350],r:'15 min de reloj real'},
  how:['Vive en las profundidades, bajo el Corazón del Velo. Se llega por el pasaje que abre Odrik en la historia (nivel recomendado: 25).','La fogata del Corazón queda justo encima: actívala para volver rápido.','Reaparece a los 15 min de reloj real, en cuanto no hay nadie a menos de 30 m de su punto: no lo esperes parado encima.','El primer kill del día (desde las 19:00, hora de Colombia) suelta además 6 Esencias del Velo.'],
  mech:['Sube con tu nivel: +8% de vida por cada nivel tuyo por encima del 36 (tope ×3,5, en el nivel 68) y +5% de golpe (tope ×2,2, en el nivel 60).','La pelea tiene una entrada y una «forma verdadera»: es la que da la XP y el botín.','Ataca con magia y pega fuerte: a nivel 58, 210 por golpe antes de tu Constitución.'],
  tips:['Con dos golpes suyos encima, el siguiente puede matarte: cúrate antes, no después.','Guarda la rodada para sus golpes fuertes y pelea con el combo mientras recuperas maná.','La Constitución es lo que más te salva: cada punto baja el daño que recibes y suma 3 de vida.','En grupo, un toque del Báculo del Último Sepulturero (Marchitar) le sube hasta un 20% el daño que recibe de todos.','En el mundo de otro jugador reaparece con el reloj del dueño y da sus 59.000 XP a quien da el último golpe.'],
  loot:[['Esencia del Nigromante','100% · catalizador de la Cosecha'],['Fragmento del Corazón','25% · catalizador de la Armadura del Corazón Marchito'],['Réquiem del Velo','3%'],['Poción de vida','100% · 10 a 15'],['Poción de maná','100% · 5 a 10']],
  lore:['La Arboleda crece alrededor del Corazón del Velo, un árbol tan antiguo que ni Ser Caedric recuerda un tiempo sin él. Cuando el bosque empezó a enfermar muchos lo culparon, pero hachas, fuego y acero no lograron ni marcar su corteza.','Odrik, el mago de la Torre de la Tormenta, descubrió la verdad: el árbol no produce la corrupción, intenta expulsarla. Algo escondido bajo sus raíces las usa como conductos para beberse su maná. Ese algo es el Nigromante del Velo, el segundo nigromante que llegó a estas tierras: sus criaturas brotan de las raíces enfermas, y los lobos, los jabalíes y hasta los templarios que juraron proteger el bosque terminaron siendo parte de su podredumbre.','Los caballeros de Grimrise bajaron a buscarlo antes que tú y nadie volvió a saber de ellos. Cuando cae, las raíces dejan de alimentarlo y el bosque empieza a sanar, pero queda su Velo sobre el mar, hecho con la esencia que le robó al Corazón. Por eso Odrik junta en su brasero las Esencias del Velo que suelta cada criatura de la Arboleda.'],
  q:'De noche se escucha algo debajo de la corteza.',qby:'Ser Caedric',
  links:[['La ruta de farmeo','farmeo','rmap'],['Recetas con su esencia','forja','fRec']]},
 {id:'salamandra',n:'Salamandra abisal',alias:'sala salamandra huevo escama glandula',zone:'Arboleda del Velo',tag:'Jefe',c:'#3fb8c8',pos:[328,1240],mk:'sala',
  lead:'La bestia del fondo de la mazmorra. Vuelve cada 10 min y suelta el Huevo de Salamandra, lo más caro de la ruta al tendero.',
  st:{lvl:33,xp:8500,o:[180,300],r:'10 min'},
  how:['Espera en lo más hondo de la mazmorra de la Arboleda, la de los esqueletos y los guerreros de la gruta (la parada 5 de la ruta).','La primera vez que la vences se abre su nido: un cofre con una Glándula y 2 Escamas.','Reaparece a los 10 min (su spawner dice 30–40, pero el jefe lo cambia).'],
  mech:['Sube con tu nivel: +8% de vida por cada nivel tuyo por encima del 33 (tope ×3,5, en el nivel 65) y +5% de golpe (tope ×2,2).','Los esqueletos y guerreros de su mazmorra no suben de nivel.'],
  tips:['Es el jefe que más rápido vuelve: si te sobra tiempo entre vueltas, pásale dos veces.','Su Huevo (5%) cae siempre épico y vale 5.250 al tendero; equipado, a las 30 h nace una cría que junta el botín y 20 h después se puede montar.','Sus Escamas rellenan muchas recetas de forja, y Valhen te da una Armadura de Valhen (35 al tendero) por 1 Escama y 15 de oro.'],
  loot:[['Escama Abisal','100% · 2 o 3'],['Glándula del Manantial','35%'],['Huevo de Salamandra Abisal','5% · siempre épico']],
  lore:['Una bestia de agua fría que anida en lo más hondo de la mazmorra. Sus escamas son duras como la piedra del nido donde creció, y su glándula rezuma un líquido frío y espeso que nadie sabe para qué usaban los antiguos.','Su huevo sigue tibio cuando cae. Quien lo lleva en la ranura de montura termina criando una salamandra propia.'],
  links:[['La ruta de farmeo','farmeo','rmap'],['Calculadora de suerte','grimorio','dSel']]},
 {id:'reygoblin',n:'Rey Goblin',alias:'goblin rey campamento cuadrilatero apuesta brutal',zone:'Arboleda del Velo',tag:'Jefe de arena',c:'#8bc34a',pos:[804,1264],
  lead:'El dueño del cuadrilátero del campamento goblin: pagas la entrada, peleas 5 oleadas y, si ganas, te llevas más oro del que pusiste.',
  st:{hp:4000,lvl:28,dmg:58,xp:1000,o:[60,100],r:'Cada vez que pagas la entrada'},
  how:['El campamento goblin está a ~170 m del Nigromante. Habla con el rey para entrar al cuadrilátero.','Apuesta: Normal 500 → te devuelven 700; Difícil 1.000 → 1.500; Brutal 2.000 → 3.000. Si caes, el oro se queda con los goblins.'],
  mech:['5 oleadas, 13 goblins: 7 débiles (220 de vida), 2 asesinos (340), 2 armados (420), uno con cota de malla (650) y el rey (4.000).','En Brutal los goblins tienen ×1,3 de vida y de daño y el rey ×1,2 de vida; cada baja da ×1,5 de XP y ×2 de oro.','Las 13 bajas cuentan para el ranking y el rey cuenta como jefe para las diarias.'],
  tips:['Da 4.320 XP en Normal y 6.480 en Brutal: por minuto rinde menos que la ruta, pero cabe en los minutos libres entre vueltas.','En Brutal, ganar deja ~1.000 de oro neto, más el oro de los goblins (~450) y el cofre.','Entra con la vida y las pociones llenas: si mueres pierdes la apuesta.'],
  loot:[['Armas del Veredicto','cofre al ganar · rara o mejor'],['Poción de vida','cofre al ganar · 5']],lootRe:/goblin/i,
  lore:['Un rey pequeño con un negocio grande: arma peleas en un cuadrilátero y cobra la entrada. A cada caballero que se asoma le explica las reglas sin rodeos.','Su lanza no es la mejor arma de la Arboleda, pero nadie junta oro como su dueño: las armas goblin dan un poco más de oro por cada baja.'],
  q:'Vos ponés el oro, mis muchachos ponen los cuchillos.',qby:'Rey Goblin',
  links:[['Más formas de conseguir oro','grimorio','oro']]},
 {id:'darkrass',n:'Darkrass',alias:'darkrass mil sombras duelo',zone:'Arboleda del Velo',tag:'Duelo secreto',c:'#9a7cff',pos:[570,911],
  lead:'El duelo más duro del juego. Aparece muy de vez en cuando por el camino de la entrada de la Arboleda y, si lo vences, te deja su Espada de las Mil Sombras.',
  st:{hp:8100,lvl:45,dmg:145,r:'Una vez por partida'},
  how:['Sale con un 5% cada 30 min (de media, una vez cada ~10 h de juego en la Arboleda), si hay alguien a menos de 250 m de su camino; si no hay nadie, espera.','Camina desde la entrada de la Arboleda (486, 862) hasta el campamento bandido (655, 960) y se queda ahí al menos 5 min.','La cuenta usa el reloj real y se guarda: salir del juego no la reinicia. Háblale para empezar el duelo.'],
  mech:['Pelea con mandoble: 8.100 de vida y golpes de 145 de base, más que el Nigromante a su nivel.'],
  tips:['Si lo ves pasar, no lo pierdas: puede tardar horas en volver.','Cuenta como secreto de la Arboleda y para el logro de vencer a Darkrass y al Campeón de Akatosh.'],
  loot:[['Espada de las Mil Sombras','al vencerlo']],
  lore:['Un espadachín errante que se presenta con pocas palabras. Alguna vez tuvo títulos, juramentos y un reino al que servir; hoy solo conserva su espada.','La Espada de las Mil Sombras lo acompañó durante más vidas de las que recuerda. Si lo vences, decide que ya merece otra mano.'],
  q:'Hoy solo conservo mi espada.',qby:'Darkrass'},
 {id:'campeon',n:'Campeón de Akatosh',alias:'campeon akatosh guanteletes duelo trueno',zone:'Arboleda del Velo',tag:'Duelo secreto',c:'#5b8cff',pos:[806,1400],
  lead:'Un duelo de una sola vez al norte de la Arboleda. Su premio son los Guanteletes Eléctricos legendarios y 3.000 de oro.',
  st:{hp:4200,lvl:35,dmg:78,o:'3.000 al vencerlo',r:'Una vez por partida'},
  how:['Está al norte de la Arboleda, más allá del campamento goblin. Háblale para empezar el duelo.'],
  mech:['Duelo uno contra uno: 4.200 de vida y golpes de 78 de base.'],
  tips:['Sus guanteletes son de las mejores armas para la ruta y contra el Heraldo: combo de 3 golpes y una embestida cargada que pega 9 veces tu golpe.','Es uno de los 4 secretos de la Arboleda.'],
  loot:[['Guanteletes Eléctricos','legendarios, al vencerlo'],['3.000 de oro','al vencerlo']],
  lore:['El último devoto de Akatosh, el dios del trueno. Según él, los nigromantes mataron a todos los dioses considerados buenos, y Akatosh entre ellos; la fuerza que lleva es lo que le queda de su dios.','Llegó a la Arboleda con un grupo que buscaba provisiones: Valhen Ashborn le había prometido un lugar en su agrupación. Si lo vences, te da los guanteletes donde guarda el trueno de Akatosh.'],
  q:'¡Akatosh, prestame tu trueno!',qby:'Campeón de Akatosh'},
 {id:'vetamuerta',n:'Nigromante de Veta Muerta',alias:'nigromante inicial catacumba veta muerta costa primer',zone:'Costa Rompiente',tag:'Jefe de la historia',c:'#7fd08f',pos:[478,700],
  lead:'El primer nigromante de la historia, en la catacumba de la Costa. Vencerlo rompe la barrera que encerraba a Villa Rompiente.',
  st:{hp:180,xp:200,o:[3,15],r:'Paga como mucho una vez cada 5 min'},
  how:['En la catacumba de la Costa, al norte del cementerio. Lirandro, en la entrada, sabe más de lo que cuenta.','No está solo: 2 nigromantes iniciales (110 de vida) y esqueletos guerreros y magos.','El cofre épico de la catacumba guarda el Báculo del Último Sepulturero.'],
  mech:['Poca vida, pero pelea rodeado: limpia primero a los esqueletos magos.'],
  tips:['Toda la catacumba da 630 XP: no vale la pena farmearla.','Al vencerlo se abre el paso de la Veta hacia la Arboleda del Velo.','No te vayas sin el cofre épico: el Báculo del Último Sepulturero es el mejor apoyo contra jefes.'],
  loot:[['Báculo del Último Sepulturero','cofre épico de la catacumba (una vez)']],
  lore:['Desde que apareció la barrera nadie llegaba a Villa Rompiente, y los muertos del cementerio dejaron de quedarse en sus tumbas. Detrás estaba el nigromante de Veta Muerta, el primero de los dos que asolan estas tierras.','Al caer, la barrera se rompe. En la Arboleda te reciben como el caballero de Grimrise que la rompió, aunque los de tu orden no dejaron allí buen recuerdo.']},
 {id:'gorvak',n:'Gorvak, Rey del Hierro Roto',alias:'gorvak rey orco colonia orca arena',zone:'Costa Rompiente',tag:'Jefe de arena',c:'#d9773b',pos:[319,243],
  lead:'El rey de la colonia orca. Lo desafías en la arena y peleas 4 oleadas; se puede repetir.',
  st:{hp:850,xp:450,o:[90,140],r:'Se repite al terminar'},
  how:['En la colonia orca, al norte de Villa Rompiente. Háblale para desafiar a la colonia en la arena.','Desde la 0.6.0 la fogata del Camino del Rey Orco queda a ~80 m.'],
  mech:['4 oleadas: 4 orcos débiles (55 de vida), un guerrero (120), un tanque (280) y Gorvak (850).'],
  tips:['Toda la colonia da 702 XP y ~181 de oro: no sirve para farmear, pero es misión de la Costa («Derrotá al Rey Orco en la arena»).','El cofre de la colonia guarda la Maza del Rey Gorvak y la Insignia del Rey Orco (una vez).'],
  loot:[['Maza del Rey Gorvak','cofre de la colonia (una vez)'],['Insignia del Rey Orco','cofre de la colonia']],
  lore:['El rey de la colonia orca de la Costa. Su arma es una cabeza de hierro erizada que no corta: rompe, y cada púa tiene el color de algo que nunca se limpió.','La horda le responde por su sello de mando: quien lo lleva encima no le responde a nadie.']},
 {id:'nhalkor',n:"Nhal'Kor",alias:'nhal kor korn nhalkor',zone:'Costa Rompiente',tag:'Secreto',c:'#c46b6b',pos:[379,295],
  lead:'Un guerrero de espada junto a la colonia orca. Se vence una sola vez y siempre suelta su armadura.',
  st:{hp:600,xp:220,o:[60,120],r:'No reaparece'},
  how:['Junto a la colonia orca, donde desde la 0.6.0 está la fogata del Camino del Rey Orco.','Derrotarlo es uno de los 4 secretos de la Costa.'],
  mech:['Pelea con espada. Tiene más vida que cualquier otro enemigo de la Costa salvo Gorvak.'],
  tips:["Su Armadura de Nhal'Kor (CON 14, FUE 3) es buena para empezar.",'El cofre 5 de la Costa está a su lado.'],
  loot:[["Armadura de Nhal'Kor",'100%']],
  lore:['El juego guarda poco sobre él. El Mago loco lo nombra entre lo peor que enfrentaste en la Costa, después de los lobos, los huesos, los orcos y el rey.']},
 {id:'licantropo',n:'Licántropo',alias:'licantropo lobo hombre lobo',zone:'Costa Rompiente',tag:'Secreto',c:'#b0a08a',pos:[110,50],
  lead:'Aparece cuando cae el lobo número 30 de la Costa. Se vence una vez y siempre suelta el Anillo del Instinto.',
  st:{hp:420,xp:90,o:[25,40],r:'Una vez por partida'},
  how:['Mata 30 lobos de la Costa (los velados de la Arboleda no cuentan). Se cuentan las muertes, no las pieles, y la cuenta se guarda con la partida.','Aparece donde cae el lobo número 30.'],
  mech:['Más rápido y fuerte que un lobo: 420 de vida.'],
  tips:['Su Anillo del Instinto cae común (30%), raro (45%), épico (20%) o legendario (5%).','Jugando en línea los secretos se comparten: si alguien del mundo ya lo tenía, también se marca en tu partida.'],
  loot:[['Anillo del instinto','100%']],
  lore:['Lo que queda de la manada de la Costa cuando cae el último lobo: una bestia que solo aparece para quien insiste en cazar.']},
 {id:'procesion',n:'La Procesión de las Tres Cenizas',alias:'procesion tres cenizas peregrinos carne ceniza ocaso nautilio',zone:'Costa Rompiente',tag:'Jefe errante · 0.6.0',c:'#ff8a3d',pos:[256,220],
  lead:'Tres peregrinos que caminan por la Costa: aciertas sus acertijos, los vences y cada jugador cobra el 10% de la XP de su nivel.',
  st:{hp:'(3.000 + 500 × nivel) × (1 + 0,65 por jugador extra)',lvl:'El del grupo (tope 90)',dmg:'Hasta 230 (×1,25)',xp:'10% de tu nivel',o:[450,750],ou:'por victoria',r:'Turnos de 15 min con un 20%'},
  how:['Recorre uno de 4 caminos de la Costa, entre la colonia orca, el cementerio, el pueblo y el sur, en cualquiera de los dos sentidos.','Cada 15 min tira un 20% de salir si hay alguien de nivel 30 o más cerca de sus caminos (si no hay nadie, lo intenta cada 15 s). De media, una cada 75 min.','Si nadie la ve se va a los ~4 min. Con alguien a menos de 16 m, o que la mire a menos de 75 m, se queda esperando.','Para esperarla sin moverte: junto a Bane Ashborn y el dragón negro del pueblo, con el cuerpo hacia el árbol de Navidad y la cámara hacia la colonia orca. En PC, abre tu mundo online o el juego se congela al cambiar de ventana.'],
  mech:['Los tres comparten una sola vida. Si un golpe alcanza a varios, el segundo y el tercero cuentan un 35%.','Tres fases (al 70% y al 30% de vida). Golpes de hasta 230 de base, algunos mágicos: proyectiles, fuego y zonas que te frenan un 45%.','Ritual: uno canaliza 4 s. Córtalo haciéndoles el 1,4% de su vida o pegan un 25% más y van un 15% más rápido durante 10 s.','Juramento (una vez, al 30%): tres ondas con 1,6 s de aviso, de 0 a 7 m, de 7 a 16 m y otra vez de 0 a 7 m. Aléjate, pégate y aléjate. Mientras tanto reciben solo el 45% del daño.','Si te alejas más de 45 m durante 12 s, abandonas.'],
  tips:['Acertijos: La Carne → «Su voluntad.»; La Ceniza → «La memoria.»; El Ocaso → «Una eternidad sin propósito.» Tienes 3 intentos y 2 min.','En grupo cada uno cobra su XP entera y la vida solo sube un 65% por jugador: es lo que más rinde en coop.','Marca a un solo peregrino con el Báculo del Último Sepulturero y que todos le peguen a ese. Lo que «debilita» no les baja el daño.','Para cobrar hay que pegarles al menos el 2% de su vida y estar el 40% de la pelea.'],
  loot:[['Anillo del Juramento de las Tres Cenizas','10%'],['Báculo del Trino Juramento','7%'],['Espada del Trino Juramento','7%'],['Armadura de las Tres Cenizas','7%'],['Nautilio Maldito','la primera victoria · 3.000 de oro en Valhen']],
  lootNote:'Si no sale ninguno, el juego te da uno. Caen raros (40%), épicos (45%) o legendarios (15%), nunca comunes.',
  lore:['Tres peregrinos, La Carne, La Ceniza y El Ocaso, recorren juntos los caminos de la Costa murmurando y golpeando el suelo con sus báculos. Antes de pelear te ponen a prueba con un acertijo cada uno.','La primera vez que los vences encuentras el Nautilio Maldito, una reliquia. Mostrársela a Valhen Ashborn completa la misión secreta «Ecos del Abismo».'],
  q:'¿Qué teme aquel que ha vencido a la muerte?',qby:'El Ocaso',
  links:[['Calculadora de la Procesión','farmeo','procesion']]},
 {id:'heraldo',n:'Heraldo del Clan',alias:'heraldo clan hacha estandarte',zone:'Clan',tag:'Jefe del clan',c:'#ff5a3d',
  lead:'El jefe de todo el clan: una sola vida enorme que se baja entre todos, pelea a pelea. Puede soltar el Hacha del Heraldo.',
  st:{hp:'3.000.000 + 300.000 por integrante',dmg:'% de tu vida máxima',xp:'según tu daño',o:'según tu daño',r:'Peleas de hasta 5 min; se reinvoca a los 2 min'},
  how:['Se invoca en el estandarte del clan, junto a Kuina: se abre un portal a su arena.','En cada pelea sale con el 20% de su vida total, así que hacen falta unas 5 peleas ganadas. El servidor da el premio según el daño; solo los integrantes del clan suman para el premio semanal.'],
  mech:['Sus golpes quitan un % de tu vida máxima antes de la Constitución: tajo 23%, golpe fuerte 36%, patada 17%, salto 38%, giro 30%, rugido 9%, erupción y olas 32%.','Se acelera a los 100 y a los 200 s (o al 66% y al 33% de su vida en esa pelea). En la fase 3 todo pega ×1,15 y llega «el piso va a arder» (72%): pégate a él, a menos de 6,5 m.','La debilidad de báculos y armaduras no le baja el daño.'],
  tips:['Con 20 integrantes hacen falta ~6.000 de daño por segundo entre todos para tumbar una pelea en 5 min.','Armas que más le pegan (un objetivo, legendarias +6): Guanteletes Eléctricos ~510, Hacha del Heraldo ~430, báculos de Sangre y Oscuridad ~370–400 con mucha Inteligencia.','Apoyo: el Marchitar del Báculo del Último Sepulturero sube hasta +20% el daño que recibe de todos; el Báculo de Luz Verde cura al grupo.'],
  loot:[['Hacha del Heraldo','50% · una tirada por semana · siempre legendaria']],
  lore:['El guardián del estandarte del clan. Su cuchilla sigue al rojo vivo: donde corta, la carne arde.'],
  q:'¡Acercate al Heraldo: el piso va a arder!',qby:'Aviso del juego',
  links:[['El Heraldo en Clanes','clanes','heraldo']]},
 {id:'jefesaco',n:'Jefe del Saco',alias:'saco navidad goblin ladron portal cementerio duendes hollin',zone:'Evento de Navidad',tag:'Hasta el 6 de enero',c:'#e0525a',pos:[326,404],
  lead:'El jefe del portal de Navidad del cementerio. Cada victoria da retazos de hollín para la Armadura de los Duendes.',
  st:{hp:3200,lvl:28,dmg:58,xp:'~3.100 por victoria',o:'~320 por victoria',r:'Repetible'},
  how:['Entra por el portal de los goblins, en el cementerio de la Costa.','Ronda 1: los ladrones del saco (8 goblins). Ronda final: el Jefe del Saco.'],
  mech:['El jefe tiene 3.200 de vida y golpes de 58 de base. No cuenta como baja: las 8 de los goblins sí.'],
  tips:['Cada victoria da 3 retazos de hollín: con 15, el árbol de la plaza te da la Armadura de los Duendes de Hollín (80% común, 15% rara, 4% épica, 1% legendaria).','Su arena cuenta como Costa para la guerra de clanes.','Lleva el saco robado al árbol de la plaza.'],
  loot:[['Retazo de hollín','3 por victoria'],['Armadura de los Duendes de Hollín','15 retazos, en el árbol de la plaza']],
  lore:['Una familia de duendes se robó el saco de la Navidad. Su jefe manda primero a los peores de la familia y después pelea en serio.'],
  q:'Si salís entero, salís rico.',qby:'Jefe del Saco'},
 {id:'hyoika',n:'Hyoika',alias:'hyoika halloween guadana beso',zone:'Evento de Halloween',tag:'Evento terminado',c:'#c2185b',
  lead:'El jefe del portal legendario de Halloween. El evento ya terminó; si vuelve, su guadaña es de las mejores armas para farmear.',
  st:{xp:'1.136 por partida',r:'Solo durante Halloween'},
  how:['Salía en el portal legendario del evento de Halloween, que ya terminó.'],
  mech:['Pelea por fases, se cura y se la puede aturdir.'],
  tips:['Soltaba siempre el Último Beso de Hyoika: pega hasta a 5 enemigos y puede curarte parte del daño que haces.'],
  loot:[['Último Beso de Hyoika','100%']],
  lore:['Su guadaña sigue tibia: cada corte quiere beber. Los cortes pueden devolverte parte de la sangre que derraman.']}
];
const BOSS=Object.fromEntries(BOSSES.map(b=>[b.id,b]));
const bImg=b=>`img/jefes/${b.id}.webp`;
const bHp=(b,L)=>b.mk?f(hp(M[b.mk],L)):typeof b.st.hp==='number'?f(b.st.hp):(b.st.hp||'—');
// Tarjetas del Bestiario
$('#gJefes').innerHTML=BOSSES.map(b=>`<a class="bcard" href="#jefe-${b.id}" style="--ac:${b.c}"><img src="${bImg(b)}" alt="" width="1200" height="520" loading="lazy" decoding="async"><span><b>${b.n}</b><small>${b.zone} · ${b.tag}</small>${b.mk||typeof b.st.hp==='number'?`<small class="bst">${b.mk?'Vida base '+f(M[b.mk].b):'Vida '+f(b.st.hp)}${typeof b.st.xp==='number'?' · '+f(b.st.xp)+' XP':''}</small>`:''}</span></a>`).join('');
// La página de cada jefe
const btile=(l,v,s,i)=>{const long=typeof v==='string'&&v.length>9;return long?`<div class="tile">${i?ic(i):''}<span>${l}</span><b class="tlong">${v}</b>${s?`<small>${s}</small>`:''}</div>`:tile(l,v,s,i)};
function bossTiles(b,L){const s=b.st,t=[];const tile=btile;
 t.push(tile('Vida',bHp(b,L),b.mk?`a nivel ${L} (base ${f(M[b.mk].b)})`:typeof s.hp==='number'?'base':'','g-heart'));
 if(b.mk)t.push(tile('Golpe',f(hit(M[b.mk],L)),`antes de tu Constitución (base ${M[b.mk].d})`,'w-sword'));else if(s.dmg!=null)t.push(tile('Golpe',typeof s.dmg==='number'?s.dmg:s.dmg,typeof s.dmg==='number'?'de base':'','w-sword'));
 if(s.xp!=null)t.push(tile('XP',typeof s.xp==='number'?f(s.xp):s.xp,typeof s.xp==='number'?'por kill':'','x-xp'));
 if(s.o!=null)t.push(tile('Oro',Array.isArray(s.o)?`${f(s.o[0])}–${f(s.o[1])}`:s.o,Array.isArray(s.o)?(s.ou||'por kill'):'','x-coin'));
 if(s.lvl!=null)t.push(tile('Nivel',s.lvl,typeof s.lvl==='number'?'del jefe':'','x-crown'));
 if(s.r)t.push(tile('Reaparece',s.r,'','x-clock'));
 return t.join('')}
function renderBoss(id){const b=BOSS[id];if(!b)return false;const L=Math.min(80,Math.max(1,+sget('bossL')||58));
 const li=a=>`<ul class="clean">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 const extra=b.lootRe?ALL.filter(it=>b.lootRe.test(it.r.src||'')&&!b.loot.some(([n])=>n===it.n)).map(it=>[it.n,it.r.src]):[];
 const loot=[...b.loot,...extra].map(([n,w])=>`<li>${findItem(n)?il(n):`<b>${n}</b>`} <span class="note">${w}</span></li>`).join('');
 $('#jefeBody').innerHTML=`<p class="jback"><a href="#grimorio" data-to="g-jefes">← Volver al Bestiario</a></p>
 <div class="banner jban" style="--ac:${b.c}"><img src="${bImg(b)}" alt="Ilustración de la guía: ${b.n}" width="1200" height="520" decoding="async"><div class="bt"><p class="jtags"><span class="pill" style="--pc:${b.c}">${b.tag}</span> <span class="pill dim">${b.zone}</span></p><h2>${b.n}</h2><p class="lead">${b.lead}</p></div></div>
 ${b.mk?`<div class="ctl"><label class="fld">Tu nivel<input type="number" id="jL" min="1" max="80" value="${L}" inputmode="numeric"></label><p class="note" style="max-width:60ch">La vida y el golpe suben con tu nivel. Cambia el número para ver los tuyos.</p></div>`:''}
 <div class="tiles" id="jTiles">${bossTiles(b,L)}</div>
 <div class="g2"><div class="card"><header><h3 class="nm">${ic('x-map')}Dónde y cuándo</h3></header>${li(b.how)}${b.pos?`<p class="note">Coordenadas (x, z): ${b.pos[0]}, ${b.pos[1]}. <a href="#grimorio" data-to="g-mapa" data-mapf="${b.id}">Verlo en el mapa</a></p>`:''}</div>
 <div class="card"><header><h3 class="nm">${ic('w-sword')}Cómo pelea</h3></header>${li(b.mech)}</div></div>
 <div class="g2"><div class="card"><header><h3 class="nm">${ic('x-flag')}Consejos para vencerlo</h3></header>${li(b.tips)}</div>
 <div class="card"><header><h3 class="nm">${ic('x-chest')}Botín y premio</h3></header><ul class="clean">${loot}</ul>${b.lootNote?`<p class="note">${b.lootNote}</p>`:''}</div></div>
 <div class="card jlore"><header><h3 class="nm">${ic('x-book')}Su historia</h3></header>${b.lore.map(p=>`<p>${p}</p>`).join('')}${b.q?`<blockquote class="lore">«${b.q}»<cite>${b.qby}, texto del juego</cite></blockquote>`:''}${b.links?`<p class="jlinks">${b.links.map(([l,t,to])=>`<a class="btn sm" href="#${t}"${to?` data-to="${to}"`:''}>${l}</a>`).join(' ')}</p>`:''}</div>
 <div class="card"><header><h3>Otros jefes</h3></header><div class="bmini">${BOSSES.filter(x=>x.id!==b.id).map(x=>`<a href="#jefe-${x.id}" style="--ac:${x.c}"><img src="${bImg(x)}" alt="" width="1200" height="520" loading="lazy" decoding="async"><span>${x.n}</span></a>`).join('')}</div></div>`;
 const jl=$('#jL');if(jl)jl.addEventListener('input',()=>{const v=Math.min(80,Math.max(1,Math.round(+jl.value||1)));sset('bossL',v);$('#jTiles').innerHTML=bossTiles(b,v)});
 document.title=`${b.n} · Cursedon`;return true}
// Buscadores: los jefes también salen al buscar
SIDX.push(...BOSSES.map(b=>({n:b.n,t:'Jefe',s:norm(b.n+' '+b.alias),src:norm(b.zone+' '+b.tag),boss:b.id,c:b.c})));
