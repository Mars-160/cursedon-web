// Fragmentos del Grimorio · código de la página en un solo archivo (creado por Mars).
// No se edita a mano: sale de js/app/*.js con «node tools/build.mjs».

// ===== js/app/01-utilidades.js =====
// Cursedon · Utilidades: $, números, redondeo del juego, textos.
const $=s=>document.querySelector(s);
const f=(n,d=0)=>{if(n==null||isNaN(n))return'—';const s=Math.abs(n).toFixed(d).split('.');s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');return(n<0?'−':'')+s.join(',')};
const pc=(x,d=0)=>f(x*100,d)+'%';
const rh=x=>{const fl=Math.floor(x),d=x-fl;if(Math.abs(d-.5)<1e-9)return fl%2===0?fl:fl+1;return Math.round(x)};
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
const RK=['c','r','e','l'],RN={c:'Común',r:'Rara',e:'Épica',l:'Legendaria'},RC={c:'var(--rc)',r:'var(--rr)',e:'var(--re)',l:'var(--rl)'};
const rdot=r=>`<span class="dot" style="background:${RC[r]}"></span>${RN[r]}`;
const AF={Fis:'Físico',Mag:'Mágico',Lig:'Ligero',Pes:'Pesado',Arm:'Armadura',Arc:'Arcano',Bes:'Bestia',Mal:'Maldito',Hie:'Hielo',Fue:'Fuego'};
const AT={F:'Fuerza',D:'Destreza',C:'Constitución',I:'Inteligencia',V:'Vida máx',M:'Maná máx'};
const atxt=a=>a&&Object.keys(a).length?Object.entries(a).map(([k,v])=>`${AT[k]} ${v>0?'+':'−'}${Math.abs(v)}`).join(', '):'—';
const SER=['var(--s1)','var(--s2)','var(--s3)','var(--s4)','var(--s5)'];
const ic=(id,st='')=>`<svg class="ic"${st?` style="${st}"`:''} aria-hidden="true"><use href="#${id}"/></svg>`;
const MOBI={nigro:'i-nigro',sala:'i-sala',templ:'i-templ',tmago:'i-tmago',estatua:'i-estatua',guerr:'i-guerr',arbol:'i-arbol',esq:'i-esq',asesino:'i-asesino',magov:'i-magov',emb:'i-emb',jabali:'i-jabali',lobo:'i-lobo'};
const mob=(k,c='')=>`<span class="mob ${c}">${ic(MOBI[k])}</span>`;
const nm=(i,t)=>`<span class="nm">${i}<span>${t}</span></span>`;
const STOPI={P1:'p-altar',P2:'p-chapel',P3:'p-cave',P4:'p-forest',P5:'p-camp'};
const stp=(i,c='')=>`<span class="stp ${c}" style="--c:${SER[i]}">${ic(STOPI['P'+(i+1)])}</span>`;
const GLY={'piel':['g-hide','#c9a27a'],'paja':['g-straw','#d9b85c'],'trozo de armadura':['g-plate','#9aa4ad'],'piedra arcana':['g-stone','#6fb2ff'],'pergamino arruinado':['g-scroll','#c8a05a'],'fragmento de ritual':['g-shard','#b06cff'],'nucleo de la putrefaccion':['g-core','#8bd14f'],'fragmento de hoja pesada':['g-blade','#9aa4ad'],'trozo de arma corrompida':['g-blade','#b06cff'],'diente de orco':['g-tooth','#d8cfb5'],'fragmento de hierro tosco':['g-ore','#d0874f'],'corazon endurecido':['g-heart','#e0525a'],'insignia del rey orco':['g-badge','#d6a640'],'pelaje velado':['g-hide','#7fa8c9'],'colmillo de jabali velado':['g-tooth','#e8dcc0'],'raiz corrompida':['g-root','#8bd14f'],'madera resistente':['g-wood','#b07a46'],'refuerzo de hierro':['g-bar','#9aa4ad'],'corteza del guardian':['g-bark','#a07a4e'],'nucleo de raiz viva':['g-core','#62d18a'],'acero sombrio':['g-bar','#8f7cff'],'tela del velo':['g-cloth','#5fc8c0'],'fragmento de mana corrupto':['g-shard','#ff7a3d'],'esencia arcana':['g-ess','#6fb2ff'],'placa del juramento':['g-plate','#d6a640'],'sello templario':['g-seal','#e0525a'],'runa del juramento':['g-rune','#6fb2ff'],'cristal consagrado roto':['g-crystal','#8fe0ff'],'esencia del nigromante':['g-ess','#b06cff'],'fragmento del corazon':['g-shard','#ff5c7a'],'bendicion del corazon':['g-bless','#ffd27a'],'esencia del velo':['x-ess','#5fc8c0'],'escama abisal':['g-scale','#3fa7c9'],'glandula del manantial':['g-gland','#5fd1a8'],'retazo de hollin':['g-scrap','#e0525a']};
const KW=[[/hielo|escarcha/i,'#8fe0ff'],[/sangre|carmes|noche roja|beso/i,'#ff4d5a'],[/oscuridad|eclipse|sombr/i,'#a26ff0'],[/luz verde|brote|aurora/i,'#62d18a'],[/velo|réquiem/i,'#5fc8c0'],[/eléctric/i,'#ffd24a'],[/goblin|orca|orco|gorvak|nhal/i,'#8bbf4f'],[/coraz|cosecha/i,'#ff5c7a'],[/profundidades|abisal|salamandra|constelaci/i,'#3fa7c9'],[/duendes|hollín|trineo|reno|nochebuena|calabaza/i,'#e0525a'],[/hierro|valhen|bronce|básic|ligera|bendita|peregrino|sepul/i,'#c4c9ce']];
const kw=n=>(KW.find(([r])=>r.test(n))||[0,'#d6a640'])[1];
const wg=n=>/Veredicto/.test(n)?'w-blades':/Daga/.test(n)?'w-dagger':/Arco/.test(n)?'w-bow':/Báculo|Foco/.test(n)?'w-staff':/Alabarda/.test(n)?'w-halberd':/Lanza|Colmillo de las Profundidades/.test(n)?'w-spear':/Hacha/.test(n)?'w-axe':/Maza/.test(n)?'w-mace':/Guantelete/.test(n)?'w-gaunt':'w-sword';
function itemIcon(name,rar,c=''){const n0=name.replace(/\s*\(.*\)$/,'').trim(),k=norm(n0);let g='x-bag',ac='#d6a640',fr=rar?RC[rar]:'';
 const mk=Object.keys(GLY).find(x=>x===k||x.startsWith(k+' ')||x.startsWith(k));
 if(/^pocion/.test(k)){g='x-potion';ac=/mana/.test(k)?'#4f8dff':'#e0525a';fr=fr||RC.c}
 else if(mk){[g,ac]=GLY[mk];const m=MAT[mk];fr=fr||(m?RC[m.r]:RC.c)}
 else if(/^Anillo/.test(n0)){g='r-ring';ac=kw(n0)}
 else if(/^Huevo/.test(n0)){g='m-egg';ac='#3fa7c9'}else if(/^Drag/.test(n0)){g='m-dragon';ac=/Acechador/.test(n0)?'#a26ff0':'#ff4d5a'}else if(/^Corcel/.test(n0)){g='m-horse';ac='#5fc8c0'}else if(/^Reno/.test(n0)){g='m-reindeer';ac='#e0525a'}
 else if(/^(Armadura|Conjunto|Vestimenta)/.test(n0)){g=/^Conjunto|Bendita/.test(n0)?'a-robe':'a-chest';ac=kw(n0)}
 else{g=wg(n0);ac=kw(n0)}
 return`<span class="it ${c}" style="${fr?`--fr:${fr};`:''}--ac:${ac}">${ic(g)}</span>`}
const DQI={K:'x-kill',O:'x-coin',J:'x-crown',M:'x-bag',P:'x-potion'};
const isoDMY0=iso=>String(iso||'').split('-').reverse().join('-');
// Ajustes del jugador en este navegador (claves cur:…)
const sget=k=>{try{return localStorage.getItem('cur:'+k)}catch(e){return null}},sset=(k,v)=>{try{localStorage.setItem('cur:'+k,v)}catch(e){}};

// ===== js/app/02-datos-del-juego.js =====
// Cursedon · Modelo de datos: lee DATA (data/*.json) y arma mobs, ruta, objetos, botín, forja, diarias e índice.
/* ---------- MOBS ---------- */
const MOBS=DATA.mobs.mobs;
const M=Object.fromEntries(MOBS.map(m=>[m.k,m]));
const BOSSMK={nigro:'nigromante',sala:'salamandra'};
const oro=m=>(m.o[0]+m.o[1])/2;
const hp=(m,L)=>m.fix?m.b:m.unk?(L===49?m.hp49:null):Math.round(m.b*Math.min(1+(m.boss?.08:.05)*Math.max(0,L-m.m),m.boss?3.5:2.5));
const hit=(m,L)=>m.unk?null:m.fix?m.d:Math.round(m.d*Math.min(1+(m.boss?.05:.03)*Math.max(0,L-m.m),m.boss?2.2:1.9));

/* ---------- RUTA ---------- */
const STOPS=DATA.route.stops;
const st=(s,L=49)=>s.mobs.reduce((a,[k,c])=>{const m=M[k];a.xp+=m.xp*c;a.kills+=c;a.oro+=oro(m)*c;a.ess+=m.ev*c;a.hp+=hp(m,L)*c;return a},{xp:0,kills:0,oro:0,ess:0,hp:0});
const ROUTE_N={};STOPS.forEach(s=>s.mobs.forEach(([k,n])=>ROUTE_N[k]=(ROUTE_N[k]||0)+n));
const TOT=STOPS.reduce((a,s)=>{const t=st(s);for(const k in t)a[k]+=t[k];return a},{xp:0,kills:0,oro:0,ess:0,hp:0});

/* ---------- OBJETOS ---------- */
const aff=s=>Object.fromEntries((s||'').split(' ').filter(Boolean).map(t=>[t.slice(0,3),+t.slice(3)]));
const MATS=DATA.items.materials.map(([n,r,npc,st,a,c,src])=>{const o={n,r,npc,st,a:aff(a),src};if(c){const[t,k,p]=c.split(':');o.cat={t,k,p:+p}}return o});
const MAT=Object.fromEntries(MATS.map(m=>[norm(m.n),m]));
const W=DATA.items.weapons.map(([n,d,cd,a,p,b,src])=>({n,d,cd,a,p,b,src,staff:/^(Báculo|Foco)/.test(n)}));
const ARM=DATA.items.armors.map(([n,a,p,b,src])=>({n,a,p,b,src}));
const RING=DATA.items.rings.map(([n,a,p,b,src])=>({n,a,p,b,src}));
const MOUNT=DATA.items.mounts.map(([n,b,src])=>({n,b,src}));
const MUL=[1,2,3.5,6];
const npcEq=b=>b==null?'sin dato':b<0?`${-b} fijo`:MUL.map(m=>f(rh(b*m))).join(' / ');

/* ---------- RUTA: producción ---------- */
const PROD=DATA.loot.perLap;

/* ---------- BOTÍN ---------- */
const LOOTK=DATA.loot.lootKeys;
const LOOT=DATA.loot.tables;
const RARE=DATA.loot.rare;

/* ---------- FORJA ---------- */
const SM=DATA.forge.smiths;
for(const s of Object.values(SM)){s.res=s.res.map(([n,a,min])=>({n,a:aff(a),min:min||0}));s.hid=s.hid.map(([n,a,by])=>({n,a:aff(a),by}))}
const RW={c:1,r:2.2,e:4,l:7},IDEAL={c:[0,10],r:[10,8],e:[16,9],l:[26,10]};
const dot=(mix,a)=>Object.entries(a).reduce((s,[k,v])=>s+(mix[k]||0)*v,0);
function rarity(mass,max){const keys=max==='e'?['c','r','e']:RK;const mc=Math.min(mass,IDEAL[max][0]);const sc=keys.map(k=>Math.max(0,1-Math.abs(mc-IDEAL[k][0])/IDEAL[k][1]));const t=sc.reduce((a,b)=>a+b,0);const o={c:0,r:0,e:0,l:0};keys.forEach((k,i)=>o[k]=t?sc[i]/t:0);return o}
function forge(sk,slots){const s=SM[sk];let mass=0;const mix={},cats=[],ws=[];
 for(const{m,q}of slots){if(!m||!(q>0))continue;const w=q**.6*RW[m.r];ws.push([m,q,w]);mass+=w;for(const[k,v]of Object.entries(m.a))mix[k]=(mix[k]||0)+w*v;if(m.cat)cats.push(m.cat)}
 let res=[],note='';
 if(!ws.length)return{mass,mix,ws,res,rar:null,note:'Pon al menos un material con afinidades.'};
 if(cats.length){const mp=Math.max(...cats.map(c=>c.p));const act=cats.filter(c=>c.p===mp);
  const open=s.hid.filter(h=>act.some(c=>c.t==='gen'?h.by===null:h.by===c.k));
  if(!open.length)note='Este catalizador no abre ninguna receta de este herrero.';
  else{let best=open[0],bs=-1;for(const h of open){const sc=dot(mix,h.a)**2;if(sc>bs){bs=sc;best=h}}res=[{n:best.n,p:1,hid:1}];note='Con catalizador sale siempre el resultado oculto que más puntúa.'}}
 else{const c=s.res.filter(r=>{if(mass<r.min)return false;const mx=Math.max(...Object.values(r.a));return Object.entries(r.a).every(([k,v])=>v<mx/2||(mix[k]||0)>0)});
  const sc=c.map(r=>dot(mix,r.a)**2),t=sc.reduce((a,b)=>a+b,0);
  res=c.map((r,i)=>({n:r.n,p:t?sc[i]/t:0})).filter(r=>r.p>0).sort((a,b)=>b.p-a.p);
  if(!res.length)note='Con esta mezcla no puede salir nada: falta alguna afinidad obligatoria.'}
 return{mass,mix,ws,res,rar:res.length?rarity(mass,s.max):null,note}}
const parseRec=t=>t.split(' + ').map(x=>{const m=x.match(/^(\d+) (.+)$/);return{q:+m[1],m:MAT[norm(m[2])]}});
const REC=DATA.forge.recipes;

/* ---------- DIARIAS ---------- */
const DQ=DATA.dailies.quests;
const DAILY=DATA.dailies.days.map(x=>({d:x.d,q:[...x.q]}));
const WD=['dom','lun','mar','mié','jue','vie','sáb'];
const dlab=iso=>{const[y,m,d]=iso.split('-').map(Number);const dt=new Date(Date.UTC(y,m-1,d));return`${WD[dt.getUTCDay()]} ${String(d).padStart(2,'0')}/${String(m).padStart(2,'0')}`};
const gameDay=()=>new Date(Date.now()-3*3600e3).toISOString().slice(0,10);

/* ---------- ÍNDICE DE OBJETOS ---------- */
const ALL=[...MATS.map(r=>({n:r.n,t:'Material',r})),...W.map(r=>({n:r.n,t:'Arma',r})),...ARM.map(r=>({n:r.n,t:'Armadura',r})),...RING.map(r=>({n:r.n,t:'Anillo',r})),...MOUNT.map(r=>({n:r.n,t:'Montura',r})),{n:'Poción de vida',t:'Poción',r:{src:'Casi todos los mobs (paquetes de 5)'}},{n:'Poción de maná',t:'Poción',r:{src:'Nigromante, templario mago y mago del Velo (paquetes de 5)'}}];
function findItem(name){const k=norm(name.replace(/\s*\(.*\)$/,''));return ALL.find(x=>norm(x.n)===k)||ALL.find(x=>norm(x.n).startsWith(k))}
function il(name,rar,bold){const it=findItem(name),t=bold?`<b>${name}</b>`:name;if(!it)return nm(itemIcon(name,rar),t);return`<button type="button" class="il" data-item="${norm(it.n)}">${itemIcon(name,rar)}<span>${t}</span></button>`}
const LK=[['nigro'],['sala'],['templ'],['tmago'],['asesino'],['magov'],['arbol','estatua','emb'],['esq','guerr'],null];
const DROPS=[];LOOT.forEach(([g,rows],i)=>rows.forEach(r=>{const ks=LK[i]||(/Pelaje/.test(r[0])?['lobo']:['jabali']);const it=findItem(r[0]);if(it)DROPS.push({it,ks,p:parseFloat(r[1])/100,q:r[2]})}));
const qavg=t=>{const m=t.match(/\(([\d–]+)\)/);const x=(m?m[1]:t.split(' ')[0]).split('–').map(Number);return x[1]?(x[0]+x[1])/2:x[0]};
const val=it=>it.t==='Poción'?0:it.t==='Material'?(it.r.npc||0):/^Huevo/.test(it.n)?5250:it.r.b<0?-it.r.b:it.r.b*(it.n==='Báculo del Velo'?2.625:1.875);
const LV={};DROPS.forEach(d=>d.ks.forEach(k=>LV[k]=(LV[k]||0)+d.p*qavg(d.q)*val(d.it)));

/* ---------- BESTIARIO COMPLETO: botín de cada enemigo (cliente 0.6.0) ---------- */
// MDROP[mob] = [[objeto, probabilidad, mínimo, máximo, unidades por paquete, rareza al caer]]; rareza: [común, rara, épica, legendaria] en % o letra fija
const MDROP=DATA.loot.drops||{};
const OTH=(DATA.loot.others||[]).map(([k,n,zone,grp,hp,xp,o0,o1,r,boss,note])=>({k,n,zone,grp,b:hp,xp,o:[o0,o1],r,boss,note,other:1}));
const MOBNAME=k=>(M[k]&&M[k].n)||(OTH.find(x=>x.k===k)||{}).n||({heraldo:'Heraldo del Clan',procesion:'La Procesión de las Tres Cenizas'})[k]||k;
const MOBPAGE={nigro:'nigromante',sala:'salamandra',heraldo:'heraldo',procesion:'procesion'};OTH.forEach(o=>{if(o.boss)MOBPAGE[o.k]=o.boss});
// la cantidad se tira entre el mínimo y el máximo (los dos incluidos): con mínimo 0 a veces no cae nada aunque salga la tirada
const dropEff=d=>{const[,p,mn,mx]=d;return mn>=1?p:p*(mx-Math.max(mn,1)+1)/(mx-mn+1)};
const rarArr=r=>r==null?null:typeof r==='string'?RK.map(k=>k===r?100:0):r;
const dropQ=d=>{const[,,mn,mx,pk]=d;const q=mn===mx?`${mn}`:`${mn}–${mx}`;return pk>1?`${q} paquete${mx>1?'s':''} de ${pk}`:q};
const SRC={};Object.entries(MDROP).forEach(([k,rows])=>rows.forEach(d=>{(SRC[d[0]]=SRC[d[0]]||[]).push({k,d})}));
const MOBX={lobo_c:'i-lobo',esq_g:'i-guerr',esq_m:'i-esq',nig_i:'i-nigro',nig_a:'i-nigro',nig_1:'i-nigro',espantap:'p-forest',orco_d:'w-axe',orco_g:'w-sword',orco_t:'w-mace',gorvak:'x-crown',licantropo:'i-lobo',nhalkor:'x-crown',gob_d:'w-dagger',gob_as:'w-dagger',gob_ar:'w-axe',gob_c:'w-mace',reygoblin:'x-crown',duende:'w-dagger',jefesaco:'x-crown',hyoika:'x-crown',heraldo:'x-crown',procesion:'x-crown'};
const mobI=(k,c='')=>MOBI[k]?mob(k,c):`<span class="mob ${c}">${ic(MOBX[k]||'x-kill')}</span>`;
const UPGUSE=DATA.items.upgradeUse;
// 0.6.0: la rareza sube cada atributo del equipo: el mayor entre redondeo(valor × mult) y valor + suma.
const RSTAT={c:[1,0],r:[1.1,1],e:[1.25,2],l:[1.4,3]};
const rstat=(v,k)=>v?Math.max(rh(v*RSTAT[k||'c'][0]),v+RSTAT[k||'c'][1]):0;
const RDROP=DATA.items.rarDrop||{};
const ratt=(a,k)=>Object.fromEntries(Object.entries(a||{}).map(([s,v])=>[s,rstat(v,k)]));
// Textos de cada objeto: fx (qué hace su pasiva o habilidad), note (otras notas) y desc (texto del juego).
const ITXT=DATA.items.texts||{};
function pasOf(r){const t=ITXT[r.n]||{},p=r.p||'',hold=/^Mantener:\s*/.test(p),name=p.replace(/^Mantener:\s*/,'');
 const lab=hold?'Al mantener el ataque':p?'Pasiva':t.fx?'Habilidad':'';
 return{lab,name,fx:t.fx||'',note:t.note||'',desc:t.desc||'',pend:!!p&&!t.fx,any:!!(p||t.fx||t.note||t.desc)}}
const pasTxt=r=>{const P=pasOf(r);return[P.name,P.fx,P.note,P.desc].join(' ')};
const MISS=DATA.items.missions;
const CATOPEN=DATA.forge.catalystUse;

/* ---------- DIRECCIONES PROPIAS (1.8): /objetos/<slug>/, /jefes/<id>/ y /bestiario/<slug>/ ---------- */
// tools/dist.mjs usa estas mismas cuentas al publicar (crea una página por cada una) y la página las usa en «Copiar enlace».
const slugOf=s=>norm(String(s)).replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
const SITE_URL=String((DATA.meta.site&&DATA.meta.site.url)||'https://grimorix.org/').replace(/\/?$/,'/');
// Bestias con página propia: las de la ruta y las de otras zonas, salvo las que ya tienen página de jefe.
// Si dos se llaman igual, la dirección lleva también su zona (lobo-costa).
const MOB_LIST=[...MOBS.map(m=>({k:m.k,n:m.n,zone:'Arboleda del Velo'})),...OTH.map(o=>({k:o.k,n:o.n,zone:o.zone||''}))].filter(x=>!MOBPAGE[x.k]);
const MOB_SLUG=(()=>{const c={};MOB_LIST.forEach(x=>{const s=slugOf(x.n);c[s]=(c[s]||0)+1});const o={};MOB_LIST.forEach(x=>{const s=slugOf(x.n);o[x.k]=c[s]>1?slugOf(x.n+' '+(x.zone.split(':')[0]||x.k)):s});return o})();
const urlItem=n=>SITE_URL+'objetos/'+slugOf(n)+'/';
const urlBoss=id=>SITE_URL+'jefes/'+id+'/';
const urlMob=k=>MOBPAGE[k]?urlBoss(MOBPAGE[k]):MOB_SLUG[k]?SITE_URL+'bestiario/'+MOB_SLUG[k]+'/':'';

// ===== js/app/03-render.js =====
// Cursedon · Ayudas de dibujo: íconos, fichas, barras y tablas.
/* ---------- HELPERS DE RENDER ---------- */
function seg(el,leg,parts,lab){const t=parts.reduce((a,p)=>a+p.v,0);el.innerHTML=parts.map(p=>`<i style="flex:${p.v} 1 0;background:${p.c}" data-tip="${p.n}: ${lab(p.v,t)}"><span>${p.short??pc(p.v/t)}</span></i>`).join('');el.setAttribute('aria-label',parts.map(p=>`${p.n} ${lab(p.v,t)}`).join('; '));if(leg)leg.innerHTML=parts.map(p=>`<span><span class="dot" style="background:${p.c}"></span>${p.n}</span>`).join('');fit(el)}
function fit(el){for(const i of el.children){const s=i.firstElementChild;s.style.visibility='';s.style.visibility=s.scrollWidth+16>i.clientWidth?'hidden':''}}
const segs=new Set();const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target)));
const watch=el=>{if(!segs.has(el)){segs.add(el);ro.observe(el)}};
const bars=(el,rows,max,fmt,col)=>{el.innerHTML=rows.map(r=>`<div class="br" data-tip="${r.n}: ${fmt(r.v)}"><span>${r.h||r.n}</span><span class="t"><i style="width:${max?Math.max(1,r.v/max*100):0}%;background:${col||'var(--acc)'}"></i></span><span class="v">${fmt(r.v)}</span></div>`).join('')};
const tile=(l,v,s='',i='')=>`<div class="tile">${i?ic(i):''}<span>${l}</span><b>${v}</b>${s?`<small>${s}</small>`:''}</div>`;

// ===== js/app/10-inicio.js =====
// Fragmentos del Grimorio · Inicio: datos generales, aviso, «Hoy» y consejos.
/* ---------- datos generales (data/meta.json) ---------- */
const META=DATA.meta;
{const c=META.client,st=META.site,pd=isoDMY0(DATA.patch.date);
 $('#hdChip').textContent=`Cliente ${c.platform} ${c.version}${c.build!=null?` · build ${c.build}`:''} · parche del ${pd}`;
 $('#byline').innerHTML=`Páginas halladas y ordenadas por <b>${st.creator}</b>`;
 $('#ftVer').textContent=`Fragmentos del Grimorio ${st.version}, con datos del ${isoDMY0(st.dataDate)} (cliente ${c.platform} ${c.version})`;
 $('#ftCopy').textContent=`© ${st.dataDate.slice(0,4)} ${st.creator}`;
 const nt=META.notice;if(nt&&nt.enabled&&nt.text&&sget('notice')!==nt.text){const el=$('#notice');el.hidden=false;el.className='notice '+(nt.type||'info');$('#noticeT').innerHTML=nt.text;$('#noticeX').onclick=()=>{el.hidden=true;sset('notice',nt.text)}}}

/* ---------- RESUMEN ---------- */
$('#rSteps').innerHTML=STOPS.map((s,i)=>{const t=st(s);return`<li data-step="${i}">${stp(i,'lg')}<div class="sb"><b>${i+1}. ${s.n}</b><span class="note">${s.d}</span><span class="chips">${s.mobs.map(([k,n])=>`<span class="chip2" style="padding:2px 9px 2px 3px">${mob(k,'sm')}${n} ${M[k].n.toLowerCase()}</span>`).join('')}</span></div><div class="ss"><b>${f(t.xp)} XP</b><span>${t.kills} ${t.kills===1?'kill':'kills'} · ${f(t.oro)} de oro</span><span class="sbar"><i style="width:${(t.xp/TOT.xp*100).toFixed(1)}%;background:${SER[i]}"></i></span><span>${pc(t.xp/TOT.xp,1)} de la XP</span></div></li>`}).join('')+`<li style="grid-template-columns:minmax(0,1fr) auto"><b>Vuelta completa</b><span class="note" style="text-align:end"><b style="color:var(--ink)">${f(TOT.xp)} XP</b> · ${TOT.kills} kills · ${f(TOT.oro)} de oro · ~${f(TOT.ess)} esencias</span></li>`;

function until(h){const now=Date.now(),d=new Date(now);const t=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate(),h));if(t<=now)t.setUTCDate(t.getUTCDate()+1);return t-now}
const hm=ms=>{const m=Math.round(ms/6e4);return`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')} m`};
function renderHoy(){const gd=gameDay(),row=DAILY.find(r=>r.d===gd);
 $('#hoyDia').textContent=row?`Diarias del ${dlab(gd)} (cambian a las 22:00).`:`Día de juego ${dlab(gd)}: fuera del rango predicho (11-12 al 07-01).`;
 $('#hoyList').innerHTML=row?`<div class="scroll"><table><thead><tr><th>Misión</th><th class="n">Oro</th></tr></thead><tbody>${row.q.map(c=>`<tr><td>${nm(`<span class="medal" style="width:34px;height:34px;border-radius:9px">${ic(DQI[c[0]],'width:22px;height:22px')}</span>`,DQ[c][0])}</td><td class="n">${f(DQ[c][1])}</td></tr>`).join('')}<tr><td><b>Total</b></td><td class="n"><b>${f(row.q.reduce((a,c)=>a+DQ[c][1],0))}</b></td></tr></tbody></table></div>`:'';
 const end=Date.UTC(2027,0,7,5)-Date.now();
 const c=[tile('Esencias del Nigromante',hm(until(0)),'reinicio a las 19:00','x-ess'),tile('Diarias nuevas',hm(until(3)),'a las 22:00','x-clock'),tile('Fin de Navidad',end>0?`${Math.ceil(end/864e5)} días`:'Terminó','último día: 6 de enero','e-gift')].join('');
 $('#hoyCount').innerHTML=c;$('#cCount').innerHTML=c;
 document.querySelectorAll('#cDaily tr[data-d]').forEach(tr=>tr.style.background=tr.dataset.d===gd?'var(--panel2)':'')}

// ===== js/app/11-grimorio.js =====
// Cursedon · Grimorio: Bestiario y Botín.
/* ---------- MOBS ---------- */
let mSort={k:'xp',dir:-1};
function renderMobs(){const L=+$('#mLvl').value;$('#mLvlV').textContent=L;
 const rows=MOBS.map(m=>({m,xp:m.xp,oro:oro(m),hp:hp(m,L),hit:hit(m,L),xph:hp(m,L)?m.xp/hp(m,L):null}));
 rows.sort((a,b)=>((a[mSort.k]??-1)>(b[mSort.k]??-1)?1:-1)*mSort.dir);
 const H=[['n','Mob'],['xp','XP'],['oro','Oro (media)'],['r','Reaparición'],['hp','Vida'],['hit','Golpe'],['xph','XP por vida'],['e','Esencias']];
 $('#mTable').innerHTML=`<thead><tr>${H.map(([k,l])=>`<th class="${['xp','oro','hp','hit','xph'].includes(k)?'n':''}">${['xp','oro','hp','hit','xph'].includes(k)?`<button class="btn sm" data-s="${k}" style="background:none;border:0;color:inherit;padding:0">${l}${mSort.k===k?(mSort.dir<0?' ↓':' ↑'):''}</button>`:l}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><td><button type="button" class="il" data-mob="${r.m.k}">${mob(r.m.k)}<span>${r.m.n}</span></button>${r.m.boss?' <span class="pill">jefe</span>':''}${BOSSMK[r.m.k]?` <a class="jlink" href="#jefe-${BOSSMK[r.m.k]}">Ver su página</a>`:''}</td><td class="n">${f(r.xp)}</td><td class="n">${f(r.oro)} <span class="note">(${r.m.o[0]}–${r.m.o[1]})</span></td><td>${r.m.r}</td><td class="n">${r.hp?f(r.hp):'—'}</td><td class="n">${r.hit?f(r.hit):'—'}</td><td class="n">${r.xph?f(r.xph,2):'—'}</td><td>${r.m.e}</td></tr>`).join('')}</tbody>`;
 const xr=rows.filter(r=>r.xph).map(r=>({n:r.m.n,h:nm(mob(r.m.k,'sm'),r.m.n),v:r.xph})).sort((a,b)=>b.v-a.v);
 bars($('#mXphp'),xr,xr[0].v,v=>f(v,2));}
$('#mLvl').addEventListener('input',renderMobs);
$('#mTable').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const k=b.dataset.s;mSort=mSort.k===k?{k,dir:-mSort.dir}:{k,dir:-1};renderMobs()});

/* ---------- BOTÍN ---------- */
$('#dLoot').innerHTML=LOOT.map(([n,rows],i)=>`<div class="card"><header><h3 class="nm">${mob(LOOTK[i],'lg')}${n}</h3></header><table><thead><tr><th>Drop</th><th class="n">Prob.</th><th class="n">Cantidad</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${il(r[0])}</td><td class="n">${r[1]}</td><td class="n">${r[2]}</td></tr>`).join('')}</tbody></table></div>`).join('');
const rarRow=(lab,v)=>{const id='rs'+Math.random().toString(36).slice(2,7);return`<div style="display:grid;gap:6px"><span style="font-size:14px;color:var(--mute)">${lab}</span><div class="seg" id="${id}" role="img"></div></div>`};
$('#dRar').innerHTML=rarRow('Equipo normal')+rarRow('Báculo del Velo')+'<div class="legend" id="dRarLeg"></div>';
const rsegs=document.querySelectorAll('#dRar .seg');
[[55,25,15,5],[40,25,15,20]].forEach((v,i)=>{watch(rsegs[i]);seg(rsegs[i],i?null:$('#dRarLeg'),RK.map((k,j)=>({n:RN[k],v:v[j],c:RC[k],short:v[j]+'%'})),(x)=>x+'%')});
const kfor=(p,q)=>Math.ceil(Math.log(1-q)/Math.log(1-p));
$('#dRare').innerHTML=`<thead><tr><th>Drop</th><th>Mob</th><th>Rareza al caer</th><th class="n">Prob.</th><th class="n">Kills de media</th><th class="n">50%</th><th class="n">90%</th><th class="n">95%</th><th class="n">Vueltas (90%)</th></tr></thead><tbody>${RARE.map(([n,mb,p,per,r,k,rr])=>`<tr><td>${il(n,rr)}</td><td>${nm(mob(k,'sm'),mb)}</td><td>${r}</td><td class="n">${pc(p)}</td><td class="n">${f(1/p,0)}</td><td class="n">${kfor(p,.5)}</td><td class="n">${kfor(p,.9)}</td><td class="n">${kfor(p,.95)}</td><td class="n">${f(kfor(p,.9)/per,1)}</td></tr>`).join('')}</tbody>`;
$('#dSel').innerHTML=RARE.map((r,i)=>`<option value="${i}">${r[0]} (${r[1]}, ${pc(r[2])})</option>`).join('');
function renderLuck(){const[n,mb,p,per]=RARE[+$('#dSel').value];const v=Math.max(1,+$('#dRuns').value||1);const k=v*per;
 $('#dOut').innerHTML=[tile('Kills de '+mb.toLowerCase(),f(k),`${per} por vuelta`,'x-kill'),tile('Probabilidad de sacar al menos 1',pc(1-(1-p)**k,1),'','x-xp'),tile('Cuántos esperar',f(p*k,2),'de media','x-chest')].join('')}
$('#dSel').addEventListener('change',renderLuck);$('#dRuns').addEventListener('input',renderLuck);

/* ---------- BESTIARIO: otros enemigos y ficha de cada mob ---------- */
const GRPN={costa:'Costa Rompiente',goblin:'Campamento goblin',evento:'Eventos',jefe:'Jefes'};
const rarBar=r=>{const a=rarArr(r);if(!a)return'<span class="note">—</span>';return`<span class="rbar" role="img" aria-label="${RK.map((k,i)=>`${RN[k]} ${f(a[i],a[i]%1?1:0)}%`).join(', ')}">${RK.map((k,i)=>a[i]>0?`<i style="flex:${a[i]} 1 0;background:${RC[k]}" title="${RN[k]} ${f(a[i],a[i]%1?1:0)}%"></i>`:'').join('')}</span><small class="rtx">${RK.map((k,i)=>a[i]>0?`${RN[k].slice(0,3)}. ${f(a[i],a[i]%1?1:0)}%`:'').filter(Boolean).join(' · ')}</small>`};
const legPer=d=>{const a=rarArr(d[5]);return a?dropEff(d)*a[3]/100:0};
function dropRows(rows,withMob,noItem){return rows.map(({k,d})=>{const e=dropEff(d),lp=legPer(d),it=findItem(d[0]);
 return`<tr>${withMob?`<td><button type="button" class="il" data-mob="${k}">${mobI(k,'sm')}<span>${MOBNAME(k)}</span></button></td>`:''}${noItem?'':`<td>${it?il(d[0]):d[0]}</td>`}<td class="n">${pc(e,e<.1?1:0)}${e<d[1]-1e-9?`<br><small class="note">tirada ${pc(d[1])}, a veces 0</small>`:''}</td><td class="n">${dropQ(d)}</td><td>${rarBar(d[5])}</td><td class="n">${lp?`${pc(lp,lp<.01?2:1)}<br><small class="note">1 cada ${f(1/lp)} kills</small>`:'—'}</td><td class="n">${e>=1?'1':f(1/e)}</td></tr>`}).join('')}
const DHEAD=(withMob,noItem)=>`<thead><tr>${withMob?'<th>Mob</th>':''}${noItem?'':'<th>Objeto</th>'}<th class="n">Por kill</th><th class="n">Cantidad</th><th>Rareza al caer</th><th class="n">Legendaria por kill</th><th class="n">Kills de media</th></tr></thead>`;
function renderOthers(){const L=+$('#mLvl').value;
 $('#mOther').innerHTML=`<thead><tr><th>Enemigo</th><th>Dónde</th><th class="n">Vida</th><th class="n">XP</th><th class="n">Oro</th><th class="n">XP por vida</th><th>Botín</th></tr></thead><tbody>${['costa','goblin','jefe','evento'].map(g=>{const rows=OTH.filter(o=>o.grp===g);return rows.length?`<tr class="grp"><td colspan="7"><b>${GRPN[g]}</b></td></tr>`+rows.map(o=>`<tr><td><button type="button" class="il" data-mob="${o.k}">${mobI(o.k)}<span>${o.n}</span></button>${o.boss?` <a class="jlink" href="#jefe-${o.boss}">Su página</a>`:''}</td><td>${o.zone}</td><td class="n">${f(o.b)}</td><td class="n">${f(o.xp)}</td><td class="n">${f((o.o[0]+o.o[1])/2)} <span class="note">(${o.o[0]}–${o.o[1]})</span></td><td class="n">${f(o.xp/o.b,2)}</td><td>${(MDROP[o.k]||[]).map(d=>`${il(d[0])} <span class="note">${pc(dropEff(d),dropEff(d)<.1?1:0)}</span>`).join(', ')||'—'}</td></tr>`).join(''):''}).join('')}</tbody>`}
function openMob(k){const m=M[k],o=OTH.find(x=>x.k===k),L=+($('#mLvl')?.value||49),name=MOBNAME(k),pg=MOBPAGE[k];
 $('#dlgHead').innerHTML=`<div class="nm" style="gap:14px">${mobI(k,'lg')}<div><h2 id="dlgT" style="font-size:clamp(20px,3vw,26px)">${name}</h2><span class="note">${m?'Arboleda del Velo · ruta de farmeo':o?o.zone:'Jefe'}${(m&&m.boss)||(o&&o.grp==='jefe')||!m&&!o?' · jefe':''}</span></div></div>`;
 let h='';
 if(m){const H=hp(m,L),G=hit(m,L);h+=`<div class="tiles">${tile(`Vida a nivel ${L}`,H?f(H):'—',m.fix?'no sube con tu nivel':`base ${f(m.b)} (nivel ${m.m})`,'g-heart')}${tile('Golpe',G?f(G):'—',G?`a nivel ${L}`:'','w-sword')}${tile('XP',f(m.xp),H?`${f(m.xp/H,2)} por punto de vida`:'','x-xp')}${tile('Oro',f(oro(m)),`entre ${m.o[0]} y ${m.o[1]}`,'x-coin')}${tile('Reaparición',m.r,'','x-clock')}${m.e?tile('Esencias del Velo',m.e,'','g-ess'):''}</div><p class="note">La vida y el golpe suben con tu nivel (cambia el nivel arriba del Bestiario). La XP y el oro son fijos.</p>`}
 else if(o){h+=`<div class="tiles">${tile('Vida',f(o.b),'la de sus datos','g-heart')}${tile('XP',f(o.xp),`${f(o.xp/o.b,2)} por punto de vida`,'x-xp')}${tile('Oro',f((o.o[0]+o.o[1])/2),`entre ${o.o[0]} y ${o.o[1]}`,'x-coin')}${o.r?tile('Reaparición',o.r,'','x-clock'):''}</div>${o.note?`<p>${o.note}</p>`:''}`}
 const rows=(MDROP[k]||[]).map(d=>({k,d}));
 h+=sec('Botín',rows.length?`<div class="scroll"><table class="dtab">${DHEAD(false)}<tbody>${dropRows(rows,false)}</tbody></table></div><p class="note">Cada línea se tira por separado en cada kill. «Por kill» ya cuenta las veces que la cantidad sale 0. Las pociones caen en paquetes. Los materiales tienen rareza fija; el equipo tira su rareza al caer.</p>`:'<p class="note">No suelta botín al morir.</p>');
 if(k==='heraldo')h+=`<p class="note">El hacha se tira una vez por semana y por jugador (50%), y siempre sale legendaria.</p>`;
 if(k==='procesion')h+=`<p class="note">Botín personal: cada jugador tira el suyo.</p>`;
 if(pg)h+=`<p><a class="btn" href="#jefe-${pg}">Ver la página del jefe: cómo pelea, consejos e historia</a></p>`;
 $('#dlgBody').innerHTML=h;const dl=$('#dlg');if(!dl.open)dl.showModal();dl.scrollTop=0}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mob]');if(!b)return;e.preventDefault();openMob(b.dataset.mob)});
$('#mLvl').addEventListener('input',renderOthers);
/* ---------- BOTÍN: todo el equipo que cae, con su rareza ---------- */
{const rows=[];Object.entries(MDROP).forEach(([k,ds])=>ds.forEach(d=>{if(rarArr(d[5]))rows.push({k,d})}));
 rows.sort((a,b)=>a.d[0].localeCompare(b.d[0],'es')||dropEff(b.d)-dropEff(a.d));
 $('#dEq').innerHTML=DHEAD(true)+`<tbody>${dropRows(rows,true)}</tbody>`;
 $('#dEqN').textContent=rows.length}

// ===== js/app/12-farmeo.js =====
// Cursedon · Farmeo y ruta: planificador y valor de una vuelta.
/* ---------- PLANIFICADOR (ruta + mobs) ---------- */
const FPN={};MOBS.forEach(m=>FPN[m.k]=ROUTE_N[m.k]||0);
const RCY=DATA.route.respawn,LAP=DATA.route.lap;
const every=(k,c)=>Math.max(1,Math.ceil(RCY[k]/c-1e-9));
$('#rpStops').innerHTML=STOPS.map((s,i)=>`<button type="button" class="schip" data-i="${i}" aria-pressed="true">${stp(i)}${i+1}. ${s.n}</button>`).join('');
$('#fpT').innerHTML=`<thead><tr><th>Mob</th><th>Por vuelta</th><th class="n">XP</th><th class="n">Oro</th><th class="n">Botín al tendero</th><th>Reaparición</th><th class="n">Kills por hora</th></tr></thead><tbody>${MOBS.map(m=>`<tr><td>${nm(mob(m.k,'sm'),m.n)}</td><td><input class="fpi" type="number" min="0" max="40" data-k="${m.k}" value="${FPN[m.k]}" aria-label="${m.n} por vuelta"></td><td class="n">${f(m.xp)}</td><td class="n">${f(oro(m))}</td><td class="n">${f(LV[m.k]||0,1)}</td><td>${m.r}</td><td class="n" id="fk-${m.k}"></td></tr>`).join('')}</tbody>`;
const stopOn=i=>$(`#rpStops [data-i="${i}"]`).getAttribute('aria-pressed')==='true';
function fromStops(){const c={};STOPS.forEach((s,i)=>{if(stopOn(i))s.mobs.forEach(([k,n])=>c[k]=(c[k]||0)+n)});document.querySelectorAll('#fpT .fpi').forEach(el=>el.value=c[el.dataset.k]||0)}
function setStop(i,on){$(`#rpStops [data-i="${i}"]`).setAttribute('aria-pressed',on);document.querySelectorAll(`#pMap [data-stop="${i}"]`).forEach(g=>{g.classList.toggle('off',!on);g.setAttribute('aria-pressed',on)});document.querySelectorAll(`#pMap [data-of="${i}"]`).forEach(g=>g.classList.toggle('off',!on));$(`#rSteps [data-step="${i}"]`)?.classList.toggle('off',!on);fromStops();renderFP()}
let ZB=sget('zone')==='1'?1.1:1;
function rates(c){let xp=0,kills=0,o=0,lv=0,ess=0;for(const[k,n]of Object.entries(FPN)){if(!n)continue;const m=M[k],kh=n*(60/c)/every(k,c);xp+=kh*m.xp;kills+=kh;o+=kh*oro(m);lv+=kh*(LV[k]||0);ess+=kh*m.ev}return{xp:xp*ZB,kills,o:o*ZB,lv,ess}}
const PACE={'15':'Una vuelta cada 15 min, lo que tarda en reaparecer el Nigromante. Es lo que más XP da dejando tiempo para el pueblo, pero los árboles y estatuas (15–20 min) solo están una vuelta sí y otra no.','20':'Una vuelta cada 20 min: encuentras siempre todos los árboles y estatuas y te quedan 9–10 min por vuelta en el pueblo para el mercado y el trineo. Da unas 90.000 XP menos por hora.','10.5':'Vueltas seguidas de 10–11 min sin esperar: el Nigromante, los árboles y las estatuas salen cada dos vueltas y no te queda tiempo para el pueblo.','otro':'Elige cada cuántos minutos empiezas una vuelta. La ruta completa toma 10–11 min; lo que sobra lo pasas en el pueblo.'};
let paceK=sget('pace')||'15';
function setPace(k){paceK=PACE[k]?k:'15';sset('pace',paceK);document.querySelectorAll('#pace button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===paceK));$('#paceCustom').hidden=paceK!=='otro';if(paceK!=='otro')$('#pMin').value=paceK;$('#paceTxt').textContent=PACE[paceK];renderFP()}
function renderFP(){const c=Math.max(LAP,+$('#pMin').value||15);$('#pMinV').textContent=f(c,c%1?1:0);const L=Math.min(75,Math.max(49,+$('#fpL').value||49));let xv=0,kv=0,hv=0;
 document.querySelectorAll('#fpT .fpi').forEach(el=>{const k=el.dataset.k,n=Math.max(0,+el.value||0),m=M[k];FPN[k]=n;$('#fk-'+k).textContent=n?f(n*(60/c)/every(k,c),1):'—';xv+=n*m.xp;kv+=n;hv+=n*(hp(m,L)||0)});
 const r=rates(c),town=Math.max(0,c-LAP)*60/c;
 $('#pOut').innerHTML=[tile('XP por hora',f(r.xp),`${f(xv*ZB)} XP por vuelta${ZB>1?' (con el bonus)':''}`,'x-xp'),tile('Oro por hora',f(r.o),ZB>1?'de los mobs, con el bonus':'de los mobs','x-coin'),tile('Botín al tendero',f(r.lv),'oro por hora, sin pociones','x-chest'),tile('Kills por hora',f(r.kills),`${kv} por vuelta`,'x-kill'),tile('Esencias del Velo',`~${f(r.ess)}`,'por hora','x-ess'),tile('En el pueblo',`~${f(town)} min`,'por hora','p-village')].join('');
 $('#fpLife').textContent=`Vida de todos los mobs de una vuelta a nivel ${L}: ${f(hv)}.`;
 let h='',t=0;while(t<60-1e-9){const ru=Math.min(LAP,60-t);h+=`<i class="r" style="flex:${ru} 1 0"></i>`;t+=ru;const v=Math.min(c-LAP,60-t);if(v>0.01){h+=`<i class="v" style="flex:${v} 1 0"></i>`;t+=v}}
 $('#hour').innerHTML=h;$('#hour').setAttribute('aria-label',`Una hora: ${f(60/c,1)} vueltas de 10–11 min y ~${f(town)} min en el pueblo`);
 const opts=[['15','4 por hora'],['20','3 por hora'],['10.5','Sin esperar']];if(paceK==='otro')opts.push([String(c),`Una cada ${f(c,c%1?1:0)} min`]);
 const rows=opts.map(([cc,l])=>{const rr=rates(+cc),tw=Math.max(0,+cc-LAP)*60/+cc;return{n:l,h:`<span>${l}${(paceK==='otro'?cc===String(c):cc===paceK)?' <span class="pill good">tu ritmo</span>':''}</span>`,v:rr.xp,tw}});const mx=Math.max(...rows.map(x=>x.v))||1;
 $('#pCmp').innerHTML=rows.map(x=>`<div class="br cmp" data-tip="${x.n}: ${f(x.v)} XP por hora, ~${f(x.tw)} min en el pueblo"><span>${x.h}</span><span class="t"><i style="width:${Math.max(1,x.v/mx*100)}%"></i></span><span class="v">${f(x.v)} XP · ${f(x.tw)} min pueblo</span></div>`).join('')}
$('#pace').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b)setPace(b.dataset.c)});
$('#pZone').checked=ZB>1;$('#pZone').addEventListener('change',e=>{ZB=e.target.checked?1.1:1;sset('zone',e.target.checked?'1':'0');renderFP();renderVal()});
$('#rpStops').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)setStop(+b.dataset.i,!stopOn(+b.dataset.i))});
$('#plan').addEventListener('input',e=>{if(e.target.id==='pZone')return;if(e.target.id==='pMin'&&paceK==='otro')sset('min',e.target.value);renderFP()});
$('#fpPre').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const pr=b.dataset.p;STOPS.forEach((s,i)=>{$(`#rpStops [data-i="${i}"]`).setAttribute('aria-pressed',pr==='ruta');document.querySelectorAll(`#pMap [data-stop="${i}"],#pMap [data-of="${i}"]`).forEach(g=>g.classList.toggle('off',pr!=='ruta'));$(`#rSteps [data-step="${i}"]`)?.classList.toggle('off',pr!=='ruta')});fromStops();if(pr==='jefes')['nigro','sala'].forEach(k=>$(`#fpT .fpi[data-k="${k}"]`).value=1);renderFP()});
$('#pProd').innerHTML=`<thead><tr><th>Objeto</th><th class="n">Por vuelta</th><th class="n">Tendero</th><th class="n">Sugerido (2×)</th></tr></thead><tbody>${PROD.map(([n,q,p])=>`<tr><td>${il(n)}</td><td class="n">${f(q,q<1?2:1)}</td><td class="n">${p?p:'equipo'}</td><td class="n">${p?p*2:'—'}</td></tr>`).join('')}</tbody>`;

/* ---------- valor de una vuelta ---------- */
{const v=DATA.market.value;$('#vEss').value=v.ess;$('#vPel').value=v.pel;$('#vPla').value=v.pla;$('#vFra').value=v.fra}
function renderVal(){const ess=Object.entries(ROUTE_N).reduce((a,[k,n])=>a+n*(M[k].ev||0),0),gold=Object.entries(ROUTE_N).reduce((a,[k,n])=>a+n*oro(M[k]),0)*ZB,lv=Object.entries(ROUTE_N).reduce((a,[k,n])=>a+n*(LV[k]||0),0);
 const q=n=>(PROD.find(p=>p[0]===n)||[0,0])[1],pr=id=>Math.max(0,+$(id).value||0),pel=q('Pelaje Velado'),pla=q('Placa del Juramento'),fra=q('Fragmento de Maná Corrupto');
 const rest=Math.max(0,lv-pel*4-pla*5-fra*5);
 const rows=[['Esencias del Velo',`~${f(ess)} × ${f(pr('#vEss'))}`,ess*pr('#vEss'),'var(--s4)'],['Oro de los mobs',ZB>1?'con el bonus de zona':'media','',''],['Pelaje',`${f(pel,1)} × ${f(pr('#vPel'))}`,pel*pr('#vPel'),''],['Placa',`${f(pla,1)} × ${f(pr('#vPla'))}`,pla*pr('#vPla'),''],['Fragmento de maná',`${f(fra,1)} × ${f(pr('#vFra'))}`,fra*pr('#vFra'),''],['Resto del botín','al tendero',rest,'#4a5a52']];rows[1][2]=gold;
 const tot=rows.reduce((a,r)=>a+r[2],0),mx=Math.max(...rows.map(r=>r[2]))||1;
 $('#vBars').innerHTML=rows.map(([n,d,v,c])=>`<div class="br cmp" data-tip="${n}: ${f(v)} de oro por vuelta"><span><b>${n}</b> <small class="note">${d}</small></span><span class="t"><i style="width:${Math.max(1,v/mx*100)}%${c?';background:'+c:''}"></i></span><span class="v">${f(v)} · ${pc(v/tot)}</span></div>`).join('')+`<div class="br cmp tot"><span><b>Total por vuelta</b></span><span></span><span class="v"><b>≈ ${f(tot)}</b></span></div>`;
 $('#vNote').textContent=`${DATA.market.value.note} Sin las esencias, una vuelta vale ≈ ${f(tot-rows[0][2])}. El resto del botín va al precio del tendero (incluye el huevo de salamandra, que sale 1 de cada 20 vueltas).`}
['#vEss','#vPel','#vPla','#vFra'].forEach(q=>$(q).addEventListener('input',renderVal));

// ===== js/app/13-experiencia.js =====
// Cursedon · Bienvenida, salto al contenido y atajo de búsqueda.
/* ---------- bienvenida, salto y atajo de búsqueda ---------- */
if(sget('welcome')!=='0')$('#welcome').hidden=false;
$('#welcomeX').addEventListener('click',()=>{$('#welcome').hidden=true;sset('welcome','0')});
$('#welcome').addEventListener('click',e=>{if(e.target.closest('.wstep'))sset('welcome','0')});
$('#skip').addEventListener('click',e=>{e.preventDefault();const v=document.querySelector('.view:not([hidden])'),h=v&&v.querySelector('h1,h2');if(h){h.tabIndex=-1;h.focus()}});
addEventListener('keydown',e=>{if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(t.closest&&t.closest('input,textarea,select,[contenteditable]'))return;e.preventDefault();
 if(!$('#resumen').hidden){$('#gQ').focus();return}if(location.hash!=='#grimorio'){go('grimorio');setTimeout(()=>$('#gQ2').focus(),120)}else $('#gQ2').focus()});

// ===== js/app/14-mapa.js =====
// Cursedon · Mapa interactivo de la ruta.
/* ---------- MAPA ---------- */
(()=>{
 const R=[[1117,800],[1160,745],[1198,640],[1205,520],[1188,420],[1150,345],[1060,308],[930,306],[820,322],[765,255],[716,162],[704,279],[722,318],[820,343],[930,383],[983,398],[900,397],[800,361],[700,344],[560,338],[470,346],[405,395],[330,460],[191,502],[240,585],[304,650],[365,600],[427,555],[470,610],[505,700],[542,757],[620,815],[694,860],[718,780],[735,690],[800,645],[882,628],[900,690],[980,742],[1080,785],[1117,800]];
 const segs=[];for(let i=0;i<R.length-1;i++){const a=R[Math.max(0,i-1)],b=R[i],c=R[i+1],e=R[Math.min(R.length-1,i+2)];segs.push([b,[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6],[c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6],c])}
 const d=`M${R[0]}`+segs.map(([,p1,p2,p3])=>`C${p1.map(v=>v.toFixed(1))} ${p2.map(v=>v.toFixed(1))} ${p3}`).join('');
 const bz=(q,t)=>{const u=1-t;return[0,1].map(k=>u*u*u*q[0][k]+3*u*u*t*q[1][k]+3*u*t*t*q[2][k]+t*t*t*q[3][k])};
 const arrows=segs.filter((q,i)=>Math.hypot(q[3][0]-q[0][0],q[3][1]-q[0][1])>60).map(q=>{const p=bz(q,.5),p2=bz(q,.53),a=Math.atan2(p2[1]-p[1],p2[0]-p[0])*180/Math.PI;return`<path d="M-9 -8L9 0L-9 8z" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${a.toFixed(1)})"/>`}).join('');
 const river='M120 300C200 310 300 350 380 420S560 470 680 455 860 455 1000 480 1200 515 1324 535';
 let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;const pts=R.filter((p,i)=>i%1===0);
 const LBL=[[700,90,330,80],[380,250,330,60],[1000,410,180,70],[20,390,330,70],[200,690,220,70],[590,510,260,75],[1000,830,320,80],[440,530,120,40],[555,740,170,40],[705,845,150,40],[0,0,400,60]];
 const clear=(x,y)=>pts.every(p=>Math.hypot(p[0]-x,p[1]-y)>46)&&LBL.every(([lx,ly,lw,lh])=>!(x>lx-20&&x<lx+lw+20&&y>ly-20&&y<ly+lh+20))&&Math.abs(y-(x<1000?300+((x-120)/880)*180:480))>50;
 let trees='';for(let t=0,k=0;t<2500&&k<150;t++){const x=20+rnd()*1290,y=20+rnd()*890;if(!clear(x,y))continue;k++;const z=26+rnd()*14;trees+=`<use href="#p-forest" x="${(x-z/2).toFixed(0)}" y="${(y-z/2).toFixed(0)}" width="${z.toFixed(0)}" height="${z.toFixed(0)}" opacity="${(.16+rnd()*.18).toFixed(2)}"/>`}
 const cross=[[1030,372],[1052,384],[1072,368],[1044,352]].map(([x,y])=>`<path d="M${x} ${y-14}v22M${x-7} ${y-6}h14" opacity=".55"/>`).join('');
 const S=(i,x,y,lx,ly,anc,l1,l2)=>`<g class="mstop" data-stop="${i}" tabindex="0" role="button" aria-pressed="true" aria-label="Parada ${i+1}, ${STOPS[i].n}: toca para quitarla o ponerla" data-tip="${i+1}. ${STOPS[i].n}: ${f(t[i].xp)} XP · ${t[i].kills} kills · ${f(t[i].oro)} de oro. Toca para quitarla o ponerla"><circle cx="${x}" cy="${y}" r="44" fill="${SER[i]}" opacity=".16"/><circle cx="${x}" cy="${y}" r="31" fill="#1a1316" stroke="${SER[i]}" stroke-width="4"/><use href="#${STOPI['P'+(i+1)]}" x="${x-21}" y="${y-21}" width="42" height="42"/><circle cx="${x+27}" cy="${y-26}" r="14" fill="${SER[i]}" stroke="none"/><text x="${x+27}" y="${y-20.5}" text-anchor="middle" class="mn">${i+1}</text><text x="${lx}" y="${ly}" text-anchor="${anc}" class="ml">${l1}</text><text x="${lx}" y="${ly+24}" text-anchor="${anc}" class="ms">${l2}</text></g>`;
 const sub=(x,y,c,lx,ly,anc,l1,l2,of)=>`<g class="msub" data-of="${of}"><circle cx="${x}" cy="${y}" r="9" fill="${c}" stroke="#111513" stroke-width="3"/><text x="${lx}" y="${ly}" text-anchor="${anc}" class="mls">${l1}</text>${l2?`<text x="${lx}" y="${ly+21}" text-anchor="${anc}" class="ms">${l2}</text>`:''}</g>`;
 const t=STOPS.map(st);
 $('#pMap').innerHTML=`<svg viewBox="0 0 1324 928" role="img" aria-label="Mapa de la ruta: aldea, Nigromante en el Corazón del Velo, templarios del camino, capilla y cementerio, mazmorra de la salamandra, bosque con el claro de los lobos, árboles, lobos del cruce y jabalíes, campamento bandido y vuelta a la aldea"><defs><radialGradient id="mg" cx="55%" cy="45%" r="75%"><stop offset="0" stop-color="#1f2621"/><stop offset="1" stop-color="#0e1210"/></radialGradient><pattern id="md" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#fff" opacity=".035"/></pattern></defs>
 <style>.ml{font:700 25px Alegreya,Georgia,serif;fill:#ece6d8;paint-order:stroke;stroke:#0e1210;stroke-width:6px}.mls{font:700 20px Alegreya,Georgia,serif;fill:#ece6d8;paint-order:stroke;stroke:#0e1210;stroke-width:5px}.ms{font:18px Alegreya,Georgia,serif;fill:#b6bcb1;paint-order:stroke;stroke:#0e1210;stroke-width:5px}.mn{font:700 18px Alegreya,Georgia,serif;fill:#fff;stroke:none}.mp{font:italic 600 17px Alegreya,Georgia,serif;fill:#8f978c;paint-order:stroke;stroke:#0e1210;stroke-width:4px}</style>
 <rect width="1324" height="928" fill="url(#mg)"/><rect width="1324" height="928" fill="url(#md)"/>
 <path d="${river}" fill="none" stroke="#3b1f35" stroke-width="58" stroke-linecap="round"/><path d="${river}" fill="none" stroke="#5c2d50" stroke-width="30" stroke-linecap="round" opacity=".8"/><path d="M706 300C700 360 712 400 702 450" fill="none" stroke="#5c2d50" stroke-width="14" stroke-linecap="round"/>
 <g fill="none" stroke="#9fb3a6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" color="#9fb3a6" style="--ac:#4d6b5c">${trees}${cross}</g>
 <path d="${d}" fill="none" stroke="#2b332e" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
 <rect x="1183" y="500" width="46" height="40" rx="4" fill="#4a3a2c" transform="rotate(4 1206 520)"/><rect x="350" y="398" width="44" height="40" rx="4" fill="#4a3a2c" transform="rotate(-40 372 418)"/>
 <path d="${d}" fill="none" stroke="#ece6d8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
 <g fill="#e0525a" stroke="#0e1210" stroke-width="2">${arrows}</g>
 <text x="760" y="205" class="mp">Corazón del Velo</text><text x="1010" y="476" class="mp">Capilla del Velo</text><text x="356" y="694" class="mp">Claro de los lobos</text><text x="936" y="650" class="mp">Campamento de los Bandidos</text><text x="1150" y="790" class="mp">Aldea del Velo</text>
 <g fill="none" stroke="#efe9dc" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" color="#efe9dc">
 <g><circle cx="1117" cy="800" r="30" fill="#1a1316" stroke="#8a8f86" stroke-width="3"/><use href="#p-village" x="1098" y="781" width="38" height="38"/><text x="1117" y="862" text-anchor="middle" class="ml">Aldea: inicio y fin</text><text x="1117" y="886" text-anchor="middle" class="ms">mercado mientras reaparece el jefe</text></g>
 ${sub(983,398,SER[1],1010,428,'start','Capilla y cementerio','3 templarios + 3 árboles',1)}
 ${sub(427,555,SER[3],446,548,'start','3 árboles','',3)}${sub(542,757,SER[3],560,762,'start','3 lobos del cruce','',3)}${sub(694,860,SER[3],712,866,'start','4 jabalíes','',3)}
 ${S(0,716,162,760,118,'start','1 · Nigromante',`${f(t[0].xp)} XP · reaparece a los 15 min`)}
 ${S(1,704,279,650,276,'end','2 · Templarios del camino','2 templarios + 2 magos + 1 árbol junto al jefe')}
 ${S(2,191,502,30,418,'start','3 · Mazmorra','salamandra, 2 estatuas, 7 esqueletos')}
 ${S(3,304,650,215,712,'start','4 · Bosque','5 lobos del claro')}
 ${S(4,882,628,830,548,'middle','5 · Campamento bandido','10 bandidos + 2 árboles')}
 </g></svg>`})();

$('#pMap').addEventListener('click',e=>{const g=e.target.closest('[data-stop]');if(g)setStop(+g.dataset.stop,g.classList.contains('off'))});
$('#pMap').addEventListener('keydown',e=>{const g=e.target.closest('[data-stop]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();setStop(+g.dataset.stop,g.classList.contains('off'))}});

// ===== js/app/15-objetos.js =====
// Cursedon · Grimorio: catálogo de objetos.
/* ---------- OBJETOS ---------- */
const CATS=[['mat','Materiales'],['arma','Armas'],['armd','Armaduras'],['anillo','Anillos'],['mont','Monturas']];
let oCat='mat';
$('#oCat').innerHTML=[['todo','Todo'],...CATS].map(([k,l])=>`<button type="button" data-c="${k}" aria-pressed="${k===oCat}">${l}</button>`).join('');
const affT=a=>Object.keys(a).length?Object.entries(a).map(([k,v])=>`${AF[k]} ${v}`).join(', '):'—';
const catT=c=>!c?'—':c.t==='gen'?'Genérico':`Exclusivo${c.p?`, prioridad ${c.p}`:''}`;
function renderObj(){const q=norm($('#oQ').value);const hit=(...s)=>!q||s.some(x=>norm(String(x)).includes(q));let out='',cnt=0;
 const AB={F:'FUE',D:'DES',C:'CON',I:'INT',V:'Vida',M:'Maná'},ash=a=>Object.entries(a).map(([k,v])=>`${AB[k]} ${v>0?'+':'−'}${Math.abs(v)}`).join(' · ');
 const fxl=r=>{const P=pasOf(r);if(!P.name&&!P.fx)return'';return`<small class="fx${P.pend?' pend':''}"><span aria-hidden="true">✦</span> ${P.name?`<b>${P.name}</b>`:`<b>${P.lab}</b>`}${P.fx?`: ${P.fx}`:P.pend?' · efecto por confirmar':''}</small>`};
 const pcell=r=>{const P=pasOf(r);if(!P.name&&!P.fx)return'—';return`<div class="pcell">${P.name?`<b>${P.name}</b>`:`<b>${P.lab}</b>`}${P.fx?`<small>${P.fx}</small>`:P.pend?'<small class="note">Efecto por confirmar</small>':''}</div>`};
 const card=(n,sub,src,r)=>`<button type="button" class="icard" data-item="${norm(n)}">${itemIcon(n,null,'lg')}<span><b>${n}</b><small>${sub}</small>${r?fxl(r):''}<small class="src">${src}</small></span></button>`;
 const blk=(k,title,head,rows,cards)=>{if((oCat!=='todo'&&oCat!==k&&!q)||!rows.length)return;cnt+=rows.length;out+=`<div style="display:grid;gap:10px"><h3>${title} <span class="note">(${rows.length})</span></h3>${oView==='cards'?`<div class="igrid">${cards.join('')}</div>`:`<div class="scroll"><table class="wide"><thead><tr>${head}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`}</div>`};
 blk('mat','Materiales','<th>Material</th><th>Rareza</th><th class="n">Tendero</th><th class="n">Pila</th><th>Afinidades de forja</th><th>Catalizador</th><th>De dónde sale</th>',MATS.filter(m=>hit(m.n,m.src,pasTxt(m))).map(m=>`<tr><td>${il(m.n)}</td><td style="white-space:nowrap">${rdot(m.r)}</td><td class="n">${m.npc??'no se vende'}</td><td class="n">${m.st}</td><td>${affT(m.a)}</td><td>${catT(m.cat)}</td><td>${m.src}</td></tr>`),MATS.filter(m=>hit(m.n,m.src,pasTxt(m))).map(m=>card(m.n,`${RN[m.r]} · ${m.npc?'tendero '+m.npc:'de misión'}${m.cat?' · catalizador':''}`,m.src)));
 blk('arma','Armas','<th>Arma</th><th class="n">Daño</th><th class="n">Recarga</th><th class="n">Daño/s</th><th>Atributos</th><th>Pasiva y efecto</th><th class="n">Tendero (común / rara / épica / leg.)</th><th>De dónde sale</th>',W.filter(w=>hit(w.n,w.src,pasTxt(w))).map(w=>`<tr><td>${il(w.n)}</td><td class="n">${w.d}</td><td class="n">${f(w.cd,2).replace(/,?0+$/,'')} s</td><td class="n">${f(w.d/w.cd,1)}</td><td>${atxt(w.a)}</td><td>${pcell(w)}</td><td class="n">${npcEq(w.b)}</td><td>${w.src}</td></tr>`),W.filter(w=>hit(w.n,w.src,pasTxt(w))).map(w=>card(w.n,`Daño ${w.d} · ${f(w.cd,2).replace(/,?0+$/,'')} s${Object.keys(w.a).length?' · '+ash(w.a):''}`,w.src,w)));
 blk('armd','Armaduras','<th>Armadura</th><th>Atributos</th><th>Pasiva y efecto</th><th class="n">Tendero (común / rara / épica / leg.)</th><th>De dónde sale</th>',ARM.filter(a=>hit(a.n,a.src,pasTxt(a))).map(a=>`<tr><td>${il(a.n)}</td><td>${atxt(a.a)}</td><td>${pcell(a)}</td><td class="n">${npcEq(a.b)}</td><td>${a.src}</td></tr>`),ARM.filter(a=>hit(a.n,a.src,pasTxt(a))).map(a=>card(a.n,ash(a.a),a.src,a)));
 blk('anillo','Anillos','<th>Anillo</th><th>Atributos</th><th>Pasiva y efecto</th><th class="n">Tendero (común / rara / épica / leg.)</th><th>De dónde sale</th>',RING.filter(a=>hit(a.n,a.src,pasTxt(a))).map(a=>`<tr><td>${il(a.n)}</td><td>${atxt(a.a)}</td><td>${pcell(a)}</td><td class="n">${npcEq(a.b)}</td><td>${a.src}</td></tr>`),RING.filter(a=>hit(a.n,a.src,pasTxt(a))).map(a=>card(a.n,ash(a.a)||(a.p?'Sin atributos':'Sin atributos ni pasiva'),a.src,a)));
 blk('mont','Monturas','<th>Montura</th><th class="n">Tendero (común / rara / épica / leg.)</th><th>De dónde sale</th>',MOUNT.filter(a=>hit(a.n,a.src,pasTxt(a))).map(a=>`<tr><td>${il(a.n)}</td><td class="n">${npcEq(a.b)}</td><td>${a.src}</td></tr>`),MOUNT.filter(a=>hit(a.n,a.src,pasTxt(a))).map(a=>card(a.n,`Tendero ${a.b<0?-a.b+' fijo':'desde '+f(a.b)}`,a.src)));
 $('#oOut').innerHTML=out||'<p class="note">Nada coincide con la búsqueda.</p>'}
$('#oQ').addEventListener('input',renderObj);
let oView=(()=>{try{return localStorage.getItem('cur:oview')||'cards'}catch(e){return 'cards'}})();
const setView=v=>{oView=v==='tabla'?'tabla':'cards';try{localStorage.setItem('cur:oview',oView)}catch(e){}document.querySelectorAll('#oView button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===oView));renderObj()};
$('#oView').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)setView(b.dataset.v)});
document.querySelectorAll('#oView button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===oView));
$('#oCat').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;oCat=b.dataset.c;document.querySelectorAll('#oCat button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderObj()});

// ===== js/app/16-forja.js =====
// Cursedon · Forja: simulador, recetas, mejoras de armas y ganancias.
// La fórmula está en 02-datos-del-juego.js (forge, rarity). Comprobada el 29-12-2026 contra el cliente 0.6.0.
/* ---------- FORJA: herreros ---------- */
const SMI={valhen:'s-anvil',torven:'s-hammer',astral:'s-astral'};
const SMH={valhen:'Forja armas y armaduras sencillas por casi nada. Sus dos objetos ocultos se abren con el Núcleo de la Putrefacción.',torven:'Las armas y armaduras de la Arboleda. Tiene 3 objetos ocultos que se abren con su catalizador: Esencia del Nigromante, Fragmento del Corazón y Glándula del Manantial.',astral:'Báculos, arcos, lanzas y conjuntos mágicos. No tiene objetos ocultos: los catalizadores no sirven aquí.'};
$('#fSmiths').innerHTML=Object.entries(SM).map(([k,s])=>`<div class="card"><header style="display:flex;gap:14px;align-items:center"><span class="medal" style="--ac:${k==='astral'?'#8fb8ff':'#ff8a3d'}">${ic(SMI[k])}</span><div style="display:grid;gap:4px"><h3>${s.n}</h3><p>${s.note}</p></div></header><p class="note" style="margin:0">${SMH[k]||''}</p><div class="tiles">${tile('Cada forja',f(s.cost),'de oro','x-coin')}${tile('Puede salir',`${s.res.length+new Set(s.hid.map(h=>h.n).filter(n=>!s.res.some(r=>r.n===n))).size}`,'objetos distintos')}${s.up==='No mejora'?tile('Mejoras','—','no mejora armas'):tile('Mejoras',s.up,'de las armas')}</div></div>`).join('');
let fS='torven';
$('#fSmith').innerHTML=Object.entries(SM).map(([k,s])=>`<button type="button" data-k="${k}" aria-pressed="${k===fS}">${s.n} · ${f(s.cost)}</button>`).join('');
const FM=MATS.filter(m=>Object.keys(m.a).length).sort((a,b)=>a.n.localeCompare(b.n,'es'));
const affTxt=a=>Object.entries(a).sort((x,y)=>y[1]-x[1]).map(([k,v])=>`${AF[k]} ${v}`).join(', ');
const opt=`<option value="">— Material —</option>`+FM.map(m=>`<option value="${norm(m.n)}">${m.n} (${RN[m.r].toLowerCase()}${m.cat?', catalizador':''})</option>`).join('');
$('#fSlots').innerHTML=[0,1,2].map(i=>`<div class="ctl"><label class="fld" style="flex:1 1 260px">Material ${i+1}<select id="fm${i}">${opt}</select></label><label class="fld">Cantidad<input type="number" id="fq${i}" min="0" max="9999" value="0" inputmode="numeric"></label><span class="note fma" id="fa${i}"></span></div>`).join('');
function setTable(sk,items){fS=sk;document.querySelectorAll('#fSmith button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===sk));[0,1,2].forEach(i=>{const it=items[i];$('#fm'+i).value=it?norm(it.m.n):'';$('#fq'+i).value=it?it.q:0});renderForge()}
const fSlots=()=>[0,1,2].map(i=>({m:MAT[$('#fm'+i).value],q:Math.max(0,Math.floor(+$('#fq'+i).value||0))}));
// Por qué sale o no sale cada resultado del herrero (las mismas reglas que forge()).
function fWhy(sk,r){const s=SM[sk],out=[];const hasCat=r.ws.some(([m])=>m.cat);
 const cats=r.ws.filter(([m])=>m.cat).map(([m])=>m),mp=cats.length?Math.max(...cats.map(m=>m.cat.p)):0,act=cats.filter(m=>m.cat.p===mp);
 const got=new Map(r.res.map(x=>[x.n,x.p]));
 s.res.forEach(x=>{if(got.has(x.n)&&!hasCat)return;let why;
  if(hasCat)why='con un catalizador en la mesa solo salen objetos ocultos';
  else if(r.mass<x.min)why=`pide masa ${f(x.min)} como mínimo`;
  else{const mx=Math.max(...Object.values(x.a)),miss=Object.entries(x.a).filter(([k,v])=>v>=mx/2&&!(r.mix[k]>0)).map(([k])=>AF[k]);why=miss.length?`le falta ${miss.join(' y ')} en la mezcla`:'no suma con esta mezcla'}
  out.push({n:x.n,why})});
 s.hid.forEach(h=>{if(got.has(h.n)&&hasCat)return;const by=h.by?MATS.find(m=>m.cat&&m.cat.k===h.by):null;let why;
  const opens=act.some(m=>m.cat.t==='gen'?h.by===null:h.by===m.cat.k);
  // las armaduras que también salen sin catalizador (Bendición del Corazón) ya están en la lista normal
  if(!opens&&s.res.some(x=>x.n===h.n))return;
  if(!hasCat)why=`oculto: pide ${by?by.n:'un catalizador genérico (Núcleo de la Putrefacción)'}`;
  else if(!opens)why=cats.length>act.length&&cats.some(m=>m.cat.t==='gen'?h.by===null:h.by===m.cat.k)?'su catalizador queda tapado por otro de más prioridad':`oculto: pide ${by?by.n:'el Núcleo de la Putrefacción'}`;
  else why='lo abre tu catalizador, pero otro oculto puntúa más';
  if(!out.some(o=>o.n===h.n))out.push({n:h.n,why})});
 return out}
// Cuánto de cada material hace falta para llegar a una masa dada (si se sube solo ese).
const qFor=(m,wNeed)=>Math.ceil((wNeed/RW[m.r])**(1/.6)-1e-9);
function renderForge(){const slots=fSlots();
 [0,1,2].forEach(i=>{const m=slots[i].m;$('#fa'+i).innerHTML=m?`${affTxt(m.a)}${m.cat?` · <b>catalizador</b> (${m.cat.t==='gen'?'genérico':'de '+CATOPEN[m.cat.k]}, prioridad ${m.cat.p})`:''}`:''});
 const names=slots.filter(s=>s.m&&s.q>0).map(s=>s.m.n);const dup=names.length!==new Set(names).size;
 // masa con la que ya sale la mejor rareza posible: 25 da legendaria segura; en Valhen, 16 da su tope (épica 80%)
 const r=forge(fS,slots),s=SM[fS],top=s.max,ideal=top==='l'?25:IDEAL[top][0];
 const gl=fGoal&&fGoal.sk===fS?fGoal:null,gp=gl?r.res.filter(x=>x.n===gl.n).reduce((a,x)=>a+x.p,0):0,grr=gl&&r.rar?r.rar[top]:0;
 let h=`<div class="tiles">${gl?`<div class="tile fgt">${itemIcon(gl.n,top)}<span>${gl.n} ${RN[top].toLowerCase()}</span><b>${pc(gp*grr,1)}</b><small>${pc(gp,1)} el objeto × ${pc(grr)} ${RN[top].toLowerCase()}</small></div>`:''}${tile('Masa',f(r.mass,2),r.mass>=ideal-1e-9?`${f(ideal)} o más: ${top==='l'?'legendaria segura':'el tope de Valhen'}`:`decide la rareza · con ${f(ideal)} ${top==='l'?'sale legendaria siempre':'llega al tope de Valhen'}`)}${tile('Costo',f(s.cost),'de oro, más los materiales')}</div>`;
 if(dup)h+=`<p><span class="pill warn">Atención</span> Hay un material repetido: en el juego son como mucho 3 materiales distintos.</p>`;
 if(r.ws.length)h+=`<div class="chips">${r.ws.map(([m,q,w])=>`<span class="chip2">${il(m.n)} <span>${q} · peso ${f(w,2)}</span></span>`).join('')}</div><p class="note">Mezcla: ${Object.entries(r.mix).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${AF[k]} ${f(v,1)}`).join(', ')||'—'}.</p>`;
 // catalizadores: cuáles cuentan
 const cats=r.ws.filter(([m])=>m.cat).map(([m])=>m);
 if(cats.length>1){const mp=Math.max(...cats.map(m=>m.cat.p)),ign=cats.filter(m=>m.cat.p<mp);if(ign.length)h+=`<p class="note"><span class="pill info">Catalizadores</span> ${ign.map(m=>m.n).join(' y ')} no cuenta${ign.length>1?'n':''}: con varios en la mesa solo valen los de mayor prioridad (${cats.filter(m=>m.cat.p===mp).map(m=>m.n).join(', ')}). Igual suman masa.</p>`}
 if(r.res.length){h+=`<div style="display:grid;gap:8px"><b>Qué sale</b><div class="bars" id="fRes"></div></div><div style="display:grid;gap:6px"><b>Rareza</b><div class="seg" id="fRar" role="img"></div><div class="legend" id="fRarLeg"></div></div>`;
  // ayuda de masa: cuánto subir un material para llegar al tope de rareza
  if(r.mass<ideal-1e-9){const need=ideal-r.mass;const tips=r.ws.map(([m,q,w])=>{const nq=qFor(m,w+need);return`${nq} ${m.n}`});
   h+=`<p class="note">${top==='l'?'Con masa 25 o más sale legendaria siempre':'Con masa 16 Valhen da su mejor rareza (épica 80%)'}: te faltan ${f(need,2)}. Por ejemplo, sube a ${tips.join(' o a ')}. Ojo: cambiar las cantidades también cambia la mezcla.</p>`}}
 if(r.note)h+=`<p class="note">${r.note}</p>`;
 if(r.ws.length){const why=fWhy(fS,r);if(why.length)h+=`<details class="more"><summary>Por qué no salen los demás (${why.length})</summary><div class="mb"><ul class="clean">${why.map(x=>`<li>${il(x.n)} <span class="note">${x.why}</span></li>`).join('')}</ul></div></details>`}
 $('#fOut').innerHTML=h;
 if(r.res.length){bars($('#fRes'),r.res.map(x=>({n:x.n,h:il(x.n)+(gl&&x.n===gl.n?' <span class="pill good">tu objetivo</span>':''),v:x.p})),1,v=>pc(v,1));const el=$('#fRar');watch(el);seg(el,$('#fRarLeg'),RK.filter(k=>r.rar[k]>0).map(k=>({n:RN[k],v:r.rar[k],c:RC[k]})),(v,t)=>pc(v/t,1))}}
$('#fSmith').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;if(fGoal&&fGoal.sk!==b.dataset.k){$('#fGoal').value='';fGoal=null;$('#fGoalR').innerHTML='';$('#fGoalN').innerHTML=''}setTable(b.dataset.k,fSlots().filter(x=>x.m))});
/* ---------- ¿Qué quieres forjar? ---------- */
const GOALS=[];Object.entries(SM).forEach(([sk,s])=>[...s.res,...s.hid].forEach(r=>{if(!GOALS.some(g=>g.n===r.n&&g.sk===sk))GOALS.push({n:r.n,sk,r,hid:!s.res.some(x=>x.n===r.n)})}));
$('#fGoal').innerHTML='<option value="">— Elige un objeto (o arma la mesa a mano) —</option>'+Object.entries(SM).map(([sk,s])=>`<optgroup label="${s.n} · ${f(s.cost)} de oro">${GOALS.map((g,i)=>g.sk===sk?`<option value="${i}">${g.n}${g.hid?' (oculto)':''}</option>`:'').join('')}</optgroup>`).join('');
let fGoal=null;
const goalRecs=g=>{const R=REC.find(R=>R[0]===g.n&&R[1]===g.sk);return R?[[2,'Con la ruta'],[4,'Más barata'],[5,'Solo para usarla']].filter(([c])=>R[c]).map(([c,l])=>({l,txt:R[c],c})):[]};
function goalInfo(g){const s=SM[g.sk],mx=Math.max(...Object.values(g.r.a)),req=Object.entries(g.r.a).filter(([,v])=>v>=mx/2).map(([k])=>AF[k]);
 const cat=g.hid?MATS.find(m=>m.cat&&(g.r.by===null?m.cat.t==='gen':m.cat.k===g.r.by)):null;
 return`${il(g.n,s.max,true)} · ${s.n}, ${f(s.cost)} de oro. Afinidades: <b>${affTxt(g.r.a)}</b>${g.hid?'':` (obligatorias: ${req.join(' y ')})`}.${g.hid?` Es oculto: con ${cat?`1 <b>${cat.n}</b>`:'su catalizador'} en la mesa sale al 100%; lo demás solo suma masa.`:''}`}
function setGoal(v){fGoal=v===''?null:GOALS[+v];if(!fGoal){$('#fGoalR').innerHTML='';$('#fGoalN').innerHTML='';renderForge();return}
 const recs=goalRecs(fGoal);
 $('#fGoalR').innerHTML=recs.map((x,j)=>`<button type="button" data-gr="${j}" aria-pressed="${j===0}">${x.l}</button>`).join('')+`<button type="button" data-gr="ft" aria-pressed="false">Con lo que tengo</button>`;
 $('#fGoalN').innerHTML=goalInfo(fGoal);
 if(recs.length)setTable(fGoal.sk,parseRec(recs[0].txt));else setTable(fGoal.sk,[])}
// marca el objetivo sin cambiar la mesa (al pulsar «Probar» en una receta)
function goalSync(n,sk){const i=GOALS.findIndex(g=>g.n===n&&g.sk===sk);if(i<0)return;fGoal=GOALS[i];$('#fGoal').value=String(i);const recs=goalRecs(fGoal);
 $('#fGoalR').innerHTML=recs.map((x,j)=>`<button type="button" data-gr="${j}" aria-pressed="false">${x.l}</button>`).join('')+`<button type="button" data-gr="ft" aria-pressed="false">Con lo que tengo</button>`;$('#fGoalN').innerHTML=goalInfo(fGoal);renderForge()}
$('#fGoal').addEventListener('change',e=>setGoal(e.target.value));
$('#fGoalR').addEventListener('click',e=>{const b=e.target.closest('[data-gr]');if(!b||!fGoal)return;document.querySelectorAll('#fGoalR button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 if(b.dataset.gr!=='ft'){setTable(fGoal.sk,parseRec(goalRecs(fGoal)[+b.dataset.gr].txt));return}
 const inv={...ftInv};if(!Object.keys(inv).length){$('#fGoalN').innerHTML=goalInfo(fGoal)+` <br><span class="pill warn">Falta tu bolsa</span> Pon cuántos tienes de cada material en <a href="#forja" data-to="fTengo">Forja con lo que tengo</a> y vuelve a tocar el botón.`;return}
 const t=FT_T.find(x=>x.n===fGoal.n&&x.sk===fGoal.sk),best=t?ftSearch(t,inv,$('#ftUp').value):null;
 if(best&&best.sl){setTable(fGoal.sk,best.sl);$('#fGoalN').innerHTML=goalInfo(fGoal)+` <br><span class="pill good">Con tu bolsa</span> La mejor mezcla con lo que tienes da el objeto ${pc(best.p,1)} y ${RN[SM[fGoal.sk].max].toLowerCase()} ${pc(best.rr)}.`}
 else $('#fGoalN').innerHTML=goalInfo(fGoal)+` <br><span class="pill crit">Con tu bolsa no</span> ${best&&best.why?best.why:'No puede salir con lo que tienes'}.`});
$('#fSlots').addEventListener('input',renderForge);
$('#fClear').addEventListener('click',()=>setTable(fS,[]));
/* ---------- la rareza según la masa ---------- */
const masses=[4,8,10,12,14,16,18,20,22,24,25];
function renderMass(){const sk=$('#fMassS')?.value||'l';
 $('#fMass').innerHTML=masses.filter(m=>sk==='l'||m<=16).map(m=>`<div style="display:grid;grid-template-columns:5.5em minmax(0,1fr);gap:10px;align-items:center;font-size:14px"><span>Masa ${m}${(sk==='l'&&m===25)||(sk==='e'&&m===16)?'+':''}</span><div class="seg" role="img"></div></div>`).join('');
 const ms=masses.filter(m=>sk==='l'||m<=16);
 $('#fMass').querySelectorAll('.seg').forEach((el,i)=>{watch(el);const r=rarity(ms[i],sk);seg(el,null,RK.filter(k=>r[k]>0).map(k=>({n:RN[k],v:r[k],c:RC[k]})),(v,t)=>pc(v/t))})}
$('#fMassLeg').innerHTML=RK.map(k=>`<span>${rdot(k)}</span>`).join('');
$('#fMassS').addEventListener('change',renderMass);renderMass();
/* ---------- recetas ---------- */
const prodOf=n=>{const p=PROD.find(x=>norm(x[0])===norm(n));return p?p[1]:0};
// Vueltas de la ruta de 5 paradas que hacen falta para juntar la receta (el material más lento manda).
function recLaps(txt){let mx=0,miss=false;for(const x of parseRec(txt)){const p=prodOf(x.m.n);if(!p){miss=true;continue}mx=Math.max(mx,x.q/p)}return mx?{v:mx,miss}:null}
const topNpc=R=>{const it=findItem(R[0]),b=it.r.b,top=SM[R[1]].max;return b<0?-b:rh(b*MUL[RK.indexOf(top)])};
const recCell=(R,txt,col)=>{if(!txt)return'—';const items=parseRec(txt),r=forge(R[1],items);const p=r.res.filter(x=>x.n===R[0]).reduce((a,x)=>a+x.p,0);const top=SM[R[1]].max;const rr=r.rar?r.rar[top]:0;const lp=recLaps(txt);
 return`${txt}<br><span class="note">${pc(p,1)} el objeto${col==='usar'?'':` · ${RN[top].toLowerCase()} ${pc(rr)}`}${lp&&col!==4?` · ${f(lp.v,1)} vueltas${lp.miss?' + lo que no da la ruta':''}`:''}</span> <button class="btn sm" type="button" data-rec="${REC.indexOf(R)}" data-col="${col}">Probar</button>`};
$('#fRecN').textContent=REC.length;
$('#fRec').innerHTML=`<thead><tr><th>Objeto</th><th>Herrero</th><th>Con la ruta</th><th>Más barata</th><th>Solo para usarla</th><th class="n">Al tendero</th></tr></thead><tbody>${REC.map(R=>`<tr><td>${il(R[0],SM[R[1]].max,true)}</td><td>${SM[R[1]].n}</td><td>${recCell(R,R[2],2)}</td><td>${recCell(R,R[4],4)}</td><td>${recCell(R,R[5],'usar')}</td><td class="n">${f(topNpc(R))}${findItem(R[0]).r.b<0?' fijo':` <small class="note">${RN[SM[R[1]].max].toLowerCase()}</small>`}</td></tr>`).join('')}</tbody>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-rec]');if(!b)return;const R=REC[+b.dataset.rec];const col=b.dataset.col==='usar'?5:+b.dataset.col;if($('#dlg').open)$('#dlg').close();setTable(R[1],parseRec(R[col]));goalSync(R[0],R[1]);go('forja','sim')});
/* ---------- mejoras de armas ---------- */
const UPS={valhen:SM.valhen.ups||[],torven:SM.torven.ups||[]};
// daño de un arma: redondeo(daño base × rareza) + lo que suman las mejoras (la rareza no multiplica la mejora)
const FRM={c:1,r:1.1,e:1.25,l:1.4},FUPG=[0];UPS.torven.forEach(x=>FUPG.push(FUPG[FUPG.length-1]+x[2]));
$('#upT').innerHTML=`<thead><tr><th>Nivel</th><th class="n">Daño</th><th class="n">Oro</th><th>Valhen</th><th>Torven</th></tr></thead><tbody>${UPS.torven.map(([l,g,d,req])=>{const v=UPS.valhen.find(x=>x[0]===l);const t=q=>q.map(([n,c])=>`${f(c)} ${n}`).join(' + ');return`<tr><td>+${l}</td><td class="n">+${d}</td><td class="n">${f(g)}</td><td>${v?t(v[3]):'—'}</td><td>${t(req)}</td></tr>`}).join('')}${(()=>{const tot={};UPS.torven.forEach(([, , ,req])=>req.forEach(([n,c])=>tot[n]=(tot[n]||0)+c));return`<tr><td><b>Total a +6</b></td><td class="n"><b>+${UPS.torven.reduce((a,x)=>a+x[2],0)}</b></td><td class="n"><b>${f(UPS.torven.reduce((a,x)=>a+x[1],0))}</b></td><td></td><td>${Object.entries(tot).map(([n,c])=>`${f(c)} ${n}`).join(', ')}</td></tr>`})()}</tbody>`;
const UW=W.filter(w=>w.b!=null&&w.d>0).sort((a,b)=>a.n.localeCompare(b.n,'es'));
$('#upW').innerHTML=`<option value="">— Cualquier arma —</option>`+UW.map(w=>`<option value="${norm(w.n)}">${w.n} (${w.d})</option>`).join('');
{const s=sget('upSet');if(s)try{const o=JSON.parse(s);['upA','upB','upW','upR'].forEach(k=>{if(o[k]!=null&&$('#'+k))$('#'+k).value=o[k]});$('#upV').checked=o.upV!==false}catch(e){}}
function renderUp(){const a=+$('#upA').value,b=+$('#upB').value,useV=$('#upV').checked;sset('upSet',JSON.stringify({upA:a,upB:b,upW:$('#upW').value,upR:$('#upR').value,upV:useV}));
 if(b<=a){$('#upOut').innerHTML=`<p class="note">Elige un nivel meta mayor que el actual.</p>`;return}
 let gold=0,dmg=0;const mats={},who=[];
 for(let l=a+1;l<=b;l++){const v=useV&&l<=3?UPS.valhen.find(x=>x[0]===l):null,st=v||UPS.torven.find(x=>x[0]===l);gold+=st[1];dmg+=st[2];st[3].forEach(([n,c])=>mats[n]=(mats[n]||0)+c);who.push(v?'V':'T')}
 const w=UW.find(x=>norm(x.n)===$('#upW').value),rk=$('#upR').value;
 const base=w?rh(w.d*FRM[rk]):null,now=w?base+FUPG[a]:null,fut=w?base+FUPG[b]:null;
 const matVal=Object.entries(mats).reduce((s,[n,c])=>s+c*((MAT[norm(n)]||{}).npc||0),0);
 const nv=who.filter(x=>x==='V').length;
 $('#upOut').innerHTML=`<div class="tiles">${tile('Oro',f(gold),`de +${a} a +${b}`,'x-coin')}${tile('Daño extra','+'+f(dmg),'fijo: la rareza no lo multiplica','w-sword')}${w?tile('Tu arma',`${f(now)} → ${f(fut)}`,`${w.n} ${RN[rk].toLowerCase()}: daño base ${f(base)}`,'s-hammer'):''}${tile('Material al tendero',f(matVal),'lo que dejarías de cobrar vendiéndolo','x-bag')}</div>
 <p><b>Material:</b> ${Object.entries(mats).map(([n,c])=>`${il(n)} <b>${f(c)}</b>`).join(' · ')}</p>
 <p class="note">${nv?`De +${a+1} a +${Math.min(3,b)} con Valhen (Piel, Trozos de armadura y Piedras arcanas)${b>3?`; de +${Math.max(4,a+1)} a +${b} con Torven`:''}. `:'Todo con Torven. '}Las mejoras siempre salen bien y el costo es el mismo para cualquier arma y rareza.</p>`}
['#upA','#upB','#upW','#upR','#upV'].forEach(s=>$(s).addEventListener('change',renderUp));renderUp();
/* ---------- ¿Forjar para vender? ---------- */
const PV=[];REC.forEach((R,i)=>[[2,'con la ruta'],[4,'más barata'],[5,'solo para usarla']].forEach(([c,l])=>{if(R[c])PV.push({i,c,l})}));
$('#prR').innerHTML=PV.map((v,j)=>`<option value="${j}">${REC[v.i][0]} · ${v.l}</option>`).join('');
const PRM={};
function setProfit(){const v=PV[+$('#prR').value],R=REC[v.i],items=parseRec(R[v.c]);
 $('#prMats').innerHTML=items.map(x=>`<label class="fld"><span class="nm">${itemIcon(x.m.n)}${x.q} × ${x.m.n}: precio de cada uno</span><input type="number" min="0" data-pm="${norm(x.m.n)}" value="${PRM[norm(x.m.n)]??(x.m.npc||0)}"></label>`).join('');
 $('#prV').value=topNpc(R)*2;renderProfit()}
function renderProfit(){const v=PV[+$('#prR').value],R=REC[v.i],items=parseRec(R[v.c]);let mc=0;
 items.forEach(x=>{const el=document.querySelector(`[data-pm="${norm(x.m.n)}"]`);const pr=Math.max(0,+el?.value||0);PRM[norm(x.m.n)]=pr;mc+=pr*x.q});
 const r=forge(R[1],items),pp=r.res.filter(x=>x.n===R[0]).reduce((a,x)=>a+x.p,0),top=SM[R[1]].max,rr=r.rar?r.rar[top]:0;
 const cost=SM[R[1]].cost+mc,per=pp?cost/pp:NaN,sell=Math.max(0,+$('#prV').value||0),npcv=topNpc(R),g=sell-per,gn=npcv-per,be=pp?per:NaN;
 $('#prOut').innerHTML=[tile('Costo de una forja',f(cost),`${f(SM[R[1]].cost)} de forja + ${f(mc)} de material`,'s-anvil'),tile('Sale el objeto',pc(pp,1),`${RN[top].toLowerCase()} ${pc(rr)}`,'x-xp'),tile('Costo por objeto',f(per),pp<1?'contando las forjas que fallan':'sale siempre','x-coin'),tile('Para no perder',f(be),'véndelo a esto o más','x-scale'),tile(`Vendiéndolo a ${f(sell)}`,(g>=0?'+':'')+f(g),g>=0?'de ganancia por objeto':'pierdes oro','x-scale'),tile(`Al tendero (${f(npcv)})`,(gn>=0?'+':'')+f(gn),gn>=0?'de ganancia':'pierdes oro','x-bag')].join('')}
$('#prR').addEventListener('change',setProfit);$('#profit').addEventListener('input',e=>{if(e.target.id!=='prR')renderProfit()});

// ===== js/app/18-build.js =====
// Cursedon · Build: estilos, puntos, ficha, comparadores, pociones y compartir.
/* ---------- BUILD (fórmulas 0.5.9; desde la 0.6.0 la rareza sube los atributos del equipo) ---------- */
const RM={c:1,r:1.1,e:1.25,l:1.4},UPG=[0,3,7,12,18,25,33];
const RA=RING.filter(r=>Object.keys(r.a).length);
const ROUTE_MOBS=['nigro','sala','templ','tmago','estatua','arbol','guerr','esq','asesino','magov','jabali','lobo'];
const WT={'w-sword':'Espada','w-axe':'Hacha','w-mace':'Maza','w-spear':'Lanza','w-halberd':'Alabarda','w-dagger':'Daga','w-bow':'Arco','w-staff':'Báculo','w-gaunt':'Guanteletes','w-blades':'Armas dobles'};
const DEXW=w=>['w-dagger','w-bow','w-gaunt'].includes(wg(w.n));
const GPS=w=>{if(w.n.startsWith('Último Beso'))return[1.2,1.725];if(w.n==='Hacha del Heraldo')return[2.5,1.725];const g=wg(w.n);return['w-sword','w-axe','w-mace'].includes(g)?[1.8,1.375]:['w-spear','w-halberd'].includes(g)?[1.05,1.375]:g==='w-dagger'?[2.5,1.375]:null};
const POT=[['Poción básica','enano o mercader',25],['Poción del cuervo','Kaira',27],['Poción mayor','Maika',29]];
const MAIKA=[[1,.10],[1.25,.18],[1.5,.26]];
const STY={
 guer:{n:'Guerrero',d:'Espadas, hachas, mazas y lanzas. Pega con Fuerza.',ic:'w-sword',ac:'#e0525a',types:['w-sword','w-axe','w-mace','w-spear','w-halberd','w-blades'],w:'Cosecha del Corazón Marchito',a:'Armadura del Custodio',tip:'Destreza hasta 38 contando el equipo (46 con el Último Beso de Hyoika o el Hacha del Heraldo), para la velocidad; el resto, entre Fuerza y Constitución. Pasado ese tope, la Destreza solo da crítico.'},
 ases:{n:'Asesino',d:'Dagas. La Destreza da daño, velocidad y crítico.',ic:'w-dagger',ac:'#d6a640',types:['w-dagger'],w:'Daga del Velo Sombrío',a:'Armadura del Explorador Velado',tip:'Con dagas cuenta lo que sea mayor: Fuerza × 0,4 o Destreza × 0,3, no la suma. Lo ofensivo, todo a Destreza: además da velocidad, crítico y una rodada de 2 s.'},
 puno:{n:'Púgil',d:'Guanteletes. Destreza para pegar, Inteligencia para la embestida.',ic:'w-gaunt',ac:'#5fc8c0',types:['w-gaunt'],w:'Guanteletes Eléctricos',a:'Armadura del Corazón Marchito',tip:'El combo va a ritmo fijo: la Destreza no lo acelera, pero da daño (0,3 por punto) y crítico. La embestida pega 9 veces tu golpe y cuesta 30 de maná: con más Inteligencia la usas más seguido. Fuerza al mínimo.'},
 arq:{n:'Arquero',d:'Arcos. La Destreza da daño y crítico.',ic:'w-bow',ac:'#62d18a',types:['w-bow'],w:'Arco de Sangre',a:'Armadura del Explorador Velado',tip:'Como con las dagas, cuenta lo que sea mayor: Fuerza × 0,4 o Destreza × 0,3. Con 100 de Destreza llegas al 30% de crítico.'},
 mago:{n:'Mago',d:'Báculos. Pega con Inteligencia.',ic:'w-staff',ac:'#c9b8ff',types:['w-staff'],w:'Báculo de Sangre',a:'Conjunto de la Aurora Velada',tip:'Desde la 0.5.9 los báculos pegan ×1,35 y suben más con la Inteligencia (con 60, 2,7 veces su daño). La Fuerza no sirve; la Destreza solo da crítico.'}};
const ATR=[['F','Fuerza','w-sword','#e0525a'],['D','Destreza','w-dagger','#d6a640'],['C','Constitución','a-chest','#5fc8c0'],['I','Inteligencia','w-staff','#c9b8ff']];
function stats(o){const eq=k=>(o.w.a[k]||0)+rstat(o.a?.a[k]||0,o.ar)+rstat(o.g?.a[k]||0,o.gr);
 const F=5+o.pF+eq('F'),D=15+o.pD+eq('D'),C=5+o.pC+eq('C'),I=5+o.pI+eq('I');const base=rh(o.w.d*RM[o.rar]);
 const dmg=o.w.staff?rh((base+UPG[o.up])*1.35*(1+I/60))+5:base+UPG[o.up]+rh(Math.max(.4*F,DEXW(o.w)?.3*D:0))+5;
 const crit=Math.min(.003*D,.3),cd=Math.max(rh(dmg*1.5),dmg+1),avg=dmg+(cd-dmg)*crit;
 const hy=o.w.n.startsWith('Último Beso')||o.w.n==='Hacha del Heraldo',spd=hy?Math.min(1+1.6*D/100,1.725):Math.min(1+D/100,1.375);
 const gnt=wg(o.w.n)==='w-gaunt',gT=1.5+30/(5+.3*I),gp=GPS(o.w),gs=gnt?(9+3.01*Math.max(0,gT-1.41))/gT:gp?gp[0]*spd/gp[1]:null;const life=85+3*C+eq('V'),red=C/(C+50);
 return{F,D,C,I,dmg,cd,crit,avg,spd,hy,gnt,gs,dps:gs?avg*gs:null,life,red,ehp:life/(1-red),mana:100+5*I+(eq('M')||0),regen:5+.3*I,spell:Math.min(.004*I,.3),drinkV:Math.min(.0045*C,.5),drinkM:Math.min(.0045*I,.5)}}
const BS={L:49,F:61,D:23,C:60,I:0,w:W.findIndex(w=>w.n==='Cosecha del Corazón Marchito'),r:'l',u:0,a:ARM.findIndex(a=>a.n==='Armadura del Custodio'),g:-1,ar:'l',gr:'l',prio:'eq',mk:0,mine:true};
(()=>{const m={bL:'L',bF:'F',bD:'D',bC:'C',bI:'I',bW:'w',bA:'a',bG:'g'};for(const[k,v]of Object.entries(m)){const x=sget('b:'+k);if(x!=null&&x!==''&&!isNaN(+x))BS[v]=Math.round(+x)}
 const r=sget('b:bR');if(r&&RM[r])BS.r=r;const ar=sget('b:bAR');if(ar&&RM[ar])BS.ar=ar;const gr=sget('b:bGR');if(gr&&RM[gr])BS.gr=gr;const u=sget('b:bU');if(u!=null&&UPG[+u]!=null)BS.u=+u;const p=sget('b:prio');if(['dmg','eq','tank'].includes(p))BS.prio=p;
 const mk=sget('b:maika');if(['0','1','2'].includes(mk))BS.mk=+mk;if(sget('b:mine')==='0')BS.mine=false;
 if(!W[BS.w])BS.w=0;if(!(BS.a>=-1&&BS.a<ARM.length))BS.a=-1;if(!(BS.g>=-1&&BS.g<RA.length))BS.g=-1;BS.L=Math.min(80,Math.max(1,BS.L));['F','D','C','I'].forEach(k=>BS[k]=Math.max(0,BS[k]))})();
function bsave(){[['bL','L'],['bF','F'],['bD','D'],['bC','C'],['bI','I'],['bW','w'],['bA','a'],['bG','g'],['bR','r'],['bU','u'],['bAR','ar'],['bGR','gr']].forEach(([k,v])=>sset('b:'+k,BS[v]));sset('b:prio',BS.prio);sset('b:maika',BS.mk);sset('b:mine',BS.mine?'1':'0')}
const bo=(x={})=>({pF:BS.F,pD:BS.D,pC:BS.C,pI:BS.I,w:W[BS.w],a:ARM[BS.a]||null,g:RA[BS.g]||null,rar:BS.r,ar:BS.ar,gr:BS.gr,up:BS.u,...x});
const styOf=w=>{const g=wg(w.n);return Object.keys(STY).find(k=>STY[k].types.includes(g))||'guer'};
const metric=S=>S.dps??S.avg;
function bestSplit(){const P=3*(BS.L-1),pC=Math.round(P*{dmg:.25,eq:.4,tank:.6}[BS.prio]),R=P-pC,w=W[BS.w],mage=w.staff,gnt=wg(w.n)==='w-gaunt';let best=null;
 const tryx=x=>{const v=metric(stats(bo(x)));if(!best||v>best.v+1e-9)best={v,x}};
 if(gnt){for(let i=0;i<=R;i++)for(let d=0;d<=R-i;d++)tryx({pF:R-i-d,pD:d,pC,pI:i})}else for(let d=0;d<=R;d++)tryx({pF:mage?0:R-d,pD:d,pC,pI:mage?R-d:0});
 BS.F=best.x.pF;BS.D=best.x.pD;BS.C=best.x.pC;BS.I=best.x.pI}
let LASTB=null,wSort='dmg';
const ATS=a=>Object.entries(a).map(([k,v])=>`${{C:'CON',F:'FUE',D:'DES',I:'INT',V:'Vida',M:'Maná'}[k]||k} ${v>0?'+':'−'}${Math.abs(v)}`).join(', ')||'—';
$('#bStyle').innerHTML=Object.entries(STY).map(([k,v])=>`<button type="button" class="stb" data-s="${k}"><span class="medal" style="--ac:${v.ac}">${ic(v.ic)}</span><span><b>${v.n}</b><small>${v.d}</small></span></button>`).join('');
$('#bAttrs').innerHTML=ATR.map(([k,n,i,ac])=>`<div class="attr" data-k="${k}"><span class="medal" style="--ac:${ac}">${ic(i)}</span><div class="an"><b>${n}</b><small id="bX${k}"></small></div><div class="av"><button type="button" class="pm" data-d="-1" aria-label="Quitar un punto de ${n}">−</button><output id="bV${k}"></output><button type="button" class="pm" data-d="1" aria-label="Sumar un punto a ${n}">+</button></div><input type="range" id="b${k}" min="0" max="237" value="0" aria-label="Puntos en ${n}"></div>`).join('');
$('#bR').innerHTML=RK.map(k=>`<button type="button" data-r="${k}">${rdot(k)}</button>`).join('');
$('#bAR').innerHTML=RK.map(k=>`<button type="button" data-r="${k}">${rdot(k)}</button>`).join('');
$('#bGR').innerHTML=RK.map(k=>`<button type="button" data-r="${k}">${rdot(k)}</button>`).join('');
$('#bU').innerHTML=UPG.map((_,i)=>`<button type="button" data-u="${i}">+${i}</button>`).join('');
$('#bW').innerHTML=Object.entries(STY).map(([k,v])=>`<optgroup label="${v.n}: ${v.types.map(t=>WT[t].toLowerCase()).join(', ')}">${W.map((w,i)=>[w,i]).filter(([w])=>styOf(w)===k).sort((a,b)=>b[0].d-a[0].d).map(([w,i])=>`<option value="${i}">${w.n} · daño ${w.d}</option>`).join('')}</optgroup>`).join('');
$('#bA').innerHTML='<option value="-1">Sin armadura</option>'+ARM.map((a,i)=>`<option value="${i}">${a.n.replace(/^(Armadura|Conjunto|Vestimenta) (de la |del |de los |de )?/,'')} · ${ATS(a.a)}</option>`).join('');
$('#bG').innerHTML='<option value="-1">Sin anillo con atributos</option>'+RA.map((a,i)=>`<option value="${i}">${a.n} · ${ATS(a.a)}</option>`).join('');
$('#bMine').checked=BS.mine;
const press=(sel,attr,val)=>document.querySelectorAll(sel+' button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[attr]===String(val))));
function renderBuild(){const P=3*(BS.L-1),used=BS.F+BS.D+BS.C+BS.I,left=P-used,o=bo(),S=stats(o),w=o.w,st=styOf(w),L=BS.L;LASTB=S;
 $('#bL').value=L;$('#bLv').textContent=L;
 document.querySelectorAll('.stb').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.s===st)));$('#bStyleTip').innerHTML=`<b>Consejo para ${STY[st].n.toLowerCase()}:</b> ${STY[st].tip}`;
 ATR.forEach(([k])=>{const el=$('#b'+k);el.max=Math.max(P,BS[k]);el.value=BS[k];$('#bV'+k).textContent=BS[k]});
 $('#bXF').textContent=`Total ${S.F} · `+(w.staff?'no sirve con báculos':DEXW(w)&&.3*S.D>.4*S.F?'ahora cuenta tu Destreza, no tu Fuerza':'+0,4 de daño por punto');
 $('#bXD').textContent=`Total ${S.D} · crítico ${pc(S.crit,1)} · `+(S.gnt?'no acelera los guanteletes':S.spd>=(S.hy?1.725:1.375)-1e-9?'velocidad al tope':`más velocidad hasta ${S.hy?46:38}`);
 $('#bXC').textContent=`Total ${S.C} · ${f(S.life)} de vida · recibes el ${pc(1-S.red)} del daño`;
 $('#bXI').textContent=`Total ${S.I} · `+(w.staff?`tu báculo pega ×${f(1.35*(1+S.I/60),2)}`:S.gnt?`embestida cada ~${f(1.5+30/(5+.3*S.I),1)} s`:`solo maná (${f(S.mana)}): no usas báculo`);
 $('#bPbarW').classList.toggle('over',used>P);$('#bPbar').style.width=Math.min(100,P?used/P*100:0)+'%';
 $('#bPts').innerHTML=`Nivel ${L}: <b>${P}</b> puntos. `+(left>0?`Te quedan <b>${left}</b> por repartir.`:left<0?`<span class="pill crit">Te pasas por ${-left}</span> Baja algún atributo o toca «Repartir por mí».`:'Los repartiste todos.');
 press('#bPrio','p',BS.prio);press('#bR','r',BS.r);press('#bAR','r',BS.ar);press('#bGR','r',BS.gr);$('#bARw').hidden=!o.a;$('#bGRw').hidden=!o.g;press('#bU','u',BS.u);press('#bMk','m',BS.mk);$('#bW').value=String(BS.w);$('#bA').value=String(BS.a);$('#bG').value=String(BS.g);$('#bGw').hidden=!RA.length;
 $('#bEq').innerHTML=`${itemIcon(w.n,BS.r,'lg')}${o.a?itemIcon(o.a.n,BS.ar,'lg'):''}${o.g?itemIcon(o.g.n,BS.gr,'lg'):''}<b>${STY[st].n}</b><small>${w.n} ${RN[BS.r].toLowerCase()} +${BS.u}${o.a?' · '+o.a.n+' '+RN[BS.ar].toLowerCase():''}${o.g?' · '+o.g.n+' '+RN[BS.gr].toLowerCase():''}</small>`;
 $('#bOut').innerHTML=[tile('Daño por golpe',f(S.avg),`medio con crítico · normal ${S.dmg}, crítico ${S.cd}`,'w-sword'),tile('Crítico',pc(S.crit,1),S.crit>=.3?'en el tope (Destreza 100)':'0,3% por punto de Destreza','x-xp'),tile('Daño por segundo',S.dps?'≈ '+f(S.dps):'—',S.gnt?`combo + embestida ≈ ${f(S.gs,2)} veces tu golpe por segundo`:S.gs?`≈ ${f(S.gs,2)} golpes por segundo`:'este tipo de arma tiene su propio ritmo','x-clock'),tile('Vida',f(S.life),'85 + 3 por punto de Constitución','a-chest'),tile('Daño que recibes',pc(1-S.red),`la Constitución quita el ${pc(S.red)}`,'x-shield'),tile('Vida efectiva',f(S.ehp),'lo que aguantas contando la reducción','x-kill'),tile('Maná',f(S.mana),`${f(S.regen,1)} por segundo${S.spell?` · hechizos −${pc(S.spell)}`:''}`,'w-staff'),tile('Poción mayor',f(rh(29*MAIKA[BS.mk][0]+MAIKA[BS.mk][1]*S.life)),'de vida por poción','x-potion')].join('');
 const b0=metric(S),e0=S.ehp,nx=ATR.map(([k,n,i,ac])=>{const S2=stats(bo({['p'+k]:BS[k]+5}));return{n,i,ac,dd:(metric(S2)/b0-1)/5,de:(S2.ehp/e0-1)/5}}),bd=Math.max(...nx.map(r=>r.dd)),be=Math.max(...nx.map(r=>r.de));
 $('#bNextH').textContent=left>0?`Tienes ${left} punto${left>1?'s':''} libre${left>1?'s':''}: ¿dónde lo pongo?`:'Si tuvieras un punto más, ¿dónde rinde?';
 const cell=(v,mx,cls,lab)=>`<div class="nxc ${cls}${v>1e-9&&Math.abs(v-mx)<1e-12?' best':''}"><div class="nb"><i style="width:${mx>0?Math.max(0,v/mx*100).toFixed(0):0}%"></i></div><span>${v>1e-6?'+'+f(v*100,2)+'% '+lab:'nada'}${v>1e-9&&Math.abs(v-mx)<1e-12?' ★':''}</span></div>`;
 $('#bNext').innerHTML='<span class="hd">Atributo</span><span class="hd">Daño</span><span class="hd">Aguante</span>'+nx.map(r=>`<span class="nxn" style="--ac:${r.ac}">${ic(r.i)}+1 ${r.n}</span>${cell(r.dd,bd,'','')}${cell(r.de,be,'e','')}`).join('');
 let tot=0;const rows=ROUTE_MOBS.map(k=>{const m=M[k],h=hp(m,L),dt=rh(hit(m,L)*(1-S.red)),n=Math.ceil(h/S.avg);tot+=n*ROUTE_N[k];return`<tr><td>${nm(mob(k,'sm'),m.n)}</td><td class="n">${f(h)}</td><td class="n">${n}</td><td class="n">${f(dt)}</td><td class="n">${Math.ceil(S.life/Math.max(1,dt))}</td></tr>`}).join('');
 $('#bMobs').innerHTML=`<thead><tr><th>Mob a tu nivel</th><th class="n">Vida</th><th class="n">Golpes</th><th class="n">Te quita</th><th class="n">Aguantas</th></tr></thead><tbody>${rows}</tbody>`;
 $('#bRoute').textContent=`Matar una vez a cada mob de la ruta recomendada a nivel ${L} pide unos ${f(tot)} golpes`+(S.gs?`: ~${f(tot/S.gs/60,1)} min solo pegando a ${f(S.gs,2)} golpes por segundo (sin contar caminar ni los golpes que alcanzan a varios enemigos).`:'. Con este tipo de arma no se puede estimar el tiempo.');
 const mine=STY[st].types,nh=hp(M.nigro,L);let wr=W.map(w2=>{const s2=stats(bo({w:w2}));return{w:w2,s2,nh:Math.ceil(nh/s2.avg)}});if(BS.mine)wr=wr.filter(r=>mine.includes(wg(r.w.n)));
 wr.sort((x,y)=>wSort==='dps'?((y.s2.dps??-1)-(x.s2.dps??-1))||(y.s2.avg-x.s2.avg):(y.s2.avg-x.s2.avg));const mxd=Math.max(...wr.map(r=>r.s2.avg)),mxs=Math.max(1,...wr.map(r=>r.s2.dps||0));
 const hb=(k,l)=>`<button class="btn sm" data-ws="${k}" style="background:none;border:0;color:inherit;padding:0">${l}${wSort===k?' ↓':''}</button>`;
 $('#wTable').innerHTML=`<thead><tr><th>Arma</th><th>Tipo</th><th class="n">${hb('dmg','Daño por golpe')}</th><th class="n">Golpes/s</th><th class="n">${hb('dps','Daño/s')}</th><th class="n">Golpes al Nigromante</th><th>De dónde sale</th></tr></thead><tbody>${wr.map(r=>`<tr class="${r.w===w?'cur':''}"><td>${il(r.w.n,BS.r)}</td><td>${r.w.n.startsWith('Último Beso')?'Especial':WT[wg(r.w.n)]}</td><td class="n"><span class="cb"><i style="width:${(r.s2.avg/mxd*100).toFixed(0)}%"></i></span>${f(r.s2.avg)}</td><td class="n">${r.s2.gs?'≈ '+f(r.s2.gs,2):'—'}</td><td class="n">${r.s2.dps?`<span class="cb"><i style="width:${(r.s2.dps/mxs*100).toFixed(0)}%;background:var(--s3)"></i></span>≈ ${f(r.s2.dps)}`:'—'}</td><td class="n">${f(r.nh)}</td><td>${r.w.src}</td></tr>`).join('')}</tbody>`;
 const ar=[null,...ARM].map(a2=>({a:a2,s:stats(bo({a:a2}))})).sort((x,y)=>y.s.ehp-x.s.ehp);
 $('#aTable').innerHTML=`<thead><tr><th>Armadura</th><th>Atributos</th><th class="n">Vida</th><th class="n">Recibes</th><th class="n">Vida efectiva ↓</th><th class="n">Daño por golpe</th><th>De dónde sale</th></tr></thead><tbody>${ar.map(({a:a2,s:s2})=>`<tr class="${a2===o.a?'cur':''}"><td>${a2?il(a2.n,BS.ar):'Sin armadura'}</td><td>${a2?atxt(ratt(a2.a,BS.ar)):'—'}</td><td class="n">${f(s2.life)}</td><td class="n">${pc(1-s2.red)}</td><td class="n"><span class="cb"><i style="width:${(s2.ehp/ar[0].s.ehp*100).toFixed(0)}%;background:var(--s3)"></i></span>${f(s2.ehp)}</td><td class="n">${f(s2.avg)}</td><td>${a2?a2.src:'—'}</td></tr>`).join('')}</tbody>`;
 const[mu,pct]=MAIKA[BS.mk],heals=POT.map(([n,who,b])=>[n,who,b,rh(b*mu+pct*S.life)]);
 $('#bPot').innerHTML=heals.map(([n,who,b,hv])=>tile(n,f(hv),`${who} · ${b}${mu!==1?' × '+f(mu,2):''} + ${pc(pct)} de tu vida`,'x-potion')).join('')+tile('Tomarla',S.drinkV?'−'+pc(S.drinkV):'igual',`de tiempo con ${S.C} de Constitución`,'x-clock');
 $('#bPotN').textContent=`Con ${f(S.life)} de vida, cada golpe del Heraldo del Clan te quita ${f(rh(.11*S.life))}: una poción mayor repara ${f(heals[2][3]/(.11*S.life),1)} golpes. Las de maná suman además el ${pc(pct)} de tu maná máximo. Desde la 0.5.9 se apilan hasta 50 por casilla.`;
 limit('wTable',10,'Ver todas las armas');limit('aTable',6,'Ver todas las armaduras');bsave();if(typeof renderClan==='function'&&document.getElementById('hOut'))try{renderClan()}catch(e){}}
window.__dbg=()=>({BS,S:LASTB,W});
const clampPts=(k,v)=>{const P=3*(BS.L-1),others=BS.F+BS.D+BS.C+BS.I-BS[k];return Math.max(0,Math.min(Math.round(v),Math.max(0,P-others)))};
$('#bStyle').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const v=STY[b.dataset.s];BS.w=W.findIndex(x=>x.n===v.w);BS.a=ARM.findIndex(x=>x.n===v.a);bestSplit();renderBuild()});
$('#bAttrs').addEventListener('input',e=>{const t=e.target;if(t.type!=='range')return;const k=t.id.slice(1);BS[k]=clampPts(k,+t.value);renderBuild()});
$('#bAttrs').addEventListener('click',e=>{const b=e.target.closest('.pm');if(!b)return;const k=b.closest('.attr').dataset.k;BS[k]=clampPts(k,BS[k]+ +b.dataset.d);renderBuild()});
$('#bL').addEventListener('input',e=>{BS.L=Math.min(80,Math.max(1,+e.target.value||1));renderBuild()});
$('#bPrio').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;BS.prio=b.dataset.p;bestSplit();renderBuild()});
$('#bAuto').addEventListener('click',()=>{bestSplit();renderBuild()});
$('#bR').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){BS.r=b.dataset.r;renderBuild()}});
$('#bAR').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){BS.ar=b.dataset.r;renderBuild()}});
$('#bGR').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){BS.gr=b.dataset.r;renderBuild()}});
$('#bU').addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(b){BS.u=+b.dataset.u;renderBuild()}});
$('#bMk').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b){BS.mk=+b.dataset.m;renderBuild()}});
$('#bW').addEventListener('change',e=>{BS.w=+e.target.value;renderBuild()});
$('#bA').addEventListener('change',e=>{BS.a=+e.target.value;renderBuild()});
$('#bG').addEventListener('change',e=>{BS.g=+e.target.value;renderBuild()});
$('#bMine').addEventListener('change',e=>{BS.mine=e.target.checked;renderBuild()});
$('#wTable').addEventListener('click',e=>{const b=e.target.closest('[data-ws]');if(b){wSort=b.dataset.ws;renderBuild()}});
const bCode=()=>['CUR1',BS.L,BS.F,BS.D,BS.C,BS.I,BS.w,BS.r,BS.u,BS.a,BS.g,BS.ar,BS.gr].join('.');
function bLoad(code){const p=String(code||'').trim().split('.');if(p[0]!=='CUR1'||(p.length!==11&&p.length!==13))return false;const ar=p[11]||'l',gr=p[12]||'l';if(!RM[ar]||!RM[gr])return false;const n=p.slice(0,11).map(Number),[,L,F,D,C,I,w,,u,a,g]=n;
 if([L,F,D,C,I,w,u,a,g].some(x=>!Number.isInteger(x))||L<1||L>80||!W[w]||!RM[p[7]]||UPG[u]==null||a<-1||a>=ARM.length||g<-1||g>=RA.length||Math.min(F,D,C,I)<0||F+D+C+I>3*(L-1))return false;
 Object.assign(BS,{L,F,D,C,I,w,r:p[7],u,a,g,ar,gr});renderBuild();return true}
function bShow(t,msg){const o=$('#bShOut');o.hidden=false;o.value=t;$('#bShMsg').textContent=msg}
function copyText(t,okMsg){const done=()=>bShow(t,okMsg),fail=()=>{bShow(t,'Selecciona el texto de arriba y cópialo.');$('#bShOut').select()};
 try{if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(done,()=>{try{const o=$('#bShOut');o.hidden=false;o.value=t;o.select();document.execCommand('copy')?done():fail()}catch(e){fail()}});else{const o=$('#bShOut');o.hidden=false;o.value=t;o.select();document.execCommand('copy')?done():fail()}}catch(e){fail()}}
$('#bShCode').addEventListener('click',()=>copyText(bCode(),'Código copiado. Quien lo pegue aquí verá tu mismo build.'));
$('#bShDc').addEventListener('click',()=>{const S=LASTB,w=W[BS.w],a=ARM[BS.a],st=STY[styOf(w)].n;
 const t=`**Mi build de Cursedon** (nivel ${BS.L}, ${st})\nPuntos: FUE ${BS.F} · DES ${BS.D} · CON ${BS.C} · INT ${BS.I}\nArma: ${w.n} ${RN[BS.r].toLowerCase()} +${BS.u}${a?` · Armadura: ${a.n} ${RN[BS.ar].toLowerCase()}`:''}\nDaño medio ${f(S.avg)} · Crítico ${pc(S.crit,1)} · Vida ${f(S.life)} · Recibes el ${pc(1-S.red)}${S.dps?` · ≈ ${f(S.dps)} de daño por segundo`:''}\nCódigo: ${bCode()}\n_Calculado en Fragmentos del Grimorio, la guía de Cursedon de Mars: ${location.origin}${location.pathname}_`;
 copyText(t,'Texto copiado: pégalo en Discord.')});
$('#bShLoad').addEventListener('click',()=>{const ok=bLoad($('#bShIn').value);$('#bShMsg').textContent=ok?'Build cargado.':'Ese código no es válido. Debe empezar por CUR1.';if(ok)$('#bShOut').hidden=true});
$('#bShIn').addEventListener('keydown',e=>{if(e.key==='Enter')$('#bShLoad').click()});

// ===== js/app/19-clanes.js =====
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

// ===== js/app/20-rankings.js =====
// Cursedon · Niveles y rankings.
/* ---------- PROGRESIÓN ---------- */
const f32=Math.fround;const XPN=L=>Math.round(f32(f32(100)*f32(Math.pow(f32(1.2),L-1))));
function renderXp(){const L=Math.max(1,+$('#xL').value||1),x=Math.max(0,+$('#xX').value||0),T=Math.max(L+1,+$('#xT').value||L+1),R=Math.max(1,+$('#xR').value||1),xh=Math.max(1,+$('#xH').value||428400);
 let need=XPN(L)-x;for(let l=L+1;l<T;l++)need+=XPN(l);need=Math.max(0,need);
 $('#xOut').innerHTML=[tile(`XP para pasar del ${L} al ${L+1}`,f(XPN(L)),`te faltan ${f(Math.max(0,XPN(L)-x))}`),tile(`XP hasta el nivel ${T}`,f(need)),tile('Vueltas',f(need/R,1),`de ${f(R)} XP`),tile('Horas de ruta',f(need/xh,1),`a ${f(xh)} XP por hora`),tile('Si mueres ahora pierdes',f(x*.2),`${f(x*.2/R,1)} vueltas`),tile('Una Procesión te da',f(Math.min(700000,Math.max(180,Math.round(XPN(L)*.1)))),`el 10% de tu nivel · ${f(Math.min(700000,Math.max(180,Math.round(XPN(L)*.1)))/R,1)} vueltas`)].join('')}
$('#g-rankings').addEventListener('input',e=>{if(e.target.closest('#xOut')==null)renderXp()});
(()=>{const rows=[];let acc=0;for(let L=45;L<=70;L++){const n=XPN(L);rows.push([L,n]);}const mx=rows[rows.length-1][1];
 $('#xTable').innerHTML=`<thead><tr><th>Nivel</th><th class="n">XP para subir</th><th style="width:40%">Tamaño</th><th class="n">Vueltas</th><th class="n">Horas (4 vueltas/h)</th><th class="n">Si mueres al final</th></tr></thead><tbody>${rows.map(([L,n])=>`<tr><td>${L} → ${L+1}</td><td class="n">${f(n)}</td><td><div class="br" style="grid-template-columns:minmax(0,1fr)"><span class="t"><i style="width:${Math.max(.6,n/mx*100)}%"></i></span></div></td><td class="n">${f(n/112650,1)}</td><td class="n">${f(n/428400,1)}</td><td class="n">−${f(n*.2)}</td></tr>`).join('')}</tbody>`})();

// ===== js/app/21-calendario.js =====
// Cursedon · Calendario y diarias.
/* ---------- CALENDARIO ---------- */
$('#cDaily').innerHTML=`<thead><tr><th>Día de juego</th><th>Misiones (oro)</th><th class="n">Oro total</th></tr></thead><tbody>${DAILY.map(r=>`<tr data-d="${r.d}"><td style="white-space:nowrap">${dlab(r.d)}</td><td><span class="chips">${r.q.map(c=>`<span class="chip2" style="padding:3px 10px 3px 6px">${ic(DQI[c[0]],'width:20px;height:20px;--ac:var(--acc)')}${DQ[c][0]} · ${f(DQ[c][1])}</span>`).join('')}</span></td><td class="n">${f(r.q.reduce((a,c)=>a+DQ[c][1],0))}</td></tr>`).join('')}</tbody>`;

// ===== js/app/22-ver-mas.js =====
// Cursedon · Botones «Ver más».
/* ---------- VER MÁS ---------- */
const OPEN=new Set(),LIM={};
function limit(id,n,label,start=0){const t=document.getElementById(id);if(!t||!t.tBodies[0])return;LIM[id]=()=>limit(id,n,label,start);const rows=[...t.tBodies[0].rows],all=OPEN.has(id);
 rows.forEach((r,i)=>r.hidden=!all&&(i<start||i>=start+n));const wrap=t.closest('.scroll');let b=wrap.parentNode.querySelector(`[data-more="${id}"]`);
 if(rows.length<=n){b?.remove();return}if(!b){b=document.createElement('button');b.type='button';b.className='btn sm';b.dataset.more=id;b.style.justifySelf='start';wrap.after(b)}b.textContent=all?'Ver menos':`${label} (${rows.length})`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-more]');if(!b)return;const id=b.dataset.more;OPEN.has(id)?OPEN.delete(id):OPEN.add(id);LIM[id]?.()});

// ===== js/app/23-ficha.js =====
// Cursedon · Ficha de objeto (diálogo).
/* ---------- FICHA DE OBJETO ---------- */
const sec=(t,b)=>`<section class="ds"><h3>${t}</h3>${b}</section>`;
function pasSec(r){const P=pasOf(r);if(!P.any)return'';let q='';
 if(P.name||P.fx)q+=`<p class="pas-h">${P.name?`<b>${P.name}</b> `:''}<span class="pill dim">${P.lab}</span></p>`;
 if(P.fx)q+=`<p>${P.fx}</p>`;else if(P.pend){const c=DATA.meta.site&&DATA.meta.site.creator;q+=`<p class="note">Lo que hace esta pasiva todavía no está en la guía${c?`. Si lo sabes, avísale a ${c} en el juego`:''}.</p>`}
 if(P.note)q+=`<p>${P.note}</p>`;if(P.desc)q+=`<blockquote class="lore">${P.desc}<cite>Texto del juego</cite></blockquote>`;
 return sec('Qué hace',q)}
const tt=(l,v)=>`<div class="tile"><span>${l}</span><b style="font-size:17px;line-height:1.35;font-weight:600">${v}</b></div>`;
function openItem(key){const it=ALL.find(x=>norm(x.n)===key);if(!it)return;const r=it.r;let h='';
 $('#dlgHead').innerHTML=`<div class="nm" style="gap:14px">${itemIcon(it.n,it.t==='Material'?r.r:null,'lg')}<div><h2 id="dlgT" style="font-size:clamp(20px,3vw,26px)">${it.n}</h2><span class="note">${it.t}${it.t==='Material'?' · '+RN[r.r]:''}</span></div></div>`;
 if(it.t==='Material'){h+=`<div class="tiles">${tile('Tendero',r.npc??'—',r.npc?'de oro por unidad':'no se vende (de misión)','x-coin')}${tile('Rareza en la forja',RN[r.r],`pesa ×${f(RW[r.r],1)}`)}${tile('Pila',r.st,'por casilla','x-bag')}</div>`;
  const MP=pasOf(r);let u=(MP.desc?`<blockquote class="lore">${MP.desc}<cite>Texto del juego</cite></blockquote>`:'')+(MP.note?`<p>${MP.note}</p>`:'')+(Object.keys(r.a).length?`<p>Afinidades: <b>${affT(r.a)}</b>. 10 unidades pesan ${f(10**.6*RW[r.r],2)} en la forja y 20 pesan ${f(20**.6*RW[r.r],2)}.</p>`:'<p>No entra en la forja: no tiene afinidades.</p>');
  if(r.cat)u+=`<p><span class="pill warn">Catalizador</span> ${r.cat.t==='gen'?'Genérico: con él, Valhen forja el Filo del Sepulcro o la Armadura del Sepulcro.':`Exclusivo${r.cat.p?', prioridad '+r.cat.p:''}: abre ${CATOPEN[r.cat.k]}. Con 1 en la mesa sale ese objeto al 100%; los demás materiales solo suman masa.`}</p>`;
  if(UPGUSE[key])u+=`<p><span class="pill info">Mejoras</span> ${UPGUSE[key]}</p>`;if(MISS[key])u+=`<p><span class="pill info">Uso</span> ${MISS[key]}</p>`;
  const rs=REC.flatMap((R,i)=>[[2,'con la ruta'],[4,'más barata'],[5,'solo para usarla']].filter(([c])=>R[c]&&parseRec(R[c]).some(x=>x.m===r)).map(([c,l])=>`<li>${il(R[0])} <span class="note">${SM[R[1]].n} · receta ${l}</span> <button class="btn sm" type="button" data-rec="${i}" data-col="${c===5?'usar':c}">Probar</button></li>`));
  if(rs.length)u+=`<p>Aparece en ${rs.length} receta${rs.length>1?'s':''} de la guía:</p><ul class="clean">${rs.join('')}</ul>`;h+=sec('Para qué sirve',u)}
 else if(it.t==='Arma'){const rg=(DATA.items.range||{})[it.n];h+=`<div class="tiles">${tile('Daño base',r.d,'común','w-sword')}${tile('Recarga',f(r.cd,2).replace(/,?0+$/,'')+' s',r.cd?`${f(r.d/r.cd,1)} de daño por segundo (común)`:'','x-clock')}${rg!=null?tile('Alcance',r.staff?'a distancia':`${f(rg,rg%1?1:0)} m`,r.staff?'dispara bolas':rg>=30?'flechas':'del golpe','x-map'):''}${tt('Atributos',atxt(r.a))}${tt('Pasiva',r.p?r.p.replace(/^Mantener:\s*/,''):'—')}</div>`+pasSec(r)+sec('Daño y precio por rareza',`<div class="scroll"><table><thead><tr><th>Rareza</th><th class="n">Daño base</th><th class="n">Por segundo</th><th class="n">Tendero</th></tr></thead><tbody>${RK.map((k,i)=>`<tr><td>${rdot(k)}</td><td class="n">${rh(r.d*RM[k])}</td><td class="n">${r.cd?f(rh(r.d*RM[k])/r.cd,1):'—'}</td><td class="n">${r.b==null?'—':r.b<0?-r.b:f(rh(r.b*MUL[i]))}</td></tr>`).join('')}</tbody></table></div><p class="note">${r.staff?'Báculo: pega ×1,35 y escala con la Inteligencia (0.5.9).':/^w-(dagger|bow|gaunt)$/.test(wg(r.n))?'Suma lo que sea mayor: Fuerza × 0,4 o Destreza × 0,3 (0.5.9).':'Arma física: suma 0,4 de daño por punto de Fuerza.'} ${Object.keys(r.a).length?'Sus atributos ('+atxt(r.a)+') no cambian con la rareza: en las armas solo sube el daño. ':''}Las mejoras suman de +3 a +33 de daño fijo, que la rareza no multiplica. <a href="#build" data-to="wcmp">Compárala con tus atributos</a>.</p>`)}
 else if(it.t==='Poción'){h+=`<div class="tiles">${tile('Tendero',3,'de oro','x-coin')}${tile('Más barata',/maná/.test(it.n)?5:4,'enano del pueblo','x-bag')}</div><p class="note">También las venden el mercader ambulante (vida 5, maná 6), Kaira (6 y 7, curan 27) y Maika (6 y 7, las mayores curan 29). Desde la 0.5.9 cada poción cura además el 10% de tu vida o maná máximos (18% y 26% con las mejoras de Maika) y se apilan hasta 50. <a href="#build" data-to="pocion">Calcula cuánto te curan</a>.</p>`}
 else{h+=`<div class="tiles">${it.t!=='Montura'?tt('Atributos',atxt(r.a))+tt('Pasiva',r.p||'—'):''}</div>`+pasSec(r)+(()=>{const hasA=it.t!=='Montura'&&Object.keys(r.a).length;return sec(hasA?'Atributos y precio por rareza':'Precio al tendero',`<div class="scroll"><table class="rtab"><thead><tr><th>Rareza</th>${hasA?'<th>Atributos</th>':''}<th class="n">Tendero</th></tr></thead><tbody>${RK.map((k,i)=>`<tr><td>${rdot(k)}</td>${hasA?`<td>${atxt(ratt(r.a,k))}</td>`:''}<td class="n">${r.b<0?-r.b+' fijo':f(rh(r.b*MUL[i]))}</td></tr>`).join('')}</tbody></table></div>${hasA?`<p class="note">Desde la 0.6.0 la rareza sube cada atributo ×1,1 / ×1,25 / ×1,4, y como mínimo +1 / +2 / +3.${it.t==='Anillo'?' Los efectos de los anillos también suben con la rareza.':''} ${it.t==='Armadura'?'<a href="#build" data-to="acmp">Compárala con tus atributos</a>.':''}</p>`:it.t==='Anillo'&&r.p?'<p class="note">Desde la 0.6.0 los efectos de los anillos suben con la rareza (×1,1 / ×1,25 / ×1,4).</p>':''}`)})()}
 let wh=`<p>${r.src||'—'}</p>`;if(RDROP[it.n]){const rd=RDROP[it.n];wh+=`<p class="note"><b>Rareza al conseguirlo:</b> ${RK.map((k,i)=>rd[i]?`${rdot(k)} ${rd[i]}%`:'').filter(Boolean).join(' · ')}</p>`}const dr=SRC[it.n]||[];
 if(dr.length)wh+=`<p><b>${dr.length===1?'Lo suelta este enemigo':`Lo sueltan estos ${dr.length} enemigos`}</b> (toca uno para ver su ficha):</p><div class="scroll"><table class="dtab">${DHEAD(true,true)}<tbody>${dropRows(dr,true,true)}</tbody></table></div>`;
 const mk=REC.flatMap((R,i)=>R[0]!==it.n?[]:[[2,'con la ruta'],[4,'más barata'],[5,'solo para usarla']].filter(([c])=>R[c]).map(([c,l])=>`<li>${SM[R[1]].n} · ${l}: ${R[c]} <button class="btn sm" type="button" data-rec="${i}" data-col="${c===5?'usar':c}">Probar</button></li>`));
 if(mk.length)wh+=`<p>Se forja así:</p><ul class="clean">${mk.join('')}</ul>`;h+=sec('Dónde se consigue',wh);
 $('#dlgBody').innerHTML=h;const d=$('#dlg');if(!d.open)d.showModal();d.scrollTop=0}
document.addEventListener('click',e=>{const b=e.target.closest('[data-item]');if(b){e.preventDefault();openItem(b.dataset.item)}});
$('#dlgX').addEventListener('click',()=>$('#dlg').close());
$('#dlg').addEventListener('click',e=>{if(e.target===$('#dlg'))$('#dlg').close()});

// ===== js/app/24-buscador.js =====
// Cursedon · Buscador e Inicio.
/* ---------- BUSCADOR E INICIO ---------- */
const SIDX=[...ALL.map(x=>({n:x.n,t:x.t,s:norm(x.n),src:norm(x.r.src||''),tx:x.r.n?norm(pasTxt(x.r)):''})),...MOBS.map(m=>({n:m.n,t:'Mob',s:norm(m.n),src:'',mob:m.k})),...OTH.filter(o=>!o.boss).map(o=>({n:o.n,t:'Mob',s:norm(o.n),src:norm(o.zone),mob:o.k}))];
function renderSearch(qi='#gQ',qo='#gRes'){const q=norm($(qi).value);if(!q){$(qo).innerHTML='';return}
 const sc=x=>x.s.startsWith(q)?4:x.s.split(' ').some(w=>w.startsWith(q))?3:x.s.includes(q)?2:x.src.includes(q)||(q.length>2&&x.tx&&x.tx.includes(q))?1:0;
 const r=SIDX.map(x=>[sc(x),x]).filter(([v])=>v).sort((a,b)=>b[0]-a[0]).slice(0,8);
 $(qo).innerHTML=r.length?r.map(([,x])=>x.boss?`<a class="gr" href="#jefe-${x.boss}"><span class="it" style="--fr:${x.c};--ac:${x.c}">${ic('x-crown')}</span><span>${x.n} <small>· Jefe · ver su página</small></span></a>`:x.pot?`<a class="gr" href="#grimorio" data-to="pot-${x.pot}">${potIc(x.c)}<span>${x.n} <small>· Poción${!x.s.includes(q)&&x.src.includes(q)?' · por su receta':''}</small></span></a>`:x.mob?`<button type="button" class="gr" data-mob="${x.mob}">${mobI(x.mob,'sm')}<span>${x.n} <small>· Mob · ver su ficha</small></span></button>`:`<button type="button" class="gr" data-item="${x.s}">${itemIcon(x.n)}<span>${x.n} <small>· ${x.t}${x.tx&&x.tx.includes(q)&&!x.s.includes(q)&&!x.src.includes(q)?' · por su efecto':''}</small></span></button>`).join(''):'<p class="note">Nada coincide.</p>'}
[['#gQ','#gRes'],['#gQ2','#gRes2']].forEach(([qi,qo])=>{$(qi).addEventListener('input',()=>renderSearch(qi,qo));$(qi).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$(qo).querySelector('.gr')?.click()}})});
const TOOLS=[['guia','','x-map','#62d18a','Guía para empezar','El orden de las zonas, las primeras armas gratis, las misiones y los errores que más cuestan.'],['grimorio','g-jefes','x-crown','#e0525a','Jefes','Una página por jefe: dónde está, cómo pelea, consejos, botín e historia.'],['grimorio','g-tier','x-gauge','#ff8a3d','Tier list','Las armas que más pegan, las mejores armaduras y las pasivas que valen la pena.'],['grimorio','g-mapa','x-chest','#d6a640','Mapa de cofres y secretos','Los 21 cofres, los secretos, las fogatas y los jefes en el mapa.'],['forja','fTengo','x-bag','#5fc8c0','Forja con lo que tengo','Pon tus materiales y te dice la mejor receta de cada objeto.'],['grimorio','oQ','w-sword','#d6a640','Buscador de objetos',`Los ${ALL.length-2} objetos del cliente con precio, atributos y de dónde salen. Toca uno para ver su ficha.`],['grimorio','pRec','x-potion','#62d18a','Recetas de pociones','Las 8 fórmulas de Maika, quién vende cada poción y cuánto te cura.'],['forja','sim','s-anvil','#ff8a3d','Simulador de forja','Probabilidad exacta de cada resultado y de cada rareza con tus materiales.'],['forja','mejoras','s-hammer','#ff8a3d','Mejoras de armas','Oro y material de +X a +Y, y cuánto pega tu arma después.'],['forja','profit','x-coin','#d6a640','¿Forjar para vender?','Costo por objeto, precio de venta y ganancia de cada receta.'],['build','calc','a-chest','#e0525a','Arma tu build','Elige un estilo y reparte tus puntos: daño con crítico, vida y dónde rinde el próximo punto.'],['build','pocion','x-potion','#62d18a','Curación de pociones','Cuánto te cura cada poción con tu vida y las mejoras de Maika.'],['clanes','heraldo','x-flag','#ff8a3d','Heraldo del Clan','Su vida según tu clan y cuántas peleas de 5 min necesitan para tumbarlo.'],['build','wcmp','w-sword','#e0525a','Comparador de armas','Todas las armas ordenadas por daño con tus atributos.'],['build','acmp','a-chest','#5fc8c0','Comparador de armaduras','Vida efectiva y daño con cada armadura.'],['grimorio','mTable','i-lobo','#e0525a','Mobs a tu nivel','Vida y golpe de cada mob según tu nivel, y la XP por punto de vida.'],['grimorio','luck','x-chest','#d6a640','Calculadora de suerte','Cuántos kills y vueltas hacen falta para un drop raro.'],['farmeo','valor','x-coin','#d6a640','¿Cuánto vale una vuelta?','Esencias, oro y material de mejoras de cada vuelta, con los precios que pongas.'],['farmeo','plan','x-map','#5fc8c0','Farmeo y ruta','La ruta recomendada con su mapa, y XP, oro y kills por hora con las paradas o mobs que elijas.'],['grimorio','xpc','x-xp','#c9b8ff','XP y niveles','XP, vueltas y horas hasta tu nivel meta, y lo que cuesta morir.'],['farmeo','procesion','x-crown','#ff8a3d','La Procesión','La XP que te da a tu nivel, su vida con tu grupo y las respuestas de sus acertijos.'],['calendario','cDaily','x-crown','#d6a640','Diarias de cada día','El tablero de misiones de hoy y de los próximos días.']];
$('#tools').innerHTML=TOOLS.map(([t,to,i,ac,ti,d])=>`<a class="tool" href="#${t}" data-to="${to}"><span class="medal" style="--ac:${ac}">${ic(i)}</span><span><b>${ti}</b><span>${d}</span></span></a>`).join('');
{const n=$('#toolsN');if(n)n.textContent=TOOLS.length}

// ===== js/app/25-navegacion.js =====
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

// ===== js/app/26-parche.js =====
// Cursedon · Último parche (data/patch.json).
/* ---------- último parche (data/patch.json) ---------- */
const PT=DATA.patch,PCAT=PT.categories,PIMP=PT.impacts,PN=PT.notes,PN_TOP=PT.top||10;
const isoDMY=iso=>iso.split('-').reverse().join('-');
let pnCat='all',pnAll=false;
function renderPatchStatic(){
 $('#pTitle').textContent=`Último parche: ${PT.title}`;$('#pLead').innerHTML=PT.lead;
 $('#pTiles').innerHTML=PT.tiles.map(t=>`<div class="tile"><svg class="ic" aria-hidden="true"><use href="#${t.icon}"/></svg><span>${t.label}</span><b>${t.value}</b><small>${t.sub}</small></div>`).join('');
 $('#pSource').innerHTML=PT.source||'';$('#pRanksNote').textContent=PT.ranksNote||'';
 $('#pRanks').innerHTML=(PT.ranks||[]).map(r=>`<div class="rk"><div class="rkh"><span class="medal" style="--ac:${r.ac}"><svg class="ic" aria-hidden="true"><use href="#${r.icon}"/></svg></span><div><h4>${r.title}</h4><span class="pill ${r.pill[0]}">${r.pill[1]}</span></div></div>${(r.minis||[]).length?`<div class="minis">${r.minis.map(([b,t])=>`<span><b>${b}</b> ${t}</span>`).join('')}</div>`:''}<ul class="clean">${r.items.map(x=>`<li>${x}</li>`).join('')}</ul>${r.link&&r.link[0]?`<a href="#${r.link[0]}" data-to="${r.link[1]||''}">${r.link[2]}</a>`:''}</div>`).join('');
 const pv=PT.previous;$('#pPrev').hidden=!(pv&&pv.items&&pv.items.length);if(pv){$('#pPrevT').textContent=pv.title;$('#pPrevL').innerHTML=pv.items.map(x=>`<li>${x}</li>`).join('')}
 $('#updT').textContent=`Último parche · ${isoDMY(PT.date)}: ${PT.title}`;$('#updS').innerHTML=PT.summary;
 const[y,m,d]=PT.date.split('-').map(Number),now=new Date(Date.now()-5*36e5),dd=Math.round((Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate())-Date.UTC(y,m-1,d))/864e5);
 const ago=dd<=0?'hoy':dd===1?'ayer':`hace ${dd} días`,wd=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'][new Date(Date.UTC(y,m-1,d)).getUTCDay()];
 $('#pnMeta').innerHTML=`<span class="chip2"><svg class="ic" aria-hidden="true"><use href="#x-clock"/></svg>${wd} ${isoDMY(PT.date)} · ${ago}</span><span class="chip2"><svg class="ic" aria-hidden="true" style="--ac:#e0525a"><use href="#x-patch"/></svg>Cliente ${DATA.meta.client.platform} ${PT.version}${PT.build!=null?` · build ${PT.build}`:''}</span><span class="chip2"><svg class="ic" aria-hidden="true" style="--ac:#d6a640"><use href="#x-wrench"/></svg>${PN.length} cambios</span>`}
function renderPN(){
 const n=k=>k==='all'?PN.length:PN.filter(p=>p.c===k).length;
 $('#pnF').innerHTML=[['all','Todo','x-patch'],...Object.entries(PCAT).filter(([k])=>n(k)).map(([k,v])=>[k,v[0],v[1]])].map(([k,l,ic])=>`<button type="button" class="fchip" data-c="${k}" aria-pressed="${k===pnCat}"><svg class="ic" aria-hidden="true"><use href="#${ic}"/></svg>${l}<small>${n(k)}</small></button>`).join('');
 const sel=PN.filter(p=>pnCat==='all'||p.c===pnCat),cut=pnCat==='all'&&!pnAll&&sel.length>PN_TOP;
 $('#pnMore').hidden=pnCat!=='all'||sel.length<=PN_TOP;$('#pnMore').textContent=cut?`Ver ${sel.length-PN_TOP} más${PT.moreLabel?': '+PT.moreLabel:''}`:'Ver menos';
 $('#pnList').innerHTML=(cut?sel.slice(0,PN_TOP):sel).map(p=>{const im=PIMP[p.imp]||['','—'],ct=PCAT[p.c]||['—'];return`<article class="pn"><span class="medal" style="--ac:${p.ac||'#e0525a'}"><svg class="ic" aria-hidden="true"><use href="#${p.ic||'x-patch'}"/></svg></span><div><div class="tg"><span class="pill">${ct[0]}</span><span class="pill ${im[0]}">${im[1]}</span></div><b>${p.t}</b><p>${p.d}</p>${p.y?`<div class="you"><em>Para ti:</em> ${p.y}</div>`:''}${p.to&&p.to[0]?`<a href="#${p.to[0]}" data-to="${p.to[1]||''}">${p.to[2]}</a>`:''}</div></article>`}).join('');
}
$('#pnF').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;pnCat=b.dataset.c;renderPN()});
$('#pnMore').addEventListener('click',()=>{pnAll=!pnAll;renderPN();if(!pnAll)$('#pnotes').scrollIntoView({block:'start'})});
renderPatchStatic();renderPN();

// ===== js/app/27-tooltip.js =====
// Cursedon · Tooltips.
/* ---------- TOOLTIP ---------- */
const tip=$('#tip');
document.addEventListener('pointerover',e=>{const t=e.target.closest('[data-tip]');if(!t){tip.hidden=true;return}tip.textContent=t.dataset.tip;tip.hidden=false});
document.addEventListener('pointermove',e=>{if(tip.hidden)return;tip.style.left=Math.min(e.clientX+12,innerWidth-tip.offsetWidth-8)+'px';tip.style.top=(e.clientY+16)+'px'});

// ===== js/app/28-procesion.js =====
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

// ===== js/app/29-pociones.js =====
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

// ===== js/app/30-jefes.js =====
// Cursedon · Páginas de jefes. No están en el menú: se abren desde el Bestiario y los buscadores (#jefe-<id>).
/* ---------- JEFES ---------- */
// Datos: cliente 0.6.0 (vida, XP, oro, nivel y golpe base leídos de los datos de cada enemigo) y docs del proyecto.
// La historia está contada con palabras de la guía a partir de los textos del juego; las citas son cortas y textuales.
const BOSSES=[
 {id:'nigromante',n:'Nigromante del Velo',alias:'nigro nigromante velo corazon',zone:'Arboleda del Velo',tag:'Jefe',c:'#62d18a',pos:[641,1306],mk:'nigro',
  lead:'El jefe que se esconde bajo el Corazón del Velo. Da 59.000 XP por kill: es el centro de la ruta de farmeo.',
  st:{lvl:36,xp:59000,o:[200,350],r:'15 min de reloj real'},
  how:['Vive en las profundidades, bajo el Corazón del Velo. Se llega por el pasaje que abre Odrik en la historia (nivel recomendado: 25).','La fogata del Corazón queda justo encima: actívala para volver rápido.','Reaparece a los 15 min de reloj real, en cuanto no hay nadie a menos de 30 m de su punto: no lo esperes parado encima.','El primer kill del día (desde las 19:00, hora de Colombia) suelta además 6 Esencias del Velo.'],
  mech:['Sube con tu nivel: +8% de vida por cada nivel tuyo por encima del 36 (tope ×3,5, en el nivel 68) y +5% de golpe (tope ×2,2, en el nivel 60).','La pelea tiene una entrada y una «forma verdadera»: es la que da la XP y el botín.','Ataca con magia y pega fuerte: a nivel 58, 210 por golpe antes de tu Constitución.'],
  tips:['Con dos golpes suyos encima, el siguiente puede matarte: cúrate antes, no después.','Guarda la rodada para sus golpes fuertes y pelea con el combo mientras recuperas maná.','La Constitución es lo que más te salva: cada punto baja el daño que recibes y suma 3 de vida.','En grupo, un toque del Báculo del Último Sepulturero (Marchitar) le sube hasta un 20% el daño que recibe de todos.','En el mundo de otro jugador reaparece con el reloj del dueño y da sus 59.000 XP a quien da el último golpe.'],
  loot:[['Esencia del Nigromante','100% · catalizador de la Cosecha'],['Fragmento del Corazón','25% · catalizador de la Armadura del Corazón Marchito'],['Réquiem del Velo','3%'],['Poción de vida','100% · 10 a 15'],['Poción de maná','100% · 5 a 10']],
  lore:['La Arboleda crece alrededor del Corazón del Velo, un árbol tan antiguo que ni Ser Caedric recuerda un tiempo sin él. Cuando el bosque empezó a enfermar muchos lo culparon, pero hachas, fuego y acero no lograron ni marcar su corteza.','Odrik, el mago de la Torre de la Tormenta, descubrió la verdad: el árbol no produce la corrupción, intenta expulsarla. Algo escondido bajo sus raíces las usa como conductos para beberse su maná. Ese algo es el Nigromante del Velo, el segundo nigromante que llegó a estas tierras: sus criaturas brotan de las raíces enfermas, y los lobos, los jabalíes y hasta los templarios que juraron proteger el bosque terminaron siendo parte de su podredumbre.','Los caballeros de Grimrise bajaron a buscarlo antes que tú y nadie volvió a saber de ellos. Cuando cae, las raíces dejan de alimentarlo y el bosque empieza a sanar, pero queda su Velo sobre el mar, hecho con la esencia que le robó al Corazón. Por eso Odrik junta en su brasero las Esencias del Velo que suelta cada criatura de la Arboleda.'],
  q:'De noche se escucha algo debajo de la corteza.',qby:'Ser Caedric',
  links:[['La ruta de farmeo','farmeo','rmap'],['Recetas con su esencia','forja','fRec']]},
 {id:'salamandra',n:'Salamandra abisal',alias:'sala salamandra huevo escama glandula',zone:'Arboleda del Velo',tag:'Jefe',c:'#3fb8c8',pos:[328,1240],mk:'sala',
  lead:'La bestia del fondo de la mazmorra. Vuelve cada 10 min y suelta el Huevo de Salamandra, lo más caro de la ruta al tendero.',
  st:{lvl:33,xp:8500,o:[180,300],r:'10 min'},
  how:['Espera en lo más hondo de la mazmorra de la Arboleda, la de los esqueletos y los guerreros de la gruta (la parada 5 de la ruta).','La primera vez que la vences se abre su nido: un cofre con una Glándula y 2 Escamas.','Reaparece a los 10 min (su spawner dice 30–40, pero el jefe lo cambia).'],
  mech:['Sube con tu nivel: +8% de vida por cada nivel tuyo por encima del 33 (tope ×3,5, en el nivel 65) y +5% de golpe (tope ×2,2).','Los esqueletos y guerreros de su mazmorra no suben de nivel.'],
  tips:['Es el jefe que más rápido vuelve: si te sobra tiempo entre vueltas, pásale dos veces.','Su Huevo (5%) cae siempre épico y vale 5.250 al tendero; equipado, a las 30 h nace una cría que junta el botín y 20 h después se puede montar.','Sus Escamas rellenan muchas recetas de forja, y Valhen te da una Armadura de Valhen (35 al tendero) por 1 Escama y 15 de oro.'],
  loot:[['Escama Abisal','100% · 2 o 3'],['Glándula del Manantial','35%'],['Huevo de Salamandra Abisal','5% · siempre épico']],
  lore:['Una bestia de agua fría que anida en lo más hondo de la mazmorra. Sus escamas son duras como la piedra del nido donde creció, y su glándula rezuma un líquido frío y espeso que nadie sabe para qué usaban los antiguos.','Su huevo sigue tibio cuando cae. Quien lo lleva en la ranura de montura termina criando una salamandra propia.'],
  links:[['La ruta de farmeo','farmeo','rmap'],['Calculadora de suerte','grimorio','dSel']]},
 {id:'reygoblin',n:'Rey Goblin',alias:'goblin rey campamento cuadrilatero apuesta brutal',zone:'Arboleda del Velo',tag:'Jefe de arena',c:'#8bc34a',pos:[804,1264],
  lead:'El dueño del cuadrilátero del campamento goblin: pagas la entrada, peleas 5 oleadas y, si ganas, te llevas más oro del que pusiste.',
  st:{hp:4000,lvl:28,dmg:58,xp:1000,o:[60,100],r:'Cada vez que pagas la entrada'},
  how:['El campamento goblin está a ~170 m del Nigromante. Habla con el rey para entrar al cuadrilátero.','Apuesta: Normal 500 → te devuelven 700; Difícil 1.000 → 1.500; Brutal 2.000 → 3.000. Si caes, el oro se queda con los goblins.'],
  mech:['5 oleadas, 13 goblins: 7 débiles (220 de vida), 2 asesinos (340), 2 armados (420), uno con cota de malla (650) y el rey (4.000).','En Brutal los goblins tienen ×1,3 de vida y de daño y el rey ×1,2 de vida; cada baja da ×1,5 de XP y ×2 de oro.','Las 13 bajas cuentan para el ranking y el rey cuenta como jefe para las diarias.'],
  tips:['Da 4.320 XP en Normal y 6.480 en Brutal: por minuto rinde menos que la ruta, pero cabe en los minutos libres entre vueltas.','En Brutal, ganar deja ~1.000 de oro neto, más el oro de los goblins (~450) y el cofre.','Entra con la vida y las pociones llenas: si mueres pierdes la apuesta.'],
  loot:[['Armas del Veredicto','cofre al ganar · rara o mejor'],['Poción de vida','cofre al ganar · 5']],lootRe:/goblin/i,
  lore:['Un rey pequeño con un negocio grande: arma peleas en un cuadrilátero y cobra la entrada. A cada caballero que se asoma le explica las reglas sin rodeos.','Su lanza no es la mejor arma de la Arboleda, pero nadie junta oro como su dueño: las armas goblin dan un poco más de oro por cada baja.'],
  q:'Vos ponés el oro, mis muchachos ponen los cuchillos.',qby:'Rey Goblin',
  links:[['Más formas de conseguir oro','grimorio','oro']]},
 {id:'darkrass',n:'Darkrass',alias:'darkrass mil sombras duelo',zone:'Arboleda del Velo',tag:'Duelo secreto',c:'#9a7cff',pos:[570,911],
  lead:'El duelo más duro del juego. Aparece muy de vez en cuando por el camino de la entrada de la Arboleda y, si lo vences, te deja su Espada de las Mil Sombras.',
  st:{hp:8100,lvl:45,dmg:145,r:'Una vez por partida'},
  how:['Sale con un 5% cada 30 min (de media, una vez cada ~10 h de juego en la Arboleda), si hay alguien a menos de 250 m de su camino; si no hay nadie, espera.','Camina desde la entrada de la Arboleda (486, 862) hasta el campamento bandido (655, 960) y se queda ahí al menos 5 min.','La cuenta usa el reloj real y se guarda: salir del juego no la reinicia. Háblale para empezar el duelo.'],
  mech:['Pelea con mandoble: 8.100 de vida y golpes de 145 de base, más que el Nigromante a su nivel.'],
  tips:['Si lo ves pasar, no lo pierdas: puede tardar horas en volver.','Cuenta como secreto de la Arboleda y para el logro de vencer a Darkrass y al Campeón de Akatosh.'],
  loot:[['Espada de las Mil Sombras','al vencerlo']],
  lore:['Un espadachín errante que se presenta con pocas palabras. Alguna vez tuvo títulos, juramentos y un reino al que servir; hoy solo conserva su espada.','La Espada de las Mil Sombras lo acompañó durante más vidas de las que recuerda. Si lo vences, decide que ya merece otra mano.'],
  q:'Hoy solo conservo mi espada.',qby:'Darkrass'},
 {id:'campeon',n:'Campeón de Akatosh',alias:'campeon akatosh guanteletes duelo trueno',zone:'Arboleda del Velo',tag:'Duelo secreto',c:'#5b8cff',pos:[806,1400],
  lead:'Un duelo de una sola vez al norte de la Arboleda. Su premio son los Guanteletes Eléctricos legendarios y 3.000 de oro.',
  st:{hp:4200,lvl:35,dmg:78,o:'3.000 al vencerlo',r:'Una vez por partida'},
  how:['Está al norte de la Arboleda, más allá del campamento goblin. Háblale para empezar el duelo.'],
  mech:['Duelo uno contra uno: 4.200 de vida y golpes de 78 de base.'],
  tips:['Sus guanteletes son de las mejores armas para la ruta y contra el Heraldo: combo de 3 golpes y una embestida cargada que pega 9 veces tu golpe.','Es uno de los 4 secretos de la Arboleda.'],
  loot:[['Guanteletes Eléctricos','legendarios, al vencerlo'],['3.000 de oro','al vencerlo']],
  lore:['El último devoto de Akatosh, el dios del trueno. Según él, los nigromantes mataron a todos los dioses considerados buenos, y Akatosh entre ellos; la fuerza que lleva es lo que le queda de su dios.','Llegó a la Arboleda con un grupo que buscaba provisiones: Valhen Ashborn le había prometido un lugar en su agrupación. Si lo vences, te da los guanteletes donde guarda el trueno de Akatosh.'],
  q:'¡Akatosh, prestame tu trueno!',qby:'Campeón de Akatosh'},
 {id:'vetamuerta',n:'Nigromante de Veta Muerta',alias:'nigromante inicial catacumba veta muerta costa primer',zone:'Costa Rompiente',tag:'Jefe de la historia',c:'#7fd08f',pos:[478,700],
  lead:'El primer nigromante de la historia, en la catacumba de la Costa. Vencerlo rompe la barrera que encerraba a Villa Rompiente.',
  st:{hp:180,xp:200,o:[3,15],r:'Paga como mucho una vez cada 5 min'},
  how:['En la catacumba de la Costa, al norte del cementerio. Lirandro, en la entrada, sabe más de lo que cuenta.','No está solo: 2 nigromantes iniciales (110 de vida) y esqueletos guerreros y magos.','El cofre épico de la catacumba guarda el Báculo del Último Sepulturero.'],
  mech:['Poca vida, pero pelea rodeado: limpia primero a los esqueletos magos.'],
  tips:['Toda la catacumba da 630 XP: no vale la pena farmearla.','Al vencerlo se abre el paso de la Veta hacia la Arboleda del Velo.','No te vayas sin el cofre épico: el Báculo del Último Sepulturero es el mejor apoyo contra jefes.'],
  loot:[['Báculo del Último Sepulturero','cofre épico de la catacumba (una vez)']],
  lore:['Desde que apareció la barrera nadie llegaba a Villa Rompiente, y los muertos del cementerio dejaron de quedarse en sus tumbas. Detrás estaba el nigromante de Veta Muerta, el primero de los dos que asolan estas tierras.','Al caer, la barrera se rompe. En la Arboleda te reciben como el caballero de Grimrise que la rompió, aunque los de tu orden no dejaron allí buen recuerdo.']},
 {id:'gorvak',n:'Gorvak, Rey del Hierro Roto',alias:'gorvak rey orco colonia orca arena',zone:'Costa Rompiente',tag:'Jefe de arena',c:'#d9773b',pos:[319,243],
  lead:'El rey de la colonia orca. Lo desafías en la arena y peleas 4 oleadas; se puede repetir.',
  st:{hp:850,xp:450,o:[90,140],r:'Se repite al terminar'},
  how:['En la colonia orca, al norte de Villa Rompiente. Háblale para desafiar a la colonia en la arena.','Desde la 0.6.0 la fogata del Camino del Rey Orco queda a ~80 m.'],
  mech:['4 oleadas: 4 orcos débiles (55 de vida), un guerrero (120), un tanque (280) y Gorvak (850).'],
  tips:['Toda la colonia da 702 XP y ~181 de oro: no sirve para farmear, pero es misión de la Costa («Derrotá al Rey Orco en la arena»).','El cofre de la colonia guarda la Maza del Rey Gorvak y la Insignia del Rey Orco (una vez).'],
  loot:[['Maza del Rey Gorvak','cofre de la colonia (una vez)'],['Insignia del Rey Orco','cofre de la colonia']],
  lore:['El rey de la colonia orca de la Costa. Su arma es una cabeza de hierro erizada que no corta: rompe, y cada púa tiene el color de algo que nunca se limpió.','La horda le responde por su sello de mando: quien lo lleva encima no le responde a nadie.']},
 {id:'nhalkor',n:"Nhal'Kor",alias:'nhal kor korn nhalkor',zone:'Costa Rompiente',tag:'Secreto',c:'#c46b6b',pos:[379,295],
  lead:'Un guerrero de espada junto a la colonia orca. Se vence una sola vez y siempre suelta su armadura.',
  st:{hp:600,xp:220,o:[60,120],r:'No reaparece'},
  how:['Junto a la colonia orca, donde desde la 0.6.0 está la fogata del Camino del Rey Orco.','Derrotarlo es uno de los 4 secretos de la Costa.'],
  mech:['Pelea con espada. Tiene más vida que cualquier otro enemigo de la Costa salvo Gorvak.'],
  tips:["Su Armadura de Nhal'Kor (CON 14, FUE 3) es buena para empezar.",'El cofre 5 de la Costa está a su lado.'],
  loot:[["Armadura de Nhal'Kor",'100%']],
  lore:['El juego guarda poco sobre él. El Mago loco lo nombra entre lo peor que enfrentaste en la Costa, después de los lobos, los huesos, los orcos y el rey.']},
 {id:'licantropo',n:'Licántropo',alias:'licantropo lobo hombre lobo',zone:'Costa Rompiente',tag:'Secreto',c:'#b0a08a',pos:[110,50],
  lead:'Aparece cuando cae el lobo número 30 de la Costa. Se vence una vez y siempre suelta el Anillo del Instinto.',
  st:{hp:420,xp:90,o:[25,40],r:'Una vez por partida'},
  how:['Mata 30 lobos de la Costa (los velados de la Arboleda no cuentan). Se cuentan las muertes, no las pieles, y la cuenta se guarda con la partida.','Aparece donde cae el lobo número 30.'],
  mech:['Más rápido y fuerte que un lobo: 420 de vida.'],
  tips:['Su Anillo del Instinto cae común (30%), raro (45%), épico (20%) o legendario (5%).','Jugando en línea los secretos se comparten: si alguien del mundo ya lo tenía, también se marca en tu partida.'],
  loot:[['Anillo del instinto','100%']],
  lore:['Lo que queda de la manada de la Costa cuando cae el último lobo: una bestia que solo aparece para quien insiste en cazar.']},
 {id:'procesion',n:'La Procesión de las Tres Cenizas',alias:'procesion tres cenizas peregrinos carne ceniza ocaso nautilio',zone:'Costa Rompiente',tag:'Jefe errante · 0.6.0',c:'#ff8a3d',pos:[256,220],
  lead:'Tres peregrinos que caminan por la Costa: aciertas sus acertijos, los vences y cada jugador cobra el 10% de la XP de su nivel.',
  st:{hp:'(3.000 + 500 × nivel) × (1 + 0,65 por jugador extra)',lvl:'El del grupo (tope 90)',dmg:'Hasta 230 (×1,25)',xp:'10% de tu nivel',o:[450,750],ou:'por victoria',r:'Turnos de 15 min con un 20%'},
  how:['Recorre uno de 4 caminos de la Costa, entre la colonia orca, el cementerio, el pueblo y el sur, en cualquiera de los dos sentidos.','Cada 15 min tira un 20% de salir si hay alguien de nivel 30 o más cerca de sus caminos (si no hay nadie, lo intenta cada 15 s). De media, una cada 75 min.','Si nadie la ve se va a los ~4 min. Con alguien a menos de 16 m, o que la mire a menos de 75 m, se queda esperando.','Para esperarla sin moverte: junto a Bane Ashborn y el dragón negro del pueblo, con el cuerpo hacia el árbol de Navidad y la cámara hacia la colonia orca. En PC, abre tu mundo online o el juego se congela al cambiar de ventana.'],
  mech:['Los tres comparten una sola vida. Si un golpe alcanza a varios, el segundo y el tercero cuentan un 35%.','Tres fases (al 70% y al 30% de vida). Golpes de hasta 230 de base, algunos mágicos: proyectiles, fuego y zonas que te frenan un 45%.','Ritual: uno canaliza 4 s. Córtalo haciéndoles el 1,4% de su vida o pegan un 25% más y van un 15% más rápido durante 10 s.','Juramento (una vez, al 30%): tres ondas con 1,6 s de aviso, de 0 a 7 m, de 7 a 16 m y otra vez de 0 a 7 m. Aléjate, pégate y aléjate. Mientras tanto reciben solo el 45% del daño.','Si te alejas más de 45 m durante 12 s, abandonas.'],
  tips:['Acertijos: La Carne → «Su voluntad.»; La Ceniza → «La memoria.»; El Ocaso → «Una eternidad sin propósito.» Tienes 3 intentos y 2 min.','En grupo cada uno cobra su XP entera y la vida solo sube un 65% por jugador: es lo que más rinde en coop.','Marca a un solo peregrino con el Báculo del Último Sepulturero y que todos le peguen a ese. Lo que «debilita» no les baja el daño.','Para cobrar hay que pegarles al menos el 2% de su vida y estar el 40% de la pelea.'],
  loot:[['Anillo del Juramento de las Tres Cenizas','10%'],['Báculo del Trino Juramento','7%'],['Espada del Trino Juramento','7%'],['Armadura de las Tres Cenizas','7%'],['Nautilio Maldito','la primera victoria · 3.000 de oro en Valhen']],
  lootNote:'Si no sale ninguno, el juego te da uno. Caen raros (40%), épicos (45%) o legendarios (15%), nunca comunes.',
  lore:['Tres peregrinos, La Carne, La Ceniza y El Ocaso, recorren juntos los caminos de la Costa murmurando y golpeando el suelo con sus báculos. Antes de pelear te ponen a prueba con un acertijo cada uno.','La primera vez que los vences encuentras el Nautilio Maldito, una reliquia. Mostrársela a Valhen Ashborn completa la misión secreta «Ecos del Abismo».'],
  q:'¿Qué teme aquel que ha vencido a la muerte?',qby:'El Ocaso',
  links:[['Calculadora de la Procesión','farmeo','procesion']]},
 {id:'heraldo',n:'Heraldo del Clan',alias:'heraldo clan hacha estandarte',zone:'Clan',tag:'Jefe del clan',c:'#ff5a3d',
  lead:'El jefe de todo el clan: una sola vida enorme que se baja entre todos, pelea a pelea. Puede soltar el Hacha del Heraldo.',
  st:{hp:'3.000.000 + 300.000 por integrante',dmg:'% de tu vida máxima',xp:'según tu daño',o:'según tu daño',r:'Peleas de hasta 5 min; se reinvoca a los 2 min'},
  how:['Se invoca en el estandarte del clan, junto a Kuina: se abre un portal a su arena.','En cada pelea sale con el 20% de su vida total, así que hacen falta unas 5 peleas ganadas. El servidor da el premio según el daño; solo los integrantes del clan suman para el premio semanal.'],
  mech:['Sus golpes quitan un % de tu vida máxima antes de la Constitución: tajo 23%, golpe fuerte 36%, patada 17%, salto 38%, giro 30%, rugido 9%, erupción y olas 32%.','Se acelera a los 100 y a los 200 s (o al 66% y al 33% de su vida en esa pelea). En la fase 3 todo pega ×1,15 y llega «el piso va a arder» (72%): pégate a él, a menos de 6,5 m.','La debilidad de báculos y armaduras no le baja el daño.'],
  tips:['Con 20 integrantes hacen falta ~6.000 de daño por segundo entre todos para tumbar una pelea en 5 min.','Armas que más le pegan (un objetivo, legendarias +6): Guanteletes Eléctricos ~510, Hacha del Heraldo ~430, báculos de Sangre y Oscuridad ~370–400 con mucha Inteligencia.','Apoyo: el Marchitar del Báculo del Último Sepulturero sube hasta +20% el daño que recibe de todos; el Báculo de Luz Verde cura al grupo.'],
  loot:[['Hacha del Heraldo','50% · una tirada por semana · siempre legendaria']],
  lore:['El guardián del estandarte del clan. Su cuchilla sigue al rojo vivo: donde corta, la carne arde.'],
  q:'¡Acercate al Heraldo: el piso va a arder!',qby:'Aviso del juego',
  links:[['El Heraldo en Clanes','clanes','heraldo']]},
 {id:'jefesaco',n:'Jefe del Saco',alias:'saco navidad goblin ladron portal cementerio duendes hollin',zone:'Evento de Navidad',tag:'Hasta el 6 de enero',c:'#e0525a',pos:[326,404],
  lead:'El jefe del portal de Navidad del cementerio. Cada victoria da retazos de hollín para la Armadura de los Duendes.',
  st:{hp:3200,lvl:28,dmg:58,xp:'~3.100 por victoria',o:'~320 por victoria',r:'Repetible'},
  how:['Entra por el portal de los goblins, en el cementerio de la Costa.','Ronda 1: los ladrones del saco (8 goblins). Ronda final: el Jefe del Saco.'],
  mech:['El jefe tiene 3.200 de vida y golpes de 58 de base. No cuenta como baja: las 8 de los goblins sí.'],
  tips:['Cada victoria da 3 retazos de hollín: con 15, el árbol de la plaza te da la Armadura de los Duendes de Hollín (80% común, 15% rara, 4% épica, 1% legendaria).','Su arena cuenta como Costa para la guerra de clanes.','Lleva el saco robado al árbol de la plaza.'],
  loot:[['Retazo de hollín','3 por victoria'],['Armadura de los Duendes de Hollín','15 retazos, en el árbol de la plaza']],
  lore:['Una familia de duendes se robó el saco de la Navidad. Su jefe manda primero a los peores de la familia y después pelea en serio.'],
  q:'Si salís entero, salís rico.',qby:'Jefe del Saco'},
 {id:'hyoika',n:'Hyoika',alias:'hyoika halloween guadana beso',zone:'Evento de Halloween',tag:'Evento terminado',c:'#c2185b',
  lead:'El jefe del portal legendario de Halloween. El evento ya terminó; si vuelve, su guadaña es de las mejores armas para farmear.',
  st:{xp:'1.136 por partida',r:'Solo durante Halloween'},
  how:['Salía en el portal legendario del evento de Halloween, que ya terminó.'],
  mech:['Pelea por fases, se cura y se la puede aturdir.'],
  tips:['Soltaba siempre el Último Beso de Hyoika: pega hasta a 5 enemigos y puede curarte parte del daño que haces.'],
  loot:[['Último Beso de Hyoika','100%']],
  lore:['Su guadaña sigue tibia: cada corte quiere beber. Los cortes pueden devolverte parte de la sangre que derraman.']}
];
const BOSS=Object.fromEntries(BOSSES.map(b=>[b.id,b]));
const bImg=b=>`img/jefes/${b.id}.webp`;
const bHp=(b,L)=>b.mk?f(hp(M[b.mk],L)):typeof b.st.hp==='number'?f(b.st.hp):(b.st.hp||'—');
// Tarjetas del Bestiario
$('#gJefes').innerHTML=BOSSES.map(b=>`<a class="bcard" href="#jefe-${b.id}" style="--ac:${b.c}"><img src="${bImg(b)}" alt="" width="1200" height="520" loading="lazy" decoding="async"><span><b>${b.n}</b><small>${b.zone} · ${b.tag}</small>${b.mk||typeof b.st.hp==='number'?`<small class="bst">${b.mk?'Vida base '+f(M[b.mk].b):'Vida '+f(b.st.hp)}${typeof b.st.xp==='number'?' · '+f(b.st.xp)+' XP':''}</small>`:''}</span></a>`).join('');
// La página de cada jefe
const btile=(l,v,s,i)=>{const long=typeof v==='string'&&v.length>9;return long?`<div class="tile">${i?ic(i):''}<span>${l}</span><b class="tlong">${v}</b>${s?`<small>${s}</small>`:''}</div>`:tile(l,v,s,i)};
function bossTiles(b,L){const s=b.st,t=[];const tile=btile;
 t.push(tile('Vida',bHp(b,L),b.mk?`a nivel ${L} (base ${f(M[b.mk].b)})`:typeof s.hp==='number'?'base':'','g-heart'));
 if(b.mk)t.push(tile('Golpe',f(hit(M[b.mk],L)),`antes de tu Constitución (base ${M[b.mk].d})`,'w-sword'));else if(s.dmg!=null)t.push(tile('Golpe',typeof s.dmg==='number'?s.dmg:s.dmg,typeof s.dmg==='number'?'de base':'','w-sword'));
 if(s.xp!=null)t.push(tile('XP',typeof s.xp==='number'?f(s.xp):s.xp,typeof s.xp==='number'?'por kill':'','x-xp'));
 if(s.o!=null)t.push(tile('Oro',Array.isArray(s.o)?`${f(s.o[0])}–${f(s.o[1])}`:s.o,Array.isArray(s.o)?(s.ou||'por kill'):'','x-coin'));
 if(s.lvl!=null)t.push(tile('Nivel',s.lvl,typeof s.lvl==='number'?'del jefe':'','x-crown'));
 if(s.r)t.push(tile('Reaparece',s.r,'','x-clock'));
 return t.join('')}
function renderBoss(id){const b=BOSS[id];if(!b)return false;const L=Math.min(80,Math.max(1,+sget('bossL')||58));
 const li=a=>`<ul class="clean">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 const extra=b.lootRe?ALL.filter(it=>b.lootRe.test(it.r.src||'')&&!b.loot.some(([n])=>n===it.n)).map(it=>[it.n,it.r.src]):[];
 const loot=[...b.loot,...extra].map(([n,w])=>`<li>${findItem(n)?il(n):`<b>${n}</b>`} <span class="note">${w}</span></li>`).join('');
 $('#jefeBody').innerHTML=`<p class="jback"><a href="#grimorio" data-to="g-jefes">← Volver al Bestiario</a></p>
 <div class="banner jban" style="--ac:${b.c}"><img src="${bImg(b)}" alt="Ilustración de la guía: ${b.n}" width="1200" height="520" decoding="async"><div class="bt"><p class="jtags"><span class="pill" style="--pc:${b.c}">${b.tag}</span> <span class="pill dim">${b.zone}</span></p><h2>${b.n}</h2><p class="lead">${b.lead}</p></div></div>
 ${b.mk?`<div class="ctl"><label class="fld">Tu nivel<input type="number" id="jL" min="1" max="80" value="${L}" inputmode="numeric"></label><p class="note" style="max-width:60ch">La vida y el golpe suben con tu nivel. Cambia el número para ver los tuyos.</p></div>`:''}
 <div class="tiles" id="jTiles">${bossTiles(b,L)}</div>
 <div class="g2"><div class="card"><header><h3 class="nm">${ic('x-map')}Dónde y cuándo</h3></header>${li(b.how)}${b.pos?`<p class="note">Coordenadas (x, z): ${b.pos[0]}, ${b.pos[1]}. <a href="#grimorio" data-to="g-mapa" data-mapf="${b.id}">Verlo en el mapa</a></p>`:''}</div>
 <div class="card"><header><h3 class="nm">${ic('w-sword')}Cómo pelea</h3></header>${li(b.mech)}</div></div>
 <div class="g2"><div class="card"><header><h3 class="nm">${ic('x-flag')}Consejos para vencerlo</h3></header>${li(b.tips)}</div>
 <div class="card"><header><h3 class="nm">${ic('x-chest')}Botín y premio</h3></header><ul class="clean">${loot}</ul>${b.lootNote?`<p class="note">${b.lootNote}</p>`:''}</div></div>
 <div class="card jlore"><header><h3 class="nm">${ic('x-book')}Su historia</h3></header>${b.lore.map(p=>`<p>${p}</p>`).join('')}${b.q?`<blockquote class="lore">«${b.q}»<cite>${b.qby}, texto del juego</cite></blockquote>`:''}${b.links?`<p class="jlinks">${b.links.map(([l,t,to])=>`<a class="btn sm" href="#${t}"${to?` data-to="${to}"`:''}>${l}</a>`).join(' ')}</p>`:''}</div>
 <div class="card"><header><h3>Otros jefes</h3></header><div class="bmini">${BOSSES.filter(x=>x.id!==b.id).map(x=>`<a href="#jefe-${x.id}" style="--ac:${x.c}"><img src="${bImg(x)}" alt="" width="1200" height="520" loading="lazy" decoding="async"><span>${x.n}</span></a>`).join('')}</div></div>`;
 const jl=$('#jL');if(jl)jl.addEventListener('input',()=>{const v=Math.min(80,Math.max(1,Math.round(+jl.value||1)));sset('bossL',v);$('#jTiles').innerHTML=bossTiles(b,v)});
 document.title=`${b.n} · Cursedon`;return true}
// Buscadores: los jefes también salen al buscar
SIDX.push(...BOSSES.map(b=>({n:b.n,t:'Jefe',s:norm(b.n+' '+b.alias),src:norm(b.zone+' '+b.tag),boss:b.id,c:b.c})));

// ===== js/app/31-tier.js =====
// Cursedon · Grimorio → Tier list: daño (calculado), armaduras (atributos en legendaria) y pasivas (criterio de la guía).
/* ---------- TIER LIST ---------- */
const TIERC={S:'#ff8a3d',A:'#d6a640',B:'#5fc8c0',C:'#8fa0b8',D:'#6f746c'};
const TL={L:60,cut:{S:.8,A:.55,B:.4,C:.25}};
// Daño: cada arma legendaria +0, a nivel 60, con el 40% de los puntos en Constitución y el resto repartido como más pega.
function tierDmg(L){const P=3*(L-1),pC=Math.round(P*.4),R=P-pC;
 return W.filter(w=>w.d>0).map(w=>{const mage=w.staff,gnt=wg(w.n)==='w-gaunt';let best=null;
  const t=x=>{const S=stats({pF:0,pD:0,pC,pI:0,w,a:null,g:null,rar:'l',ar:'l',gr:'l',up:0,...x});const est=S.dps==null;const v=est?S.avg*(1/Math.max(.55,w.cd||1)):S.dps;if(!best||v>best.v+1e-9)best={v,S,est,x}};
  if(gnt){for(let i=0;i<=R;i+=3)for(let d=0;d<=R-i;d+=3)t({pF:R-i-d,pD:d,pI:i})}else for(let d=0;d<=R;d++)t({pF:mage?0:R-d,pD:d,pI:mage?R-d:0});
  return{w,...best}}).sort((a,b)=>b.v-a.v)}
function tierOf(v,max){const r=v/max;return r>=TL.cut.S?'S':r>=TL.cut.A?'A':r>=TL.cut.B?'B':r>=TL.cut.C?'C':'D'}
let tTab=sget('tTab')||'dmg',tSty='all',TDMG=null;
function renderTier(){document.querySelectorAll('#tTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===tTab));
 document.querySelectorAll('.tpane').forEach(p=>p.hidden=p.dataset.t!==tTab);
 if(tTab==='dmg'){const all=TDMG||(TDMG=tierDmg(TL.L)),rows=all.filter(r=>tSty==='all'||styOf(r.w)===tSty),max=all[0].v;
  const by={S:[],A:[],B:[],C:[],D:[]};rows.forEach(r=>by[tierOf(r.v,max)].push(r));
  $('#tDmg').innerHTML=Object.entries(by).map(([k,a])=>`<div class="trow" style="--tc:${TIERC[k]}"><div class="tk">${k}</div><div class="tit">${a.length?a.map(r=>`<button type="button" class="tch" data-item="${norm(r.w.n)}" title="${r.w.n}">${itemIcon(r.w.n,'l')}<span><b>${r.w.n}</b><small>${f(r.v,0)}${r.est?' ≈':''} de daño/s · ${f(r.S.avg,0)} por golpe</small></span></button>`).join(''):'<span class="note">—</span>'}</div></div>`).join('')}
 if(tTab==='arm'){const rows=ARM.filter(a=>Object.keys(a.a).length).map(a=>{const L=ratt(a.a,'l');const sum=Object.entries(L).reduce((s,[k,v])=>s+(['C','F','D','I'].includes(k)?Math.max(0,v):0),0)+(a.p?4:0);const role=Object.entries(L).filter(([k])=>['C','F','D','I'].includes(k)).sort((x,y)=>y[1]-x[1]);return{a,L,sum,role}}).sort((x,y)=>y.sum-x.sum);
  const max=rows[0].sum,by={S:[],A:[],B:[],C:[]};rows.forEach(r=>by[r.sum/max>=.88?'S':r.sum/max>=.72?'A':r.sum/max>=.5?'B':'C'].push(r));
  const RN2={C:'CON',F:'FUE',D:'DES',I:'INT'};
  $('#tArm').innerHTML=Object.entries(by).map(([k,a])=>`<div class="trow" style="--tc:${TIERC[k]}"><div class="tk">${k}</div><div class="tit">${a.length?a.map(r=>`<button type="button" class="tch" data-item="${norm(r.a.n)}">${itemIcon(r.a.n,'l')}<span><b>${r.a.n}</b><small>${Object.entries(r.L).filter(([s])=>RN2[s]).map(([s,v])=>`${RN2[s]} ${v>0?'+':''}${v}`).join(' · ')}${r.a.p?' · ✦ '+r.a.p:''}</small></span></button>`).join(''):'<span class="note">—</span>'}</div></div>`).join('')}
 if(tTab==='pas'){const by={S:[],A:[],B:[],C:[]};PAS.forEach(p=>by[p[1]].push(p));
  $('#tPas').innerHTML=Object.entries(by).map(([k,a])=>`<div class="trow" style="--tc:${TIERC[k]}"><div class="tk">${k}</div><div class="tit tpas">${a.map(([n,t,pn,why])=>`<button type="button" class="tch" data-item="${norm(n)}">${itemIcon(n,'l')}<span><b>${pn}</b><small>${n}</small><small class="why">${why}</small></span></button>`).join('')}</div></div>`).join('')}}
// Pasivas: [objeto, tier, nombre de la pasiva o habilidad, por qué]
const PAS=[
 ['Báculo del Último Sepulturero','S','Marchitar','Hasta +20% de daño recibido para todo el grupo, también en jefes (Procesión, Heraldo). Ninguna otra sube el daño de todos.'],
 ['Báculo del Trino Juramento','S','Comunión de las Cenizas','+29% de daño en cada vuelta de 9 aciertos (+35% con la Armadura de las Tres Cenizas), sin gastar nada más.'],
 ['Hacha del Heraldo','S','Ascuas del Heraldo','Quemadura y +120 cada 14 s sobre un arma que ya pega rápido (1,1 s) y a 4 enemigos.'],
 ['Último Beso de Hyoika','S','Beso de Sangre','Cura mientras pegas y llega a 5 enemigos: aguante gratis en la ruta.'],
 ['Guanteletes Eléctricos','S','Embestida de rayo (habilidad)','La embestida cargada pega 9 veces tu golpe por 30 de maná y arrastra a lo que choca.'],
 ['Báculo de Luz Verde','S','Santuario Viviente','La única cura de grupo: un 5% de la vida por segundo durante 6 s para todos los que estén dentro.'],
 ['Réquiem del Velo','A','Florecimiento Carmesí','Remata a los que quedan por debajo del 15% y les hace daño extra a los jefes.'],
 ['Colmillo de las Profundidades','A','Instinto Abisal','+35% cada tercer golpe seguido, también contra jefes.'],
 ['Espada del Trino Juramento','A','Juramento Carmesí','Una onda del 50% del daño cada tercer impacto, con 3 objetivos.'],
 ['Lanza del Rey Goblin','A','Codicia del Rey Goblin','+3% de oro por baja: la mejor pasiva para el ranking de oro.'],
 ['Arco de Sangre','A','Diezmo Carmesí','+75% en el disparo tensado; cuesta un 5% de vida, pero devuelve parte al acertar.'],
 ['Daga del Velo Sombrío','A','Acechador','+75% al enemigo que aún no te vio: abre las peleas con un golpe enorme.'],
 ['Báculo de Oscuridad','A','Eclipse Interior','Daño por marca y los enemigos pegan menos 6 s (los jefes, la mitad; a la Procesión y al Heraldo, nada).'],
 ['Báculo de Sangre','A','Orbe Hemático','Sin gastar maná: el orbe crece con tu vida y pega muy fuerte. Nunca te baja del 10%.'],
 ['Armadura de las Tres Cenizas','A','Pacto de Cenizas','−10% de daño mágico y +20% a los juramentos del Báculo del Trino.'],
 ['Anillo de la Constelación Rota','A','Resonancia Astral','12 de maná cada 3 aciertos mágicos: con báculo casi no te quedas sin maná.'],
 ['Cosecha del Corazón Marchito','B','Cosecha Florecida','15% de dejar una flor que cura el 8% al tocarla: ayuda, pero al azar.'],
 ['Filo del Eclipse','B','Tajo del Eclipse','Una media luna que corta a los que tienes delante.'],
 ['Anillo del Juramento de las Tres Cenizas','B','Última Voluntad','+15% de daño mágico, pero solo con menos del 30% de vida.'],
 ['Conjunto de la Aurora Velada','B','Rocío del Alba','Te cura poco a poco con poca vida; mejor junto al Báculo de Luz Verde.'],
 ['Conjunto del Eclipse Arcano','B','Noche Interior','Cada 5 hechizos, debilita a los cercanos y devuelve maná.'],
 ['Conjunto de la Llama Carmesí','B','Sangre Encendida','Quema a los cercanos al recibir un golpe; con el Báculo de Sangre, bolas más baratas.'],
 ['Conjunto de la Escarcha','B','Corazón de Escarcha','Ralentiza al recibir un golpe; con el Báculo de Hielo, congela.'],
 ['Báculo de Hielo','B','Estallido Glacial','Control: congela el 20% de las veces y ralentiza; a los jefes no los congela.'],
 ['Alabarda de Hielo','B','Escarcha acumulada','Congela a la sexta marca; a los jefes solo los ralentiza.'],
 ['Arco de Hielo','B','Escarcha Acumulada','Congela 1,5 s cada tres flechas seguidas.'],
 ['Arco del Velo','B','Flecha Etérea','El disparo tensado atraviesa al primero y sigue al siguiente.'],
 ['Maza del Rey Gorvak','B','Furia de Gorvak','Aparta o tumba a lo que golpea: control, no daño.'],
 ['Daga Caprichosa','B','Runas caprichosas','Una runa al azar por golpe: daño, frío, rayo, cura, oro o crítico doble.'],
 ['Armadura de los Duendes de Hollín','B','Hollín en los talones','Rodar justo bajo un golpe te devuelve parte de la rodada.'],
 ['Anillo del Juramento Quebrado','B','Voluntad Inquebrantable','+20% al golpe cargado tras un parry perfecto: pide buen timing.'],
 ['Anillo del Acechador','B','Primer Sangrado','+25% al primer golpe a quien aún no te vio.'],
 ['Anillo del Último Brote','B','Renacimiento','El 15% de lo que te curas le llega al compañero más cercano.'],
 ['Filo de la Noche Roja','C','Contra de la Noche Roja','Solo rinde tras un parry perfecto.'],
 ['Arco de Oscuridad','C','Primer Susurro','Doble daño, pero no funciona en plena pelea.'],
 ['Báculo del Velo','C','Eco del Velo','El templario distrae, pero corta tu recuperación de maná.'],
 ['Anillo del instinto','C','Instinto de supervivencia','Solo +8% de velocidad con poca vida, cada 35 s.'],
 ['Hacha Goblin','C','Codicia goblin','+1% de oro por baja (la lanza del rey da +3%).'],
 ['Maza Orca','C','Furia Orca','Empujar aleja al enemigo de tu combo.']];
$('#tTabs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;tTab=b.dataset.t;sset('tTab',tTab);renderTier()});
$('#tSty').innerHTML=`<button type="button" data-s="all" aria-pressed="true">Todas</button>`+Object.entries(STY).map(([k,v])=>`<button type="button" data-s="${k}" aria-pressed="false">${v.n}</button>`).join('');
$('#tSty').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;tSty=b.dataset.s;document.querySelectorAll('#tSty button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderTier()});
renderTier();

// ===== js/app/32-forja-tengo.js =====
// Cursedon · Forja → «Con lo que tengo»: pones tus materiales y busca la mejor receta de cada objeto.
/* ---------- FORJA CON LO QUE TENGO ---------- */
// Criterio: más probabilidad del objeto × probabilidad de la rareza máxima del herrero; si empatan, la que gasta menos (valor al tendero).
const FT_UP=new Set(['pelaje velado','placa del juramento','fragmento de mana corrupto'].map(norm));
const FT_QC=[1,2,4,7,10,15,20,30,45,65,100,150,250,400];
const ftInv=(()=>{try{return JSON.parse(sget('ftInv')||'{}')}catch(e){return{}}})();
let ftSave=()=>sset('ftInv',JSON.stringify(ftInv));
$('#ftMats').innerHTML=FM.map(m=>`<label class="ftm"><span class="nm">${itemIcon(m.n,m.r)}<span>${m.n}${m.cat?' <small class="note">catalizador</small>':''}</span></span><input type="number" min="0" max="99999" inputmode="numeric" data-ft="${norm(m.n)}" value="${ftInv[norm(m.n)]||''}" placeholder="0"></label>`).join('');
$('#ftMats').addEventListener('input',e=>{const el=e.target.closest('[data-ft]');if(!el)return;const v=Math.max(0,Math.round(+el.value||0));if(v)ftInv[el.dataset.ft]=v;else delete ftInv[el.dataset.ft];ftSave();$('#ftCount').textContent=Object.keys(ftInv).length});
$('#ftCount').textContent=Object.keys(ftInv).length;
$('#ftClear').addEventListener('click',()=>{for(const k in ftInv)delete ftInv[k];ftSave();document.querySelectorAll('[data-ft]').forEach(el=>el.value='');$('#ftCount').textContent=0;$('#ftOut').innerHTML=''});
// Objetivos: todo lo que se forja, con su herrero
const FT_T=[];Object.entries(SM).forEach(([sk,s])=>{s.res.forEach(r=>{if(!FT_T.some(t=>t.n===r.n&&t.sk===sk))FT_T.push({n:r.n,sk,r,hid:false})});s.hid.forEach(h=>{if(!FT_T.some(t=>t.n===h.n&&t.sk===sk))FT_T.push({n:h.n,sk,r:h,hid:true})})});
const ftVal=m=>Math.max(1,m.npc||1);
// up: '0' no usa material de mejoras, '1' como mucho 1 de cada uno, 'all' sin límite
function ftSearch(t,inv0,up){const s=SM[t.sk],top=s.max;const inv={...inv0};if(up==='1')FT_UP.forEach(k=>{if(inv[k]>1)inv[k]=1});const own=FM.filter(m=>(inv[norm(m.n)]||0)>0&&!(up==='0'&&FT_UP.has(norm(m.n))));
 const others=(t.hid?s.hid.filter(h=>h.by===t.r.by):s.res).filter(r=>r.n!==t.n);
 const harm=m=>others.reduce((a,r)=>a+dot(m.a,r.a),0),rel=m=>dot(m.a,t.r.a);
 let pool;
 if(t.hid){const cats=own.filter(m=>m.cat&&(m.cat.t==='gen'?t.r.by===null:m.cat.k===t.r.by));if(!cats.length)return{why:'Falta su catalizador'};
  // con catalizador solo compiten los ocultos que abre: el resto es masa
  const fill=own.filter(m=>!m.cat).sort((a,b)=>(RW[b.r]/ftVal(b))-(RW[a.r]/ftVal(a))||harm(a)-harm(b)).slice(0,6);pool=[...cats.slice(0,2),...fill]}
 else{const useful=own.filter(m=>!m.cat&&rel(m)>0);if(!useful.length)return{why:'No tienes materiales con sus afinidades'};
  const rank=(a,b)=>rel(b)/(1+harm(b))-rel(a)/(1+harm(a));
  // 1) el mejor material para cada afinidad obligatoria del objeto (sin ella no puede salir)
  const mxA=Math.max(...Object.values(t.r.a)),req=Object.entries(t.r.a).filter(([,v])=>v>=mxA/2).map(([k])=>k);
  const cover=[];req.forEach(k=>{const c=useful.filter(m=>(m.a[k]||0)>0).sort((a,b)=>(b.a[k]/(1+harm(b)))-(a.a[k]/(1+harm(a))));c.slice(0,2).forEach(m=>{if(!cover.includes(m))cover.push(m)})});
  // 2) los que más suman al objeto y menos a los demás; 3) relleno que no suma al objeto, primero el que menos ayuda a los demás
  const rest=useful.filter(m=>!cover.includes(m)).sort(rank);
  const fill=own.filter(m=>!m.cat&&rel(m)===0).sort((a,b)=>harm(a)-harm(b)||RW[b.r]-RW[a.r]).slice(0,3);
  pool=[...cover,...rest].slice(0,Math.max(8,cover.length)).concat(fill)}
 pool=pool.slice(0,12);
 const mx=m=>inv[norm(m.n)];
 const grid=(m,G)=>{const a=G.filter(q=>q<=mx(m));if(!a.includes(mx(m))&&mx(m)<=G[G.length-1]*1.5)a.push(mx(m));return a};
 // puntaje: probabilidad del objeto × probabilidad de la rareza máxima; si empatan, la que gasta menos (tendero) y luego la que puedes repetir más veces
 const score=sl=>{const r=forge(t.sk,sl);let p=0;for(const x of r.res)if(x.n===t.n)p+=x.p;if(!p)return null;const rr=r.rar?r.rar[top]||0:0;let cost=0,reps=Infinity;for(const x of sl){cost+=x.q*ftVal(x.m);reps=Math.min(reps,Math.floor((inv0[norm(x.m.n)]||0)/x.q))}return{v:p*rr,p,rr,cost,reps}};
 const better=(a,b)=>!b||a.v>b.v+1e-9||(Math.abs(a.v-b.v)<=1e-9&&(a.cost<b.cost-1e-9||(Math.abs(a.cost-b.cost)<=1e-9&&a.reps>b.reps)));
 // Fase 1: todas las mezclas de 1 a 3 materiales del grupo con cantidades gruesas; se guarda la mejor de cada combinación
 const G1=[1,4,15,50,200],sets=new Map();
 const tryS=(key,sl)=>{const sc=score(sl);if(sc&&better(sc,sets.get(key)))sets.set(key,{...sc,sl:sl.map(x=>({m:x.m,q:x.q}))})};
 const n=pool.length,Q1=pool.map(m=>grid(m,G1));
 for(let i=0;i<n;i++)for(const qa of Q1[i]){tryS(`${i}`,[{m:pool[i],q:qa}]);
  for(let j=i+1;j<n;j++)for(const qb of Q1[j]){tryS(`${i},${j}`,[{m:pool[i],q:qa},{m:pool[j],q:qb}]);
   for(let k=j+1;k<n;k++)for(const qc of Q1[k])tryS(`${i},${j},${k}`,[{m:pool[i],q:qa},{m:pool[j],q:qb},{m:pool[k],q:qc}])}}
 if(!sets.size)return{why:'Con tus materiales no puede salir'};
 // Fase 2: las 6 mejores combinaciones con cantidades más finas y ajuste unidad a unidad
 const topSets=[...sets.values()].sort((a,b)=>b.v-a.v||a.cost-b.cost).slice(0,6);let best=null;
 for(const S of topSets){const ms=S.sl.map(x=>x.m),Q=ms.map(m=>grid(m,FT_QC));let loc=S;
  const tryL=sl=>{const sc=score(sl);if(sc&&better(sc,loc))loc={...sc,sl:sl.map(x=>({m:x.m,q:x.q}))}};
  if(ms.length===1)Q[0].forEach(a=>tryL([{m:ms[0],q:a}]));
  else if(ms.length===2)Q[0].forEach(a=>Q[1].forEach(b=>tryL([{m:ms[0],q:a},{m:ms[1],q:b}])));
  else Q[0].forEach(a=>Q[1].forEach(b=>Q[2].forEach(c=>tryL([{m:ms[0],q:a},{m:ms[1],q:b},{m:ms[2],q:c}]))));
  let moved=true,guard=0;while(moved&&guard++<400){moved=false;for(let i=0;i<loc.sl.length;i++)for(const d of[-20,-10,-5,-2,-1,1,2,5,10,20]){const sl=loc.sl.map(x=>({...x}));const q=sl[i].q+d;if(q<1||q>mx(sl[i].m))continue;sl[i].q=q;const sc=score(sl);if(sc&&better(sc,loc)){loc={...sc,sl};moved=true}}}
  if(better(loc,best))best=loc}
 return best}
async function ftRun(){const inv={...ftInv};if(!Object.keys(inv).length){$('#ftOut').innerHTML='<p class="note">Pon cuántos tienes de cada material.</p>';return}
 const up=$('#ftUp').value;sset('ftUp',up);$('#ftGo').disabled=true;const rows=[];
 for(let i=0;i<FT_T.length;i++){$('#ftOut').innerHTML=`<p class="note">Buscando… ${i+1} de ${FT_T.length}</p>`;await new Promise(r=>setTimeout(r,0));rows.push([FT_T[i],ftSearch(FT_T[i],inv,up)])}
 $('#ftGo').disabled=false;
 const ok=rows.filter(([,b])=>b.sl).sort((a,b)=>b[1].v-a[1].v),no=rows.filter(([,b])=>!b.sl);
 FT_LAST=ok;
 $('#ftOut').innerHTML=`<div class="scroll"><table><thead><tr><th>Objeto</th><th>Herrero</th><th>Mejor receta con lo que tienes</th><th class="n">Sale el objeto</th><th class="n">Rareza máxima</th><th class="n">Te alcanza para</th><th></th></tr></thead><tbody>${ok.map(([t,b],i)=>`<tr><td>${il(t.n,SM[t.sk].max,true)}</td><td>${SM[t.sk].n}</td><td>${b.sl.map(x=>`${x.q} ${x.m.n}`).join(' + ')}</td><td class="n">${pc(b.p,1)}</td><td class="n">${rdot(SM[t.sk].max)} ${pc(b.rr)}</td><td class="n">${(n=>n===1?'1 forja':`${f(n)} forjas`)(Math.min(...b.sl.map(x=>Math.floor((inv[norm(x.m.n)]||0)/x.q))))}</td><td><button class="btn sm" type="button" data-ftp="${i}">Probar</button></td></tr>`).join('')}</tbody></table></div>${no.length?`<details class="more"><summary>Lo que no puedes forjar todavía (${no.length})</summary><div class="mb"><ul class="clean">${no.map(([t,b])=>`<li>${il(t.n)} <span class="note">${SM[t.sk].n} · ${b.why}</span></li>`).join('')}</ul></div></details>`:''}<p class="note">«Probar» lo pasa al simulador de arriba para que veas la mezcla y la rareza. Confírmalo en la vista previa de la forja del juego antes de pagar.</p>`}
let FT_LAST=[];
$('#ftGo').addEventListener('click',ftRun);
document.addEventListener('click',e=>{const b=e.target.closest('[data-ftp]');if(!b)return;const[t,best]=FT_LAST[+b.dataset.ftp];setTable(t.sk,best.sl);goalSync(t.n,t.sk);go('forja','sim')});

{const v=sget('ftUp');if(v&&$('#ftUp').querySelector(`option[value="${v}"]`))$('#ftUp').value=v}

// ===== js/app/33-mapa-cofres.js =====
// Cursedon · Grimorio → Mapa: el terreno del cliente 0.6.0 con cofres, secretos, fogatas y jefes en sus coordenadas (x, z).
/* ---------- MAPA DE COFRES Y SECRETOS ---------- */
const MPC=[ // cofres: [nombre, x, z, contenido, zona]
 ['Cofre 1',138,41,'Foco Improvisado y pociones de maná','c'],['Cofre 2',130,113,'Pociones de vida y de maná','c'],['Cofre 3',114,151,'Hierro tosco y Piel','c'],
 ['Cofre 4',213,137,'<b>Anillo de Embestida</b> y Paja','c'],['Cofre 5 (junto a Nhal\'Kor)',393,307,'Hierro tosco, Diente de Orco y pociones de vida','c'],
 ['Cofre 6',427,460,'<b>Anillo de Furia</b>, Fragmento de Ritual y Piedra Arcana','c'],['Cofre épico de la catacumba',533,708,'<b>Báculo del Último Sepulturero</b>, Fragmento de Ritual y pociones','c'],
 ['Cofre de la colonia orca',321,249,'<b>Maza del Rey Gorvak</b>, Insignia del Rey Orco y pociones de vida','c'],
 ['Santuario Oculto',407,919,'<b>Filo del Eclipse</b> y 2 Colmillos de jabalí','a'],['Atalaya Templaria',799,1101,'<b>Armadura del Eclipse</b> y <b>Maza del Custodio</b>','a'],
 ['Cofre del Nigromante',644,1231,'<b>Anillo del Juramento Quebrado</b>, Placa, Pelaje y 2 Pergaminos','a'],['Mirador',814,1044,'<b>Anillo del Último Brote</b>, Núcleo de raíz viva y 2 Pajas','a'],
 ['Tormenta (en lo alto)',525,1255,'<b>Anillo de la Constelación Rota</b>, Tela, 15 pociones de vida y 10 de maná','a'],['Campamento',729,992,'<b>Vestimenta del Peregrino</b> y <b>Anillo del Acechador</b>','a'],
 ['Vado',463,1089,'<b>Lanza de la Arboleda</b> y 3 Pajas','a'],['Nido de la salamandra',328,1251,'Glándula y 2 Escamas (se abre al vencer a la salamandra)','a'],
 ['Cofre del pueblo',870,880,'Acero, Cristal, 2 Dientes de Orco y pociones','a'],['Nicho',311,1024,'10 pociones de vida y 5 de maná','a'],
 ['Exploradores',348,1203,'Hierro tosco, Pergamino y pociones de vida','a'],['Garganta',324,1173,'Pergamino y pociones de vida y maná','a'],
 ['Cofre del campamento goblin',804,1264,'<b>Armas del Veredicto</b>, 5 pociones de vida y 20 flechas (al ganar la apuesta)','a']];
const MPS=[ // secretos: [nombre, x, z, cómo, zona]
 ['Mago loco',33,427,'Apunta el centro de la cámara al destello de la punta de la torre durante 2 s, sin nada en medio. Háblale: 200 de oro y su nota (se la puedes dar a la rana).','c'],
 ['Encargo de Umbra',232,235,'Habla con Umbra en el fogón de los wisps, «Traeme algo de la Arboleda» (200 de oro), espera 5 min reales y háblale en el cementerio: Anillo del Reflector.','c'],
 ['Licántropo',110,50,'Mata 30 lobos de la Costa: aparece donde cae el último.','c'],["Nhal'Kor",379,295,'Derrótalo: no reaparece. Suelta su armadura.','c'],
 ['Campeón de Akatosh',806,1400,'Encuéntralo y gana el duelo: 3.000 de oro y los Guanteletes Eléctricos.','a'],['Darkrass',486,862,'Sale muy de vez en cuando por el camino de la entrada al campamento bandido. Gana el duelo: Espada de las Mil Sombras.','a'],
 ['La rana y su daga',460,1105,'La rana te regala la Daga Caprichosa.','a']];
const MPF=[['Fogata del Corazón',656,1221,'Junto al Corazón del Velo, sobre el Nigromante.'],['Entrada de la Arboleda',486,854,'El primer punto de viaje de la Arboleda.'],['Camino del Rey Orco',378,298,'Nueva en la 0.6.0, en el sitio de Nhal\'Kor, a ~80 m de la colonia orca.'],['Fogón de los wisps',232,232,'Al norte de Villa Rompiente, donde está Umbra.']];
// Nombres en el mapa: [nombre, x, z, nivel]. Nivel 0: regiones; 1: se ven siempre; 2: al acercar; 3: al acercar mucho.
const MPL=[['Costa Rompiente',560,120,0],['Arboleda del Velo',640,1418,0],
 ['Villa Rompiente',205,150,1],['Colonia orca',335,222,1],['Cementerio',300,442,1],['Catacumba de Veta Muerta',478,676,1],['Torre del mago',33,452,1],
 ['Aldea del Velo',872,856,1],['Capilla del Velo',788,1078,1],['Corazón del Velo',600,1196,1],['Torre de la Tormenta',522,1282,1],['Campamento goblin',804,1290,1],['Campamento bandido',740,962,1],['La Garganta',280,1160,1],
 ['Bosque de lobos',95,-14,2],['Paso de la Veta',480,782,2],['Claro de los lobos',430,990,2],['Hozadero de jabalíes',640,830,2],['Santuario oculto',405,940,2],['Puente roto',900,1015,2],['Cementerio del Velo',690,1150,2],['Lago de Cristal',300,1112,2],['Muelle',826,1458,2],
 ['Gruta de los Susurros',290,1040,3],['Nido Abisal',292,1236,3],['Cripta del Nigromante',641,1328,3]];
const MPK={cofre:['Cofres','#d6a640','x-chest'],secreto:['Secretos','#b07cff','x-moon'],fogata:['Fogatas','#ff8a3d','x-fire'],jefe:['Jefes','#e0525a','x-crown']};
const mpOn=new Set(Object.keys(MPK));let mpSel=null;
// La imagen cubre x de −150 a 1100 y z de −132 a 1468 (1.250 × 1.600 m), con el norte arriba.
const MW=1250,MH=1600,MXL=-150,MZT=1468,mpX=x=>(x-MXL)/MW*100,mpY=z=>(MZT-z)/MH*100;
function mpPts(){const P=[];
 MPC.forEach(([n,x,z,d,zz])=>P.push({k:'cofre',n,x,z,d,zone:zz}));MPS.forEach(([n,x,z,d,zz])=>P.push({k:'secreto',n,x,z,d,zone:zz}));
 MPF.forEach(([n,x,z,d])=>P.push({k:'fogata',n,x,z,d:d+' Viajar entre fogatas cuesta 500 de oro (más si hay más de 1,5 km) y pide el 60% de exploración.',zone:z>800?'a':'c'}));
 BOSSES.filter(b=>b.pos).forEach(b=>P.push({k:'jefe',n:b.n,x:b.pos[0],z:b.pos[1],d:b.lead,id:b.id,zone:b.pos[1]>800?'a':'c'}));
 return P.map((p,i)=>({...p,i}))}
const MPP=mpPts();
const mpV=$('#mpV'),mpC=$('#mpC'),mv={k:1,tx:0,ty:0,bw:0,bh:0,vw:0,vh:0};
function mpFit(){const r=mpV.getBoundingClientRect();if(!r.width||!r.height)return false;
 const cx=mv.bw?(r.width/2-mv.tx)/(mv.bw*mv.k):.5,cy=mv.bh?(r.height/2-mv.ty)/(mv.bh*mv.k):.5;
 mv.vw=r.width;mv.vh=r.height;const s=Math.min(r.width/MW,r.height/MH);mv.bw=MW*s;mv.bh=MH*s;
 mpC.style.width=mv.bw+'px';mpC.style.height=mv.bh+'px';mpC.style.setProperty('--bw',mv.bw+'px');mv.tx=r.width/2-cx*mv.bw*mv.k;mv.ty=r.height/2-cy*mv.bh*mv.k;mpClamp();mpApply();return true}
function mpClamp(){const w=mv.bw*mv.k,h=mv.bh*mv.k;
 mv.tx=w<=mv.vw?(mv.vw-w)/2:Math.min(0,Math.max(mv.vw-w,mv.tx));mv.ty=h<=mv.vh?(mv.vh-h)/2:Math.min(0,Math.max(mv.vh-h,mv.ty))}
function mpApply(anim){mpC.style.transition=anim?'transform .4s cubic-bezier(.2,.7,.2,1)':'none';
 mpC.style.transform=`translate(${mv.tx}px,${mv.ty}px) scale(${mv.k})`;mpC.style.setProperty('--ik',1/mv.k);
 // marcadores algo más pequeños con el mapa lejos y en pantallas angostas
 const ps=Math.min(1,(mv.bw<420?.62:.78)+(mv.k-1)*.16);mpC.style.setProperty('--ps',ps.toFixed(3));
 mpV.dataset.z=mv.k>=2.6?3:mv.k>=1.5?2:1;$('#mpZo').disabled=mv.k<=1.001;$('#mpZi').disabled=mv.k>=5.999}
function mpZoomAt(f,cx,cy,anim){const nk=Math.min(6,Math.max(1,mv.k*f)),q=nk/mv.k;mv.tx=cx-(cx-mv.tx)*q;mv.ty=cy-(cy-mv.ty)*q;mv.k=nk;mpClamp();mpApply(anim)}
function mpFocus(x,z,k){if(!mpFit())return;mv.k=Math.max(mv.k,k||2.6);mv.tx=mv.vw/2-mpX(x)/100*mv.bw*mv.k;mv.ty=mv.vh/2-mpY(z)/100*mv.bh*mv.k;mpClamp();mpApply(true)}
function mpInfoHTML(p){return p?`<div class="nm" style="gap:10px"><span class="medal" style="--ac:${MPK[p.k][1]}">${ic(MPK[p.k][2])}</span><div><b style="font-size:18px">${p.n}</b><br><span class="note">${MPK[p.k][0].slice(0,-1)} · ${p.zone==='a'?'Arboleda del Velo':'Costa Rompiente'} · (${p.x}, ${p.z})</span></div></div><p>${p.d}</p>${p.id?`<p><a class="btn sm" href="#jefe-${p.id}">Ver la página del jefe</a></p>`:''}`:'<p class="note">Toca un punto del mapa para ver qué hay. Arrastra para moverte; acerca con la rueda, pellizcando o con los botones.</p>'}
function renderMapa(){
 document.querySelectorAll('#mpF button').forEach(b=>b.setAttribute('aria-pressed',mpOn.has(b.dataset.k)));
 $('#mpPins').innerHTML=MPP.filter(p=>mpOn.has(p.k)).sort((a,b)=>b.z-a.z).map(p=>`<button type="button" class="mpin k-${p.k}${mpSel===p.i?' sel':''}" data-mp="${p.i}" style="left:${mpX(p.x).toFixed(3)}%;top:${mpY(p.z).toFixed(3)}%;--ac:${MPK[p.k][1]}" aria-label="${p.n} (${MPK[p.k][0].slice(0,-1).toLowerCase()})" title="${p.n}">${ic(MPK[p.k][2])}</button>`).join('');
 const p=MPP[mpSel];$('#mpInfo').innerHTML=mpInfoHTML(p);
 $('#mpPop').innerHTML=p?`<button type="button" class="pm" data-mpx aria-label="Cerrar">✕</button>${mpInfoHTML(p)}`:'';$('#mpPop').hidden=!p;
 const grp=(k,zone)=>MPP.filter(p=>p.k===k&&p.zone===zone);
 $('#mpList').innerHTML=['a','c'].map(z=>`<div><h4>${z==='a'?'Arboleda del Velo':'Costa Rompiente'}</h4>${Object.keys(MPK).filter(k=>mpOn.has(k)&&grp(k,z).length).map(k=>`<p class="note" style="margin:8px 0 4px"><b style="color:${MPK[k][1]}">${MPK[k][0]}</b></p><ul class="clean mpl2">${grp(k,z).map(p=>`<li><button type="button" class="linkb${mpSel===p.i?' on':''}" data-mp="${p.i}" data-go="1">${p.n}</button> <span class="note">(${p.x}, ${p.z})</span></li>`).join('')}</ul>`).join('')}</div>`).join('')}
// capas fijas: nombres, cuadrícula de 100 m y el camino por donde sale Darkrass
$('#mpLab').innerHTML=MPL.map(([n,x,z,t])=>`<span class="mlab t${t}" style="left:${mpX(x).toFixed(3)}%;top:${mpY(z).toFixed(3)}%">${n}</span>`).join('');
(()=>{let g='';for(let x=-100;x<=1100;x+=100)g+=`<line x1="${x-MXL}" y1="0" x2="${x-MXL}" y2="${MH}"/>`;for(let z=-100;z<=1400;z+=100)g+=`<line x1="0" y1="${MZT-z}" x2="${MW}" y2="${MZT-z}"/>`;
 let t='';for(let x=0;x<=1000;x+=200)t+=`<span class="glab" style="left:${mpX(x)}%;top:1.2%">x ${x}</span>`;for(let z=0;z<=1400;z+=200)t+=`<span class="glab" style="left:1.6%;top:${mpY(z)}%">z ${z}</span>`;
 $('#mpOver').innerHTML=`<svg viewBox="0 0 ${MW} ${MH}" preserveAspectRatio="none" aria-hidden="true"><g class="mpgl">${g}</g><path class="mpdk" d="M${486-MXL} ${MZT-862}L${655-MXL} ${MZT-960}"/></svg>${t}`})();
$('#mpF').innerHTML=Object.entries(MPK).map(([k,[l,c]])=>`<button type="button" data-k="${k}" aria-pressed="true" style="--ac:${c}">${l} (${MPP.filter(p=>p.k===k).length})</button>`).join('');
$('#mpF').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;mpOn.has(k)?mpOn.delete(k):mpOn.add(k);if(mpSel!=null&&!mpOn.has(MPP[mpSel].k))mpSel=null;renderMapa()});
$('#mpG').addEventListener('change',e=>mpV.classList.toggle('grid',e.target.checked));
$('#mpN').addEventListener('change',e=>mpV.classList.toggle('nolab',!e.target.checked));
const mpPick=(i,go)=>{mpSel=+i;mpOn.add(MPP[mpSel].k);renderMapa();const p=MPP[mpSel];
 if(go){mpFocus(p.x,p.z,2.6);if(!mpV.classList.contains('full'))mpV.scrollIntoView({block:'nearest',behavior:'smooth'})}
 else if(matchMedia('(max-width:900px)').matches&&!mpV.classList.contains('full'))$('#mpInfo').scrollIntoView({block:'nearest',behavior:'smooth'})};
// moverse: arrastrar, pellizcar, rueda, doble toque, teclado y botones
let mpDrag=false;const mpPtr=new Map();let mpG0=null;
const mpRel=e=>{const r=mpV.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
mpV.addEventListener('pointerdown',e=>{if(e.target.closest('.mpctl,.mppop'))return;mpPtr.set(e.pointerId,mpRel(e));mpDrag=false;
 const P=[...mpPtr.values()];mpG0=P.length===2?{d:Math.hypot(P[0][0]-P[1][0],P[0][1]-P[1][1]),m:[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2],k:mv.k,tx:mv.tx,ty:mv.ty}:{s:P[0],tx:mv.tx,ty:mv.ty}});
mpV.addEventListener('pointermove',e=>{const r=mpRel(e);
 if(e.pointerType==='mouse'){const wx=MXL+(r[0]-mv.tx)/(mv.bw*mv.k)*MW,wz=MZT-(r[1]-mv.ty)/(mv.bh*mv.k)*MH;$('#mpXY').textContent=wx>=MXL&&wx<=MXL+MW&&wz<=MZT&&wz>=MZT-MH?`x ${Math.round(wx)} · z ${Math.round(wz)}`:''}
 if(!mpPtr.has(e.pointerId))return;mpPtr.set(e.pointerId,r);const P=[...mpPtr.values()];
 if(P.length===1&&mpG0&&mpG0.s){const dx=r[0]-mpG0.s[0],dy=r[1]-mpG0.s[1];if(!mpDrag&&Math.hypot(dx,dy)<6)return;
  if(!mpDrag){mpDrag=true;mpV.setPointerCapture(e.pointerId);mpV.classList.add('drag')}mv.tx=mpG0.tx+dx;mv.ty=mpG0.ty+dy;mpClamp();mpApply()}
 else if(P.length===2&&mpG0&&mpG0.d){mpDrag=true;const d=Math.hypot(P[0][0]-P[1][0],P[0][1]-P[1][1]),m=[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2];
  const nk=Math.min(6,Math.max(1,mpG0.k*d/mpG0.d)),q=nk/mpG0.k;mv.k=nk;mv.tx=m[0]-(mpG0.m[0]-mpG0.tx)*q;mv.ty=m[1]-(mpG0.m[1]-mpG0.ty)*q;mpClamp();mpApply()}});
const mpUp=e=>{mpPtr.delete(e.pointerId);mpV.classList.remove('drag');const P=[...mpPtr.values()];mpG0=P.length===1?{s:P[0],tx:mv.tx,ty:mv.ty}:null;if(P.length)mpDrag=true};
['pointerup','pointercancel'].forEach(t=>mpV.addEventListener(t,mpUp));
mpV.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')$('#mpXY').textContent=''});
mpV.addEventListener('click',e=>{if(mpDrag){e.stopPropagation();e.preventDefault();mpDrag=false}},true);
mpV.addEventListener('wheel',e=>{e.preventDefault();const r=mpRel(e);mpZoomAt(Math.exp(-Math.max(-120,Math.min(120,e.deltaY))*.0022),r[0],r[1])},{passive:false});
mpV.addEventListener('dblclick',e=>{if(e.target.closest('.mpctl,.mppop,.mpin'))return;const r=mpRel(e);mpZoomAt(2,r[0],r[1],true)});
mpV.addEventListener('keydown',e=>{if(e.target!==mpV)return;const st=70,m={ArrowLeft:[st,0],ArrowRight:[-st,0],ArrowUp:[0,st],ArrowDown:[0,-st]}[e.key];
 if(m){e.preventDefault();mv.tx+=m[0];mv.ty+=m[1];mpClamp();mpApply(true)}else if(e.key==='+'||e.key==='=')mpZoomAt(1.5,mv.vw/2,mv.vh/2,true);else if(e.key==='-')mpZoomAt(1/1.5,mv.vw/2,mv.vh/2,true);else if(e.key==='0'){mv.k=1;mpClamp();mpApply(true)}else if(e.key==='Escape'&&mpV.classList.contains('full'))mpFull(false)});
$('#mpZi').onclick=()=>mpZoomAt(1.6,mv.vw/2,mv.vh/2,true);$('#mpZo').onclick=()=>mpZoomAt(1/1.6,mv.vw/2,mv.vh/2,true);$('#mpZr').onclick=()=>{mv.k=1;mpClamp();mpApply(true)};
function mpFull(on){mpV.classList.toggle('full',on);document.body.classList.toggle('mpfull',on);$('#mpFs').setAttribute('aria-pressed',on);$('#mpFs').setAttribute('aria-label',on?'Salir de pantalla completa':'Pantalla completa');requestAnimationFrame(mpFit);if(on)mpV.focus()}
$('#mpFs').onclick=()=>mpFull(!mpV.classList.contains('full'));
new ResizeObserver(()=>mpFit()).observe(mpV);
$('#g-mapa').addEventListener('click',e=>{if(e.target.closest('[data-mpx]')){mpSel=null;renderMapa();return}const m=e.target.closest('[data-mp]');if(m)mpPick(m.dataset.mp,!!m.dataset.go)});
document.addEventListener('click',e=>{const a=e.target.closest('[data-mapf]');if(!a)return;const p=MPP.find(x=>x.id===a.dataset.mapf);if(p){mpOn.add('jefe');mpSel=p.i;renderMapa();setTimeout(()=>mpFocus(p.x,p.z,2.6),80)}});
renderMapa();mpFit();

// ===== js/app/34-portada.js =====
// Fragmentos del Grimorio · Portada: ascuas sobre la lámina y el «Fragmento del día».
/* ---------- ascuas (canvas sobre la ilustración; se apagan con «menos movimiento») ---------- */
{const cv=$('#embers'),calm=matchMedia('(prefers-reduced-motion: reduce)');
 if(cv&&cv.getContext){const g=cv.getContext('2d'),P=[];let W=0,H=0,dpr=1,on=false,raf=0,last=0;
  const sprite=(c0,c1)=>{const s=document.createElement('canvas');s.width=s.height=32;const x=s.getContext('2d'),r=x.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,c0);r.addColorStop(.35,c1);r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,32,32);return s};
  const SP=[sprite('rgba(255,236,180,1)','rgba(230,170,70,.55)'),sprite('rgba(255,214,150,1)','rgba(220,120,40,.5)'),sprite('rgba(230,205,255,1)','rgba(150,90,230,.5)')];
  const seed=(p,fresh)=>{p.x=Math.random()*W;p.y=fresh?Math.random()*H:H+10+Math.random()*30;p.vy=-(10+Math.random()*26);p.vx=(Math.random()-.5)*6;p.r=2+Math.random()*5;p.ph=Math.random()*6.28;p.sw=6+Math.random()*14;p.k=Math.random()<.18?2:Math.random()<.5?1:0;p.a=.35+Math.random()*.55;return p};
  const size=()=>{const b=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0);
   const n=Math.min(70,Math.round(W*H/7000));while(P.length<n)P.push(seed({},true));P.length=n};
  const frame=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
   for(const p of P){p.y+=p.vy*dt;p.ph+=dt*1.4;const x=p.x+Math.sin(p.ph)*p.sw;const fade=Math.max(0,Math.min(1,p.y/(H*.35)));
    if(p.y<-12)seed(p,false);g.globalAlpha=p.a*fade*(.75+.25*Math.sin(p.ph*3));const s=p.r*4;g.drawImage(SP[p.k],x-s/2,p.y-s/2,s,s)}
   g.globalAlpha=1;if(on)raf=requestAnimationFrame(frame)};
  const run=v=>{if(v&&!calm.matches&&!document.hidden){if(!on){on=true;size();last=performance.now();raf=requestAnimationFrame(frame)}}else{on=false;cancelAnimationFrame(raf);if(calm.matches)g.clearRect(0,0,W,H)}};
  let vis=false;new IntersectionObserver(e=>{vis=e[0].isIntersecting;run(vis)}).observe(cv);
  document.addEventListener('visibilitychange',()=>run(vis));calm.addEventListener?.('change',()=>run(vis));
  new ResizeObserver(()=>{if(on)size()}).observe(cv)}}

/* ---------- Fragmento del día: una pieza del Grimorio y un consejo del escriba ---------- */
const FRAG_TIPS=[
 ['Lo que vendes en el mercado no entra en tu bolsa hasta que tocas «Cobrar ganancias»: cóbralo antes de que cuente el ranking de oro.','#grimorio','g-mercado','Cómo funciona el mercado'],
 ['Morir quita el 20% de la XP que llevas en tu nivel. Lo arriesgado, mejor justo después de subir.','#grimorio','g-rankings','Los rankings'],
 ['El Nigromante vuelve 15 minutos después de caer, y solo si no hay nadie a menos de 30 m de su altar. No lo esperes encima.','#farmeo','rmap','Ver la ruta'],
 ['La Procesión de las Tres Cenizas da el 10% de la XP de tu nivel a cada jugador del grupo: nadie la reparte.','#farmeo','procesion','La Procesión'],
 ['Los acertijos de la Procesión: a La Carne, «Su voluntad»; a La Ceniza, «La memoria»; a El Ocaso, «Una eternidad sin propósito».','#farmeo','procesion','La Procesión'],
 ['En Torven y en la Forja Astral, una mesa con masa 25 o más sale legendaria siempre.','#forja','sim','Abrir el simulador'],
 ['Con un catalizador en la mesa se abren los objetos ocultos del herrero, y los demás materiales solo suman masa.','#forja','sim','Abrir el simulador'],
 ['Desde la 0.6.0 la rareza sube los atributos de armaduras y anillos: una legendaria da ×1,4.','#build','calc','Arma tu build'],
 ['Las pociones curan además el 10% de tu vida máxima, y hasta el 26% con las mejoras de Maika.','#grimorio','g-pociones','El recetario de Maika'],
 ['La reaparición corre con el reloj real: salir del juego entre vueltas no la detiene.','#farmeo','rmap','Ver la ruta'],
 ['Cada punto de Destreza da 0,3% de crítico, hasta 30% con Destreza 100. Un crítico pega ×1,5.','#build','calc','Arma tu build'],
 ['Con guanteletes, la embestida cargada pega ×9 del golpe por 30 de maná: la Inteligencia te da más embestidas.','#build','calc','Arma tu build'],
 ['El rayo del Báculo del Último Sepulturero hace que el jefe reciba hasta un 20% más de daño de todo el grupo.','#clanes','heraldo','El Heraldo del Clan'],
 ['Las misiones diarias cambian a las 22:00 de Colombia; las esencias extra del Nigromante, a las 19:00.','#calendario','cDaily','Las diarias'],
 ['El clan que manda una zona gana +10% de XP y de oro en ella. La semana se cierra el domingo hacia las 19:00.','#clanes','zonas','La guerra por zonas'],
 ['La Fogata del Camino del Rey Orco, junto a la colonia orca, es la puerta más cercana a la Procesión.','#grimorio','g-mapa','Ver el mapa'],
 ['El Huevo de Salamandra cae una de cada veinte veces, y siempre épico.','#grimorio','g-drops','El botín'],
 ['Valhen forja hasta épica; para una legendaria hace falta Torven o la Forja Astral.','#forja','fSmiths','Los herreros'],
 ['Un pedido de compra acepta rareza igual o mayor: si vendes un épico a un pedido de raro, cobras precio de raro.','#grimorio','g-mercado','Cómo funciona el mercado'],
 ['Las mejoras de +4 a +6 se hacen con Torven, piden Pelaje, Placa y Fragmento de maná, y nunca fallan.','#forja','mejoras','Mejoras de armas']];
function renderFrag(){const a=$('#fragA'),b=$('#fragB');if(!a||!b)return;
 const day=Math.floor((Date.now()-5*3600e3)/864e5),h=n=>((n*2654435761)>>>0);
 $('#fragD').textContent=new Date(day*864e5).toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
 const items=[...W.map(r=>[r,'Arma']),...ARM.map(r=>[r,'Armadura']),...RING.map(r=>[r,'Anillo'])].filter(([r])=>pasOf(r).fx);
 const beasts=[...MOBS.map(m=>m.k),...OTH.filter(o=>o.grp==='jefe'||o.boss).map(o=>o.k)].filter((k,i,l)=>l.indexOf(k)===i);
 if(day%2===0&&items.length){const[r,t]=items[h(day)%items.length],P=pasOf(r);
  a.innerHTML=`<span class="frk">De la armería</span><div class="frh">${itemIcon(r.n,null,'lg')}<div><b>${r.n}</b><small>${t}${P.name?`, con «${P.name}»`:''}</small></div></div><p>${P.fx}</p>${r.src?`<p class="note">Dónde sale: ${r.src}</p>`:''}<button type="button" class="btn sm" data-fi="${norm(r.n)}">Abrir su ficha</button>`}
 else{const k=beasts[h(day)%beasts.length],m=M[k],o=OTH.find(x=>x.k===k),xp=m?m.xp:o?o.xp:0,oro=m?m.o:o?o.o:null;
  const dr=(MDROP[k]||[]).map(d=>[d[0],dropEff(d)]).filter(d=>d[1]<1).sort((x,y)=>x[1]-y[1])[0];
  a.innerHTML=`<span class="frk">Del bestiario</span><div class="frh">${mobI(k,'lg')}<div><b>${MOBNAME(k)}</b><small>${m?'Arboleda del Velo':o?o.zone:'Jefe'}</small></div></div><p>Da ${f(xp)} XP${oro&&oro[1]?` y de ${f(oro[0])} a ${f(oro[1])} de oro`:''}${m?`; reaparece en ${m.r}`:''}.</p>${dr?`<p class="note">Lo más raro que suelta: ${dr[0]} (${pc(dr[1],dr[1]<.1?1:0)} por kill).</p>`:''}<button type="button" class="btn sm" data-fm="${k}">Abrir su ficha</button>`}
 const[tx,href,to,lab]=FRAG_TIPS[h(day+7919)%FRAG_TIPS.length];
 b.innerHTML=`<span class="frk">Consejo del escriba</span><p class="frt">${tx}</p><a href="${href}" data-to="${to}">${lab}</a>`;
 a.onclick=e=>{const x=e.target.closest('[data-fi],[data-fm]');if(!x)return;if(x.dataset.fi)openItem(x.dataset.fi);else openMob(x.dataset.fm)}}
renderFrag();

// ===== js/app/35-direcciones.js =====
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

// ===== js/app/99-arranque.js =====
// Cursedon · Arranque: dibuja todas las pestañas y abre la del enlace.
$('#chN1').textContent=`${ALL.length-2} objetos: materiales, armas, armaduras, anillos y monturas`;$('#chN2').textContent=`${MOBS.length} mobs: vida a tu nivel, XP y reaparición`;$('#chN3').textContent='Qué suelta cada mob y cuántos kills hacen falta';$('#chN4').textContent='Las 8 recetas de Maika, quién las vende y cuánto curan';$('#chN5').textContent='Las armas que más pegan, las mejores armaduras y pasivas';$('#chN6').textContent='El mundo del juego con cofres, secretos, fogatas y jefes';$('#chN7').textContent='Cómo cuentan nivel, oro y kills, y cuánto te falta';$('#chN8').textContent='Cómo funciona el mercado y de dónde sale el oro';$('#chN2').textContent=`${MOBS.length} mobs y ${BOSSES.length} jefes con su página`;
renderMobs();renderOthers();renderLuck();{const m=sget('min');if(paceK==='otro'&&m)$('#pMin').value=m}setPace(paceK);renderObj();setProfit();renderForge();renderBuild();renderClan();renderZonas();renderVal();renderXp();renderHoy();show();if(typeof abrirPropia==='function')abrirPropia();
limit('pProd',8,'Ver todo lo que suelta');{const i=DAILY.findIndex(r=>r.d===gameDay());limit('cDaily',7,'Ver todos los días',Math.max(0,i))}
setTable('torven',parseRec(REC[0][2]));goalSync(REC[0][0],REC[0][1]);
setInterval(renderHoy,60000);
const topB=$('#toTop');addEventListener('scroll',()=>{topB.hidden=scrollY<900},{passive:true});topB.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));

// ===== js/auth/discord.js =====
// Cursedon · Inicio de sesión con Discord (preparado y APAGADO por defecto).
// Se activa en data/meta.json: "discord": { "enabled": true, "clientId": "<id de tu aplicación de Discord>" }.
// Pasos en docs/DISCORD.md. Por ahora solo muestra el nombre y el avatar del jugador;
// más adelante servirá para guardar builds o aportes con su cuenta. Nadie necesita entrar para usar la página.
const CurDiscord = (() => {
  const cfg = (window.DATA && DATA.meta && DATA.meta.discord) || {};
  const KEY_USER = 'cur:discord:user', KEY_TOKEN = 'cur:discord:token', KEY_STATE = 'cur:discord:state';
  const enActividad = /\.discordsays\.com$/.test(location.hostname); // dentro de Discord ya se sabe quién es
  const enabled = () => !!(cfg.enabled && cfg.clientId) && !enActividad;
  const base = () => location.href.split('#')[0].split('?')[0].replace(/[^/]*$/, '');
  const redirectUri = () => base() + 'auth/discord.html';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function login() {
    const state = Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(36)).join('');
    sessionStorage.setItem(KEY_STATE, state);
    const u = new URL('https://discord.com/oauth2/authorize');
    u.search = new URLSearchParams({ client_id: cfg.clientId, response_type: 'token', redirect_uri: redirectUri(),
      scope: (cfg.scopes || ['identify']).join(' '), state }).toString();
    location.href = u.toString();
  }
  function user() { try { return JSON.parse(localStorage.getItem(KEY_USER) || 'null'); } catch (e) { return null; } }
  function logout() { localStorage.removeItem(KEY_USER); sessionStorage.removeItem(KEY_TOKEN); render(); }
  function avatar(u) {
    if (u.avatar) return `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=64`;
    let i = 0; try { i = Number((BigInt(u.id) >> 22n) % 6n); } catch (e) {}
    return `https://cdn.discordapp.com/embed/avatars/${i}.png`;
  }
  function render() {
    const el = document.getElementById('hdAuth');
    if (!el) return;
    if (!enabled()) { el.hidden = true; el.innerHTML = ''; return; }
    el.hidden = false;
    const u = user();
    el.innerHTML = u
      ? `<img src="${avatar(u)}" alt=""><span>${esc(u.global_name || u.username)}</span><button type="button" class="btn sm" id="dcOut">Salir</button>`
      : `<button type="button" class="btn discord" id="dcIn">Entrar con Discord</button>`;
    const bin = el.querySelector('#dcIn'), bout = el.querySelector('#dcOut');
    if (bin) bin.addEventListener('click', login);
    if (bout) bout.addEventListener('click', logout);
  }
  render();
  // Enlace del pie «Añadir la app a Discord» (cuenta o servidor), con el Client ID de data/meta.json.
  const add = document.getElementById('dcApp');
  if (add && cfg.clientId) add.href = 'https://discord.com/oauth2/authorize?client_id=' + encodeURIComponent(cfg.clientId);
  return { enabled, login, logout, user, redirectUri };
})();
