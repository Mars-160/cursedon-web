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
