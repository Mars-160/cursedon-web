// Cursedon · Grimorio → Mapa: el terreno del cliente 0.6.0 con cofres, secretos, fogatas y jefes en sus coordenadas (x, z).
/* ---------- MAPA DE COFRES Y SECRETOS ---------- */
const MPC=[ // cofres: [nombre, x, z, contenido, zona]
 ['Cofre 1',138,41,'Foco Improvisado y pociones de maná','c'],['Cofre 2',130,113,'Pociones de vida y de maná','c'],['Cofre 3',114,151,'Hierro tosco y Piel','c'],
 ['Cofre 4',213,137,'<b>Anillo de Embestida</b> y Paja','c'],['Cofre 5 (junto a Nhal\'Kor)',393,307,'Hierro tosco, Diente de Orco y pociones de vida','c'],
 ['Cofre 6',427,460,'<b>Anillo de Furia</b>, Fragmento de Ritual y Piedra Arcana','c'],['Cofre épico de la catacumba',533,708,'<b>Báculo del Último Sepulturero</b>, Fragmento de Ritual y pociones','c'],
 ['Cofre de la colonia orca',321,249,'<b>Maza del Rey Gorvak</b>, Insignia del Rey Orco y pociones de vida','c'],
 ['Santuario Oculto',407,919,'<b>Filo del Eclipse</b> y 2 Colmillos de jabalí','a'],['Atalaya Templaria',799,1101,'<b>Armadura del Eclipse</b> y <b>Maza del Custodio</b>','a'],
 ['Cofre del Nigromante',644,1231,'<b>Anillo del Juramento Quebrado</b>, Placa, Pelaje y 2 Pergaminos','a'],['Mirador',814,1044,'<b>Anillo del Último Brote</b>, Núcleo de raíz viva y 2 Pajas','a'],
 ['Tormenta (en lo alto)',525,1255,'<b>Anillo de la Constelación Rota</b>, Tela, 15 pociones de vida y 10 de maná','a'],['Campamento',729,992,'<b>Vestimenta del Peregrino</b> y <b>Anillo del Acechador</b>','a'],
 ['Vado',463,1089,'<b>Lanza de la Arboleda</b> y 3 Pajas','a'],['Nido de la salamandra',328,1251,'Glándula y 2 Escamas (se abre al vencer a la salamandra)','a'],
 ['Cofre del pueblo',870,880,'Acero, Cristal, 2 Dientes de Orco y pociones','a'],['Nicho',311,1024,'10 pociones de vida y 5 de maná','a'],
 ['Exploradores',348,1203,'Hierro tosco, Pergamino y pociones de vida','a'],['Garganta',324,1173,'Pergamino y pociones de vida y maná','a'],
 ['Cofre del campamento goblin',804,1264,'<b>Armas del Veredicto</b>, 5 pociones de vida y 20 flechas (al ganar la apuesta)','a']];
const MPS=[ // secretos: [nombre, x, z, cómo, zona]
 ['Mago loco',33,427,'Apunta el centro de la cámara al destello de la punta de la torre durante 2 s, sin nada en medio. Háblale: 200 de oro y su nota (se la puedes dar a la rana).','c'],
 ['Encargo de Umbra',232,235,'Habla con Umbra en el fogón de los wisps, «Traeme algo de la Arboleda» (200 de oro), espera 5 min reales y háblale en el cementerio: Anillo del Reflector.','c'],
 ['Licántropo',110,50,'Mata 30 lobos de la Costa: aparece donde cae el último.','c'],["Nhal'Kor",379,295,'Derrótalo: no reaparece. Suelta su armadura.','c'],
 ['Campeón de Akatosh',806,1400,'Encuéntralo y gana el duelo: 3.000 de oro y los Guanteletes Eléctricos.','a'],['Darkrass',486,862,'Sale muy de vez en cuando por el camino de la entrada al campamento bandido. Gana el duelo: Espada de las Mil Sombras.','a'],
 ['La rana y su daga',460,1105,'La rana te regala la Daga Caprichosa.','a']];
const MPF=[['Fogata del Corazón',656,1221,'Junto al Corazón del Velo, sobre el Nigromante.'],['Entrada de la Arboleda',486,854,'El primer punto de viaje de la Arboleda.'],['Camino del Rey Orco',378,298,'Nueva en la 0.6.0, en el sitio de Nhal\'Kor, a ~80 m de la colonia orca.'],['Fogón de los wisps',232,232,'Al norte de Villa Rompiente, donde está Umbra.']];
// Nombres en el mapa: [nombre, x, z, nivel]. Nivel 0: regiones; 1: se ven siempre; 2: al acercar; 3: al acercar mucho.
const MPL=[['Costa Rompiente',560,120,0],['Arboleda del Velo',640,1418,0],
 ['Villa Rompiente',205,150,1],['Colonia orca',335,222,1],['Cementerio',300,442,1],['Catacumba de Veta Muerta',478,676,1],['Torre del mago',33,452,1],
 ['Aldea del Velo',872,856,1],['Capilla del Velo',788,1078,1],['Corazón del Velo',600,1196,1],['Torre de la Tormenta',522,1282,1],['Campamento goblin',804,1290,1],['Campamento bandido',740,962,1],['La Garganta',280,1160,1],
 ['Bosque de lobos',95,-14,2],['Paso de la Veta',480,782,2],['Claro de los lobos',430,990,2],['Hozadero de jabalíes',640,830,2],['Santuario oculto',405,940,2],['Puente roto',900,1015,2],['Cementerio del Velo',690,1150,2],['Lago de Cristal',300,1112,2],['Muelle',826,1458,2],
 ['Gruta de los Susurros',290,1040,3],['Nido Abisal',292,1236,3],['Cripta del Nigromante',641,1328,3]];
const MPK={cofre:['Cofres','#d6a640','x-chest'],secreto:['Secretos','#b07cff','x-moon'],fogata:['Fogatas','#ff8a3d','x-fire'],jefe:['Jefes','#e0525a','x-crown']};
const mpOn=new Set(Object.keys(MPK));let mpSel=null;
// La imagen cubre x de −150 a 1100 y z de −132 a 1468 (1.250 × 1.600 m), con el norte arriba.
const MW=1250,MH=1600,MXL=-150,MZT=1468,mpX=x=>(x-MXL)/MW*100,mpY=z=>(MZT-z)/MH*100;
function mpPts(){const P=[];
 MPC.forEach(([n,x,z,d,zz])=>P.push({k:'cofre',n,x,z,d,zone:zz}));MPS.forEach(([n,x,z,d,zz])=>P.push({k:'secreto',n,x,z,d,zone:zz}));
 MPF.forEach(([n,x,z,d])=>P.push({k:'fogata',n,x,z,d:d+' Viajar entre fogatas cuesta 500 de oro (más si hay más de 1,5 km) y pide el 60% de exploración.',zone:z>800?'a':'c'}));
 BOSSES.filter(b=>b.pos).forEach(b=>P.push({k:'jefe',n:b.n,x:b.pos[0],z:b.pos[1],d:b.lead,id:b.id,zone:b.pos[1]>800?'a':'c'}));
 return P.map((p,i)=>({...p,i}))}
const MPP=mpPts();
const mpV=$('#mpV'),mpC=$('#mpC'),mv={k:1,tx:0,ty:0,bw:0,bh:0,vw:0,vh:0};
function mpFit(){const r=mpV.getBoundingClientRect();if(!r.width||!r.height)return false;
 const cx=mv.bw?(r.width/2-mv.tx)/(mv.bw*mv.k):.5,cy=mv.bh?(r.height/2-mv.ty)/(mv.bh*mv.k):.5;
 mv.vw=r.width;mv.vh=r.height;const s=Math.min(r.width/MW,r.height/MH);mv.bw=MW*s;mv.bh=MH*s;
 mpC.style.width=mv.bw+'px';mpC.style.height=mv.bh+'px';mpC.style.setProperty('--bw',mv.bw+'px');mv.tx=r.width/2-cx*mv.bw*mv.k;mv.ty=r.height/2-cy*mv.bh*mv.k;mpClamp();mpApply();return true}
function mpClamp(){const w=mv.bw*mv.k,h=mv.bh*mv.k;
 mv.tx=w<=mv.vw?(mv.vw-w)/2:Math.min(0,Math.max(mv.vw-w,mv.tx));mv.ty=h<=mv.vh?(mv.vh-h)/2:Math.min(0,Math.max(mv.vh-h,mv.ty))}
function mpApply(anim){mpC.style.transition=anim?'transform .4s cubic-bezier(.2,.7,.2,1)':'none';
 mpC.style.transform=`translate(${mv.tx}px,${mv.ty}px) scale(${mv.k})`;mpC.style.setProperty('--ik',1/mv.k);
 // marcadores algo más pequeños con el mapa lejos y en pantallas angostas
 const ps=Math.min(1,(mv.bw<420?.62:.78)+(mv.k-1)*.16);mpC.style.setProperty('--ps',ps.toFixed(3));
 mpV.dataset.z=mv.k>=2.6?3:mv.k>=1.5?2:1;$('#mpZo').disabled=mv.k<=1.001;$('#mpZi').disabled=mv.k>=5.999}
function mpZoomAt(f,cx,cy,anim){const nk=Math.min(6,Math.max(1,mv.k*f)),q=nk/mv.k;mv.tx=cx-(cx-mv.tx)*q;mv.ty=cy-(cy-mv.ty)*q;mv.k=nk;mpClamp();mpApply(anim)}
function mpFocus(x,z,k){if(!mpFit())return;mv.k=Math.max(mv.k,k||2.6);mv.tx=mv.vw/2-mpX(x)/100*mv.bw*mv.k;mv.ty=mv.vh/2-mpY(z)/100*mv.bh*mv.k;mpClamp();mpApply(true)}
function mpInfoHTML(p){return p?`<div class="nm" style="gap:10px"><span class="medal" style="--ac:${MPK[p.k][1]}">${ic(MPK[p.k][2])}</span><div><b style="font-size:18px">${p.n}</b><br><span class="note">${MPK[p.k][0].slice(0,-1)} · ${p.zone==='a'?'Arboleda del Velo':'Costa Rompiente'} · (${p.x}, ${p.z})</span></div></div><p>${p.d}</p>${p.id?`<p><a class="btn sm" href="#jefe-${p.id}">Ver la página del jefe</a></p>`:''}`:'<p class="note">Toca un punto del mapa para ver qué hay. Arrastra para moverte; acerca con la rueda, pellizcando o con los botones.</p>'}
function renderMapa(){
 document.querySelectorAll('#mpF button').forEach(b=>b.setAttribute('aria-pressed',mpOn.has(b.dataset.k)));
 $('#mpPins').innerHTML=MPP.filter(p=>mpOn.has(p.k)).sort((a,b)=>b.z-a.z).map(p=>`<button type="button" class="mpin k-${p.k}${mpSel===p.i?' sel':''}" data-mp="${p.i}" style="left:${mpX(p.x).toFixed(3)}%;top:${mpY(p.z).toFixed(3)}%;--ac:${MPK[p.k][1]}" aria-label="${p.n} (${MPK[p.k][0].slice(0,-1).toLowerCase()})" title="${p.n}">${ic(MPK[p.k][2])}</button>`).join('');
 const p=MPP[mpSel];$('#mpInfo').innerHTML=mpInfoHTML(p);
 $('#mpPop').innerHTML=p?`<button type="button" class="pm" data-mpx aria-label="Cerrar">✕</button>${mpInfoHTML(p)}`:'';$('#mpPop').hidden=!p;
 const grp=(k,zone)=>MPP.filter(p=>p.k===k&&p.zone===zone);
 $('#mpList').innerHTML=['a','c'].map(z=>`<div><h4>${z==='a'?'Arboleda del Velo':'Costa Rompiente'}</h4>${Object.keys(MPK).filter(k=>mpOn.has(k)&&grp(k,z).length).map(k=>`<p class="note" style="margin:8px 0 4px"><b style="color:${MPK[k][1]}">${MPK[k][0]}</b></p><ul class="clean mpl2">${grp(k,z).map(p=>`<li><button type="button" class="linkb${mpSel===p.i?' on':''}" data-mp="${p.i}" data-go="1">${p.n}</button> <span class="note">(${p.x}, ${p.z})</span></li>`).join('')}</ul>`).join('')}</div>`).join('')}
// capas fijas: nombres, cuadrícula de 100 m y el camino por donde sale Darkrass
$('#mpLab').innerHTML=MPL.map(([n,x,z,t])=>`<span class="mlab t${t}" style="left:${mpX(x).toFixed(3)}%;top:${mpY(z).toFixed(3)}%">${n}</span>`).join('');
(()=>{let g='';for(let x=-100;x<=1100;x+=100)g+=`<line x1="${x-MXL}" y1="0" x2="${x-MXL}" y2="${MH}"/>`;for(let z=-100;z<=1400;z+=100)g+=`<line x1="0" y1="${MZT-z}" x2="${MW}" y2="${MZT-z}"/>`;
 let t='';for(let x=0;x<=1000;x+=200)t+=`<span class="glab" style="left:${mpX(x)}%;top:1.2%">x ${x}</span>`;for(let z=0;z<=1400;z+=200)t+=`<span class="glab" style="left:1.6%;top:${mpY(z)}%">z ${z}</span>`;
 $('#mpOver').innerHTML=`<svg viewBox="0 0 ${MW} ${MH}" preserveAspectRatio="none" aria-hidden="true"><g class="mpgl">${g}</g><path class="mpdk" d="M${486-MXL} ${MZT-862}L${655-MXL} ${MZT-960}"/></svg>${t}`})();
$('#mpF').innerHTML=Object.entries(MPK).map(([k,[l,c]])=>`<button type="button" data-k="${k}" aria-pressed="true" style="--ac:${c}">${l} (${MPP.filter(p=>p.k===k).length})</button>`).join('');
$('#mpF').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;mpOn.has(k)?mpOn.delete(k):mpOn.add(k);if(mpSel!=null&&!mpOn.has(MPP[mpSel].k))mpSel=null;renderMapa()});
$('#mpG').addEventListener('change',e=>mpV.classList.toggle('grid',e.target.checked));
$('#mpN').addEventListener('change',e=>mpV.classList.toggle('nolab',!e.target.checked));
const mpPick=(i,go)=>{mpSel=+i;mpOn.add(MPP[mpSel].k);renderMapa();const p=MPP[mpSel];
 if(go){mpFocus(p.x,p.z,2.6);if(!mpV.classList.contains('full'))mpV.scrollIntoView({block:'nearest',behavior:'smooth'})}
 else if(matchMedia('(max-width:900px)').matches&&!mpV.classList.contains('full'))$('#mpInfo').scrollIntoView({block:'nearest',behavior:'smooth'})};
// moverse: arrastrar, pellizcar, rueda, doble toque, teclado y botones
let mpDrag=false;const mpPtr=new Map();let mpG0=null;
const mpRel=e=>{const r=mpV.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
mpV.addEventListener('pointerdown',e=>{if(e.target.closest('.mpctl,.mppop'))return;mpPtr.set(e.pointerId,mpRel(e));mpDrag=false;
 const P=[...mpPtr.values()];mpG0=P.length===2?{d:Math.hypot(P[0][0]-P[1][0],P[0][1]-P[1][1]),m:[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2],k:mv.k,tx:mv.tx,ty:mv.ty}:{s:P[0],tx:mv.tx,ty:mv.ty}});
mpV.addEventListener('pointermove',e=>{const r=mpRel(e);
 if(e.pointerType==='mouse'){const wx=MXL+(r[0]-mv.tx)/(mv.bw*mv.k)*MW,wz=MZT-(r[1]-mv.ty)/(mv.bh*mv.k)*MH;$('#mpXY').textContent=wx>=MXL&&wx<=MXL+MW&&wz<=MZT&&wz>=MZT-MH?`x ${Math.round(wx)} · z ${Math.round(wz)}`:''}
 if(!mpPtr.has(e.pointerId))return;mpPtr.set(e.pointerId,r);const P=[...mpPtr.values()];
 if(P.length===1&&mpG0&&mpG0.s){const dx=r[0]-mpG0.s[0],dy=r[1]-mpG0.s[1];if(!mpDrag&&Math.hypot(dx,dy)<6)return;
  if(!mpDrag){mpDrag=true;mpV.setPointerCapture(e.pointerId);mpV.classList.add('drag')}mv.tx=mpG0.tx+dx;mv.ty=mpG0.ty+dy;mpClamp();mpApply()}
 else if(P.length===2&&mpG0&&mpG0.d){mpDrag=true;const d=Math.hypot(P[0][0]-P[1][0],P[0][1]-P[1][1]),m=[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2];
  const nk=Math.min(6,Math.max(1,mpG0.k*d/mpG0.d)),q=nk/mpG0.k;mv.k=nk;mv.tx=m[0]-(mpG0.m[0]-mpG0.tx)*q;mv.ty=m[1]-(mpG0.m[1]-mpG0.ty)*q;mpClamp();mpApply()}});
const mpUp=e=>{mpPtr.delete(e.pointerId);mpV.classList.remove('drag');const P=[...mpPtr.values()];mpG0=P.length===1?{s:P[0],tx:mv.tx,ty:mv.ty}:null;if(P.length)mpDrag=true};
['pointerup','pointercancel'].forEach(t=>mpV.addEventListener(t,mpUp));
mpV.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')$('#mpXY').textContent=''});
mpV.addEventListener('click',e=>{if(mpDrag){e.stopPropagation();e.preventDefault();mpDrag=false}},true);
mpV.addEventListener('wheel',e=>{e.preventDefault();const r=mpRel(e);mpZoomAt(Math.exp(-Math.max(-120,Math.min(120,e.deltaY))*.0022),r[0],r[1])},{passive:false});
mpV.addEventListener('dblclick',e=>{if(e.target.closest('.mpctl,.mppop,.mpin'))return;const r=mpRel(e);mpZoomAt(2,r[0],r[1],true)});
mpV.addEventListener('keydown',e=>{if(e.target!==mpV)return;const st=70,m={ArrowLeft:[st,0],ArrowRight:[-st,0],ArrowUp:[0,st],ArrowDown:[0,-st]}[e.key];
 if(m){e.preventDefault();mv.tx+=m[0];mv.ty+=m[1];mpClamp();mpApply(true)}else if(e.key==='+'||e.key==='=')mpZoomAt(1.5,mv.vw/2,mv.vh/2,true);else if(e.key==='-')mpZoomAt(1/1.5,mv.vw/2,mv.vh/2,true);else if(e.key==='0'){mv.k=1;mpClamp();mpApply(true)}else if(e.key==='Escape'&&mpV.classList.contains('full'))mpFull(false)});
$('#mpZi').onclick=()=>mpZoomAt(1.6,mv.vw/2,mv.vh/2,true);$('#mpZo').onclick=()=>mpZoomAt(1/1.6,mv.vw/2,mv.vh/2,true);$('#mpZr').onclick=()=>{mv.k=1;mpClamp();mpApply(true)};
function mpFull(on){mpV.classList.toggle('full',on);document.body.classList.toggle('mpfull',on);$('#mpFs').setAttribute('aria-pressed',on);$('#mpFs').setAttribute('aria-label',on?'Salir de pantalla completa':'Pantalla completa');requestAnimationFrame(mpFit);if(on)mpV.focus()}
$('#mpFs').onclick=()=>mpFull(!mpV.classList.contains('full'));
new ResizeObserver(()=>mpFit()).observe(mpV);
$('#g-mapa').addEventListener('click',e=>{if(e.target.closest('[data-mpx]')){mpSel=null;renderMapa();return}const m=e.target.closest('[data-mp]');if(m)mpPick(m.dataset.mp,!!m.dataset.go)});
document.addEventListener('click',e=>{const a=e.target.closest('[data-mapf]');if(!a)return;const p=MPP.find(x=>x.id===a.dataset.mapf);if(p){mpOn.add('jefe');mpSel=p.i;renderMapa();setTimeout(()=>mpFocus(p.x,p.z,2.6),80)}});
renderMapa();mpFit();
