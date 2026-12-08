/* «Contesta como en el examen»: motor común de preguntas de desarrollo (Biología, Historia, Lengua…).
   Cada materia define window.CONTESTA (ver biologia/contesta/preguntas.js) y carga este archivo.
   Laura escribe su respuesta y la corrige la IA (/api/corregir): qué ideas clave tiene, cuáles le faltan o están mal,
   una pista para mejorar sin darle la solución, un consejo de redacción y sus faltas de ortografía.
   Puede reescribirla para subir nota (hasta 3 intentos) y al final ve la respuesta modelo.
   Sin conexión o sin IA, corrige por palabras clave (re de cada idea). */
(function () {
'use strict';
const C = window.CONTESTA;
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strip = s => String(s || '').replace(/<[^>]+>/g, '');
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/₂/g, '2').replace(/\s+/g, ' ');
const fmt = x => String(x).replace('.', ',');
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const MAX_INT = 3, ROUND = 4;

const TIPOS = {
  explica: { v: '✍️ Explica', como: 'Cuenta <b>qué es y cómo funciona</b> con frases completas, como si se lo explicaras a alguien que no ha estudiado el tema.' },
  clasifica: { v: '🗂️ Clasifica', como: 'Di <b>según qué</b> se clasifican, nombra <b>cada tipo</b>, cuenta cómo es y pon <b>un ejemplo</b> de cada uno.' },
  compara: { v: '⚖️ Compara', como: 'Primero di <b>en qué se parecen</b>. Después, <b>en qué se diferencian</b>: usa «en cambio» para unir las diferencias.' },
  porque: { v: '❓ ¿Por qué?', como: 'Contesta con «… <b>porque</b> …» y da la <b>razón principal</b>. Después explícala un poco más.' },
  razona: { v: '🧠 Razona', como: 'Empieza contestando <b>sí o no</b>. Después di <b>por qué</b> y demuéstralo con <b>ejemplos</b>.' },
  proceso: { v: '🔢 Paso a paso', como: 'Cuéntalo <b>en orden</b>: «<b>Primero</b>…», «<b>Después</b>…», «<b>Por último</b>…».' },
  ejemplos: { v: '⚖️ Buenos y malos', como: 'Sepáralo en dos partes: lo <b>beneficioso</b> y lo <b>perjudicial</b>, con ejemplos de cada parte.' }
};
const EST = {
  ok: { ic: '✅', l: 'La tienes' },
  medio: { ic: '🟡', l: 'A medias' },
  mal: { ic: '❌', l: 'Revísala' },
  falta: { ic: '⬜', l: 'Te falta' }
};
const medal = n => n == null ? '' : n >= 9 ? '🥇' : n >= 7 ? '🥈' : n >= 5 ? '🥉' : '🔸';
const notaColor = n => n >= 9 ? '#2fa866' : n >= 7 ? '#119c8f' : n >= 5 ? '#e07a10' : '#e0484d';
const notaLab = n => n >= 10 ? '¡De 10!' : n >= 9 ? '¡De examen!' : n >= 7 ? '¡Bien!' : n >= 5 ? 'Aprobada' : 'A mejorar';
const mas = mood => C.mascota && C.mascota.svg ? C.mascota.svg(mood) : '';
const guide = (mood, html, cls) => `<div class="guide ${cls || ''}">${mas(mood)}<div class="bubble">${html}</div></div>`;

/* ---------- estado (local + cuenta) ---------- */
const BASE = { best: {}, first: {}, n: {}, last: {}, stars: {}, rondas: 0, buenas: 0 };
function readLocal() { try { return JSON.parse(localStorage.getItem(C.key) || 'null') } catch (e) { return null } }
let S = Object.assign(JSON.parse(JSON.stringify(BASE)), readLocal() || {});
function save() { try { localStorage.setItem(C.key, JSON.stringify(S)) } catch (e) { } if (window.Cuenta) Cuenta.save(C.app, S) }
const ev = (k, d) => { if (window.Cuenta) Cuenta.ev(k, d) };

document.documentElement.style.setProperty('--c', C.color);
document.documentElement.style.setProperty('--cd', C.dark || C.color);
document.documentElement.style.setProperty('--cs', C.soft || '#eef');

/* ---------- pantallas ---------- */
function show(id) { document.querySelectorAll('.scr').forEach(s => s.classList.toggle('on', s.id === id)); window.scrollTo(0, 0) }
function countdown() {
  if (!C.examen) return '';
  const d0 = new Date(); d0.setHours(0, 0, 0, 0);
  const d = Math.round((C.examen - d0) / 864e5);
  if (d < 0) return '';
  return `<div class="count ${d <= 1 ? 'hoy' : ''}">📅 Examen ${d === 0 ? '<b>hoy</b> ¡a por ello!' : d === 1 ? '<b>mañana</b>' : `en <b>${d} días</b>`}</div>`;
}

function home() {
  const P = C.preguntas, done = P.filter(q => S.best[q.id] != null), dom = P.filter(q => (S.best[q.id] || 0) >= 7);
  const m = { g: P.filter(q => (S.best[q.id] || 0) >= 9).length, s: P.filter(q => (S.best[q.id] || 0) >= 7 && S.best[q.id] < 9).length, b: P.filter(q => (S.best[q.id] || 0) >= 5 && S.best[q.id] < 7).length };
  const nm = (C.mascota && C.mascota.nombre) || 'Yo';
  const hello = !done.length
    ? `<strong>¡Ahora a contarlo!</strong>En el examen no basta con saberlo: hay que <b>contarlo bien</b>. Escribe tu respuesta y ${nm === 'Yo' ? 'te la corrijo' : `<b>${esc(nm)}</b> te la corrige`} como la profe: qué ideas tienes, cuáles te faltan y cómo subir nota.`
    : dom.length === P.length ? `<strong>¡Las dominas todas! 🏆</strong>Haz otra ronda para que no se te olviden.`
    : `<strong>Llevas ${dom.length} de ${P.length} dominadas</strong>Una pregunta está dominada cuando sacas un <b>7 o más</b>. La ronda empieza por las que más te cuestan.`;
  const byB = {}; P.forEach(q => (byB[q.b] = byB[q.b] || []).push(q));
  $('#home').innerHTML = `<div class="pad">
    <a class="tohub" href="${C.volver.href}">${esc(C.volver.txt)}</a>
    <h1 class="tt">${C.titulo || 'Contesta <span>como en el examen</span> ✍️'}</h1>
    ${countdown()}
    ${guide(done.length ? 'happy' : 'wow', hello)}
    <div class="card prog"><h3>🏅 Preguntas dominadas</h3><div class="row"><div class="bar"><i style="width:${Math.round(100 * dom.length / P.length)}%"></i></div><div class="pc">${dom.length}/${P.length}</div></div>
      <div class="med"><span>🥇 ${m.g}</span><span>🥈 ${m.s}</span><span>🥉 ${m.b}</span><span>· ${done.length} hechas</span></div></div>
    <button class="big" id="go">▶ Ronda de ${ROUND} preguntas<small>Unos 10–15 minutos · empiezo por lo que más te cuesta</small></button>
    <div class="rules"><h3>🔑 Las 4 reglas para contestar bien</h3><ol>
      <li>🔎 <b>Lee bien la pregunta</b> y cuenta cuántas cosas te pide.</li>
      <li>🗣️ <b>Empieza contestando</b> con las palabras de la pregunta: «${esc(C.ejemplo || (P[0] && P[0].empieza) || '')}…».</li>
      <li>🔑 Usa las <b>palabras del tema</b> y pon <b>ejemplos</b>.</li>
      <li>👀 <b>Relee</b> antes de entregar: ¿has contestado todo lo que pedía?</li></ol></div>
    <h3 style="margin:4px 0 0">📋 Todas las preguntas</h3>
    ${Object.entries(byB).map(([b, qs]) => `<div class="blk">${esc((C.bloques || {})[b] || b)}</div>` + qs.map(q => {
      const n = S.best[q.id];
      return `<button class="qrow" data-q="${q.id}"><span class="md">${n == null ? '✏️' : medal(n)}</span><span class="tx">${strip(q.q)}</span><span class="nt">${n == null ? '<small>sin hacer</small>' : fmt(n) + '<small>mejor</small>'}</span></button>`
    }).join('')).join('')}
  </div>`;
  $('#go').onclick = () => startRound(pickRound(ROUND));
  document.querySelectorAll('.qrow').forEach(b => b.onclick = () => startRound([P.find(q => q.id === b.dataset.q)]));
  show('home');
}

/* elige las preguntas de la ronda: primero las no hechas y las de nota baja (más peso a lo que más falla), sin repetir bloque si se puede */
function pickRound(k) {
  const now = Date.now();
  const sc = q => {
    const b = S.best[q.id]; let s = b == null ? 3 : b < 5 ? 2.6 : b < 7 ? 2.2 : b < 9 ? 0.8 : 0.3;
    s *= (q.w || 1);
    if (b != null && now - (S.last[q.id] || 0) < 15 * 60000) s *= 0.3;
    return s * (0.75 + Math.random() * 0.5);
  };
  const sorted = C.preguntas.map(q => ({ q, s: sc(q) })).sort((a, b) => b.s - a.s);
  const out = [], used = {};
  sorted.forEach(x => { if (out.length < k && !used[x.q.b]) { out.push(x.q); used[x.q.b] = 1 } });
  sorted.forEach(x => { if (out.length < k && !out.includes(x.q)) out.push(x.q) });
  return out;
}

/* ---------- ronda ---------- */
let R = null; // { qs, i, res: [{q, nota, first}] }
function startRound(qs) { R = { qs, i: 0, res: [] }; ev('contesta-start', { n: qs.length }); question() }

function question() {
  const q = R.qs[R.i], T = TIPOS[q.tipo] || TIPOS.explica;
  const st = { int: 0, last: null, final: false, firstNota: null, prevNota: null };
  const openGuide = (S.buenas || 0) < 4;
  $('#ask').innerHTML = `<div class="top"><button class="back" id="qb" aria-label="Salir">←</button><h2>${R.qs.length > 1 ? `Pregunta ${R.i + 1} de ${R.qs.length}` : 'Pregunta suelta'}</h2>
      ${R.qs.length > 1 ? `<div class="dots">${R.qs.map((_, i) => `<i class="${i < R.i ? 'done' : i === R.i ? 'on' : ''}"></i>`).join('')}</div>` : ''}</div>
    <div class="body"><div class="qcard">
      <span class="qtag">${esc((C.bloques || {})[q.b] || C.tema)}</span><span class="qtag v">${T.v}</span>
      <div class="qtitle">${q.q}</div>
      <details class="guia" ${openGuide ? 'open' : ''}><summary>🧭 ¿Cómo se contesta?</summary>
        <p>${T.como}</p>
        ${q.pide && q.pide.length ? `<div class="pide"><b>Esta pregunta te pide:</b><ul>${q.pide.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : ''}
        ${q.empieza ? `<button class="starter" id="st">✍️ Empieza así: «${esc(q.empieza)}…»</button>` : ''}
      </details>
      <textarea class="ans" id="ta" placeholder="Escribe aquí tu respuesta con frases completas, como en el examen…" autocapitalize="sentences" spellcheck="false"></textarea>
      <div class="tabar"><span class="wc" id="wc">0 palabras</span><button class="big go" id="ok">✅ Corregir</button></div>
      <div id="nt"></div>
      <div id="fb"></div>
    </div></div>`;
  show('ask');
  const ta = $('#ta');
  const grow = () => { ta.style.height = 'auto'; ta.style.height = Math.max(150, ta.scrollHeight + 4) + 'px' };
  const upd = () => { grow(); const n = words(ta.value); $('#wc').textContent = n + (n === 1 ? ' palabra' : ' palabras') + (n && n < 12 ? ' · escribe un poco más' : '') };
  ta.oninput = upd;
  if ($('#st')) $('#st').onclick = () => {
    if (ta.readOnly) return;
    if (!ta.value.trim()) { ta.value = q.empieza + ' '; upd() }
    else $('#nt').innerHTML = `<div class="note">Ya has empezado a tu manera 😉 Sigue así.</div>`;
    ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
  };
  $('#qb').onclick = () => { if (!st.final && ta.value.trim().length > 15 && !confirm('¿Salir? Se perderá lo que has escrito.')) return; home() };
  $('#ok').onclick = () => correct(q, st);
}

async function correct(q, st) {
  const ta = $('#ta'), txt = ta.value.trim();
  if (words(txt) < 8) { $('#nt').innerHTML = `<div class="note">✍️ Escribe un poco más: en el examen hay que contarlo con <b>frases completas</b>. Mira lo que te pide la pregunta.</div>`; return }
  $('#nt').innerHTML = '';
  st.int++; ta.readOnly = true; $('#ok').disabled = true;
  const nm = (C.mascota && C.mascota.nombre) || 'La profe';
  $('#fb').innerHTML = `<div class="wait">${mas('think')}<span>${esc(nm)} está leyendo tu respuesta<i>.</i><i>.</i><i>.</i></span></div>`;
  $('#fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  let r = await corregirIA(q, txt, st.int);
  if (r && r.limit) { $('#fb').innerHTML = `<div class="note">${esc(r.limit)}</div>`; st.int--; ta.readOnly = false; $('#ok').disabled = false; return }
  if (!r) r = corregirLocal(q, txt);
  st.prevNota = st.last ? st.last.nota : null; st.last = r;
  if (st.int === 1) st.firstNota = r.nota;
  record(q, r, st);
  if (r.nota >= 10 || st.int >= MAX_INT) st.final = true;
  feedback(q, st);
}

function record(q, r, st) {
  const id = q.id, n = r.nota;
  S.n[id] = (S.n[id] || 0) + 1; S.last[id] = Date.now();
  S.best[id] = Math.max(S.best[id] ?? 0, n);
  if (st.int === 1) S.first[id] = Math.max(S.first[id] ?? 0, n);
  S.stars[id] = S.best[id] >= 7;
  if (n >= 7) S.buenas = (S.buenas || 0) + 1;
  save();
  ev('contesta', { id: q.id, l: strip(q.q), b: q.b, nota: n, i: st.int, ia: !r.local, est: r.ideas.map(o => o.estado[0]).join('') });
  if (st.int === 1) ev('q', { id: 'des:' + q.id, l: '✍️ ' + strip(q.q), b: q.b, first: true, ok: n >= 7, m: 'contesta' });
}

function feedback(q, st) {
  const r = st.last, n = r.nota, nOk = r.ideas.filter(o => o.estado === 'ok').length;
  const full = st.final || st.model;
  const up = st.prevNota != null && n > st.prevNota ? `<span class="up">+${fmt(n - st.prevNota)} 📈</span>` : '';
  const items = q.ideas.map((idea, i) => {
    const o = r.ideas[i] || { estado: 'falta' }, E = EST[o.estado];
    let txt;
    if (o.estado === 'ok' || full) txt = esc(idea.t) + (o.estado !== 'ok' && o.comentario ? `<br><span style="font-weight:600">${esc(o.comentario)}</span>` : '');
    else if (o.estado === 'falta') txt = esc(idea.pista);
    else txt = esc(o.comentario || idea.pista);
    return `<li class="${o.estado}"><span class="ic">${E.ic}</span><span><small>${E.l}</small>${txt}</span></li>`;
  }).join('');
  const mood = n >= 9 ? 'wow' : n >= 5 ? 'happy' : 'oops';
  let msg = '';
  if (r.bien) msg += `<strong>${esc(r.bien)}</strong>`;
  if (!full && r.mejora) msg += `💡 ${esc(r.mejora)}`;
  if (n >= 10) msg += (msg ? '<br>' : '') + '¡Respuesta completísima! Así se contesta en un examen. 🏆';
  else if (full && !st.model) msg += (msg ? '<br>' : '') + 'Compara tu respuesta con la del modelo: fíjate en lo que te faltaba.';
  let acts = '';
  if (!full) {
    acts = `<button class="big" id="imp">✏️ Mejorar mi respuesta<small>Añade lo que falta y vuelve a corregir (intento ${st.int + 1} de ${MAX_INT})</small></button>
      <button class="big alt" id="mod">👀 Ver la respuesta modelo</button>`;
  } else {
    acts = `<button class="big" id="nx">${R.i + 1 < R.qs.length ? 'Siguiente pregunta ➜' : R.qs.length > 1 ? 'Ver cómo ha ido 🏁' : 'Volver ➜'}</button>`;
  }
  $('#fb').innerHTML = `<div class="res">
    <div class="stamp" style="--k:${notaColor(n)}"><div class="nota">${fmt(n)}<small>/10</small></div><div><span class="lab">${notaLab(n)}</span><p>${nOk} de ${q.ideas.length} ideas clave${up}</p></div></div>
    ${r.local ? `<p class="local">Corrección rápida por palabras clave (la corrección completa no está disponible ahora).</p>` : ''}
    ${msg ? guide(mood, msg, n >= 7 ? 'jump' : 'wig') : ''}
    <ul class="ideas">${items}</ul>
    ${r.redaccion ? `<div class="tip">✍️ <b>Cómo lo has escrito:</b> ${esc(r.redaccion)}</div>` : ''}
    ${r.faltas && r.faltas.length ? `<div class="faltas">🔤 <b>Ojo con la ortografía:</b><br>${r.faltas.map(f => `<span><s>${esc(f.mal)}</s> → <b>${esc(f.bien)}</b></span>`).join('')}</div>` : ''}
    ${full ? `<div class="model"><h4>📘 Así la escribiría yo</h4>${q.modelo}</div>` : ''}
    <div class="acts">${acts}${C.repasar ? `<a class="repaso" href="${C.repasar(q.b)}">📖 Repasar «${esc((C.bloques || {})[q.b] || '')}» en el tema</a>` : ''}${C.dudas ? `<a class="repaso" href="${C.dudas(q)}">💬 ¿No lo entiendes? Pregúntale a ${esc((C.mascota && C.mascota.nombre) || 'tu tutor')}</a>` : ''}</div>
  </div>`;
  if (n >= 9) confetti();
  const ta = $('#ta');
  if (full) $('#ok').style.display = 'none';
  if ($('#imp')) $('#imp').onclick = () => {
    ta.readOnly = false; $('#ok').disabled = false; $('#ok').textContent = '✅ Corregir otra vez';
    ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
    ta.scrollIntoView({ behavior: 'smooth', block: 'center' });
    $('#imp').remove(); $('#mod').remove();
  };
  if ($('#mod')) $('#mod').onclick = () => { st.model = true; st.final = true; ev('contesta-modelo', { id: q.id, i: st.int }); feedback(q, st); $('#fb .model').scrollIntoView({ behavior: 'smooth', block: 'start' }) };
  if ($('#nx')) $('#nx').onclick = () => {
    R.res.push({ q, nota: st.last.nota, first: st.firstNota, int: st.int });
    R.i++;
    if (R.i < R.qs.length) question(); else if (R.qs.length > 1) summary(); else home();
  };
  $('#fb').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function summary() {
  const res = R.res, media = Math.round(2 * res.reduce((s, x) => s + x.nota, 0) / res.length) / 2;
  const mejora = res.filter(x => x.nota > x.first).length;
  S.rondas = (S.rondas || 0) + 1; save();
  ev('contesta-ronda', { n: res.length, media, notas: res.map(x => x.nota) });
  const msg = media >= 9 ? '<strong>¡Ronda de sobresaliente! 🏆</strong>Así se contesta en un examen.'
    : media >= 7 ? '<strong>¡Muy buena ronda!</strong>Repasa las ideas que te faltaban y la próxima, a por el 9.'
    : media >= 5 ? '<strong>¡Vas por buen camino!</strong>Fíjate en las respuestas modelo: ahí está lo que pide la profe.'
    : '<strong>¡Gracias por intentarlo!</strong>Repasa el tema y vuelve a probar: cada ronda se nota.';
  $('#end').innerHTML = `<div class="pad">
    <h1 class="tt">Ronda <span>terminada</span> 🏁</h1>
    <div class="stamp" style="--k:${notaColor(media)}"><div class="nota">${fmt(media)}<small>/10</small></div><div><span class="lab">${notaLab(media)}</span><p>Nota media de la ronda${mejora ? ` · subiste nota en ${mejora} ${mejora === 1 ? 'pregunta' : 'preguntas'} al mejorarla` : ''}</p></div></div>
    ${guide(media >= 7 ? 'wow' : 'happy', msg, 'jump')}
    <ul class="sum">${res.map(x => `<li><span class="md">${medal(x.nota)}</span><span class="tx">${strip(x.q.q)}</span><span class="nt">${fmt(x.nota)}</span></li>`).join('')}</ul>
    <button class="big" id="again">▶ Otra ronda</button>
    <button class="big alt" id="hm">Volver al inicio</button></div>`;
  $('#again').onclick = () => startRound(pickRound(ROUND));
  $('#hm').onclick = home;
  show('end');
  if (media >= 7) confetti();
}

/* ---------- corrección ---------- */
async function corregirIA(q, txt, intento) {
  let t = null; try { t = localStorage.getItem('estudia:token') } catch (e) { }
  if (!t || (window.Cuenta && Cuenta.offline)) return null;
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 35000);
  try {
    const r = await fetch('/api/corregir', {
      method: 'POST', signal: ctl.signal,
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
      body: JSON.stringify({ app: C.app, qid: q.id, materia: C.materia, curso: C.curso, pregunta: strip(q.q), ideas: q.ideas.map(i => i.t), modelo: strip(q.modelo), respuesta: txt, intento, idioma: C.idioma || 'es' })
    });
    const d = await r.json().catch(() => ({}));
    if (r.status === 429) return { limit: d.error || 'Espera un poco antes de corregir otra vez.' };
    if (!r.ok || !d.ok || !Array.isArray(d.ideas)) return null;
    return d;
  } catch (e) { return null } finally { clearTimeout(tm) }
}
function corregirLocal(q, txt) {
  const t = ' ' + norm(txt) + ' ';
  const ideas = q.ideas.map(i => ({ estado: (i.re || []).every(r => new RegExp(r).test(t)) ? 'ok' : 'falta', comentario: '' }));
  const ok = ideas.filter(o => o.estado === 'ok').length, nota = Math.round(20 * ok / ideas.length) / 2;
  const miss = q.ideas.find((_, i) => ideas[i].estado !== 'ok');
  return { ideas, nota, local: true, bien: ok ? `Tienes ${ok} de ${ideas.length} ideas clave.` : 'Has empezado a escribir: eso ya es mucho.', mejora: miss ? miss.pista : '', redaccion: '', faltas: [] };
}

function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = [C.color, '#f0c419', '#e0484d', '#2f6fd6', '#7a52c7', '#2fa866'];
  for (let i = 0; i < 40; i++) { const e = document.createElement('i'); e.style.left = Math.random() * 100 + '%'; e.style.background = cols[i % cols.length]; e.style.animationDelay = Math.random() * .6 + 's'; box.appendChild(e) }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
}

/* ---------- arranque ---------- */
(async () => {
  if (window.Cuenta) { try { await Cuenta.gate(); S = Object.assign(JSON.parse(JSON.stringify(BASE)), await Cuenta.load(C.app, S)) } catch (e) { } }
  home();
})();
})();
