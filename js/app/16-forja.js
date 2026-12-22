// Cursedon · Forja: simulador, recetas y ganancias.
/* ---------- FORJA ---------- */
const SMI={valhen:'s-anvil',torven:'s-hammer',astral:'s-astral'};
$('#fSmiths').innerHTML=Object.entries(SM).map(([k,s])=>`<div class="card"><header style="display:flex;gap:14px;align-items:center"><span class="medal" style="--ac:${k==='astral'?'#8fb8ff':'#ff8a3d'}">${ic(SMI[k])}</span><div style="display:grid;gap:4px"><h3>${s.n}</h3><p>${s.note}</p></div></header><div class="tiles">${tile('Cada forja',f(s.cost),'de oro','x-coin')}${s.up==='No mejora'?tile('Mejoras','—','no mejora armas'):tile('Mejoras',s.up,'de las armas')}</div></div>`).join('');
let fS='torven';
$('#fSmith').innerHTML=Object.entries(SM).map(([k,s])=>`<button type="button" data-k="${k}" aria-pressed="${k===fS}">${s.n} · ${f(s.cost)}</button>`).join('');
const FM=MATS.filter(m=>Object.keys(m.a).length).sort((a,b)=>a.n.localeCompare(b.n,'es'));
const opt=`<option value="">— Material —</option>`+FM.map(m=>`<option value="${norm(m.n)}">${m.n} (${RN[m.r].toLowerCase()}${m.cat?', catalizador':''})</option>`).join('');
$('#fSlots').innerHTML=[0,1,2].map(i=>`<div class="ctl"><label class="fld" style="flex:1 1 260px">Material ${i+1}<select id="fm${i}">${opt}</select></label><label class="fld">Cantidad<input type="number" id="fq${i}" min="0" max="9999" value="0"></label></div>`).join('');
function setTable(sk,items){fS=sk;document.querySelectorAll('#fSmith button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===sk));[0,1,2].forEach(i=>{const it=items[i];$('#fm'+i).value=it?norm(it.m.n):'';$('#fq'+i).value=it?it.q:0});renderForge()}
function renderForge(){const slots=[0,1,2].map(i=>({m:MAT[$('#fm'+i).value],q:+$('#fq'+i).value}));
 const names=slots.filter(s=>s.m&&s.q>0).map(s=>s.m.n);const dup=names.length!==new Set(names).size;
 const r=forge(fS,slots);let h=`<div class="tiles">${tile('Masa',f(r.mass,2),'decide la rareza')}${tile('Costo',f(SM[fS].cost),'de oro, más los materiales')}</div>`;
 if(dup)h+=`<p><span class="pill warn">Atención</span> Hay un material repetido: en el juego son como mucho 3 materiales distintos.</p>`;
 if(r.ws.length)h+=`<div class="chips">${r.ws.map(([m,q,w])=>`<span class="chip2">${il(m.n)} <span>${q} · peso ${f(w,2)}</span></span>`).join('')}</div><p class="note">Mezcla: ${Object.entries(r.mix).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${AF[k]} ${f(v,1)}`).join(', ')||'—'}.</p>`;
 if(r.res.length){h+=`<div style="display:grid;gap:8px"><b>Qué sale</b><div class="bars" id="fRes"></div></div><div style="display:grid;gap:6px"><b>Rareza</b><div class="seg" id="fRar" role="img"></div><div class="legend" id="fRarLeg"></div></div>`}
 if(r.note)h+=`<p class="note">${r.note}</p>`;
 $('#fOut').innerHTML=h;
 if(r.res.length){bars($('#fRes'),r.res.map(x=>({n:x.n,h:il(x.n),v:x.p})),1,v=>pc(v,1));const el=$('#fRar');watch(el);seg(el,$('#fRarLeg'),RK.filter(k=>r.rar[k]>0).map(k=>({n:RN[k],v:r.rar[k],c:RC[k]})),(v,t)=>pc(v/t,1))}}
$('#fSmith').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)setTable(b.dataset.k,[0,1,2].map(i=>MAT[$('#fm'+i).value]?{m:MAT[$('#fm'+i).value],q:+$('#fq'+i).value}:null).filter(Boolean))});
$('#fSlots').addEventListener('input',renderForge);
$('#fClear').addEventListener('click',()=>setTable(fS,[]));
const masses=[4,8,10,12,14,16,18,20,22,24,25];
$('#fMass').innerHTML=masses.map(m=>`<div style="display:grid;grid-template-columns:5.5em minmax(0,1fr);gap:10px;align-items:center;font-size:14px"><span>Masa ${m}${m===25?'+':''}</span><div class="seg" role="img"></div></div>`).join('');
$('#fMass').querySelectorAll('.seg').forEach((el,i)=>{watch(el);const r=rarity(masses[i],'l');seg(el,null,RK.filter(k=>r[k]>0).map(k=>({n:RN[k],v:r[k],c:RC[k]})),(v,t)=>pc(v/t))});
$('#fMassLeg').innerHTML=RK.map(k=>`<span>${rdot(k)}</span>`).join('');
const recCell=(R,txt,col)=>{if(!txt)return'—';const items=parseRec(txt),r=forge(R[1],items);const p=r.res.filter(x=>x.n===R[0]).reduce((a,x)=>a+x.p,0);const top=SM[R[1]].max;const rr=r.rar?r.rar[top]:0;return`${txt}<br><span class="note">${pc(p,1)} el objeto${col==='usar'?'':` · ${RN[top].toLowerCase()} ${pc(rr)}`}</span> <button class="btn sm" type="button" data-rec="${REC.indexOf(R)}" data-col="${col}">Probar</button>`};
$('#fRec').innerHTML=`<thead><tr><th>Objeto</th><th>Herrero</th><th>Con la ruta (vueltas)</th><th>Más barata</th><th>Solo para usarla</th><th class="n">Al tendero</th></tr></thead><tbody>${REC.map(R=>`<tr><td>${il(R[0],SM[R[1]].max,true)}</td><td>${SM[R[1]].n}</td><td>${recCell(R,R[2],2)}${R[3]?`<br><span class="note">${R[3]} vueltas</span>`:''}</td><td>${recCell(R,R[4],4)}</td><td>${recCell(R,R[5],'usar')}</td><td class="n">${R[7]}</td></tr>`).join('')}</tbody>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-rec]');if(!b)return;const R=REC[+b.dataset.rec];const col=b.dataset.col==='usar'?5:+b.dataset.col;if($('#dlg').open)$('#dlg').close();setTable(R[1],parseRec(R[col]));go('forja','sim')});
/* ¿Forjar para vender? */
const PV=[];REC.forEach((R,i)=>[[2,'con la ruta'],[4,'más barata'],[5,'solo para usarla']].forEach(([c,l])=>{if(R[c])PV.push({i,c,l})}));
$('#prR').innerHTML=PV.map((v,j)=>`<option value="${j}">${REC[v.i][0]} · ${v.l}</option>`).join('');
const PRM={};
const topNpc=R=>{const it=findItem(R[0]),b=it.r.b,top=SM[R[1]].max;return b<0?-b:rh(b*MUL[RK.indexOf(top)])};
function setProfit(){const v=PV[+$('#prR').value],R=REC[v.i],items=parseRec(R[v.c]);
 $('#prMats').innerHTML=items.map(x=>`<label class="fld"><span class="nm">${itemIcon(x.m.n)}${x.q} × ${x.m.n}: precio de cada uno</span><input type="number" min="0" data-pm="${norm(x.m.n)}" value="${PRM[norm(x.m.n)]??(x.m.npc||0)}"></label>`).join('');
 $('#prV').value=R[1]==='torven'?7000:R[1]==='astral'?11000:topNpc(R)*2;renderProfit()}
function renderProfit(){const v=PV[+$('#prR').value],R=REC[v.i],items=parseRec(R[v.c]);let mc=0;
 items.forEach(x=>{const el=document.querySelector(`[data-pm="${norm(x.m.n)}"]`);const pr=Math.max(0,+el?.value||0);PRM[norm(x.m.n)]=pr;mc+=pr*x.q});
 const r=forge(R[1],items),pp=r.res.filter(x=>x.n===R[0]).reduce((a,x)=>a+x.p,0),top=SM[R[1]].max,rr=r.rar?r.rar[top]:0;
 const cost=SM[R[1]].cost+mc,per=pp?cost/pp:NaN,sell=Math.max(0,+$('#prV').value||0),npcv=topNpc(R),g=sell-per,gn=npcv-per;
 $('#prOut').innerHTML=[tile('Costo de una forja',f(cost),`${f(SM[R[1]].cost)} de forja + ${f(mc)} de material`,'s-anvil'),tile('Sale el objeto',pc(pp,1),`${RN[top].toLowerCase()} ${pc(rr)}`,'x-xp'),tile('Costo por objeto',f(per),pp<1?'contando las forjas que fallan':'sale siempre','x-coin'),tile(`Vendiéndolo a ${f(sell)}`,(g>=0?'+':'')+f(g),g>=0?'de ganancia por objeto':'pierdes oro','x-scale'),tile(`Al tendero (${f(npcv)})`,(gn>=0?'+':'')+f(gn),gn>=0?'de ganancia':'pierdes oro','x-bag')].join('')}
$('#prR').addEventListener('change',setProfit);$('#profit').addEventListener('input',e=>{if(e.target.id!=='prR')renderProfit()});
