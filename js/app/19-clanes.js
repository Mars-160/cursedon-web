// Cursedon · Clanes: Heraldo y guerra por zonas.
/* ---------- CLANES ---------- */
function renderClan(){const n=+$('#hN').value,p=Math.min(+$('#hP').value,n),d=Math.max(1,+$('#hD').value||1);$('#hNv').textContent=n;$('#hPv').textContent=p;
 const hpH=3e6+3e5*n,cap=hpH*.2,per=p*d*300,got=Math.min(per,cap),fights=Math.ceil(hpH/got),tot=fights*5+(fights-1)*2,need=cap/300;
 $('#hOut').innerHTML=[tile('Vida del Heraldo',f(hpH),`con ${n} integrante${n>1?'s':''}; ${f(cap)} por pelea`,'x-kill'),tile('Tu grupo en 5 min',pc(got/hpH,got/hpH<.1?1:0),`de su vida (${f(got)} de daño${per>cap?', el tope':''})`,'x-clock'),tile('Para vaciar una pelea',f(need),'de daño por segundo entre todos','w-axe'),tile('Peleas de 5 min',f(fights),`~${f(tot)} min con las esperas de 2`,'x-flag')].join('');
 $('#hNote').textContent=`${p} jugador${p>1?'es':''} a ${f(d)} de daño por segundo hacen ${f(p*d)} por segundo. Cada pelea el Heraldo sale con el 20% de su vida total y lo que se le quita se guarda: hacen falta ${fights} pelea${fights>1?'s':''} (5 como mínimo).`;
 const S=LASTB;if(S){const ax=W.find(w=>w.n==='Hacha del Heraldo');const s2=stats(bo({w:ax,rar:'l'}));$('#hAxe').innerHTML=`Con tu build pega <b>${f(s2.avg)}</b> de media por golpe${s2.dps?` (≈ ${f(s2.dps)} por segundo a un objetivo)`:''}; tu arma actual, <b>${f(S.avg)}</b>${S.dps?` (≈ ${f(S.dps)} por segundo)`:''}. Contra grupos pega a 4 enemigos a la vez.`}}
function renderZonas(){const n=+$('#zN').value,h=+$('#zH').value,x=Math.max(1,+$('#zX').value||1);$('#zNv').textContent=n;$('#zHv').textContent=f(h,h%1?1:0);
 const day=n*h*x;$('#zOut').innerHTML=[tile('Puntos por día',f(day),`${n} × ${f(h,h%1?1:0)} h × ${f(x)} XP`,'x-xp'),tile('Puntos por semana',f(day*7),'para la zona donde farmean','x-map'),tile('Cada integrante',f(h*x*7),'puntos por semana','x-flag')].join('')}
['#hN','#hP','#hD'].forEach(q=>$(q).addEventListener('input',renderClan));['#zN','#zH','#zX'].forEach(q=>$(q).addEventListener('input',renderZonas));
$('#hUse').addEventListener('click',()=>{const S=LASTB;if(!S)return;$('#hD').value=Math.round(S.dps||S.avg);renderClan()});
