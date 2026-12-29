// Cursedon · Forja → «Con lo que tengo»: pones tus materiales y busca la mejor receta de cada objeto.
/* ---------- FORJA CON LO QUE TENGO ---------- */
// Criterio: más probabilidad del objeto × probabilidad de la rareza máxima del herrero; si empatan, la que gasta menos (valor al tendero).
const FT_UP=new Set(['pelaje velado','placa del juramento','fragmento de mana corrupto'].map(norm));
const FT_QC=[1,2,4,7,10,15,20,30,45,65,100,150,250,400];
const ftInv=(()=>{try{return JSON.parse(sget('ftInv')||'{}')}catch(e){return{}}})();
let ftSave=()=>sset('ftInv',JSON.stringify(ftInv));
$('#ftMats').innerHTML=FM.map(m=>`<label class="ftm"><span class="nm">${itemIcon(m.n,m.r)}<span>${m.n}${m.cat?' <small class="note">catalizador</small>':''}</span></span><input type="number" min="0" max="99999" inputmode="numeric" data-ft="${norm(m.n)}" value="${ftInv[norm(m.n)]||''}" placeholder="0"></label>`).join('');
$('#ftMats').addEventListener('input',e=>{const el=e.target.closest('[data-ft]');if(!el)return;const v=Math.max(0,Math.round(+el.value||0));if(v)ftInv[el.dataset.ft]=v;else delete ftInv[el.dataset.ft];ftSave();$('#ftCount').textContent=Object.keys(ftInv).length});
$('#ftCount').textContent=Object.keys(ftInv).length;
$('#ftClear').addEventListener('click',()=>{for(const k in ftInv)delete ftInv[k];ftSave();document.querySelectorAll('[data-ft]').forEach(el=>el.value='');$('#ftCount').textContent=0;$('#ftOut').innerHTML=''});
// Objetivos: todo lo que se forja, con su herrero
const FT_T=[];Object.entries(SM).forEach(([sk,s])=>{s.res.forEach(r=>{if(!FT_T.some(t=>t.n===r.n&&t.sk===sk))FT_T.push({n:r.n,sk,r,hid:false})});s.hid.forEach(h=>{if(!FT_T.some(t=>t.n===h.n&&t.sk===sk))FT_T.push({n:h.n,sk,r:h,hid:true})})});
const ftVal=m=>Math.max(1,m.npc||1);
// up: '0' no usa material de mejoras, '1' como mucho 1 de cada uno, 'all' sin límite
function ftSearch(t,inv0,up){const s=SM[t.sk],top=s.max;const inv={...inv0};if(up==='1')FT_UP.forEach(k=>{if(inv[k]>1)inv[k]=1});const own=FM.filter(m=>(inv[norm(m.n)]||0)>0&&!(up==='0'&&FT_UP.has(norm(m.n))));
 const others=(t.hid?s.hid.filter(h=>h.by===t.r.by):s.res).filter(r=>r.n!==t.n);
 const harm=m=>others.reduce((a,r)=>a+dot(m.a,r.a),0),rel=m=>dot(m.a,t.r.a);
 let pool;
 if(t.hid){const cats=own.filter(m=>m.cat&&(m.cat.t==='gen'?t.r.by===null:m.cat.k===t.r.by));if(!cats.length)return{why:'Falta su catalizador'};
  // con catalizador solo compiten los ocultos que abre: el resto es masa
  const fill=own.filter(m=>!m.cat).sort((a,b)=>(RW[b.r]/ftVal(b))-(RW[a.r]/ftVal(a))||harm(a)-harm(b)).slice(0,6);pool=[...cats.slice(0,2),...fill]}
 else{const useful=own.filter(m=>!m.cat&&rel(m)>0);if(!useful.length)return{why:'No tienes materiales con sus afinidades'};
  const rank=(a,b)=>rel(b)/(1+harm(b))-rel(a)/(1+harm(a));
  // 1) el mejor material para cada afinidad obligatoria del objeto (sin ella no puede salir)
  const mxA=Math.max(...Object.values(t.r.a)),req=Object.entries(t.r.a).filter(([,v])=>v>=mxA/2).map(([k])=>k);
  const cover=[];req.forEach(k=>{const c=useful.filter(m=>(m.a[k]||0)>0).sort((a,b)=>(b.a[k]/(1+harm(b)))-(a.a[k]/(1+harm(a))));c.slice(0,2).forEach(m=>{if(!cover.includes(m))cover.push(m)})});
  // 2) los que más suman al objeto y menos a los demás; 3) relleno que no suma al objeto, primero el que menos ayuda a los demás
  const rest=useful.filter(m=>!cover.includes(m)).sort(rank);
  const fill=own.filter(m=>!m.cat&&rel(m)===0).sort((a,b)=>harm(a)-harm(b)||RW[b.r]-RW[a.r]).slice(0,3);
  pool=[...cover,...rest].slice(0,Math.max(8,cover.length)).concat(fill)}
 pool=pool.slice(0,12);
 const mx=m=>inv[norm(m.n)];
 const grid=(m,G)=>{const a=G.filter(q=>q<=mx(m));if(!a.includes(mx(m))&&mx(m)<=G[G.length-1]*1.5)a.push(mx(m));return a};
 // puntaje: probabilidad del objeto × probabilidad de la rareza máxima; si empatan, la que gasta menos (tendero) y luego la que puedes repetir más veces
 const score=sl=>{const r=forge(t.sk,sl);let p=0;for(const x of r.res)if(x.n===t.n)p+=x.p;if(!p)return null;const rr=r.rar?r.rar[top]||0:0;let cost=0,reps=Infinity;for(const x of sl){cost+=x.q*ftVal(x.m);reps=Math.min(reps,Math.floor((inv0[norm(x.m.n)]||0)/x.q))}return{v:p*rr,p,rr,cost,reps}};
 const better=(a,b)=>!b||a.v>b.v+1e-9||(Math.abs(a.v-b.v)<=1e-9&&(a.cost<b.cost-1e-9||(Math.abs(a.cost-b.cost)<=1e-9&&a.reps>b.reps)));
 // Fase 1: todas las mezclas de 1 a 3 materiales del grupo con cantidades gruesas; se guarda la mejor de cada combinación
 const G1=[1,4,15,50,200],sets=new Map();
 const tryS=(key,sl)=>{const sc=score(sl);if(sc&&better(sc,sets.get(key)))sets.set(key,{...sc,sl:sl.map(x=>({m:x.m,q:x.q}))})};
 const n=pool.length,Q1=pool.map(m=>grid(m,G1));
 for(let i=0;i<n;i++)for(const qa of Q1[i]){tryS(`${i}`,[{m:pool[i],q:qa}]);
  for(let j=i+1;j<n;j++)for(const qb of Q1[j]){tryS(`${i},${j}`,[{m:pool[i],q:qa},{m:pool[j],q:qb}]);
   for(let k=j+1;k<n;k++)for(const qc of Q1[k])tryS(`${i},${j},${k}`,[{m:pool[i],q:qa},{m:pool[j],q:qb},{m:pool[k],q:qc}])}}
 if(!sets.size)return{why:'Con tus materiales no puede salir'};
 // Fase 2: las 6 mejores combinaciones con cantidades más finas y ajuste unidad a unidad
 const topSets=[...sets.values()].sort((a,b)=>b.v-a.v||a.cost-b.cost).slice(0,6);let best=null;
 for(const S of topSets){const ms=S.sl.map(x=>x.m),Q=ms.map(m=>grid(m,FT_QC));let loc=S;
  const tryL=sl=>{const sc=score(sl);if(sc&&better(sc,loc))loc={...sc,sl:sl.map(x=>({m:x.m,q:x.q}))}};
  if(ms.length===1)Q[0].forEach(a=>tryL([{m:ms[0],q:a}]));
  else if(ms.length===2)Q[0].forEach(a=>Q[1].forEach(b=>tryL([{m:ms[0],q:a},{m:ms[1],q:b}])));
  else Q[0].forEach(a=>Q[1].forEach(b=>Q[2].forEach(c=>tryL([{m:ms[0],q:a},{m:ms[1],q:b},{m:ms[2],q:c}]))));
  let moved=true,guard=0;while(moved&&guard++<400){moved=false;for(let i=0;i<loc.sl.length;i++)for(const d of[-20,-10,-5,-2,-1,1,2,5,10,20]){const sl=loc.sl.map(x=>({...x}));const q=sl[i].q+d;if(q<1||q>mx(sl[i].m))continue;sl[i].q=q;const sc=score(sl);if(sc&&better(sc,loc)){loc={...sc,sl};moved=true}}}
  if(better(loc,best))best=loc}
 return best}
async function ftRun(){const inv={...ftInv};if(!Object.keys(inv).length){$('#ftOut').innerHTML='<p class="note">Pon cuántos tienes de cada material.</p>';return}
 const up=$('#ftUp').value;sset('ftUp',up);$('#ftGo').disabled=true;const rows=[];
 for(let i=0;i<FT_T.length;i++){$('#ftOut').innerHTML=`<p class="note">Buscando… ${i+1} de ${FT_T.length}</p>`;await new Promise(r=>setTimeout(r,0));rows.push([FT_T[i],ftSearch(FT_T[i],inv,up)])}
 $('#ftGo').disabled=false;
 const ok=rows.filter(([,b])=>b.sl).sort((a,b)=>b[1].v-a[1].v),no=rows.filter(([,b])=>!b.sl);
 FT_LAST=ok;
 $('#ftOut').innerHTML=`<div class="scroll"><table><thead><tr><th>Objeto</th><th>Herrero</th><th>Mejor receta con lo que tienes</th><th class="n">Sale el objeto</th><th class="n">Rareza máxima</th><th class="n">Te alcanza para</th><th></th></tr></thead><tbody>${ok.map(([t,b],i)=>`<tr><td>${il(t.n,SM[t.sk].max,true)}</td><td>${SM[t.sk].n}</td><td>${b.sl.map(x=>`${x.q} ${x.m.n}`).join(' + ')}</td><td class="n">${pc(b.p,1)}</td><td class="n">${rdot(SM[t.sk].max)} ${pc(b.rr)}</td><td class="n">${(n=>n===1?'1 forja':`${f(n)} forjas`)(Math.min(...b.sl.map(x=>Math.floor((inv[norm(x.m.n)]||0)/x.q))))}</td><td><button class="btn sm" type="button" data-ftp="${i}">Probar</button></td></tr>`).join('')}</tbody></table></div>${no.length?`<details class="more"><summary>Lo que no puedes forjar todavía (${no.length})</summary><div class="mb"><ul class="clean">${no.map(([t,b])=>`<li>${il(t.n)} <span class="note">${SM[t.sk].n} · ${b.why}</span></li>`).join('')}</ul></div></details>`:''}<p class="note">«Probar» lo pasa al simulador de arriba para que veas la mezcla y la rareza. Confírmalo en la vista previa de la forja del juego antes de pagar.</p>`}
let FT_LAST=[];
$('#ftGo').addEventListener('click',ftRun);
document.addEventListener('click',e=>{const b=e.target.closest('[data-ftp]');if(!b)return;const[t,best]=FT_LAST[+b.dataset.ftp];setTable(t.sk,best.sl);goalSync(t.n,t.sk);go('forja','sim')});

{const v=sget('ftUp');if(v&&$('#ftUp').querySelector(`option[value="${v}"]`))$('#ftUp').value=v}
