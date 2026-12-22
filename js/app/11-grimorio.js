// Cursedon · Grimorio: Bestiario y Botín.
/* ---------- MOBS ---------- */
let mSort={k:'xp',dir:-1};
function renderMobs(){const L=+$('#mLvl').value;$('#mLvlV').textContent=L;
 const rows=MOBS.map(m=>({m,xp:m.xp,oro:oro(m),hp:hp(m,L),hit:hit(m,L),xph:hp(m,L)?m.xp/hp(m,L):null}));
 rows.sort((a,b)=>((a[mSort.k]??-1)>(b[mSort.k]??-1)?1:-1)*mSort.dir);
 const H=[['n','Mob'],['xp','XP'],['oro','Oro (media)'],['r','Reaparición'],['hp','Vida'],['hit','Golpe'],['xph','XP por vida'],['e','Esencias']];
 $('#mTable').innerHTML=`<thead><tr>${H.map(([k,l])=>`<th class="${['xp','oro','hp','hit','xph'].includes(k)?'n':''}">${['xp','oro','hp','hit','xph'].includes(k)?`<button class="btn sm" data-s="${k}" style="background:none;border:0;color:inherit;padding:0">${l}${mSort.k===k?(mSort.dir<0?' ↓':' ↑'):''}</button>`:l}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><td>${nm(mob(r.m.k),r.m.n+(r.m.boss?' <span class="pill">jefe</span>':''))}</td><td class="n">${f(r.xp)}</td><td class="n">${f(r.oro)} <span class="note">(${r.m.o[0]}–${r.m.o[1]})</span></td><td>${r.m.r}</td><td class="n">${r.hp?f(r.hp):'—'}</td><td class="n">${r.hit?f(r.hit):'—'}</td><td class="n">${r.xph?f(r.xph,2):'—'}</td><td>${r.m.e}</td></tr>`).join('')}</tbody>`;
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
