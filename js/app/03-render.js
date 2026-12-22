// Cursedon · Ayudas de dibujo: íconos, fichas, barras y tablas.
/* ---------- HELPERS DE RENDER ---------- */
function seg(el,leg,parts,lab){const t=parts.reduce((a,p)=>a+p.v,0);el.innerHTML=parts.map(p=>`<i style="flex:${p.v} 1 0;background:${p.c}" data-tip="${p.n}: ${lab(p.v,t)}"><span>${p.short??pc(p.v/t)}</span></i>`).join('');el.setAttribute('aria-label',parts.map(p=>`${p.n} ${lab(p.v,t)}`).join('; '));if(leg)leg.innerHTML=parts.map(p=>`<span><span class="dot" style="background:${p.c}"></span>${p.n}</span>`).join('');fit(el)}
function fit(el){for(const i of el.children){const s=i.firstElementChild;s.style.visibility='';s.style.visibility=s.scrollWidth+16>i.clientWidth?'hidden':''}}
const segs=new Set();const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target)));
const watch=el=>{if(!segs.has(el)){segs.add(el);ro.observe(el)}};
const bars=(el,rows,max,fmt,col)=>{el.innerHTML=rows.map(r=>`<div class="br" data-tip="${r.n}: ${fmt(r.v)}"><span>${r.h||r.n}</span><span class="t"><i style="width:${max?Math.max(1,r.v/max*100):0}%;background:${col||'var(--acc)'}"></i></span><span class="v">${fmt(r.v)}</span></div>`).join('')};
const tile=(l,v,s='',i='')=>`<div class="tile">${i?ic(i):''}<span>${l}</span><b>${v}</b>${s?`<small>${s}</small>`:''}</div>`;
