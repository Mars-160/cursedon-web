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
