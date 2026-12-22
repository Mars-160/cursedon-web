// Cursedon · Calendario y diarias.
/* ---------- CALENDARIO ---------- */
$('#cDaily').innerHTML=`<thead><tr><th>Día de juego</th><th>Misiones (oro)</th><th class="n">Oro total</th></tr></thead><tbody>${DAILY.map(r=>`<tr data-d="${r.d}"><td style="white-space:nowrap">${dlab(r.d)}</td><td><span class="chips">${r.q.map(c=>`<span class="chip2" style="padding:3px 10px 3px 6px">${ic(DQI[c[0]],'width:20px;height:20px;--ac:var(--acc)')}${DQ[c][0]} · ${f(DQ[c][1])}</span>`).join('')}</span></td><td class="n">${f(r.q.reduce((a,c)=>a+DQ[c][1],0))}</td></tr>`).join('')}</tbody>`;
