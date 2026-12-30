// Cursedon · Navegación por pestañas y capítulos del Grimorio.
/* ---------- NAVEGACIÓN ---------- */
let pend=null,DOCT=document.title;
function go(tab,to){pend=to||null;if(location.hash==='#'+tab)show();else location.hash=tab}
document.addEventListener('click',e=>{const t=e.target.closest('a[data-to]');if(!t)return;e.preventDefault();if($('#dlg').open)$('#dlg').close();go(t.getAttribute('href').slice(1),t.dataset.to)});
const VIEWS=[...document.querySelectorAll('.view')].map(v=>v.id);
const ALIAS={objetos:'objetos',mobs:'mobs',drops:'drops',pociones:'pociones',tier:'tier',mapa:'mapa',jefes:'mobs',rankings:'rankings',progresion:'rankings',mercado:'mercado'};let chapK=(()=>{const v=sget('chap');return['objetos','mobs','drops','pociones','tier','mapa','rankings','mercado'].includes(v)?v:'objetos'})();
function setChap(c){chapK=c;sset('chap',c);document.querySelectorAll('#grimorio .chap').forEach(d=>d.hidden=d.dataset.chap!==c);document.querySelectorAll('.chapb').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.chap===c)))}
document.querySelector('.chaps').addEventListener('click',e=>{const b=e.target.closest('[data-chap]');if(b)setChap(b.dataset.chap)});
function show(force){let h=typeof force==='string'?force:location.hash.slice(1);if(h.includes('?')){const[hh,qs]=h.split('?'),c=new URLSearchParams(qs).get('b');h=hh;if(c&&typeof bLoad==='function')bLoad(c);history.replaceState(null,'','#'+hh)}if(ALIAS[h]){setChap(ALIAS[h]);history.replaceState(null,'','#grimorio');h='grimorio'}if(h.startsWith('jefe-')){h=typeof renderBoss==='function'&&renderBoss(h.slice(5))?'jefe':'grimorio'}else document.title=DOCT;const id=VIEWS.includes(h)?h:'resumen';const tabId={jefe:'grimorio',guia:'resumen'}[id]||id;document.querySelectorAll('.view').forEach(v=>v.hidden=v.id!==id);document.querySelectorAll('.tabs a').forEach(a=>a.getAttribute('href')==='#'+tabId?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));const cur=document.querySelector('.tabs a[aria-current]');cur?.scrollIntoView({block:'nearest',inline:'nearest'});let el=null;if(pend){el=document.getElementById(pend);pend=null;const ch=el?.closest('.chap');if(ch&&ch.hidden)setChap(ch.dataset.chap)}segs.forEach(fit);if(el)requestAnimationFrame(()=>el.scrollIntoView({block:'start'}));else if(h)scrollTo(0,0)}
setChap(chapK);
addEventListener('hashchange',show);
