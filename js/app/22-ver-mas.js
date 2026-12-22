// Cursedon · Botones «Ver más».
/* ---------- VER MÁS ---------- */
const OPEN=new Set(),LIM={};
function limit(id,n,label,start=0){const t=document.getElementById(id);if(!t||!t.tBodies[0])return;LIM[id]=()=>limit(id,n,label,start);const rows=[...t.tBodies[0].rows],all=OPEN.has(id);
 rows.forEach((r,i)=>r.hidden=!all&&(i<start||i>=start+n));const wrap=t.closest('.scroll');let b=wrap.parentNode.querySelector(`[data-more="${id}"]`);
 if(rows.length<=n){b?.remove();return}if(!b){b=document.createElement('button');b.type='button';b.className='btn sm';b.dataset.more=id;b.style.justifySelf='start';wrap.after(b)}b.textContent=all?'Ver menos':`${label} (${rows.length})`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-more]');if(!b)return;const id=b.dataset.more;OPEN.has(id)?OPEN.delete(id):OPEN.add(id);LIM[id]?.()});
