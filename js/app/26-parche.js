// Cursedon · Último parche (data/patch.json).
/* ---------- último parche (data/patch.json) ---------- */
const PT=DATA.patch,PCAT=PT.categories,PIMP=PT.impacts,PN=PT.notes,PN_TOP=PT.top||10;
const isoDMY=iso=>iso.split('-').reverse().join('-');
let pnCat='all',pnAll=false;
function renderPatchStatic(){
 $('#pTitle').textContent=`Último parche: ${PT.title}`;$('#pLead').innerHTML=PT.lead;
 $('#pTiles').innerHTML=PT.tiles.map(t=>`<div class="tile"><svg class="ic" aria-hidden="true"><use href="#${t.icon}"/></svg><span>${t.label}</span><b>${t.value}</b><small>${t.sub}</small></div>`).join('');
 $('#pSource').innerHTML=PT.source||'';$('#pRanksNote').textContent=PT.ranksNote||'';
 $('#pRanks').innerHTML=(PT.ranks||[]).map(r=>`<div class="rk"><div class="rkh"><span class="medal" style="--ac:${r.ac}"><svg class="ic" aria-hidden="true"><use href="#${r.icon}"/></svg></span><div><h4>${r.title}</h4><span class="pill ${r.pill[0]}">${r.pill[1]}</span></div></div>${(r.minis||[]).length?`<div class="minis">${r.minis.map(([b,t])=>`<span><b>${b}</b> ${t}</span>`).join('')}</div>`:''}<ul class="clean">${r.items.map(x=>`<li>${x}</li>`).join('')}</ul>${r.link&&r.link[0]?`<a href="#${r.link[0]}" data-to="${r.link[1]||''}">${r.link[2]} →</a>`:''}</div>`).join('');
 const pv=PT.previous;$('#pPrev').hidden=!(pv&&pv.items&&pv.items.length);if(pv){$('#pPrevT').textContent=pv.title;$('#pPrevL').innerHTML=pv.items.map(x=>`<li>${x}</li>`).join('')}
 $('#updT').textContent=`Último parche · ${isoDMY(PT.date)}: ${PT.title}`;$('#updS').innerHTML=PT.summary;
 const[y,m,d]=PT.date.split('-').map(Number),now=new Date(Date.now()-5*36e5),dd=Math.round((Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate())-Date.UTC(y,m-1,d))/864e5);
 const ago=dd<=0?'hoy':dd===1?'ayer':`hace ${dd} días`,wd=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'][new Date(Date.UTC(y,m-1,d)).getUTCDay()];
 $('#pnMeta').innerHTML=`<span class="chip2"><svg class="ic" aria-hidden="true"><use href="#x-clock"/></svg>${wd} ${isoDMY(PT.date)} · ${ago}</span><span class="chip2"><svg class="ic" aria-hidden="true" style="--ac:#e0525a"><use href="#x-patch"/></svg>Cliente ${DATA.meta.client.platform} ${PT.version}${PT.build!=null?` · build ${PT.build}`:''}</span><span class="chip2"><svg class="ic" aria-hidden="true" style="--ac:#d6a640"><use href="#x-wrench"/></svg>${PN.length} cambios</span>`}
function renderPN(){
 const n=k=>k==='all'?PN.length:PN.filter(p=>p.c===k).length;
 $('#pnF').innerHTML=[['all','Todo','x-patch'],...Object.entries(PCAT).filter(([k])=>n(k)).map(([k,v])=>[k,v[0],v[1]])].map(([k,l,ic])=>`<button type="button" class="fchip" data-c="${k}" aria-pressed="${k===pnCat}"><svg class="ic" aria-hidden="true"><use href="#${ic}"/></svg>${l}<small>${n(k)}</small></button>`).join('');
 const sel=PN.filter(p=>pnCat==='all'||p.c===pnCat),cut=pnCat==='all'&&!pnAll&&sel.length>PN_TOP;
 $('#pnMore').hidden=pnCat!=='all'||sel.length<=PN_TOP;$('#pnMore').textContent=cut?`Ver ${sel.length-PN_TOP} más${PT.moreLabel?': '+PT.moreLabel:''}`:'Ver menos';
 $('#pnList').innerHTML=(cut?sel.slice(0,PN_TOP):sel).map(p=>{const im=PIMP[p.imp]||['','—'],ct=PCAT[p.c]||['—'];return`<article class="pn"><span class="medal" style="--ac:${p.ac||'#e0525a'}"><svg class="ic" aria-hidden="true"><use href="#${p.ic||'x-patch'}"/></svg></span><div><div class="tg"><span class="pill">${ct[0]}</span><span class="pill ${im[0]}">${im[1]}</span></div><b>${p.t}</b><p>${p.d}</p>${p.y?`<div class="you"><em>Para ti:</em> ${p.y}</div>`:''}${p.to&&p.to[0]?`<a href="#${p.to[0]}" data-to="${p.to[1]||''}">${p.to[2]} →</a>`:''}</div></article>`}).join('');
}
$('#pnF').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;pnCat=b.dataset.c;renderPN()});
$('#pnMore').addEventListener('click',()=>{pnAll=!pnAll;renderPN();if(!pnAll)$('#pnotes').scrollIntoView({block:'start'})});
renderPatchStatic();renderPN();
