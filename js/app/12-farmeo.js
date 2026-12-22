// Cursedon · Farmeo y ruta: planificador y valor de una vuelta.
/* ---------- PLANIFICADOR (ruta + mobs) ---------- */
const FPN={};MOBS.forEach(m=>FPN[m.k]=ROUTE_N[m.k]||0);
const RCY=DATA.route.respawn,LAP=DATA.route.lap;
const every=(k,c)=>Math.max(1,Math.ceil(RCY[k]/c-1e-9));
$('#rpStops').innerHTML=STOPS.map((s,i)=>`<button type="button" class="schip" data-i="${i}" aria-pressed="true">${stp(i)}${i+1}. ${s.n}</button>`).join('');
$('#fpT').innerHTML=`<thead><tr><th>Mob</th><th>Por vuelta</th><th class="n">XP</th><th class="n">Oro</th><th class="n">Botín al tendero</th><th>Reaparición</th><th class="n">Kills por hora</th></tr></thead><tbody>${MOBS.map(m=>`<tr><td>${nm(mob(m.k,'sm'),m.n)}</td><td><input class="fpi" type="number" min="0" max="40" data-k="${m.k}" value="${FPN[m.k]}" aria-label="${m.n} por vuelta"></td><td class="n">${f(m.xp)}</td><td class="n">${f(oro(m))}</td><td class="n">${f(LV[m.k]||0,1)}</td><td>${m.r}</td><td class="n" id="fk-${m.k}"></td></tr>`).join('')}</tbody>`;
const stopOn=i=>$(`#rpStops [data-i="${i}"]`).getAttribute('aria-pressed')==='true';
function fromStops(){const c={};STOPS.forEach((s,i)=>{if(stopOn(i))s.mobs.forEach(([k,n])=>c[k]=(c[k]||0)+n)});document.querySelectorAll('#fpT .fpi').forEach(el=>el.value=c[el.dataset.k]||0)}
function setStop(i,on){$(`#rpStops [data-i="${i}"]`).setAttribute('aria-pressed',on);document.querySelectorAll(`#pMap [data-stop="${i}"]`).forEach(g=>{g.classList.toggle('off',!on);g.setAttribute('aria-pressed',on)});document.querySelectorAll(`#pMap [data-of="${i}"]`).forEach(g=>g.classList.toggle('off',!on));$(`#rSteps [data-step="${i}"]`)?.classList.toggle('off',!on);fromStops();renderFP()}
let ZB=sget('zone')==='1'?1.1:1;
function rates(c){let xp=0,kills=0,o=0,lv=0,ess=0;for(const[k,n]of Object.entries(FPN)){if(!n)continue;const m=M[k],kh=n*(60/c)/every(k,c);xp+=kh*m.xp;kills+=kh;o+=kh*oro(m);lv+=kh*(LV[k]||0);ess+=kh*m.ev}return{xp:xp*ZB,kills,o:o*ZB,lv,ess}}
const PACE={'15':'Una vuelta cada 15 min, lo que tarda en reaparecer el Nigromante. Es lo que más XP da dejando tiempo para el pueblo, pero los árboles y estatuas (15–20 min) solo están una vuelta sí y otra no.','20':'Una vuelta cada 20 min: encuentras siempre todos los árboles y estatuas y te quedan 9–10 min por vuelta en el pueblo para el mercado y el trineo. Da unas 90.000 XP menos por hora.','10.5':'Vueltas seguidas de 10–11 min sin esperar: el Nigromante, los árboles y las estatuas salen cada dos vueltas y no te queda tiempo para el pueblo.','otro':'Elige cada cuántos minutos empiezas una vuelta. La ruta completa toma 10–11 min; lo que sobra lo pasas en el pueblo.'};
let paceK=sget('pace')||'15';
function setPace(k){paceK=PACE[k]?k:'15';sset('pace',paceK);document.querySelectorAll('#pace button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===paceK));$('#paceCustom').hidden=paceK!=='otro';if(paceK!=='otro')$('#pMin').value=paceK;$('#paceTxt').textContent=PACE[paceK];renderFP()}
function renderFP(){const c=Math.max(LAP,+$('#pMin').value||15);$('#pMinV').textContent=f(c,c%1?1:0);const L=Math.min(75,Math.max(49,+$('#fpL').value||49));let xv=0,kv=0,hv=0;
 document.querySelectorAll('#fpT .fpi').forEach(el=>{const k=el.dataset.k,n=Math.max(0,+el.value||0),m=M[k];FPN[k]=n;$('#fk-'+k).textContent=n?f(n*(60/c)/every(k,c),1):'—';xv+=n*m.xp;kv+=n;hv+=n*(hp(m,L)||0)});
 const r=rates(c),town=Math.max(0,c-LAP)*60/c;
 $('#pOut').innerHTML=[tile('XP por hora',f(r.xp),`${f(xv*ZB)} XP por vuelta${ZB>1?' (con el bonus)':''}`,'x-xp'),tile('Oro por hora',f(r.o),ZB>1?'de los mobs, con el bonus':'de los mobs','x-coin'),tile('Botín al tendero',f(r.lv),'oro por hora, sin pociones','x-chest'),tile('Kills por hora',f(r.kills),`${kv} por vuelta`,'x-kill'),tile('Esencias del Velo',`~${f(r.ess)}`,'por hora','x-ess'),tile('En el pueblo',`~${f(town)} min`,'por hora','p-village')].join('');
 $('#fpLife').textContent=`Vida de todos los mobs de una vuelta a nivel ${L}: ${f(hv)}.`;
 let h='',t=0;while(t<60-1e-9){const ru=Math.min(LAP,60-t);h+=`<i class="r" style="flex:${ru} 1 0"></i>`;t+=ru;const v=Math.min(c-LAP,60-t);if(v>0.01){h+=`<i class="v" style="flex:${v} 1 0"></i>`;t+=v}}
 $('#hour').innerHTML=h;$('#hour').setAttribute('aria-label',`Una hora: ${f(60/c,1)} vueltas de 10–11 min y ~${f(town)} min en el pueblo`);
 const opts=[['15','4 por hora'],['20','3 por hora'],['10.5','Sin esperar']];if(paceK==='otro')opts.push([String(c),`Una cada ${f(c,c%1?1:0)} min`]);
 const rows=opts.map(([cc,l])=>{const rr=rates(+cc),tw=Math.max(0,+cc-LAP)*60/+cc;return{n:l,h:`<span>${l}${(paceK==='otro'?cc===String(c):cc===paceK)?' <span class="pill good">tu ritmo</span>':''}</span>`,v:rr.xp,tw}});const mx=Math.max(...rows.map(x=>x.v))||1;
 $('#pCmp').innerHTML=rows.map(x=>`<div class="br cmp" data-tip="${x.n}: ${f(x.v)} XP por hora, ~${f(x.tw)} min en el pueblo"><span>${x.h}</span><span class="t"><i style="width:${Math.max(1,x.v/mx*100)}%"></i></span><span class="v">${f(x.v)} XP · ${f(x.tw)} min pueblo</span></div>`).join('')}
$('#pace').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b)setPace(b.dataset.c)});
$('#pZone').checked=ZB>1;$('#pZone').addEventListener('change',e=>{ZB=e.target.checked?1.1:1;sset('zone',e.target.checked?'1':'0');renderFP();renderVal()});
$('#rpStops').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)setStop(+b.dataset.i,!stopOn(+b.dataset.i))});
$('#plan').addEventListener('input',e=>{if(e.target.id==='pZone')return;if(e.target.id==='pMin'&&paceK==='otro')sset('min',e.target.value);renderFP()});
$('#fpPre').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const pr=b.dataset.p;STOPS.forEach((s,i)=>{$(`#rpStops [data-i="${i}"]`).setAttribute('aria-pressed',pr==='ruta');document.querySelectorAll(`#pMap [data-stop="${i}"],#pMap [data-of="${i}"]`).forEach(g=>g.classList.toggle('off',pr!=='ruta'));$(`#rSteps [data-step="${i}"]`)?.classList.toggle('off',pr!=='ruta')});fromStops();if(pr==='jefes')['nigro','sala'].forEach(k=>$(`#fpT .fpi[data-k="${k}"]`).value=1);renderFP()});
$('#pProd').innerHTML=`<thead><tr><th>Objeto</th><th class="n">Por vuelta</th><th class="n">Tendero</th><th class="n">Sugerido (2×)</th></tr></thead><tbody>${PROD.map(([n,q,p])=>`<tr><td>${il(n)}</td><td class="n">${f(q,q<1?2:1)}</td><td class="n">${p?p:'equipo'}</td><td class="n">${p?p*2:'—'}</td></tr>`).join('')}</tbody>`;

/* ---------- valor de una vuelta ---------- */
{const v=DATA.market.value;$('#vEss').value=v.ess;$('#vPel').value=v.pel;$('#vPla').value=v.pla;$('#vFra').value=v.fra}
function renderVal(){const ess=Object.entries(ROUTE_N).reduce((a,[k,n])=>a+n*(M[k].ev||0),0),gold=Object.entries(ROUTE_N).reduce((a,[k,n])=>a+n*oro(M[k]),0)*ZB,lv=Object.entries(ROUTE_N).reduce((a,[k,n])=>a+n*(LV[k]||0),0);
 const q=n=>(PROD.find(p=>p[0]===n)||[0,0])[1],pr=id=>Math.max(0,+$(id).value||0),pel=q('Pelaje Velado'),pla=q('Placa del Juramento'),fra=q('Fragmento de Maná Corrupto');
 const rest=Math.max(0,lv-pel*4-pla*5-fra*5);
 const rows=[['Esencias del Velo',`~${f(ess)} × ${f(pr('#vEss'))}`,ess*pr('#vEss'),'var(--s4)'],['Oro de los mobs',ZB>1?'con el bonus de zona':'media','',''],['Pelaje',`${f(pel,1)} × ${f(pr('#vPel'))}`,pel*pr('#vPel'),''],['Placa',`${f(pla,1)} × ${f(pr('#vPla'))}`,pla*pr('#vPla'),''],['Fragmento de maná',`${f(fra,1)} × ${f(pr('#vFra'))}`,fra*pr('#vFra'),''],['Resto del botín','al tendero',rest,'#4a5a52']];rows[1][2]=gold;
 const tot=rows.reduce((a,r)=>a+r[2],0),mx=Math.max(...rows.map(r=>r[2]))||1;
 $('#vBars').innerHTML=rows.map(([n,d,v,c])=>`<div class="br cmp" data-tip="${n}: ${f(v)} de oro por vuelta"><span><b>${n}</b> <small class="note">${d}</small></span><span class="t"><i style="width:${Math.max(1,v/mx*100)}%${c?';background:'+c:''}"></i></span><span class="v">${f(v)} · ${pc(v/tot)}</span></div>`).join('')+`<div class="br cmp tot"><span><b>Total por vuelta</b></span><span></span><span class="v"><b>≈ ${f(tot)}</b></span></div>`;
 $('#vNote').textContent=`${DATA.market.value.note} Sin las esencias, una vuelta vale ≈ ${f(tot-rows[0][2])}. El resto del material casi no tiene compradores, por eso va al precio del tendero (incluye el huevo de salamandra, que sale 1 de cada 20 vueltas).`}
['#vEss','#vPel','#vPla','#vFra'].forEach(q=>$(q).addEventListener('input',renderVal));
