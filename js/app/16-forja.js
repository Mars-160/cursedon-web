// Cursedon · Forja: simulador, recetas, mejoras de armas y ganancias.
// La fórmula está en 02-datos-del-juego.js (forge, rarity). Comprobada el 29-12-2026 contra el cliente 0.6.0.
/* ---------- FORJA: herreros ---------- */
const SMI={valhen:'s-anvil',torven:'s-hammer',astral:'s-astral'};
const SMH={valhen:'Forja armas y armaduras sencillas por casi nada. Sus dos objetos ocultos se abren con el Núcleo de la Putrefacción.',torven:'Las armas y armaduras de la Arboleda. Tiene 3 objetos ocultos que se abren con su catalizador: Esencia del Nigromante, Fragmento del Corazón y Glándula del Manantial.',astral:'Báculos, arcos, lanzas y conjuntos mágicos. No tiene objetos ocultos: los catalizadores no sirven aquí.'};
$('#fSmiths').innerHTML=Object.entries(SM).map(([k,s])=>`<div class="card"><header style="display:flex;gap:14px;align-items:center"><span class="medal" style="--ac:${k==='astral'?'#8fb8ff':'#ff8a3d'}">${ic(SMI[k])}</span><div style="display:grid;gap:4px"><h3>${s.n}</h3><p>${s.note}</p></div></header><p class="note" style="margin:0">${SMH[k]||''}</p><div class="tiles">${tile('Cada forja',f(s.cost),'de oro','x-coin')}${tile('Puede salir',`${s.res.length+new Set(s.hid.map(h=>h.n).filter(n=>!s.res.some(r=>r.n===n))).size}`,'objetos distintos')}${s.up==='No mejora'?tile('Mejoras','—','no mejora armas'):tile('Mejoras',s.up,'de las armas')}</div></div>`).join('');
let fS='torven';
$('#fSmith').innerHTML=Object.entries(SM).map(([k,s])=>`<button type="button" data-k="${k}" aria-pressed="${k===fS}">${s.n} · ${f(s.cost)}</button>`).join('');
const FM=MATS.filter(m=>Object.keys(m.a).length).sort((a,b)=>a.n.localeCompare(b.n,'es'));
const affTxt=a=>Object.entries(a).sort((x,y)=>y[1]-x[1]).map(([k,v])=>`${AF[k]} ${v}`).join(', ');
const opt=`<option value="">— Material —</option>`+FM.map(m=>`<option value="${norm(m.n)}">${m.n} (${RN[m.r].toLowerCase()}${m.cat?', catalizador':''})</option>`).join('');
$('#fSlots').innerHTML=[0,1,2].map(i=>`<div class="ctl"><label class="fld" style="flex:1 1 260px">Material ${i+1}<select id="fm${i}">${opt}</select></label><label class="fld">Cantidad<input type="number" id="fq${i}" min="0" max="9999" value="0" inputmode="numeric"></label><span class="note fma" id="fa${i}"></span></div>`).join('');
function setTable(sk,items){fS=sk;document.querySelectorAll('#fSmith button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===sk));[0,1,2].forEach(i=>{const it=items[i];$('#fm'+i).value=it?norm(it.m.n):'';$('#fq'+i).value=it?it.q:0});renderForge()}
const fSlots=()=>[0,1,2].map(i=>({m:MAT[$('#fm'+i).value],q:Math.max(0,Math.floor(+$('#fq'+i).value||0))}));
// Por qué sale o no sale cada resultado del herrero (las mismas reglas que forge()).
function fWhy(sk,r){const s=SM[sk],out=[];const hasCat=r.ws.some(([m])=>m.cat);
 const cats=r.ws.filter(([m])=>m.cat).map(([m])=>m),mp=cats.length?Math.max(...cats.map(m=>m.cat.p)):0,act=cats.filter(m=>m.cat.p===mp);
 const got=new Map(r.res.map(x=>[x.n,x.p]));
 s.res.forEach(x=>{if(got.has(x.n)&&!hasCat)return;let why;
  if(hasCat)why='con un catalizador en la mesa solo salen objetos ocultos';
  else if(r.mass<x.min)why=`pide masa ${f(x.min)} como mínimo`;
  else{const mx=Math.max(...Object.values(x.a)),miss=Object.entries(x.a).filter(([k,v])=>v>=mx/2&&!(r.mix[k]>0)).map(([k])=>AF[k]);why=miss.length?`le falta ${miss.join(' y ')} en la mezcla`:'no suma con esta mezcla'}
  out.push({n:x.n,why})});
 s.hid.forEach(h=>{if(got.has(h.n)&&hasCat)return;const by=h.by?MATS.find(m=>m.cat&&m.cat.k===h.by):null;let why;
  const opens=act.some(m=>m.cat.t==='gen'?h.by===null:h.by===m.cat.k);
  // las armaduras que también salen sin catalizador (Bendición del Corazón) ya están en la lista normal
  if(!opens&&s.res.some(x=>x.n===h.n))return;
  if(!hasCat)why=`oculto: pide ${by?by.n:'un catalizador genérico (Núcleo de la Putrefacción)'}`;
  else if(!opens)why=cats.length>act.length&&cats.some(m=>m.cat.t==='gen'?h.by===null:h.by===m.cat.k)?'su catalizador queda tapado por otro de más prioridad':`oculto: pide ${by?by.n:'el Núcleo de la Putrefacción'}`;
  else why='lo abre tu catalizador, pero otro oculto puntúa más';
  if(!out.some(o=>o.n===h.n))out.push({n:h.n,why})});
 return out}
// Cuánto de cada material hace falta para llegar a una masa dada (si se sube solo ese).
const qFor=(m,wNeed)=>Math.ceil((wNeed/RW[m.r])**(1/.6)-1e-9);
function renderForge(){const slots=fSlots();
 [0,1,2].forEach(i=>{const m=slots[i].m;$('#fa'+i).innerHTML=m?`${affTxt(m.a)}${m.cat?` · <b>catalizador</b> (${m.cat.t==='gen'?'genérico':'de '+CATOPEN[m.cat.k]}, prioridad ${m.cat.p})`:''}`:''});
 const names=slots.filter(s=>s.m&&s.q>0).map(s=>s.m.n);const dup=names.length!==new Set(names).size;
 // masa con la que ya sale la mejor rareza posible: 25 da legendaria segura; en Valhen, 16 da su tope (épica 80%)
 const r=forge(fS,slots),s=SM[fS],top=s.max,ideal=top==='l'?25:IDEAL[top][0];
 const gl=fGoal&&fGoal.sk===fS?fGoal:null,gp=gl?r.res.filter(x=>x.n===gl.n).reduce((a,x)=>a+x.p,0):0,grr=gl&&r.rar?r.rar[top]:0;
 let h=`<div class="tiles">${gl?`<div class="tile fgt">${itemIcon(gl.n,top)}<span>${gl.n} ${RN[top].toLowerCase()}</span><b>${pc(gp*grr,1)}</b><small>${pc(gp,1)} el objeto × ${pc(grr)} ${RN[top].toLowerCase()}</small></div>`:''}${tile('Masa',f(r.mass,2),r.mass>=ideal-1e-9?`${f(ideal)} o más: ${top==='l'?'legendaria segura':'el tope de Valhen'}`:`decide la rareza · con ${f(ideal)} ${top==='l'?'sale legendaria siempre':'llega al tope de Valhen'}`)}${tile('Costo',f(s.cost),'de oro, más los materiales')}</div>`;
 if(dup)h+=`<p><span class="pill warn">Atención</span> Hay un material repetido: en el juego son como mucho 3 materiales distintos.</p>`;
 if(r.ws.length)h+=`<div class="chips">${r.ws.map(([m,q,w])=>`<span class="chip2">${il(m.n)} <span>${q} · peso ${f(w,2)}</span></span>`).join('')}</div><p class="note">Mezcla: ${Object.entries(r.mix).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${AF[k]} ${f(v,1)}`).join(', ')||'—'}.</p>`;
 // catalizadores: cuáles cuentan
 const cats=r.ws.filter(([m])=>m.cat).map(([m])=>m);
 if(cats.length>1){const mp=Math.max(...cats.map(m=>m.cat.p)),ign=cats.filter(m=>m.cat.p<mp);if(ign.length)h+=`<p class="note"><span class="pill info">Catalizadores</span> ${ign.map(m=>m.n).join(' y ')} no cuenta${ign.length>1?'n':''}: con varios en la mesa solo valen los de mayor prioridad (${cats.filter(m=>m.cat.p===mp).map(m=>m.n).join(', ')}). Igual suman masa.</p>`}
 if(r.res.length){h+=`<div style="display:grid;gap:8px"><b>Qué sale</b><div class="bars" id="fRes"></div></div><div style="display:grid;gap:6px"><b>Rareza</b><div class="seg" id="fRar" role="img"></div><div class="legend" id="fRarLeg"></div></div>`;
  // ayuda de masa: cuánto subir un material para llegar al tope de rareza
  if(r.mass<ideal-1e-9){const need=ideal-r.mass;const tips=r.ws.map(([m,q,w])=>{const nq=qFor(m,w+need);return`${nq} ${m.n}`});
   h+=`<p class="note">${top==='l'?'Con masa 25 o más sale legendaria siempre':'Con masa 16 Valhen da su mejor rareza (épica 80%)'}: te faltan ${f(need,2)}. Por ejemplo, sube a ${tips.join(' o a ')}. Ojo: cambiar las cantidades también cambia la mezcla.</p>`}}
 if(r.note)h+=`<p class="note">${r.note}</p>`;
 if(r.ws.length){const why=fWhy(fS,r);if(why.length)h+=`<details class="more"><summary>Por qué no salen los demás (${why.length})</summary><div class="mb"><ul class="clean">${why.map(x=>`<li>${il(x.n)} <span class="note">${x.why}</span></li>`).join('')}</ul></div></details>`}
 $('#fOut').innerHTML=h;
 if(r.res.length){bars($('#fRes'),r.res.map(x=>({n:x.n,h:il(x.n)+(gl&&x.n===gl.n?' <span class="pill good">tu objetivo</span>':''),v:x.p})),1,v=>pc(v,1));const el=$('#fRar');watch(el);seg(el,$('#fRarLeg'),RK.filter(k=>r.rar[k]>0).map(k=>({n:RN[k],v:r.rar[k],c:RC[k]})),(v,t)=>pc(v/t,1))}}
$('#fSmith').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;if(fGoal&&fGoal.sk!==b.dataset.k){$('#fGoal').value='';fGoal=null;$('#fGoalR').innerHTML='';$('#fGoalN').innerHTML=''}setTable(b.dataset.k,fSlots().filter(x=>x.m))});
/* ---------- ¿Qué quieres forjar? ---------- */
const GOALS=[];Object.entries(SM).forEach(([sk,s])=>[...s.res,...s.hid].forEach(r=>{if(!GOALS.some(g=>g.n===r.n&&g.sk===sk))GOALS.push({n:r.n,sk,r,hid:!s.res.some(x=>x.n===r.n)})}));
$('#fGoal').innerHTML='<option value="">— Elige un objeto (o arma la mesa a mano) —</option>'+Object.entries(SM).map(([sk,s])=>`<optgroup label="${s.n} · ${f(s.cost)} de oro">${GOALS.map((g,i)=>g.sk===sk?`<option value="${i}">${g.n}${g.hid?' (oculto)':''}</option>`:'').join('')}</optgroup>`).join('');
let fGoal=null;
const goalRecs=g=>{const R=REC.find(R=>R[0]===g.n&&R[1]===g.sk);return R?[[2,'Con la ruta'],[4,'Más barata'],[5,'Solo para usarla']].filter(([c])=>R[c]).map(([c,l])=>({l,txt:R[c],c})):[]};
function goalInfo(g){const s=SM[g.sk],mx=Math.max(...Object.values(g.r.a)),req=Object.entries(g.r.a).filter(([,v])=>v>=mx/2).map(([k])=>AF[k]);
 const cat=g.hid?MATS.find(m=>m.cat&&(g.r.by===null?m.cat.t==='gen':m.cat.k===g.r.by)):null;
 return`${il(g.n,s.max,true)} · ${s.n}, ${f(s.cost)} de oro. Afinidades: <b>${affTxt(g.r.a)}</b>${g.hid?'':` (obligatorias: ${req.join(' y ')})`}.${g.hid?` Es oculto: con ${cat?`1 <b>${cat.n}</b>`:'su catalizador'} en la mesa sale al 100%; lo demás solo suma masa.`:''}`}
function setGoal(v){fGoal=v===''?null:GOALS[+v];if(!fGoal){$('#fGoalR').innerHTML='';$('#fGoalN').innerHTML='';renderForge();return}
 const recs=goalRecs(fGoal);
 $('#fGoalR').innerHTML=recs.map((x,j)=>`<button type="button" data-gr="${j}" aria-pressed="${j===0}">${x.l}</button>`).join('')+`<button type="button" data-gr="ft" aria-pressed="false">Con lo que tengo</button>`;
 $('#fGoalN').innerHTML=goalInfo(fGoal);
 if(recs.length)setTable(fGoal.sk,parseRec(recs[0].txt));else setTable(fGoal.sk,[])}
// marca el objetivo sin cambiar la mesa (al pulsar «Probar» en una receta)
function goalSync(n,sk){const i=GOALS.findIndex(g=>g.n===n&&g.sk===sk);if(i<0)return;fGoal=GOALS[i];$('#fGoal').value=String(i);const recs=goalRecs(fGoal);
 $('#fGoalR').innerHTML=recs.map((x,j)=>`<button type="button" data-gr="${j}" aria-pressed="false">${x.l}</button>`).join('')+`<button type="button" data-gr="ft" aria-pressed="false">Con lo que tengo</button>`;$('#fGoalN').innerHTML=goalInfo(fGoal);renderForge()}
$('#fGoal').addEventListener('change',e=>setGoal(e.target.value));
$('#fGoalR').addEventListener('click',e=>{const b=e.target.closest('[data-gr]');if(!b||!fGoal)return;document.querySelectorAll('#fGoalR button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 if(b.dataset.gr!=='ft'){setTable(fGoal.sk,parseRec(goalRecs(fGoal)[+b.dataset.gr].txt));return}
 const inv={...ftInv};if(!Object.keys(inv).length){$('#fGoalN').innerHTML=goalInfo(fGoal)+` <br><span class="pill warn">Falta tu bolsa</span> Pon cuántos tienes de cada material en <a href="#forja" data-to="fTengo">Forja con lo que tengo</a> y vuelve a tocar el botón.`;return}
 const t=FT_T.find(x=>x.n===fGoal.n&&x.sk===fGoal.sk),best=t?ftSearch(t,inv,$('#ftUp').value):null;
 if(best&&best.sl){setTable(fGoal.sk,best.sl);$('#fGoalN').innerHTML=goalInfo(fGoal)+` <br><span class="pill good">Con tu bolsa</span> La mejor mezcla con lo que tienes da el objeto ${pc(best.p,1)} y ${RN[SM[fGoal.sk].max].toLowerCase()} ${pc(best.rr)}.`}
 else $('#fGoalN').innerHTML=goalInfo(fGoal)+` <br><span class="pill crit">Con tu bolsa no</span> ${best&&best.why?best.why:'No puede salir con lo que tienes'}.`});
$('#fSlots').addEventListener('input',renderForge);
$('#fClear').addEventListener('click',()=>setTable(fS,[]));
/* ---------- la rareza según la masa ---------- */
const masses=[4,8,10,12,14,16,18,20,22,24,25];
function renderMass(){const sk=$('#fMassS')?.value||'l';
 $('#fMass').innerHTML=masses.filter(m=>sk==='l'||m<=16).map(m=>`<div style="display:grid;grid-template-columns:5.5em minmax(0,1fr);gap:10px;align-items:center;font-size:14px"><span>Masa ${m}${(sk==='l'&&m===25)||(sk==='e'&&m===16)?'+':''}</span><div class="seg" role="img"></div></div>`).join('');
 const ms=masses.filter(m=>sk==='l'||m<=16);
 $('#fMass').querySelectorAll('.seg').forEach((el,i)=>{watch(el);const r=rarity(ms[i],sk);seg(el,null,RK.filter(k=>r[k]>0).map(k=>({n:RN[k],v:r[k],c:RC[k]})),(v,t)=>pc(v/t))})}
$('#fMassLeg').innerHTML=RK.map(k=>`<span>${rdot(k)}</span>`).join('');
$('#fMassS').addEventListener('change',renderMass);renderMass();
/* ---------- recetas ---------- */
const prodOf=n=>{const p=PROD.find(x=>norm(x[0])===norm(n));return p?p[1]:0};
// Vueltas de la ruta de 5 paradas que hacen falta para juntar la receta (el material más lento manda).
function recLaps(txt){let mx=0,miss=false;for(const x of parseRec(txt)){const p=prodOf(x.m.n);if(!p){miss=true;continue}mx=Math.max(mx,x.q/p)}return mx?{v:mx,miss}:null}
const topNpc=R=>{const it=findItem(R[0]),b=it.r.b,top=SM[R[1]].max;return b<0?-b:rh(b*MUL[RK.indexOf(top)])};
const recCell=(R,txt,col)=>{if(!txt)return'—';const items=parseRec(txt),r=forge(R[1],items);const p=r.res.filter(x=>x.n===R[0]).reduce((a,x)=>a+x.p,0);const top=SM[R[1]].max;const rr=r.rar?r.rar[top]:0;const lp=recLaps(txt);
 return`${txt}<br><span class="note">${pc(p,1)} el objeto${col==='usar'?'':` · ${RN[top].toLowerCase()} ${pc(rr)}`}${lp&&col!==4?` · ${f(lp.v,1)} vueltas${lp.miss?' + lo que no da la ruta':''}`:''}</span> <button class="btn sm" type="button" data-rec="${REC.indexOf(R)}" data-col="${col}">Probar</button>`};
$('#fRecN').textContent=REC.length;
$('#fRec').innerHTML=`<thead><tr><th>Objeto</th><th>Herrero</th><th>Con la ruta</th><th>Más barata</th><th>Solo para usarla</th><th class="n">Al tendero</th></tr></thead><tbody>${REC.map(R=>`<tr><td>${il(R[0],SM[R[1]].max,true)}</td><td>${SM[R[1]].n}</td><td>${recCell(R,R[2],2)}</td><td>${recCell(R,R[4],4)}</td><td>${recCell(R,R[5],'usar')}</td><td class="n">${f(topNpc(R))}${findItem(R[0]).r.b<0?' fijo':` <small class="note">${RN[SM[R[1]].max].toLowerCase()}</small>`}</td></tr>`).join('')}</tbody>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-rec]');if(!b)return;const R=REC[+b.dataset.rec];const col=b.dataset.col==='usar'?5:+b.dataset.col;if($('#dlg').open)$('#dlg').close();setTable(R[1],parseRec(R[col]));goalSync(R[0],R[1]);go('forja','sim')});
/* ---------- mejoras de armas ---------- */
const UPS={valhen:SM.valhen.ups||[],torven:SM.torven.ups||[]};
// daño de un arma: redondeo(daño base × rareza) + lo que suman las mejoras (la rareza no multiplica la mejora)
const FRM={c:1,r:1.1,e:1.25,l:1.4},FUPG=[0];UPS.torven.forEach(x=>FUPG.push(FUPG[FUPG.length-1]+x[2]));
$('#upT').innerHTML=`<thead><tr><th>Nivel</th><th class="n">Daño</th><th class="n">Oro</th><th>Valhen</th><th>Torven</th></tr></thead><tbody>${UPS.torven.map(([l,g,d,req])=>{const v=UPS.valhen.find(x=>x[0]===l);const t=q=>q.map(([n,c])=>`${f(c)} ${n}`).join(' + ');return`<tr><td>+${l}</td><td class="n">+${d}</td><td class="n">${f(g)}</td><td>${v?t(v[3]):'—'}</td><td>${t(req)}</td></tr>`}).join('')}${(()=>{const tot={};UPS.torven.forEach(([, , ,req])=>req.forEach(([n,c])=>tot[n]=(tot[n]||0)+c));return`<tr><td><b>Total a +6</b></td><td class="n"><b>+${UPS.torven.reduce((a,x)=>a+x[2],0)}</b></td><td class="n"><b>${f(UPS.torven.reduce((a,x)=>a+x[1],0))}</b></td><td></td><td>${Object.entries(tot).map(([n,c])=>`${f(c)} ${n}`).join(', ')}</td></tr>`})()}</tbody>`;
const UW=W.filter(w=>w.b!=null&&w.d>0).sort((a,b)=>a.n.localeCompare(b.n,'es'));
$('#upW').innerHTML=`<option value="">— Cualquier arma —</option>`+UW.map(w=>`<option value="${norm(w.n)}">${w.n} (${w.d})</option>`).join('');
{const s=sget('upSet');if(s)try{const o=JSON.parse(s);['upA','upB','upW','upR'].forEach(k=>{if(o[k]!=null&&$('#'+k))$('#'+k).value=o[k]});$('#upV').checked=o.upV!==false}catch(e){}}
function renderUp(){const a=+$('#upA').value,b=+$('#upB').value,useV=$('#upV').checked;sset('upSet',JSON.stringify({upA:a,upB:b,upW:$('#upW').value,upR:$('#upR').value,upV:useV}));
 if(b<=a){$('#upOut').innerHTML=`<p class="note">Elige un nivel meta mayor que el actual.</p>`;return}
 let gold=0,dmg=0;const mats={},who=[];
 for(let l=a+1;l<=b;l++){const v=useV&&l<=3?UPS.valhen.find(x=>x[0]===l):null,st=v||UPS.torven.find(x=>x[0]===l);gold+=st[1];dmg+=st[2];st[3].forEach(([n,c])=>mats[n]=(mats[n]||0)+c);who.push(v?'V':'T')}
 const w=UW.find(x=>norm(x.n)===$('#upW').value),rk=$('#upR').value;
 const base=w?rh(w.d*FRM[rk]):null,now=w?base+FUPG[a]:null,fut=w?base+FUPG[b]:null;
 const matVal=Object.entries(mats).reduce((s,[n,c])=>s+c*((MAT[norm(n)]||{}).npc||0),0);
 const nv=who.filter(x=>x==='V').length;
 $('#upOut').innerHTML=`<div class="tiles">${tile('Oro',f(gold),`de +${a} a +${b}`,'x-coin')}${tile('Daño extra','+'+f(dmg),'fijo: la rareza no lo multiplica','w-sword')}${w?tile('Tu arma',`${f(now)} → ${f(fut)}`,`${w.n} ${RN[rk].toLowerCase()}: daño base ${f(base)}`,'s-hammer'):''}${tile('Material al tendero',f(matVal),'lo que dejarías de cobrar vendiéndolo','x-bag')}</div>
 <p><b>Material:</b> ${Object.entries(mats).map(([n,c])=>`${il(n)} <b>${f(c)}</b>`).join(' · ')}</p>
 <p class="note">${nv?`De +${a+1} a +${Math.min(3,b)} con Valhen (Piel, Trozos de armadura y Piedras arcanas)${b>3?`; de +${Math.max(4,a+1)} a +${b} con Torven`:''}. `:'Todo con Torven. '}Las mejoras siempre salen bien y el costo es el mismo para cualquier arma y rareza.</p>`}
['#upA','#upB','#upW','#upR','#upV'].forEach(s=>$(s).addEventListener('change',renderUp));renderUp();
/* ---------- ¿Forjar para vender? ---------- */
const PV=[];REC.forEach((R,i)=>[[2,'con la ruta'],[4,'más barata'],[5,'solo para usarla']].forEach(([c,l])=>{if(R[c])PV.push({i,c,l})}));
$('#prR').innerHTML=PV.map((v,j)=>`<option value="${j}">${REC[v.i][0]} · ${v.l}</option>`).join('');
const PRM={};
function setProfit(){const v=PV[+$('#prR').value],R=REC[v.i],items=parseRec(R[v.c]);
 $('#prMats').innerHTML=items.map(x=>`<label class="fld"><span class="nm">${itemIcon(x.m.n)}${x.q} × ${x.m.n}: precio de cada uno</span><input type="number" min="0" data-pm="${norm(x.m.n)}" value="${PRM[norm(x.m.n)]??(x.m.npc||0)}"></label>`).join('');
 $('#prV').value=topNpc(R)*2;renderProfit()}
function renderProfit(){const v=PV[+$('#prR').value],R=REC[v.i],items=parseRec(R[v.c]);let mc=0;
 items.forEach(x=>{const el=document.querySelector(`[data-pm="${norm(x.m.n)}"]`);const pr=Math.max(0,+el?.value||0);PRM[norm(x.m.n)]=pr;mc+=pr*x.q});
 const r=forge(R[1],items),pp=r.res.filter(x=>x.n===R[0]).reduce((a,x)=>a+x.p,0),top=SM[R[1]].max,rr=r.rar?r.rar[top]:0;
 const cost=SM[R[1]].cost+mc,per=pp?cost/pp:NaN,sell=Math.max(0,+$('#prV').value||0),npcv=topNpc(R),g=sell-per,gn=npcv-per,be=pp?per:NaN;
 $('#prOut').innerHTML=[tile('Costo de una forja',f(cost),`${f(SM[R[1]].cost)} de forja + ${f(mc)} de material`,'s-anvil'),tile('Sale el objeto',pc(pp,1),`${RN[top].toLowerCase()} ${pc(rr)}`,'x-xp'),tile('Costo por objeto',f(per),pp<1?'contando las forjas que fallan':'sale siempre','x-coin'),tile('Para no perder',f(be),'véndelo a esto o más','x-scale'),tile(`Vendiéndolo a ${f(sell)}`,(g>=0?'+':'')+f(g),g>=0?'de ganancia por objeto':'pierdes oro','x-scale'),tile(`Al tendero (${f(npcv)})`,(gn>=0?'+':'')+f(gn),gn>=0?'de ganancia':'pierdes oro','x-bag')].join('')}
$('#prR').addEventListener('change',setProfit);$('#profit').addEventListener('input',e=>{if(e.target.id!=='prR')renderProfit()});
