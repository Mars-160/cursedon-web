// Cursedon · Grimorio → Tier list: daño (calculado), armaduras (atributos en legendaria) y pasivas (criterio de la guía).
/* ---------- TIER LIST ---------- */
const TIERC={S:'#ff8a3d',A:'#d6a640',B:'#5fc8c0',C:'#8fa0b8',D:'#6f746c'};
const TL={L:60,cut:{S:.8,A:.55,B:.4,C:.25}};
// Daño: cada arma legendaria +0, a nivel 60, con el 40% de los puntos en Constitución y el resto repartido como más pega.
function tierDmg(L){const P=3*(L-1),pC=Math.round(P*.4),R=P-pC;
 return W.filter(w=>w.d>0).map(w=>{const mage=w.staff,gnt=wg(w.n)==='w-gaunt';let best=null;
  const t=x=>{const S=stats({pF:0,pD:0,pC,pI:0,w,a:null,g:null,rar:'l',ar:'l',gr:'l',up:0,...x});const est=S.dps==null;const v=est?S.avg*(1/Math.max(.55,w.cd||1)):S.dps;if(!best||v>best.v+1e-9)best={v,S,est,x}};
  if(gnt){for(let i=0;i<=R;i+=3)for(let d=0;d<=R-i;d+=3)t({pF:R-i-d,pD:d,pI:i})}else for(let d=0;d<=R;d++)t({pF:mage?0:R-d,pD:d,pI:mage?R-d:0});
  return{w,...best}}).sort((a,b)=>b.v-a.v)}
function tierOf(v,max){const r=v/max;return r>=TL.cut.S?'S':r>=TL.cut.A?'A':r>=TL.cut.B?'B':r>=TL.cut.C?'C':'D'}
let tTab=sget('tTab')||'dmg',tSty='all',TDMG=null;
function renderTier(){document.querySelectorAll('#tTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===tTab));
 document.querySelectorAll('.tpane').forEach(p=>p.hidden=p.dataset.t!==tTab);
 if(tTab==='dmg'){const all=TDMG||(TDMG=tierDmg(TL.L)),rows=all.filter(r=>tSty==='all'||styOf(r.w)===tSty),max=all[0].v;
  const by={S:[],A:[],B:[],C:[],D:[]};rows.forEach(r=>by[tierOf(r.v,max)].push(r));
  $('#tDmg').innerHTML=Object.entries(by).map(([k,a])=>`<div class="trow" style="--tc:${TIERC[k]}"><div class="tk">${k}</div><div class="tit">${a.length?a.map(r=>`<button type="button" class="tch" data-item="${norm(r.w.n)}" title="${r.w.n}">${itemIcon(r.w.n,'l')}<span><b>${r.w.n}</b><small>${f(r.v,0)}${r.est?' ≈':''} de daño/s · ${f(r.S.avg,0)} por golpe</small></span></button>`).join(''):'<span class="note">—</span>'}</div></div>`).join('')}
 if(tTab==='arm'){const rows=ARM.filter(a=>Object.keys(a.a).length).map(a=>{const L=ratt(a.a,'l');const sum=Object.entries(L).reduce((s,[k,v])=>s+(['C','F','D','I'].includes(k)?Math.max(0,v):0),0)+(a.p?4:0);const role=Object.entries(L).filter(([k])=>['C','F','D','I'].includes(k)).sort((x,y)=>y[1]-x[1]);return{a,L,sum,role}}).sort((x,y)=>y.sum-x.sum);
  const max=rows[0].sum,by={S:[],A:[],B:[],C:[]};rows.forEach(r=>by[r.sum/max>=.88?'S':r.sum/max>=.72?'A':r.sum/max>=.5?'B':'C'].push(r));
  const RN2={C:'CON',F:'FUE',D:'DES',I:'INT'};
  $('#tArm').innerHTML=Object.entries(by).map(([k,a])=>`<div class="trow" style="--tc:${TIERC[k]}"><div class="tk">${k}</div><div class="tit">${a.length?a.map(r=>`<button type="button" class="tch" data-item="${norm(r.a.n)}">${itemIcon(r.a.n,'l')}<span><b>${r.a.n}</b><small>${Object.entries(r.L).filter(([s])=>RN2[s]).map(([s,v])=>`${RN2[s]} ${v>0?'+':''}${v}`).join(' · ')}${r.a.p?' · ✦ '+r.a.p:''}</small></span></button>`).join(''):'<span class="note">—</span>'}</div></div>`).join('')}
 if(tTab==='pas'){const by={S:[],A:[],B:[],C:[]};PAS.forEach(p=>by[p[1]].push(p));
  $('#tPas').innerHTML=Object.entries(by).map(([k,a])=>`<div class="trow" style="--tc:${TIERC[k]}"><div class="tk">${k}</div><div class="tit tpas">${a.map(([n,t,pn,why])=>`<button type="button" class="tch" data-item="${norm(n)}">${itemIcon(n,'l')}<span><b>${pn}</b><small>${n}</small><small class="why">${why}</small></span></button>`).join('')}</div></div>`).join('')}}
// Pasivas: [objeto, tier, nombre de la pasiva o habilidad, por qué]
const PAS=[
 ['Báculo del Último Sepulturero','S','Marchitar','Hasta +20% de daño recibido para todo el grupo, también en jefes (Procesión, Heraldo). Ninguna otra sube el daño de todos.'],
 ['Báculo del Trino Juramento','S','Comunión de las Cenizas','+29% de daño en cada vuelta de 9 aciertos (+35% con la Armadura de las Tres Cenizas), sin gastar nada más.'],
 ['Hacha del Heraldo','S','Ascuas del Heraldo','Quemadura y +120 cada 14 s sobre un arma que ya pega rápido (1,1 s) y a 4 enemigos.'],
 ['Último Beso de Hyoika','S','Beso de Sangre','Cura mientras pegas y llega a 5 enemigos: aguante gratis en la ruta.'],
 ['Guanteletes Eléctricos','S','Embestida de rayo (habilidad)','La embestida cargada pega 9 veces tu golpe por 30 de maná y arrastra a lo que choca.'],
 ['Báculo de Luz Verde','S','Santuario Viviente','La única cura de grupo: un 5% de la vida por segundo durante 6 s para todos los que estén dentro.'],
 ['Réquiem del Velo','A','Florecimiento Carmesí','Remata a los que quedan por debajo del 15% y les hace daño extra a los jefes.'],
 ['Colmillo de las Profundidades','A','Instinto Abisal','+35% cada tercer golpe seguido, también contra jefes.'],
 ['Espada del Trino Juramento','A','Juramento Carmesí','Una onda del 50% del daño cada tercer impacto, con 3 objetivos.'],
 ['Lanza del Rey Goblin','A','Codicia del Rey Goblin','+3% de oro por baja: la mejor pasiva para el ranking de oro.'],
 ['Arco de Sangre','A','Diezmo Carmesí','+75% en el disparo tensado; cuesta un 5% de vida, pero devuelve parte al acertar.'],
 ['Daga del Velo Sombrío','A','Acechador','+75% al enemigo que aún no te vio: abre las peleas con un golpe enorme.'],
 ['Báculo de Oscuridad','A','Eclipse Interior','Daño por marca y los enemigos pegan menos 6 s (los jefes, la mitad; a la Procesión y al Heraldo, nada).'],
 ['Báculo de Sangre','A','Orbe Hemático','Sin gastar maná: el orbe crece con tu vida y pega muy fuerte. Nunca te baja del 10%.'],
 ['Armadura de las Tres Cenizas','A','Pacto de Cenizas','−10% de daño mágico y +20% a los juramentos del Báculo del Trino.'],
 ['Anillo de la Constelación Rota','A','Resonancia Astral','12 de maná cada 3 aciertos mágicos: con báculo casi no te quedas sin maná.'],
 ['Cosecha del Corazón Marchito','B','Cosecha Florecida','15% de dejar una flor que cura el 8% al tocarla: ayuda, pero al azar.'],
 ['Filo del Eclipse','B','Tajo del Eclipse','Una media luna que corta a los que tienes delante.'],
 ['Anillo del Juramento de las Tres Cenizas','B','Última Voluntad','+15% de daño mágico, pero solo con menos del 30% de vida.'],
 ['Conjunto de la Aurora Velada','B','Rocío del Alba','Te cura poco a poco con poca vida; mejor junto al Báculo de Luz Verde.'],
 ['Conjunto del Eclipse Arcano','B','Noche Interior','Cada 5 hechizos, debilita a los cercanos y devuelve maná.'],
 ['Conjunto de la Llama Carmesí','B','Sangre Encendida','Quema a los cercanos al recibir un golpe; con el Báculo de Sangre, bolas más baratas.'],
 ['Conjunto de la Escarcha','B','Corazón de Escarcha','Ralentiza al recibir un golpe; con el Báculo de Hielo, congela.'],
 ['Báculo de Hielo','B','Estallido Glacial','Control: congela el 20% de las veces y ralentiza; a los jefes no los congela.'],
 ['Alabarda de Hielo','B','Escarcha acumulada','Congela a la sexta marca; a los jefes solo los ralentiza.'],
 ['Arco de Hielo','B','Escarcha Acumulada','Congela 1,5 s cada tres flechas seguidas.'],
 ['Arco del Velo','B','Flecha Etérea','El disparo tensado atraviesa al primero y sigue al siguiente.'],
 ['Maza del Rey Gorvak','B','Furia de Gorvak','Aparta o tumba a lo que golpea: control, no daño.'],
 ['Daga Caprichosa','B','Runas caprichosas','Una runa al azar por golpe: daño, frío, rayo, cura, oro o crítico doble.'],
 ['Armadura de los Duendes de Hollín','B','Hollín en los talones','Rodar justo bajo un golpe te devuelve parte de la rodada.'],
 ['Anillo del Juramento Quebrado','B','Voluntad Inquebrantable','+20% al golpe cargado tras un parry perfecto: pide buen timing.'],
 ['Anillo del Acechador','B','Primer Sangrado','+25% al primer golpe a quien aún no te vio.'],
 ['Anillo del Último Brote','B','Renacimiento','El 15% de lo que te curas le llega al compañero más cercano.'],
 ['Filo de la Noche Roja','C','Contra de la Noche Roja','Solo rinde tras un parry perfecto.'],
 ['Arco de Oscuridad','C','Primer Susurro','Doble daño, pero no funciona en plena pelea.'],
 ['Báculo del Velo','C','Eco del Velo','El templario distrae, pero corta tu recuperación de maná.'],
 ['Anillo del instinto','C','Instinto de supervivencia','Solo +8% de velocidad con poca vida, cada 35 s.'],
 ['Hacha Goblin','C','Codicia goblin','+1% de oro por baja (la lanza del rey da +3%).'],
 ['Maza Orca','C','Furia Orca','Empujar aleja al enemigo de tu combo.']];
$('#tTabs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;tTab=b.dataset.t;sset('tTab',tTab);renderTier()});
$('#tSty').innerHTML=`<button type="button" data-s="all" aria-pressed="true">Todas</button>`+Object.entries(STY).map(([k,v])=>`<button type="button" data-s="${k}" aria-pressed="false">${v.n}</button>`).join('');
$('#tSty').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;tSty=b.dataset.s;document.querySelectorAll('#tSty button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderTier()});
renderTier();
