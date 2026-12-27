// Cursedon · Grimorio: pociones (recetas de Maika, quién las vende, cuánto curan y qué mobs las sueltan).
/* ---------- POCIONES ---------- */
// Sustancias de la mesa de Maika: [nombre, color].
const SUS={sangre:['Sangre de raíz','#e0525a'],rocio:['Rocío lunar','#8aa2ff'],sal:['Sal de escarcha','#bfe6ff'],ceniza:['Ceniza del velo','#a99bb8'],hueso:['Polvo de hueso','#e8dcc0'],ambar:['Ámbar de savia','#f2a64b']};
// Las 8 fórmulas (cliente 0.6.0): precio de Maika, efecto y sustancias.
const POTS=[
 {id:'vida_mayor',n:'Vida mayor',full:'Poción de Vida Mayor',g:'cura',c:'#e0525a',mix:['sangre','sal'],p:6,fx:'Cura 29 de vida más el 10% de tu vida máxima. Con las mejoras de Maika, más.'},
 {id:'mana_mayor',n:'Maná mayor',full:'Poción de Maná Mayor',g:'cura',c:'#4f8dff',mix:['rocio','sal'],p:7,fx:'Repone 29 de maná más el 10% de tu maná máximo. Con las mejoras de Maika, más.'},
 {id:'restablecimiento',n:'Restablecimiento',full:'Poción de Restablecimiento',g:'esp',c:'#f2c14b',mix:['sangre','rocio','sal'],p:35000,fx:'Deja la vida, el maná y la guardia al máximo de una vez. No revive.'},
 {id:'fuerza',n:'Fuerza',full:'Poción de Fuerza',g:'atr',c:'#ff7a4d',mix:['hueso','ceniza'],p:5000,fx:'+15% de Fuerza durante 5 minutos.'},
 {id:'destreza',n:'Destreza',full:'Poción de Destreza',g:'atr',c:'#d6a640',mix:['ambar','ceniza'],p:5000,fx:'+15% de Destreza durante 5 minutos.'},
 {id:'constitucion',n:'Constitución',full:'Poción de Constitución',g:'atr',c:'#5fc8c0',mix:['sangre','ceniza'],p:5000,fx:'+15% de Constitución durante 5 minutos.'},
 {id:'inteligencia',n:'Inteligencia',full:'Poción de Inteligencia',g:'atr',c:'#b07cff',mix:['rocio','ceniza'],p:5000,fx:'+15% de Inteligencia durante 5 minutos.'},
 {id:'olvido',n:'Olvido',full:'Poción del Olvido',g:'esp',c:'#cfc8d8',mix:['rocio','hueso','ambar'],p:15000,fx:'Devuelve todos los puntos de atributo para repartirlos otra vez. No quita niveles ni experiencia.'}];
const PGRP={cura:'Cura',atr:'Atributo',esp:'Especial'};
const potIc=(c,cl='')=>`<span class="it ${cl}" style="--fr:${RC.c};--ac:${c}">${ic('x-potion')}</span>`;
const susChip=k=>`<span class="sus" style="--sc:${SUS[k][1]}">${SUS[k][0]}</span>`;

$('#pCards').innerHTML=POTS.map(p=>`<article class="rcp" id="pot-${p.id}" style="--ac:${p.c}"><div class="rh">${potIc(p.c,'lg')}<div><b>${p.n}</b><span class="rp">${f(p.p)} <small>de oro · ${PGRP[p.g]}</small></span></div></div><div class="rmix">${p.mix.map(susChip).join('<span class="plus" aria-hidden="true">+</span>')}</div><p>${p.fx}</p></article>`).join('');
$('#pSusL').innerHTML=Object.keys(SUS).map(k=>`<li>${susChip(k)}<span>${POTS.filter(p=>p.mix.includes(k)).map(p=>p.n).join(' · ')}</span></li>`).join('');

// Cuánto cura cada poción con tu vida y tu maná (POT y MAIKA vienen de la pestaña Build).
function renderPot(){const V=Math.max(1,Math.round(+$('#pcVida').value||1)),M=Math.max(1,Math.round(+$('#pcMana').value||1));sset('pv',V);sset('pm',M);
 const row=(lab,col,b,max)=>`<tr><td>${nm(potIc(col),lab)}</td>${MAIKA.map(([mu,pct])=>`<td class="n">${f(rh(b*mu+pct*max))}</td>`).join('')}</tr>`;
 const kind=[['básica',25],['del cuervo',27],['mayor',29]];
 $('#pcT').innerHTML=`<thead><tr><th>Poción</th><th class="n">Sin mejora</th><th class="n">Maika nivel 1<br><small class="note">12.000 de oro</small></th><th class="n">Maika nivel 2<br><small class="note">40.000 de oro</small></th></tr></thead><tbody>${kind.map(([k,b])=>row(`Vida ${k} <small class="note">(${b})</small>`,'#e0525a',b,V)).join('')}${kind.map(([k,b])=>row(`Maná ${k} <small class="note">(${b})</small>`,'#4f8dff',b,M)).join('')}</tbody>`;}
{const v=+sget('pv'),m=+sget('pm');if(v>0)$('#pcVida').value=v;if(m>0)$('#pcMana').value=m}
['#pcVida','#pcMana'].forEach(s=>$(s).addEventListener('input',renderPot));
renderPot();

// Qué mobs sueltan pociones (sale del botín de data/loot.json).
{const PD=[];LOOT.forEach(([n,rows],i)=>rows.forEach(r=>{if(/^Poci[oó]n/i.test(r[0]))PD.push([n,LOOTK[i],r])}));
 $('#pDrop').innerHTML=`<thead><tr><th>Mob</th><th>Poción</th><th class="n">Prob.</th><th class="n">Cantidad</th></tr></thead><tbody>${PD.map(([n,k,r])=>`<tr><td>${nm(mob(k,'sm'),n)}</td><td>${nm(itemIcon(r[0]),r[0])}</td><td class="n">${r[1]}</td><td class="n">${r[2]}</td></tr>`).join('')}</tbody>`;}

// El buscador del Grimorio y el de Inicio también encuentran las pociones (por nombre o por sustancia).
SIDX.push(...POTS.map(p=>({n:p.full,t:'Poción',s:norm(p.full),src:norm(p.mix.map(k=>SUS[k][0]).join(' ')+' maika alquimia receta'),pot:p.id,c:p.c})));
