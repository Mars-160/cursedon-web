// Cursedon · Mercado: tendero y «Qué se vende y a cuánto».
/* ---------- MERCADO: tendero ---------- */
const NI=[...MATS.filter(m=>m.npc).map(m=>({n:m.n,t:'Material',b:m.npc,mat:1})),...W.filter(w=>w.b!=null).map(w=>({n:w.n,t:'Arma',b:w.b,w:1})),...ARM.map(a=>({n:a.n,t:'Armadura',b:a.b})),...RING.map(a=>({n:a.n,t:'Anillo',b:a.b})),...MOUNT.map(a=>({n:a.n,t:'Montura',b:a.b}))];
$('#nItem').innerHTML=['Material','Arma','Armadura','Anillo','Montura'].map(t=>`<optgroup label="${t}">${NI.map((x,i)=>x.t===t?`<option value="${i}">${x.n}</option>`:'').join('')}</optgroup>`).join('');
$('#nItem').value=String(NI.findIndex(x=>x.n==='Réquiem del Velo'));
function renderNpc(){const it=NI[+$('#nItem').value];const fixed=it.b<0||it.mat;$('#nRar').disabled=fixed;$('#nUp').disabled=!it.w;const r=fixed?0:+$('#nRar').value,u=it.w?+$('#nUp').value:0;
 const p=(it.b<0?-it.b:rh(it.b*MUL[r]))+15*u;
 $('#nOut').innerHTML=`<div class="tile" style="display:flex;align-items:center;gap:14px">${itemIcon(it.n,it.mat||it.b<0?null:RK[r],'lg')}<div><span>${it.t}</span><br><b style="font-size:20px">${it.n}</b></div></div>`+[tile('El tendero paga',f(p),it.mat?'por unidad; los materiales cuentan como comunes':it.b<0?'precio fijo, sin bonus de rareza':`base ${it.b} × ${f(MUL[r],1)}${u?` + ${15*u} por la mejora`:''}`),tile('Precio que sugiere el juego',f(p*2),'2 × tendero al publicar','x-scale')].join('')}
['#nItem','#nRar','#nUp'].forEach(s=>$(s).addEventListener('change',renderNpc));

/* ---------- mercado: qué se vende (data/market.json) ---------- */
{const mk=DATA.market,li=a=>a.map(x=>`<li>${x}</li>`).join('');$('#mkLead').innerHTML=mk.lead;$('#mkSell').innerHTML=li(mk.sells);$('#mkNoSell').innerHTML=li(mk.nosell);
 $('#mkSales').innerHTML=mk.sales.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');$('#mkOffT').textContent=mk.offersTitle;$('#mkOffers').innerHTML=mk.offers.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}

