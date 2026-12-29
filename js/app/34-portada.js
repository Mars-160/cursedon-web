// Fragmentos del Grimorio · Portada: ascuas sobre la lámina y el «Fragmento del día».
/* ---------- ascuas (canvas sobre la ilustración; se apagan con «menos movimiento») ---------- */
{const cv=$('#embers'),calm=matchMedia('(prefers-reduced-motion: reduce)');
 if(cv&&cv.getContext){const g=cv.getContext('2d'),P=[];let W=0,H=0,dpr=1,on=false,raf=0,last=0;
  const sprite=(c0,c1)=>{const s=document.createElement('canvas');s.width=s.height=32;const x=s.getContext('2d'),r=x.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,c0);r.addColorStop(.35,c1);r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,32,32);return s};
  const SP=[sprite('rgba(255,236,180,1)','rgba(230,170,70,.55)'),sprite('rgba(255,214,150,1)','rgba(220,120,40,.5)'),sprite('rgba(230,205,255,1)','rgba(150,90,230,.5)')];
  const seed=(p,fresh)=>{p.x=Math.random()*W;p.y=fresh?Math.random()*H:H+10+Math.random()*30;p.vy=-(10+Math.random()*26);p.vx=(Math.random()-.5)*6;p.r=2+Math.random()*5;p.ph=Math.random()*6.28;p.sw=6+Math.random()*14;p.k=Math.random()<.18?2:Math.random()<.5?1:0;p.a=.35+Math.random()*.55;return p};
  const size=()=>{const b=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0);
   const n=Math.min(70,Math.round(W*H/7000));while(P.length<n)P.push(seed({},true));P.length=n};
  const frame=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
   for(const p of P){p.y+=p.vy*dt;p.ph+=dt*1.4;const x=p.x+Math.sin(p.ph)*p.sw;const fade=Math.max(0,Math.min(1,p.y/(H*.35)));
    if(p.y<-12)seed(p,false);g.globalAlpha=p.a*fade*(.75+.25*Math.sin(p.ph*3));const s=p.r*4;g.drawImage(SP[p.k],x-s/2,p.y-s/2,s,s)}
   g.globalAlpha=1;if(on)raf=requestAnimationFrame(frame)};
  const run=v=>{if(v&&!calm.matches&&!document.hidden){if(!on){on=true;size();last=performance.now();raf=requestAnimationFrame(frame)}}else{on=false;cancelAnimationFrame(raf);if(calm.matches)g.clearRect(0,0,W,H)}};
  let vis=false;new IntersectionObserver(e=>{vis=e[0].isIntersecting;run(vis)}).observe(cv);
  document.addEventListener('visibilitychange',()=>run(vis));calm.addEventListener?.('change',()=>run(vis));
  new ResizeObserver(()=>{if(on)size()}).observe(cv)}}

/* ---------- Fragmento del día: una pieza del Grimorio y un consejo del escriba ---------- */
const FRAG_TIPS=[
 ['Lo que vendes en el mercado no entra en tu bolsa hasta que tocas «Cobrar ganancias»: cóbralo antes de que cuente el ranking de oro.','#grimorio','g-mercado','Cómo funciona el mercado'],
 ['Morir quita el 20% de la XP que llevas en tu nivel. Lo arriesgado, mejor justo después de subir.','#grimorio','g-rankings','Los rankings'],
 ['El Nigromante vuelve 15 minutos después de caer, y solo si no hay nadie a menos de 30 m de su altar. No lo esperes encima.','#farmeo','rmap','Ver la ruta'],
 ['La Procesión de las Tres Cenizas da el 10% de la XP de tu nivel a cada jugador del grupo: nadie la reparte.','#farmeo','procesion','La Procesión'],
 ['Los acertijos de la Procesión: a La Carne, «Su voluntad»; a La Ceniza, «La memoria»; a El Ocaso, «Una eternidad sin propósito».','#farmeo','procesion','La Procesión'],
 ['En Torven y en la Forja Astral, una mesa con masa 25 o más sale legendaria siempre.','#forja','sim','Abrir el simulador'],
 ['Con un catalizador en la mesa se abren los objetos ocultos del herrero, y los demás materiales solo suman masa.','#forja','sim','Abrir el simulador'],
 ['Desde la 0.6.0 la rareza sube los atributos de armaduras y anillos: una legendaria da ×1,4.','#build','calc','Arma tu build'],
 ['Las pociones curan además el 10% de tu vida máxima, y hasta el 26% con las mejoras de Maika.','#grimorio','g-pociones','El recetario de Maika'],
 ['La reaparición corre con el reloj real: salir del juego entre vueltas no la detiene.','#farmeo','rmap','Ver la ruta'],
 ['Cada punto de Destreza da 0,3% de crítico, hasta 30% con Destreza 100. Un crítico pega ×1,5.','#build','calc','Arma tu build'],
 ['Con guanteletes, la embestida cargada pega ×9 del golpe por 30 de maná: la Inteligencia te da más embestidas.','#build','calc','Arma tu build'],
 ['El rayo del Báculo del Último Sepulturero hace que el jefe reciba hasta un 20% más de daño de todo el grupo.','#clanes','heraldo','El Heraldo del Clan'],
 ['Las misiones diarias cambian a las 22:00 de Colombia; las esencias extra del Nigromante, a las 19:00.','#calendario','cDaily','Las diarias'],
 ['El clan que manda una zona gana +10% de XP y de oro en ella. La semana se cierra el domingo hacia las 19:00.','#clanes','zonas','La guerra por zonas'],
 ['La Fogata del Camino del Rey Orco, junto a la colonia orca, es la puerta más cercana a la Procesión.','#grimorio','g-mapa','Ver el mapa'],
 ['El Huevo de Salamandra cae una de cada veinte veces, y siempre épico.','#grimorio','g-drops','El botín'],
 ['Valhen forja hasta épica; para una legendaria hace falta Torven o la Forja Astral.','#forja','fSmiths','Los herreros'],
 ['Un pedido de compra acepta rareza igual o mayor: si vendes un épico a un pedido de raro, cobras precio de raro.','#grimorio','g-mercado','Cómo funciona el mercado'],
 ['Las mejoras de +4 a +6 se hacen con Torven, piden Pelaje, Placa y Fragmento de maná, y nunca fallan.','#forja','mejoras','Mejoras de armas']];
function renderFrag(){const a=$('#fragA'),b=$('#fragB');if(!a||!b)return;
 const day=Math.floor((Date.now()-5*3600e3)/864e5),h=n=>((n*2654435761)>>>0);
 $('#fragD').textContent=new Date(day*864e5).toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
 const items=[...W.map(r=>[r,'Arma']),...ARM.map(r=>[r,'Armadura']),...RING.map(r=>[r,'Anillo'])].filter(([r])=>pasOf(r).fx);
 const beasts=[...MOBS.map(m=>m.k),...OTH.filter(o=>o.grp==='jefe'||o.boss).map(o=>o.k)].filter((k,i,l)=>l.indexOf(k)===i);
 if(day%2===0&&items.length){const[r,t]=items[h(day)%items.length],P=pasOf(r);
  a.innerHTML=`<span class="frk">De la armería</span><div class="frh">${itemIcon(r.n,null,'lg')}<div><b>${r.n}</b><small>${t}${P.name?`, con «${P.name}»`:''}</small></div></div><p>${P.fx}</p>${r.src?`<p class="note">Dónde sale: ${r.src}</p>`:''}<button type="button" class="btn sm" data-fi="${norm(r.n)}">Abrir su ficha</button>`}
 else{const k=beasts[h(day)%beasts.length],m=M[k],o=OTH.find(x=>x.k===k),xp=m?m.xp:o?o.xp:0,oro=m?m.o:o?o.o:null;
  const dr=(MDROP[k]||[]).map(d=>[d[0],dropEff(d)]).filter(d=>d[1]<1).sort((x,y)=>x[1]-y[1])[0];
  a.innerHTML=`<span class="frk">Del bestiario</span><div class="frh">${mobI(k,'lg')}<div><b>${MOBNAME(k)}</b><small>${m?'Arboleda del Velo':o?o.zone:'Jefe'}</small></div></div><p>Da ${f(xp)} XP${oro&&oro[1]?` y de ${f(oro[0])} a ${f(oro[1])} de oro`:''}${m?`; reaparece en ${m.r}`:''}.</p>${dr?`<p class="note">Lo más raro que suelta: ${dr[0]} (${pc(dr[1],dr[1]<.1?1:0)} por kill).</p>`:''}<button type="button" class="btn sm" data-fm="${k}">Abrir su ficha</button>`}
 const[tx,href,to,lab]=FRAG_TIPS[h(day+7919)%FRAG_TIPS.length];
 b.innerHTML=`<span class="frk">Consejo del escriba</span><p class="frt">${tx}</p><a href="${href}" data-to="${to}">${lab}</a>`;
 a.onclick=e=>{const x=e.target.closest('[data-fi],[data-fm]');if(!x)return;if(x.dataset.fi)openItem(x.dataset.fi);else openMob(x.dataset.fm)}}
renderFrag();
