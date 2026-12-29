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
