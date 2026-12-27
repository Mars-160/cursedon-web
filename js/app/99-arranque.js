// Cursedon · Arranque: dibuja todas las pestañas y abre la del enlace.
$('#chN1').textContent=`${ALL.length-2} objetos: materiales, armas, armaduras, anillos y monturas`;$('#chN2').textContent=`${MOBS.length} mobs: vida a tu nivel, XP y reaparición`;$('#chN3').textContent='Qué suelta cada mob y cuántos kills hacen falta';$('#chN4').textContent='Las 8 recetas de Maika, quién las vende y cuánto curan';
renderMobs();renderLuck();{const m=sget('min');if(paceK==='otro'&&m)$('#pMin').value=m}setPace(paceK);renderObj();setProfit();renderForge();renderNpc();renderBuild();renderClan();renderZonas();renderVal();renderXp();renderHoy();show();
limit('pProd',8,'Ver todo lo que suelta');{const i=DAILY.findIndex(r=>r.d===gameDay());limit('cDaily',7,'Ver todos los días',Math.max(0,i))}
setTable('torven',parseRec(REC[0][2]));
setInterval(renderHoy,60000);
const topB=$('#toTop');addEventListener('scroll',()=>{topB.hidden=scrollY<900},{passive:true});topB.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
