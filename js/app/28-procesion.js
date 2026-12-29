// Cursedon · La Procesión de las Tres Cenizas (0.6.0): XP a tu nivel y vida del jefe con tu grupo.
/* ---------- PROCESIÓN ---------- */
// XP = 10% de la XP que pide tu nivel, redondeada, entre 180 y 700.000 (ProcesionRecompensa.Cobrar).
const procXp=L=>Math.min(700000,Math.max(180,Math.round(XPN(L)*.1)));
// Vida = (3.000 + 500 × nivel del grupo) × (1 + 0,65 × (jugadores − 1)); nivel con tope 90.
const procHp=(L,n)=>Math.round((3000+500*Math.min(90,L))*(1+.65*(n-1)));
function renderProc(){if(!$('#pcOut'))return;
 const L=Math.min(99,Math.max(1,Math.round(+$('#pcL').value||1))),n=Math.min(8,Math.max(1,+$('#pcN').value||1)),R=Math.max(1,+$('#pcR').value||112650);
 $('#pcNv').textContent=n;const xp=procXp(L),hpv=procHp(L,n);
 $('#pcOut').innerHTML=[
  tile('XP por victoria',f(xp),xp>=700000?'el tope: 700.000':`el 10% de los ${f(XPN(L))} que pide tu nivel`,'x-xp'),
  tile('Vueltas de la ruta',f(xp/R,1),`a ${f(R)} XP por vuelta`,'x-map'),
  tile('Vida de la Procesión',f(hpv),`con ${n} jugador${n>1?'es':''} de nivel ${L}${n>1?` · ${f(hpv/n)} por cabeza`:''}`,'x-crown'),
  tile(n>1?'XP del grupo':'Si la esperas quieto',n>1?f(xp*n):'~'+f(xp*60/75),n>1?'cada uno cobra la suya entera':'XP por hora, con una cada ~75 min','x-clock')
 ].join('')}
$('#procesion')?.addEventListener('input',e=>{if(e.target.closest('#pcOut')==null)renderProc()});
renderProc();
