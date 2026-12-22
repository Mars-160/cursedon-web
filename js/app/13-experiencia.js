// Cursedon · Bienvenida, salto al contenido y atajo de búsqueda.
/* ---------- bienvenida, salto y atajo de búsqueda ---------- */
if(sget('welcome')!=='0')$('#welcome').hidden=false;
$('#welcomeX').addEventListener('click',()=>{$('#welcome').hidden=true;sset('welcome','0')});
$('#welcome').addEventListener('click',e=>{if(e.target.closest('.wstep'))sset('welcome','0')});
$('#skip').addEventListener('click',e=>{e.preventDefault();const v=document.querySelector('.view:not([hidden])'),h=v&&v.querySelector('h1,h2');if(h){h.tabIndex=-1;h.focus()}});
addEventListener('keydown',e=>{if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(t.closest&&t.closest('input,textarea,select,[contenteditable]'))return;e.preventDefault();
 if(!$('#resumen').hidden){$('#gQ').focus();return}if(location.hash!=='#grimorio'){go('grimorio');setTimeout(()=>$('#gQ2').focus(),120)}else $('#gQ2').focus()});
