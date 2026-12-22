// Cursedon · Mapa interactivo de la ruta.
/* ---------- MAPA ---------- */
(()=>{
 const R=[[1117,800],[1160,745],[1198,640],[1205,520],[1188,420],[1150,345],[1060,308],[930,306],[820,322],[765,255],[716,162],[704,279],[722,318],[820,343],[930,383],[983,398],[900,397],[800,361],[700,344],[560,338],[470,346],[405,395],[330,460],[191,502],[240,585],[304,650],[365,600],[427,555],[470,610],[505,700],[542,757],[620,815],[694,860],[718,780],[735,690],[800,645],[882,628],[900,690],[980,742],[1080,785],[1117,800]];
 const segs=[];for(let i=0;i<R.length-1;i++){const a=R[Math.max(0,i-1)],b=R[i],c=R[i+1],e=R[Math.min(R.length-1,i+2)];segs.push([b,[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6],[c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6],c])}
 const d=`M${R[0]}`+segs.map(([,p1,p2,p3])=>`C${p1.map(v=>v.toFixed(1))} ${p2.map(v=>v.toFixed(1))} ${p3}`).join('');
 const bz=(q,t)=>{const u=1-t;return[0,1].map(k=>u*u*u*q[0][k]+3*u*u*t*q[1][k]+3*u*t*t*q[2][k]+t*t*t*q[3][k])};
 const arrows=segs.filter((q,i)=>Math.hypot(q[3][0]-q[0][0],q[3][1]-q[0][1])>60).map(q=>{const p=bz(q,.5),p2=bz(q,.53),a=Math.atan2(p2[1]-p[1],p2[0]-p[0])*180/Math.PI;return`<path d="M-9 -8L9 0L-9 8z" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${a.toFixed(1)})"/>`}).join('');
 const river='M120 300C200 310 300 350 380 420S560 470 680 455 860 455 1000 480 1200 515 1324 535';
 let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;const pts=R.filter((p,i)=>i%1===0);
 const LBL=[[700,90,330,80],[380,250,330,60],[1000,410,180,70],[20,390,330,70],[200,690,220,70],[590,510,260,75],[1000,830,320,80],[440,530,120,40],[555,740,170,40],[705,845,150,40],[0,0,400,60]];
 const clear=(x,y)=>pts.every(p=>Math.hypot(p[0]-x,p[1]-y)>46)&&LBL.every(([lx,ly,lw,lh])=>!(x>lx-20&&x<lx+lw+20&&y>ly-20&&y<ly+lh+20))&&Math.abs(y-(x<1000?300+((x-120)/880)*180:480))>50;
 let trees='';for(let t=0,k=0;t<2500&&k<150;t++){const x=20+rnd()*1290,y=20+rnd()*890;if(!clear(x,y))continue;k++;const z=26+rnd()*14;trees+=`<use href="#p-forest" x="${(x-z/2).toFixed(0)}" y="${(y-z/2).toFixed(0)}" width="${z.toFixed(0)}" height="${z.toFixed(0)}" opacity="${(.16+rnd()*.18).toFixed(2)}"/>`}
 const cross=[[1030,372],[1052,384],[1072,368],[1044,352]].map(([x,y])=>`<path d="M${x} ${y-14}v22M${x-7} ${y-6}h14" opacity=".55"/>`).join('');
 const S=(i,x,y,lx,ly,anc,l1,l2)=>`<g class="mstop" data-stop="${i}" tabindex="0" role="button" aria-pressed="true" aria-label="Parada ${i+1}, ${STOPS[i].n}: toca para quitarla o ponerla" data-tip="${i+1}. ${STOPS[i].n}: ${f(t[i].xp)} XP · ${t[i].kills} kills · ${f(t[i].oro)} de oro. Toca para quitarla o ponerla"><circle cx="${x}" cy="${y}" r="44" fill="${SER[i]}" opacity=".16"/><circle cx="${x}" cy="${y}" r="31" fill="#1a1316" stroke="${SER[i]}" stroke-width="4"/><use href="#${STOPI['P'+(i+1)]}" x="${x-21}" y="${y-21}" width="42" height="42"/><circle cx="${x+27}" cy="${y-26}" r="14" fill="${SER[i]}" stroke="none"/><text x="${x+27}" y="${y-20.5}" text-anchor="middle" class="mn">${i+1}</text><text x="${lx}" y="${ly}" text-anchor="${anc}" class="ml">${l1}</text><text x="${lx}" y="${ly+24}" text-anchor="${anc}" class="ms">${l2}</text></g>`;
 const sub=(x,y,c,lx,ly,anc,l1,l2,of)=>`<g class="msub" data-of="${of}"><circle cx="${x}" cy="${y}" r="9" fill="${c}" stroke="#111513" stroke-width="3"/><text x="${lx}" y="${ly}" text-anchor="${anc}" class="mls">${l1}</text>${l2?`<text x="${lx}" y="${ly+21}" text-anchor="${anc}" class="ms">${l2}</text>`:''}</g>`;
 const t=STOPS.map(st);
 $('#pMap').innerHTML=`<svg viewBox="0 0 1324 928" role="img" aria-label="Mapa de la ruta: aldea, Nigromante en el Corazón del Velo, templarios del camino, capilla y cementerio, mazmorra de la salamandra, bosque con el claro de los lobos, árboles, lobos del cruce y jabalíes, campamento bandido y vuelta a la aldea"><defs><radialGradient id="mg" cx="55%" cy="45%" r="75%"><stop offset="0" stop-color="#1f2621"/><stop offset="1" stop-color="#0e1210"/></radialGradient><pattern id="md" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#fff" opacity=".035"/></pattern></defs>
 <style>.ml{font:700 25px 'Source Sans 3',sans-serif;fill:#ece6d8;paint-order:stroke;stroke:#0e1210;stroke-width:6px}.mls{font:700 20px 'Source Sans 3',sans-serif;fill:#ece6d8;paint-order:stroke;stroke:#0e1210;stroke-width:5px}.ms{font:18px 'Source Sans 3',sans-serif;fill:#b6bcb1;paint-order:stroke;stroke:#0e1210;stroke-width:5px}.mn{font:700 18px 'Source Sans 3',sans-serif;fill:#fff;stroke:none}.mp{font:italic 600 17px 'Source Sans 3',sans-serif;fill:#8f978c;paint-order:stroke;stroke:#0e1210;stroke-width:4px}</style>
 <rect width="1324" height="928" fill="url(#mg)"/><rect width="1324" height="928" fill="url(#md)"/>
 <path d="${river}" fill="none" stroke="#3b1f35" stroke-width="58" stroke-linecap="round"/><path d="${river}" fill="none" stroke="#5c2d50" stroke-width="30" stroke-linecap="round" opacity=".8"/><path d="M706 300C700 360 712 400 702 450" fill="none" stroke="#5c2d50" stroke-width="14" stroke-linecap="round"/>
 <g fill="none" stroke="#9fb3a6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" color="#9fb3a6" style="--ac:#4d6b5c">${trees}${cross}</g>
 <path d="${d}" fill="none" stroke="#2b332e" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
 <rect x="1183" y="500" width="46" height="40" rx="4" fill="#4a3a2c" transform="rotate(4 1206 520)"/><rect x="350" y="398" width="44" height="40" rx="4" fill="#4a3a2c" transform="rotate(-40 372 418)"/>
 <path d="${d}" fill="none" stroke="#ece6d8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
 <g fill="#e0525a" stroke="#0e1210" stroke-width="2">${arrows}</g>
 <text x="760" y="205" class="mp">Corazón del Velo</text><text x="1010" y="476" class="mp">Capilla del Velo</text><text x="356" y="694" class="mp">Claro de los lobos</text><text x="936" y="650" class="mp">Campamento de los Bandidos</text><text x="1150" y="790" class="mp">Aldea del Velo</text>
 <g fill="none" stroke="#efe9dc" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" color="#efe9dc">
 <g><circle cx="1117" cy="800" r="30" fill="#1a1316" stroke="#8a8f86" stroke-width="3"/><use href="#p-village" x="1098" y="781" width="38" height="38"/><text x="1117" y="862" text-anchor="middle" class="ml">Aldea: inicio y fin</text><text x="1117" y="886" text-anchor="middle" class="ms">mercado mientras reaparece el jefe</text></g>
 ${sub(983,398,SER[1],1010,428,'start','Capilla y cementerio','3 templarios + 3 árboles',1)}
 ${sub(427,555,SER[3],446,548,'start','3 árboles','',3)}${sub(542,757,SER[3],560,762,'start','3 lobos del cruce','',3)}${sub(694,860,SER[3],712,866,'start','4 jabalíes','',3)}
 ${S(0,716,162,760,118,'start','1 · Nigromante',`${f(t[0].xp)} XP · reaparece a los 15 min`)}
 ${S(1,704,279,650,276,'end','2 · Templarios del camino','2 templarios + 2 magos + 1 árbol junto al jefe')}
 ${S(2,191,502,30,418,'start','3 · Mazmorra','salamandra, 2 estatuas, 7 esqueletos')}
 ${S(3,304,650,215,712,'start','4 · Bosque','5 lobos del claro')}
 ${S(4,882,628,830,548,'middle','5 · Campamento bandido','10 bandidos + 2 árboles')}
 </g></svg>`})();

$('#pMap').addEventListener('click',e=>{const g=e.target.closest('[data-stop]');if(g)setStop(+g.dataset.stop,g.classList.contains('off'))});
$('#pMap').addEventListener('keydown',e=>{const g=e.target.closest('[data-stop]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();setStop(+g.dataset.stop,g.classList.contains('off'))}});
