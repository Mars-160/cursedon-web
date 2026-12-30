// Fragmentos del Grimorio · Direcciones propias (1.8): /objetos/<slug>/, /jefes/<id>/ y /bestiario/<slug>/.
// tools/paginas.mjs genera esas páginas al publicar, cada una con <meta name="grimorio:abrir" content="tipo:clave">.
// Aquí la app:
//  - abre la ficha, el jefe o el índice de esa dirección al cargar (abrirPropia, la llama 99-arranque),
//  - vuelve a la dirección de siempre (/#pestaña) en cuanto se navega a otra parte, sin recargar,
//  - pone «Copiar enlace» en las fichas de objetos y bestias y en las páginas de jefes.
/* ---------- DIRECCIONES PROPIAS ---------- */
const ABRIR=(document.querySelector('meta[name="grimorio:abrir"]')||{}).content||'';
const PROPIA=ABRIR?location.pathname:'';
const SITE_T='Cursedon: guía de objetos, jefes, forja y builds | Fragmentos del Grimorio';
let propiaInicial=true;
const enPropia=()=>!!PROPIA&&location.pathname===PROPIA;
// Deja la dirección propia y pasa a la de siempre (/#grimorio, /#forja…) con el título general.
function salirDePropia(hash){if(!enPropia())return;history.replaceState(null,'','/'+(hash||location.hash||'#grimorio'));DOCT=SITE_T;if(!/^#jefe-/.test(location.hash))document.title=SITE_T}
function abrirPropia(){const pre=document.getElementById('prerender');if(pre)pre.remove();
 if(!ABRIR){propiaInicial=false;return}
 if(location.hash){propiaInicial=false;salirDePropia(location.hash);return}
 const i=ABRIR.indexOf(':'),t=ABRIR.slice(0,i),v=ABRIR.slice(i+1);
 if(t==='objeto'){setChap('objetos');show('grimorio');openItem(v)}
 else if(t==='bestia'){setChap('mobs');show('grimorio');openMob(v)}
 else if(t==='jefe')show('jefe-'+v);
 else if(t==='indice'){setChap(v==='objetos'?'objetos':'mobs');if(v==='jefes')pend='gJefes';show('grimorio')}
 propiaInicial=false}
// Abre una dirección propia dentro de la app, sin recargar la página (lo usa la Actividad de Discord, 1.9).
// Devuelve true si la reconoce: /, /objetos/, /jefes/, /bestiario/ y cada ficha.
function irA(ruta){const p=String(ruta||'/').replace(/\/?$/,'/');let m;
 if(p==='/'){show('resumen');return true}
 if(p==='/objetos/'){setChap('objetos');show('grimorio');return true}
 if(p==='/jefes/'){setChap('mobs');pend='gJefes';show('grimorio');return true}
 if(p==='/bestiario/'){setChap('mobs');show('grimorio');return true}
 if((m=p.match(/^\/objetos\/([^/]+)\/$/))){const it=ALL.find(x=>slugOf(x.n)===m[1]);if(it){setChap('objetos');show('grimorio');openItem(norm(it.n));return true}}
 if((m=p.match(/^\/jefes\/([^/]+)\/$/))&&BOSSES.some(b=>b.id===m[1])){show('jefe-'+m[1]);return true}
 if((m=p.match(/^\/bestiario\/([^/]+)\/$/))){const k=Object.keys(MOB_SLUG).find(x=>MOB_SLUG[x]===m[1]);if(k){setChap('mobs');show('grimorio');openMob(k);return true}}
 return false}
// Botón «Copiar enlace» (en la cabecera de la ficha o junto a «Volver al Bestiario»).
const enlaceBtn=url=>`<button type="button" class="btn sm" data-copiar="${url}">Copiar enlace</button>`;
function ponerEnlace(url){const h=$('#dlgHead');if(!url||!h||h.querySelector('[data-copiar]'))return;h.insertAdjacentHTML('beforeend',`<p class="share">${enlaceBtn(url)}</p>`)}
{const o=openItem;openItem=function(key){if(!propiaInicial)salirDePropia();o(key);const it=ALL.find(x=>norm(x.n)===key);if(it)ponerEnlace(urlItem(it.n))}}
{const o=openMob;openMob=function(k){if(!propiaInicial)salirDePropia();o(k);ponerEnlace(urlMob(k))}}
{const o=renderBoss;renderBoss=function(id){const ok=o(id);if(ok){const p=$('#jefeBody .jback');if(p&&!p.querySelector('[data-copiar]'))p.insertAdjacentHTML('beforeend',' '+enlaceBtn(urlBoss(id)))}return ok}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-copiar]');if(!b)return;const url=b.dataset.copiar,t=b.textContent;
 const ok=()=>{b.textContent='Enlace copiado';setTimeout(()=>{b.textContent=t},1800)},manual=()=>window.prompt('Copia este enlace:',url);
 try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(url).then(ok,manual);return}}catch(err){}manual()});
// Desde una dirección propia, los enlaces «#pestaña» cambian de vista sin recargar (con <base href="/"> irían a /#pestaña recargando).
document.addEventListener('click',e=>{if(!enPropia()||e.defaultPrevented)return;const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();salirDePropia(a.getAttribute('href'));show()});
addEventListener('hashchange',()=>{if(enPropia()&&location.hash)salirDePropia(location.hash)});
$('#dlg').addEventListener('close',()=>{if(enPropia()&&!location.hash)salirDePropia('#grimorio')});
