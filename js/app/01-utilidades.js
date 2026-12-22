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
