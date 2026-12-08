/* Música 1.º ESO (sección bilingüe) · Tema «Sound» · Mini examen (simulacro), encargo del 8-12-2026.
   Mismo planteamiento que el mini examen de Lengua (lengua/examen): 9 ejercicios, 10 puntos, sin corrección hasta
   entregar; después, nota, corrección explicada y un enlace a Corchi («Pregúntale a Corchi») en cada fallo.
   Las preguntas van en inglés, como en clase, con la ayuda en español debajo. Exámenes A, B y C fijos y uno sorpresa
   que repite lo fallado. Los datos salen de musica/sonido (banco.js). */
(function () {
'use strict';
const B = window.MUS_B;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strip = s => String(s || '').replace(/<[^>]+>/g, '');
const fmt = x => (Math.round(x * 100) / 100).toLocaleString('es-ES', { maximumFractionDigits: 2 });
const noAcc = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
const clean = s => String(s || '').toLowerCase().replace(/[.,;:!¡¿?«»"]/g, ' ').replace(/\s+/g, ' ').trim();
const noArt = s => clean(s).replace(/^(el|la|los|las|un|una) /, '');
const EXAM_DAY = null;
const APP = 'mus-exam', KEY = 'laura-mus-exam-v1';

/* ---------- azar con semilla ---------- */
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
let RND = Math.random, WMUL = () => 1;
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(RND() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
function pickW(pool, n, keyOf) {
  const out = [], rest = pool.slice();
  while (out.length < n && rest.length) {
    const ws = rest.map(x => WMUL(keyOf(x))), tot = ws.reduce((a, b) => a + b, 0);
    let r = RND() * tot, i = 0; while (i < rest.length - 1 && r >= ws[i]) { r -= ws[i]; i++ }
    out.push(rest.splice(i, 1)[0]);
  }
  return out;
}

/* ---------- bancos (de musica/sonido) ---------- */
const ESL = es => `<small class="es">🇪🇸 ${es}</small>`;
const tfItem = (pre, v) => ({ key: pre + v[0].slice(0, 90), en: v[0], es: v[1], v: !!v[2], why: v[3] || '' });
const TFS = { s: B.TF1.map(v => tfItem('tf1-', v)), sp: B.TF2.map(v => tfItem('tf2-', v)), ear: B.TF3.map(v => tfItem('tf3-', v)), pr: B.TF4.map(v => tfItem('tf4-', v)), nv: B.TF5.map(v => tfItem('tf5-', v)) };
const qItem = (pre, q) => ({ key: pre + strip(q[0]).slice(0, 90), en: q[0], es: q[1], opts: q[2], ok: q[2][0], why: q[3] || '' });
const GAPS = B.GAP1.map(g => ({ key: 'gap-' + g[0].slice(0, 90), en: g[0], es: g[1], opts: g[2], ok: g[2][0], why: '' }));
const SPQS = B.SPQ.map(q => qItem('spq-', q)), Q2S = B.Q2.map(q => qItem('q2-', q)), Q3S = B.Q3.map(q => qItem('q3-', q)), Q4S = B.Q4.map(q => qItem('q4-', q));
const ZN = { A: 'outer ear (A)', B: 'middle ear (B)', C: 'inner ear (C)' }, ZES = { A: 'oído externo', B: 'oído medio', C: 'oído interno' };
const ZONS = B.ZONES.map(([p, z]) => ({ key: 'zone-' + p, p, z }));
const NV = { w: ['whole note', 'redonda', '4'], h: ['half note', 'blanca', '2'], q: ['quarter note', 'negra', '1'], e: ['eighth note', 'corchea', '½'] };
const EQV = [['h', 'w', 2], ['q', 'w', 4], ['e', 'w', 8], ['q', 'h', 2], ['e', 'h', 4], ['e', 'q', 2]];
const BARS = [
  { key: 'bar-34-h', en: 'A bar in <b>3/4</b> has a half note. What note completes it?', es: 'Un compás de 3/4 tiene una blanca. ¿Qué figura lo completa?', ok: 'a quarter note', why: '3/4 = 3 beats: half note (2) + quarter note (1).' },
  { key: 'bar-44-hq', en: 'A bar in <b>4/4</b> has a half note and a quarter note. What note completes it?', es: 'Un compás de 4/4 tiene una blanca y una negra. ¿Qué falta?', ok: 'a quarter note', why: '4/4 = 4 beats: 2 + 1 + 1.' },
  { key: 'bar-44-qq', en: 'A bar in <b>4/4</b> has two quarter notes. What note completes it?', es: 'Un compás de 4/4 tiene dos negras. ¿Qué figura lo completa?', ok: 'a half note', why: '4/4 = 4 beats: 1 + 1 + 2.' },
  { key: 'bar-44-0', en: 'A bar in <b>4/4</b> is empty. What single note fills it?', es: 'Un compás de 4/4 está vacío. ¿Qué figura sola lo llena?', ok: 'a whole note', why: 'A whole note lasts 4 beats.' },
  { key: 'bar-34-q', en: 'A bar in <b>3/4</b> has a quarter note. What note completes it?', es: 'Un compás de 3/4 tiene una negra. ¿Qué figura lo completa?', ok: 'a half note', why: '3/4 = 3 beats: 1 + 2.' },
  { key: 'bar-34-beats', en: 'How many beats are there in each bar of <b>3/4</b>?', es: '¿Cuántos pulsos tiene cada compás de 3/4?', ok: '3', opts: ['3', '4', '2'], why: 'In 3/4, each bar has 3 beats.' },
  { key: 'bar-44-beats', en: 'How many beats are there in each bar of <b>4/4</b>?', es: '¿Cuántos pulsos tiene cada compás de 4/4?', ok: '4', opts: ['4', '3', '8'], why: 'In 4/4, each bar has 4 beats.' }
];
const lab = (en, es) => `${en}${ESL(es)}`;
const an = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
/* Pistas cruzadas: preguntas que se chivan la respuesta unas a otras (p. ej., «Noise is a pleasant…» y «Noise is a ___
   auditory experience»). Cada pregunta lleva etiquetas según su texto y en un mismo examen no se repite ninguna. */
const TAGR = [['noise', /noise|pleasant|disagreeable/i], ['regular', /regular/i], ['silence', /silence|absence/i], ['vibr', /vibrat/i], ['waves', /waves|physical media/i],
  ['music', /^music is/i], ['hz', /hertz|\bHz\b/], ['highlow', /high frequency|low frequency|high sound|low sound/i], ['doppler', /doppler|ambulance|siren/i],
  ['enter', /enter|outer ear|pinna|ear canal/i], ['eardrum', /eardrum/i], ['cochlea', /cochlea|electrical/i], ['brain', /brain/i], ['bones', /hammer|anvil|stirrup/i],
  ['db', /decibel|\bdB\b|loud|amplitude|energy/i], ['timbre', /timbre|source|tone colou?r/i], ['duration', /duration|note value/i], ['props', /4 basic|four basic|properties/i],
  ['medium', /physical medium|propagation/i], ['air', /\bair\b|340/i], ['water', /water|1,?400/i], ['steel', /steel|5,?000/i], ['vacuum', /vacuum|space/i], ['slow', /slow|fast/i]];
const tagsOf = t => TAGR.filter(([, r]) => r.test(strip(t))).map(([g]) => g);
let TAKEN = new Set();
const free = x => !tagsOf(x.en || x.p || '').some(g => TAKEN.has(g));
function pickT(pool, n, k) {
  let out = pickW(pool.filter(free), n, k);
  if (out.length < n) out = out.concat(pickW(pool.filter(x => !out.includes(x)), n - out.length, k));
  out.forEach(x => tagsOf(x.en || x.p || '').forEach(g => TAKEN.add(g)));
  return out;
}
const TFO = ['True', 'False'];
const tfQ = v => ({ key: v.key, type: 'choice', label: lab(v.en, v.es), html: true, opts: TFO, ok: v.v ? 'True' : 'False', why: v.why || (v.v ? 'It is true.' : '') });
const chQ = q => ({ key: q.key, type: 'choice', label: lab(q.en, q.es), html: true, opts: shuf(q.opts), ok: q.ok, why: q.why });

/* ---------- generar un examen ---------- */
const SECS = [
  { id: 's1', t: 'Sound, noise and silence: true or false?', pts: 1, h: 'Verdadero o falso. Lee la frase en inglés; abajo tienes la ayuda en español.' },
  { id: 's2', t: 'Complete the sentences', pts: 1, h: 'Elige la palabra que falta.' },
  { id: 's3', t: 'The speed of sound', pts: 1, h: 'Air, water, steel and vacuum.' },
  { id: 's4', t: 'Frequency and the Doppler effect', pts: 1, h: 'Hertz, high and low…' },
  { id: 's5', t: 'Outer, middle or inner ear?', pts: 1, h: '¿En qué parte del oído está?' },
  { id: 's6', t: 'The way we hear', pts: 1, h: 'Del aire al cerebro.' },
  { id: 's7', t: 'The 4 properties of sound', pts: 1.5, h: 'Pitch, duration, intensity and timbre.' },
  { id: 's8', t: 'Note values', pts: 1, h: 'Whole, half, quarter and eighth notes.' },
  { id: 's9', t: 'The note tree and bars', pts: 1.5, h: 'Equivalencias y compases de 4/4 y 3/4.' }
];
function genExam(id) {
  RND = id === 'S' ? Math.random : rng({ A: 111, B: 222, C: 333 }[id]);
  const k = x => x.key, Q = {};
  TAKEN = new Set();
  Q.s1 = pickT(TFS.s, 4, k).map(tfQ);
  Q.s2 = pickT(GAPS, 3, k).concat(pickT(Q2S.filter(q => q.en.includes('___')), 1, k)).map(chQ);
  Q.s3 = pickT(SPQS, 3, k).map(chQ).concat(pickT(TFS.sp.filter(v => /speed|vacuum|steel|water|air/i.test(v.en)), 1, k).map(tfQ));
  Q.s4 = pickT(Q2S.filter(q => !q.en.includes('___')), 1, k).map(chQ).concat(pickT(TFS.sp.filter(v => !/speed|vacuum|steel|water|air/i.test(v.en)), 3, k).map(tfQ));
  const z5 = ['A', 'B', 'C'].map(z => pickT(ZONS.filter(x => x.z === z), 1, k)[0]);
  z5.push(pickT(ZONS.filter(x => !z5.includes(x)), 1, k)[0]);
  Q.s5 = shuf(z5).map(x => ({ key: x.key, type: 'choice', label: lab(`Where is the <b>${x.p}</b>?`, '¿En qué parte del oído está?'), html: true, opts: Object.values(ZN), ok: ZN[x.z], why: `The ${x.p} is in the ${ZN[x.z].split(' (')[0]} (${ZES[x.z]}).` }));
  /* 6 después del 5: que no se chiven dónde está cada parte del oído que se pregunta en el 5 */
  const P5 = z5.map(x => x.p).flatMap(p => ['hammer', 'anvil', 'stirrup'].includes(p) ? ['hammer', 'anvil', 'stirrup'] : [p]);
  const clean6 = x => !P5.some(p => (strip(x.en) + ' ' + (x.ok || '')).toLowerCase().includes(p.toLowerCase()));
  const q6 = pickW(Q3S.filter(clean6), 2, k), t6 = pickW(TFS.ear.filter(clean6), 2, k);
  Q.s6 = q6.concat(pickW(Q3S.filter(x => !q6.includes(x)), 2 - q6.length, k)).map(chQ).concat(t6.concat(pickW(TFS.ear.filter(x => !t6.includes(x)), 2 - t6.length, k)).map(tfQ));
  Q.s7 = pickT(Q4S, 3, k).map(chQ).concat(pickT(TFS.pr, 2, k).map(tfQ));
  const nvs = shuf(['w', 'h', 'q', 'e']);
  Q.s8 = [
    ...nvs.slice(0, 2).map(n => ({ key: 'nvb-' + n, type: 'choice', label: lab(`How many beats does ${an('<b>' + NV[n][0] + '</b>').replace('an <b>', 'a <b>').replace(/^a <b>(e)/, 'an <b>$1')} last?`, `¿Cuántos pulsos dura una ${NV[n][1]}?`), html: true, opts: ['4', '2', '1', '½'], ok: NV[n][2], why: `${an(NV[n][0]).replace(/^./, c => c.toUpperCase())} (${NV[n][1]}) lasts ${NV[n][2]} ${NV[n][2] === '1' ? 'beat' : 'beats'}.` })),
    ...nvs.slice(2, 4).map(n => ({ key: 'nvn-' + n, type: 'choice', label: lab(`A «<b>${NV[n][1]}</b>» in English is…`, `¿Cómo se dice ${NV[n][1]} en inglés?`), html: true, opts: shuf(Object.values(NV).map(x => x[0])), ok: NV[n][0], why: `${NV[n][1]} = ${NV[n][0]}.` }))
  ];
  const eqs = pickW(EQV.map(e => ({ key: 'eq-' + e.join(''), e })), 2, k).map(({ key, e }) => ({ key, type: 'choice', label: lab(`How many <b>${NV[e[0]][0]}s</b> are there in one <b>${NV[e[1]][0]}</b>?`, `¿Cuántas ${NV[e[0]][1]}s caben en una ${NV[e[1]][1]}?`), html: true, opts: ['2', '3', '4', '8'], ok: String(e[2]), why: `1 ${NV[e[1]][0]} = ${e[2]} ${NV[e[0]][0]}s.` }));
  const bars = pickW(BARS, 3, k).map(b => ({ key: b.key, type: 'choice', label: lab(b.en, b.es), html: true, opts: b.opts ? shuf(b.opts) : shuf(['a quarter note', 'a half note', 'a whole note']), ok: b.ok, why: b.why }));
  Q.s9 = eqs.concat(bars);
  RND = Math.random;
  return SECS.map(s => ({ ...s, items: Q[s.id] }));
}

/* ---------- corrección ---------- */
function gradeItem(q, ans) {
  if (q.type === 'multi') {
    const sel = ans || [], right = sel.filter(a => q.ok.includes(a)).length, wrong = sel.length - right;
    const sc = Math.max(0, right - wrong) / q.ok.length;
    return { sc, ok: sc === 1, note: sc < 1 ? `Los hipónimos de «${q.h}» son: ${q.ok.join(', ')}.` : '' };
  }
  if (q.type === 'text') {
    const a = q.art ? noArt(ans) : clean(ans);
    if (!a) return { sc: 0, ok: false, blank: true };
    const okc = q.ok.map(o => q.art ? noArt(o) : clean(o));
    if (okc.includes(a) || (q.loose && okc.map(noAcc).includes(noAcc(a)))) return { sc: 1, ok: true, note: q.loose && !okc.includes(a) ? `Se escribe «${q.show}».` : '' };
    if (okc.map(noAcc).includes(noAcc(a))) return { sc: 0.5, ok: false, half: true, note: `Casi: ojo con la tilde. Se escribe «${q.show}».` };
    return { sc: 0, ok: false };
  }
  if (!ans) return { sc: 0, ok: false, blank: true };
  return { sc: ans === q.ok ? 1 : 0, ok: ans === q.ok };
}
function grade(E, A) {
  let total = 0;
  const secs = E.map(s => {
    const rs = s.items.map(q => ({ q, a: A[q.key], ...gradeItem(q, A[q.key]) }));
    const p = s.pts * rs.reduce((t, r) => t + r.sc, 0) / rs.length;
    total += p;
    return { s, rs, p };
  });
  return { total: Math.round(total * 100) / 100, secs };
}

/* ---------- estado ---------- */
const BASE = { best: {}, hist: [], fails: {}, n: 0 };
const ls = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } } };
let S = Object.assign(JSON.parse(JSON.stringify(BASE)), (() => { try { return JSON.parse(ls.get(KEY) || 'null') } catch (e) { return null } })() || {});
function save() { ls.set(KEY, JSON.stringify(S)); if (window.Cuenta) Cuenta.save(APP, S) }
const ev = (k, d) => { if (window.Cuenta) Cuenta.ev(k, d) };
function show(id) { $$('.scr').forEach(s => s.classList.toggle('on', s.id === id)); window.scrollTo(0, 0) }
const notaLab = n => n >= 9 ? '¡Sobresaliente!' : n >= 7 ? '¡Notable!' : n >= 6 ? 'Bien' : n >= 5 ? 'Aprobado' : 'A repasar';
const notaColor = n => n >= 9 ? '#2fa866' : n >= 7 ? '#119c8f' : n >= 5 ? '#e07a10' : '#e0484d';
const lexi = m => window.CORCHI ? CORCHI(m) : '';

function home() {
  const d0 = new Date(); d0.setHours(0, 0, 0, 0); const d = Math.round((EXAM_DAY - d0) / 864e5);
  const bs = ['A', 'B', 'C'].map(x => S.best[x]).filter(x => x != null), term = bs.length ? bs.reduce((a, b) => a + b, 0) / 3 : 0;
  const card = (id, name, sub) => `<button class="exb" data-x="${id}"><span class="exl">${id === 'S' ? '🎲' : id}</span><span class="ext"><b>${name}</b><small>${sub}</small></span><span class="exn">${S.best[id] != null ? fmt(S.best[id]) + '<small>mejor</small>' : '<small>sin hacer</small>'}</span></button>`;
  $('#home').innerHTML = `<div class="pad">
    <a class="tohub" href="../../#musica">← Música</a>
    <h1 class="tt">Mini exam <span>de Música</span> 📝</h1>
    ${d >= 0 ? `<div class="count">📅 Examen ${d === 0 ? '<b>hoy</b>: ¡a por ello!' : d === 1 ? '<b>mañana</b>' : `en <b>${d} días</b>`}</div>` : ''}
    <div class="guide">${lexi('wow')}<div class="bubble"><b>¡Como el examen de verdad!</b> 9 ejercicios de <i>Sound</i> en inglés, con su puntuación (tienes la ayuda en español debajo). No sabrás si aciertas hasta que lo entregues… y luego te explico cada fallo.</div></div>
    <div class="card"><h3>🌡️ Termómetro del examen</h3><div class="row"><div class="bar"><i style="width:${Math.round(term * 10)}%;background:${notaColor(term)}"></i></div><b>${fmt(term)}</b></div><p class="mut">Media de tus mejores notas en los exámenes A, B y C.</p></div>
    ${card('A', 'Examen A', '9 ejercicios · unos 15 minutos')}${card('B', 'Examen B', 'Otras preguntas, mismo formato')}${card('C', 'Examen C', 'Otras preguntas, mismo formato')}${card('S', 'Examen sorpresa', 'Cambia cada vez y repite lo que has fallado')}
    <a class="lexi-link" href="../dudas/">💬 ¿Tienes una duda? Pregúntale a Corchi</a>
  </div>`;
  $$('.exb').forEach(b => b.onclick = () => start(b.dataset.x));
  show('home');
}

let CUR = null; // { id, E, A, t0 }
function start(id) {
  WMUL = id === 'S' ? key => 1 + 2 * Math.min(3, S.fails[key] || 0) : () => 1;
  CUR = { id, E: genExam(id), A: {}, t0: Date.now() };
  ev('exam-start', { id });
  let n = 0;
  const qHtml = q => {
    n++;
    if (q.type === 'text') return `<div class="it"><label><span class="lb">${esc(q.label)}</span><input type="text" data-k="${esc(q.key)}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${q.art ? 'la…' : '…'}"></label></div>`;
    if (q.type === 'multi') return `<div class="it"><div class="ops multi" data-k="${esc(q.key)}">${q.opts.map(o => `<button data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`;
    return `<div class="it"><div class="lb">${q.html ? q.label : esc(q.label)}</div><div class="ops ${q.long ? 'long' : ''}" data-k="${esc(q.key)}">${q.opts.map(o => `<button data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`;
  };
  $('#exam').innerHTML = `<div class="top"><button class="back" id="qb">←</button><h2>Examen ${id === 'S' ? 'sorpresa' : id}</h2><span class="prog" id="prog"></span></div>
    <div class="pad">${CUR.E.map((s, i) => `<section class="sec"><h3><span>${i + 1}.</span> ${esc(s.t)}${s.items[0] && s.items[0].type === 'multi' ? ` de «${esc(s.items[0].h)}»` : ''} <em>${fmt(s.pts)} ${s.pts === 1 ? 'punto' : 'puntos'}</em></h3><p class="hint">${esc(s.h)}</p>${s.items.map(qHtml).join('')}</section>`).join('')}
    <button class="big" id="send">📤 Entregar el examen</button></div>`;
  const total = CUR.E.reduce((t, s) => t + s.items.length, 0);
  const prog = () => { const done = CUR.E.reduce((t, s) => t + s.items.filter(q => { const a = CUR.A[q.key]; return q.type === 'multi' ? a && a.length : a && String(a).trim() }).length, 0); $('#prog').textContent = `${done}/${total}` };
  $$('#exam input[data-k]').forEach(inp => inp.oninput = () => { CUR.A[inp.dataset.k] = inp.value; prog() });
  $$('#exam .ops').forEach(box => {
    const k = box.dataset.k, multi = box.classList.contains('multi');
    box.querySelectorAll('button').forEach(b => b.onclick = () => {
      if (multi) { const cur = new Set(CUR.A[k] || []); cur.has(b.dataset.v) ? cur.delete(b.dataset.v) : cur.add(b.dataset.v); CUR.A[k] = [...cur]; b.classList.toggle('on') }
      else { CUR.A[k] = b.dataset.v; box.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)) }
      prog();
    });
  });
  prog();
  $('#qb').onclick = () => { if (Object.keys(CUR.A).length && !confirm('¿Salir del examen? Se perderán tus respuestas.')) return; home() };
  $('#send').onclick = () => {
    const blanks = total - Number($('#prog').textContent.split('/')[0]);
    if (blanks && !confirm(`Te ${blanks === 1 ? 'queda 1 pregunta' : `quedan ${blanks} preguntas`} sin contestar. En el examen de verdad, ¡no dejes nada en blanco! ¿Entregar igualmente?`)) return;
    finish();
  };
  show('exam');
}

function finish() {
  const R = grade(CUR.E, CUR.A), n = R.total, min = Math.max(1, Math.round((Date.now() - CUR.t0) / 60000));
  S.best[CUR.id] = Math.max(S.best[CUR.id] ?? 0, n); S.n = (S.n || 0) + 1;
  S.hist = (S.hist || []).concat([{ id: CUR.id, nota: n, t: Date.now(), min }]).slice(-40);
  R.secs.forEach(x => x.rs.forEach(r => { if (!r.ok) S.fails[r.q.key] = (S.fails[r.q.key] || 0) + 1; else if (S.fails[r.q.key]) S.fails[r.q.key]--; }));
  save();
  const mal = R.secs.filter(x => x.p < x.s.pts * 0.75).map(x => x.s.t);
  ev('exam', { id: CUR.id, nota: n, min, mal });
  R.secs.forEach(x => x.rs.forEach(r => ev('q', { id: 'lex:' + r.q.key, l: x.s.t + ': ' + strip(r.q.label).slice(0, 70), b: x.s.id, first: true, ok: r.ok, m: 'examen' })));
  const ansTxt = r => r.q.type === 'multi' ? (r.a || []).join(', ') : (r.a || '');
  const lexiQ = (x, r) => '../dudas/?q=' + encodeURIComponent(`En el mini examen he fallado esto (${x.s.t}): «${strip(r.q.label).slice(0, 160)}». Yo puse «${ansTxt(r) || 'nada'}» y era «${r.q.type === 'multi' ? r.q.ok.join(', ') : r.q.show || r.q.ok}». ¿Me lo explicas?`);
  const mood = n >= 7 ? 'wow' : n >= 5 ? 'happy' : 'oops';
  const msg = n >= 9 ? '¡Examen de sobresaliente! 🏆 Así mañana vas a por todas.' : n >= 7 ? '¡Muy bien! Repasa los fallos de abajo y el siguiente, a por el 9.' : n >= 5 ? '¡Aprobado! Mira bien los fallos: cada uno tiene su explicación y puedes preguntarme lo que no entiendas.' : 'No pasa nada: para eso es el simulacro. Lee cada fallo y su explicación, y vuelve a intentarlo.';
  $('#res').innerHTML = `<div class="pad">
    <h1 class="tt">Examen ${CUR.id === 'S' ? 'sorpresa' : CUR.id} <span>corregido</span></h1>
    <div class="stamp" style="--k:${notaColor(n)}"><div class="nota">${fmt(n)}<small>/10</small></div><div><b>${notaLab(n)}</b><p>${min} min · ${R.secs.reduce((t, x) => t + x.rs.filter(r => r.ok).length, 0)} de ${R.secs.reduce((t, x) => t + x.rs.length, 0)} respuestas bien</p></div></div>
    <div class="guide">${lexi(mood)}<div class="bubble">${msg}</div></div>
    ${R.secs.map((x, i) => `<section class="sec ${x.p >= x.s.pts - 0.001 ? 'full' : ''}"><h3><span>${i + 1}.</span> ${esc(x.s.t)} <em>${fmt(x.p)} / ${fmt(x.s.pts)}</em></h3>
      ${x.rs.map(r => `<div class="rr ${r.ok ? 'ok' : r.half || (r.q.type === 'multi' && r.sc > 0) ? 'half' : 'ko'}"><span class="ic">${r.ok ? '✅' : r.half || (r.q.type === 'multi' && r.sc > 0) ? '🟡' : '❌'}</span><div>
        ${r.q.type === 'multi' ? `<div class="lb">Marcaste: ${esc(ansTxt(r) || 'nada')}</div>` : `<div class="lb">${r.q.html ? r.q.label : esc(r.q.label)}</div>`}
        ${r.q.type === 'multi' ? '' : `<div class="ya">Tu respuesta: <b>${esc(ansTxt(r) || 'en blanco')}</b>${r.ok ? '' : ` · Correcta: <b>${esc(r.q.show || r.q.ok)}</b>`}</div>`}
        ${(!r.ok || r.note) ? `<div class="why">${r.note ? esc(r.note) + ' ' : ''}${r.ok ? '' : r.q.why || ''}</div>` : ''}
        ${r.ok ? '' : `<a class="ask" href="${lexiQ(x, r)}">💬 Pregúntale a Corchi por qué</a>`}</div></div>`).join('')}</section>`).join('')}
    <button class="big" id="again">🔁 Hacer otro examen</button>
    <a class="lexi-link" href="../contesta/">✍️ Practica la teoría en «Contesta como en el examen»</a></div>`;
  $('#again').onclick = home;
  show('res');
  if (n >= 7) confetti();
}
function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = ['#d1406e', '#f0c419', '#2f6fd6', '#7a52c7', '#2fa866'];
  for (let i = 0; i < 40; i++) { const e = document.createElement('i'); e.style.left = Math.random() * 100 + '%'; e.style.background = cols[i % cols.length]; e.style.animationDelay = Math.random() * .6 + 's'; box.appendChild(e) }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
}

window.MUS_EXAM = { genExam, grade, gradeItem }; // para las pruebas automáticas
(async () => {
  if (window.Cuenta) { try { await Cuenta.gate(); S = Object.assign(JSON.parse(JSON.stringify(BASE)), await Cuenta.load(APP, S)) } catch (e) { } }
  home();
})();
})();
