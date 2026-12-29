// Cursedon · Grimorio: Bestiario y Botín.
/* ---------- MOBS ---------- */
let mSort={k:'xp',dir:-1};
function renderMobs(){const L=+$('#mLvl').value;$('#mLvlV').textContent=L;
 const rows=MOBS.map(m=>({m,xp:m.xp,oro:oro(m),hp:hp(m,L),hit:hit(m,L),xph:hp(m,L)?m.xp/hp(m,L):null}));
 rows.sort((a,b)=>((a[mSort.k]??-1)>(b[mSort.k]??-1)?1:-1)*mSort.dir);
 const H=[['n','Mob'],['xp','XP'],['oro','Oro (media)'],['r','Reaparición'],['hp','Vida'],['hit','Golpe'],['xph','XP por vida'],['e','Esencias']];
 $('#mTable').innerHTML=`<thead><tr>${H.map(([k,l])=>`<th class="${['xp','oro','hp','hit','xph'].includes(k)?'n':''}">${['xp','oro','hp','hit','xph'].includes(k)?`<button class="btn sm" data-s="${k}" style="background:none;border:0;color:inherit;padding:0">${l}${mSort.k===k?(mSort.dir<0?' ↓':' ↑'):''}</button>`:l}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><td><button type="button" class="il" data-mob="${r.m.k}">${mob(r.m.k)}<span>${r.m.n}</span></button>${r.m.boss?' <span class="pill">jefe</span>':''}${BOSSMK[r.m.k]?` <a class="jlink" href="#jefe-${BOSSMK[r.m.k]}">Ver su página</a>`:''}</td><td class="n">${f(r.xp)}</td><td class="n">${f(r.oro)} <span class="note">(${r.m.o[0]}–${r.m.o[1]})</span></td><td>${r.m.r}</td><td class="n">${r.hp?f(r.hp):'—'}</td><td class="n">${r.hit?f(r.hit):'—'}</td><td class="n">${r.xph?f(r.xph,2):'—'}</td><td>${r.m.e}</td></tr>`).join('')}</tbody>`;
 const xr=rows.filter(r=>r.xph).map(r=>({n:r.m.n,h:nm(mob(r.m.k,'sm'),r.m.n),v:r.xph})).sort((a,b)=>b.v-a.v);
 bars($('#mXphp'),xr,xr[0].v,v=>f(v,2));}
$('#mLvl').addEventListener('input',renderMobs);
$('#mTable').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const k=b.dataset.s;mSort=mSort.k===k?{k,dir:-mSort.dir}:{k,dir:-1};renderMobs()});

/* ---------- BOTÍN ---------- */
$('#dLoot').innerHTML=LOOT.map(([n,rows],i)=>`<div class="card"><header><h3 class="nm">${mob(LOOTK[i],'lg')}${n}</h3></header><table><thead><tr><th>Drop</th><th class="n">Prob.</th><th class="n">Cantidad</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${il(r[0])}</td><td class="n">${r[1]}</td><td class="n">${r[2]}</td></tr>`).join('')}</tbody></table></div>`).join('');
const rarRow=(lab,v)=>{const id='rs'+Math.random().toString(36).slice(2,7);return`<div style="display:grid;gap:6px"><span style="font-size:14px;color:var(--mute)">${lab}</span><div class="seg" id="${id}" role="img"></div></div>`};
$('#dRar').innerHTML=rarRow('Equipo normal')+rarRow('Báculo del Velo')+'<div class="legend" id="dRarLeg"></div>';
const rsegs=document.querySelectorAll('#dRar .seg');
[[55,25,15,5],[40,25,15,20]].forEach((v,i)=>{watch(rsegs[i]);seg(rsegs[i],i?null:$('#dRarLeg'),RK.map((k,j)=>({n:RN[k],v:v[j],c:RC[k],short:v[j]+'%'})),(x)=>x+'%')});
const kfor=(p,q)=>Math.ceil(Math.log(1-q)/Math.log(1-p));
$('#dRare').innerHTML=`<thead><tr><th>Drop</th><th>Mob</th><th>Rareza al caer</th><th class="n">Prob.</th><th class="n">Kills de media</th><th class="n">50%</th><th class="n">90%</th><th class="n">95%</th><th class="n">Vueltas (90%)</th></tr></thead><tbody>${RARE.map(([n,mb,p,per,r,k,rr])=>`<tr><td>${il(n,rr)}</td><td>${nm(mob(k,'sm'),mb)}</td><td>${r}</td><td class="n">${pc(p)}</td><td class="n">${f(1/p,0)}</td><td class="n">${kfor(p,.5)}</td><td class="n">${kfor(p,.9)}</td><td class="n">${kfor(p,.95)}</td><td class="n">${f(kfor(p,.9)/per,1)}</td></tr>`).join('')}</tbody>`;
$('#dSel').innerHTML=RARE.map((r,i)=>`<option value="${i}">${r[0]} (${r[1]}, ${pc(r[2])})</option>`).join('');
function renderLuck(){const[n,mb,p,per]=RARE[+$('#dSel').value];const v=Math.max(1,+$('#dRuns').value||1);const k=v*per;
 $('#dOut').innerHTML=[tile('Kills de '+mb.toLowerCase(),f(k),`${per} por vuelta`,'x-kill'),tile('Probabilidad de sacar al menos 1',pc(1-(1-p)**k,1),'','x-xp'),tile('Cuántos esperar',f(p*k,2),'de media','x-chest')].join('')}
$('#dSel').addEventListener('change',renderLuck);$('#dRuns').addEventListener('input',renderLuck);

/* ---------- BESTIARIO: otros enemigos y ficha de cada mob ---------- */
const GRPN={costa:'Costa Rompiente',goblin:'Campamento goblin',evento:'Eventos',jefe:'Jefes'};
const rarBar=r=>{const a=rarArr(r);if(!a)return'<span class="note">—</span>';return`<span class="rbar" role="img" aria-label="${RK.map((k,i)=>`${RN[k]} ${f(a[i],a[i]%1?1:0)}%`).join(', ')}">${RK.map((k,i)=>a[i]>0?`<i style="flex:${a[i]} 1 0;background:${RC[k]}" title="${RN[k]} ${f(a[i],a[i]%1?1:0)}%"></i>`:'').join('')}</span><small class="rtx">${RK.map((k,i)=>a[i]>0?`${RN[k].slice(0,3)}. ${f(a[i],a[i]%1?1:0)}%`:'').filter(Boolean).join(' · ')}</small>`};
const legPer=d=>{const a=rarArr(d[5]);return a?dropEff(d)*a[3]/100:0};
function dropRows(rows,withMob,noItem){return rows.map(({k,d})=>{const e=dropEff(d),lp=legPer(d),it=findItem(d[0]);
 return`<tr>${withMob?`<td><button type="button" class="il" data-mob="${k}">${mobI(k,'sm')}<span>${MOBNAME(k)}</span></button></td>`:''}${noItem?'':`<td>${it?il(d[0]):d[0]}</td>`}<td class="n">${pc(e,e<.1?1:0)}${e<d[1]-1e-9?`<br><small class="note">tirada ${pc(d[1])}, a veces 0</small>`:''}</td><td class="n">${dropQ(d)}</td><td>${rarBar(d[5])}</td><td class="n">${lp?`${pc(lp,lp<.01?2:1)}<br><small class="note">1 cada ${f(1/lp)} kills</small>`:'—'}</td><td class="n">${e>=1?'1':f(1/e)}</td></tr>`}).join('')}
const DHEAD=(withMob,noItem)=>`<thead><tr>${withMob?'<th>Mob</th>':''}${noItem?'':'<th>Objeto</th>'}<th class="n">Por kill</th><th class="n">Cantidad</th><th>Rareza al caer</th><th class="n">Legendaria por kill</th><th class="n">Kills de media</th></tr></thead>`;
function renderOthers(){const L=+$('#mLvl').value;
 $('#mOther').innerHTML=`<thead><tr><th>Enemigo</th><th>Dónde</th><th class="n">Vida</th><th class="n">XP</th><th class="n">Oro</th><th class="n">XP por vida</th><th>Botín</th></tr></thead><tbody>${['costa','goblin','jefe','evento'].map(g=>{const rows=OTH.filter(o=>o.grp===g);return rows.length?`<tr class="grp"><td colspan="7"><b>${GRPN[g]}</b></td></tr>`+rows.map(o=>`<tr><td><button type="button" class="il" data-mob="${o.k}">${mobI(o.k)}<span>${o.n}</span></button>${o.boss?` <a class="jlink" href="#jefe-${o.boss}">Su página</a>`:''}</td><td>${o.zone}</td><td class="n">${f(o.b)}</td><td class="n">${f(o.xp)}</td><td class="n">${f((o.o[0]+o.o[1])/2)} <span class="note">(${o.o[0]}–${o.o[1]})</span></td><td class="n">${f(o.xp/o.b,2)}</td><td>${(MDROP[o.k]||[]).map(d=>`${il(d[0])} <span class="note">${pc(dropEff(d),dropEff(d)<.1?1:0)}</span>`).join(', ')||'—'}</td></tr>`).join(''):''}).join('')}</tbody>`}
function openMob(k){const m=M[k],o=OTH.find(x=>x.k===k),L=+($('#mLvl')?.value||49),name=MOBNAME(k),pg=MOBPAGE[k];
 $('#dlgHead').innerHTML=`<div class="nm" style="gap:14px">${mobI(k,'lg')}<div><h2 id="dlgT" style="font-size:clamp(20px,3vw,26px)">${name}</h2><span class="note">${m?'Arboleda del Velo · ruta de farmeo':o?o.zone:'Jefe'}${(m&&m.boss)||(o&&o.grp==='jefe')||!m&&!o?' · jefe':''}</span></div></div>`;
 let h='';
 if(m){const H=hp(m,L),G=hit(m,L);h+=`<div class="tiles">${tile(`Vida a nivel ${L}`,H?f(H):'—',m.fix?'no sube con tu nivel':`base ${f(m.b)} (nivel ${m.m})`,'g-heart')}${tile('Golpe',G?f(G):'—',G?`a nivel ${L}`:'','w-sword')}${tile('XP',f(m.xp),H?`${f(m.xp/H,2)} por punto de vida`:'','x-xp')}${tile('Oro',f(oro(m)),`entre ${m.o[0]} y ${m.o[1]}`,'x-coin')}${tile('Reaparición',m.r,'','x-clock')}${m.e?tile('Esencias del Velo',m.e,'','g-ess'):''}</div><p class="note">La vida y el golpe suben con tu nivel (cambia el nivel arriba del Bestiario). La XP y el oro son fijos.</p>`}
 else if(o){h+=`<div class="tiles">${tile('Vida',f(o.b),'la de sus datos','g-heart')}${tile('XP',f(o.xp),`${f(o.xp/o.b,2)} por punto de vida`,'x-xp')}${tile('Oro',f((o.o[0]+o.o[1])/2),`entre ${o.o[0]} y ${o.o[1]}`,'x-coin')}${o.r?tile('Reaparición',o.r,'','x-clock'):''}</div>${o.note?`<p>${o.note}</p>`:''}`}
 const rows=(MDROP[k]||[]).map(d=>({k,d}));
 h+=sec('Botín',rows.length?`<div class="scroll"><table class="dtab">${DHEAD(false)}<tbody>${dropRows(rows,false)}</tbody></table></div><p class="note">Cada línea se tira por separado en cada kill. «Por kill» ya cuenta las veces que la cantidad sale 0. Las pociones caen en paquetes. Los materiales tienen rareza fija; el equipo tira su rareza al caer.</p>`:'<p class="note">No suelta botín al morir.</p>');
 if(k==='heraldo')h+=`<p class="note">El hacha se tira una vez por semana y por jugador (50%), y siempre sale legendaria.</p>`;
 if(k==='procesion')h+=`<p class="note">Botín personal: cada jugador tira el suyo.</p>`;
 if(pg)h+=`<p><a class="btn" href="#jefe-${pg}">Ver la página del jefe: cómo pelea, consejos e historia</a></p>`;
 $('#dlgBody').innerHTML=h;const dl=$('#dlg');if(!dl.open)dl.showModal();dl.scrollTop=0}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mob]');if(!b)return;e.preventDefault();openMob(b.dataset.mob)});
$('#mLvl').addEventListener('input',renderOthers);
/* ---------- BOTÍN: todo el equipo que cae, con su rareza ---------- */
{const rows=[];Object.entries(MDROP).forEach(([k,ds])=>ds.forEach(d=>{if(rarArr(d[5]))rows.push({k,d})}));
 rows.sort((a,b)=>a.d[0].localeCompare(b.d[0],'es')||dropEff(b.d)-dropEff(a.d));
 $('#dEq').innerHTML=DHEAD(true)+`<tbody>${dropRows(rows,true)}</tbody>`;
 $('#dEqN').textContent=rows.length}
