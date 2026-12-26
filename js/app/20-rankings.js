// Cursedon · Niveles y rankings.
/* ---------- PROGRESIÓN ---------- */
const f32=Math.fround;const XPN=L=>Math.round(f32(f32(100)*f32(Math.pow(f32(1.2),L-1))));
function renderXp(){const L=Math.max(1,+$('#xL').value||1),x=Math.max(0,+$('#xX').value||0),T=Math.max(L+1,+$('#xT').value||L+1),R=Math.max(1,+$('#xR').value||1),xh=Math.max(1,+$('#xH').value||428400);
 let need=XPN(L)-x;for(let l=L+1;l<T;l++)need+=XPN(l);need=Math.max(0,need);
 $('#xOut').innerHTML=[tile(`XP para pasar del ${L} al ${L+1}`,f(XPN(L)),`te faltan ${f(Math.max(0,XPN(L)-x))}`),tile(`XP hasta el nivel ${T}`,f(need)),tile('Vueltas',f(need/R,1),`de ${f(R)} XP`),tile('Horas de ruta',f(need/xh,1),`a ${f(xh)} XP por hora`),tile('Si mueres ahora pierdes',f(x*.2),`${f(x*.2/R,1)} vueltas`),tile('Una Procesión te da',f(Math.min(700000,Math.max(180,Math.round(XPN(L)*.1)))),`el 10% de tu nivel · ${f(Math.min(700000,Math.max(180,Math.round(XPN(L)*.1)))/R,1)} vueltas`)].join('')}
$('#progresion').addEventListener('input',e=>{if(e.target.closest('#xOut')==null)renderXp()});
(()=>{const rows=[];let acc=0;for(let L=45;L<=70;L++){const n=XPN(L);rows.push([L,n]);}const mx=rows[rows.length-1][1];
 $('#xTable').innerHTML=`<thead><tr><th>Nivel</th><th class="n">XP para subir</th><th style="width:40%">Tamaño</th><th class="n">Vueltas</th><th class="n">Horas (4 vueltas/h)</th><th class="n">Si mueres al final</th></tr></thead><tbody>${rows.map(([L,n])=>`<tr><td>${L} → ${L+1}</td><td class="n">${f(n)}</td><td><div class="br" style="grid-template-columns:minmax(0,1fr)"><span class="t"><i style="width:${Math.max(.6,n/mx*100)}%"></i></span></div></td><td class="n">${f(n/112650,1)}</td><td class="n">${f(n/428400,1)}</td><td class="n">−${f(n*.2)}</td></tr>`).join('')}</tbody>`})();
