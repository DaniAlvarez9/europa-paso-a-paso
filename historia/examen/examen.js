/* Historia 1.º ESO · Tema 2 «Del Neolítico a Mesopotamia» · Mini examen (simulacro), encargo del 9-12-2026.
   Mismo planteamiento que el mini examen de Lengua (lengua/examen): sin corrección hasta entregar; después, nota,
   corrección explicada y un enlace a Tabli («Pregúntale a Tabli») en cada fallo. Exámenes A, B y C fijos y uno
   sorpresa que repite lo fallado.
   Siete ejercicios, uno por cada parte de la lista del examen (lunes 14 de diciembre):
   1 mapa físico de África · 2 comentario de texto · 3 línea del tiempo · 4 por qué aparecen las ciudades ·
   5 quiénes habitaron Mesopotamia · 6 pirámide social · 7 comentario de mapa.
   Todo sale de historia/tema-2 (banco.js, graficos.js y mapas.js) y de las preguntas de «Contesta» (las dos de redactar
   se corrigen aquí por palabras clave, sin IA: para la corrección con IA está «Contesta como en el examen»). */
(function () {
'use strict';
const B = window.HIS_B, G = window.GH, C = window.CONTESTA || { preguntas: [] };
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strip = s => String(s || '').replace(/<[^>]+>/g, '');
const fmt = x => (Math.round(x * 100) / 100).toLocaleString('es-ES', { maximumFractionDigits: 2 });
const noAcc = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
const clean = s => String(s || '').toLowerCase().replace(/[.,;:!¡¿?«»"()]/g, ' ').replace(/\s+/g, ' ').trim();
const normW = s => ' ' + noAcc(String(s || '').toLowerCase()).replace(/\s+/g, ' ') + ' ';
const yr = n => String(n).replace(/(\d)(\d{3})$/, '$1.$2');
const EXAM_DAY = new Date(2026, 11, 14);
const APP = 'his-exam', KEY = 'laura-his-exam-v1';

/* ---------- azar con semilla ---------- */
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
let RND = Math.random, WMUL = () => 1;
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(RND() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
const rint = (a, b) => a + Math.floor(RND() * (b - a + 1));
/* elige n sin repetir; pesa más lo que ha fallado (examen sorpresa) y, si se da, lo que pide base */
function pickW(pool, n, keyOf, base) {
  const out = [], rest = pool.slice();
  while (out.length < n && rest.length) {
    const ws = rest.map(x => WMUL(keyOf(x)) * (base ? base(x) : 1)), tot = ws.reduce((a, b) => a + b, 0);
    let r = RND() * tot, i = 0; while (i < rest.length - 1 && r >= ws[i]) { r -= ws[i]; i++ }
    out.push(rest.splice(i, 1)[0]);
  }
  return out;
}

/* =====================================================================================
   1 · Mapa físico de África (mapa mudo con números: escribe el nombre)
   ===================================================================================== */
const AF1 = ['mediterraneo', 'rojo', 'atlantico', 'indico', 'gibraltar', 'madagascar', 'atlas', 'kilimanjaro', 'sahara', 'kalahari', 'nilo', 'congo', 'niger', 'victoria'];
const AF2 = AF1.concat(['guinea', 'suez', 'canarias', 'buenaesperanza', 'etiopia', 'drakensberg', 'namib', 'zambeze', 'orange', 'tanganica', 'chad', 'somalia']);
const AFSLOTS = [['agua'], ['agua'], ['rio'], ['relieve'], ['desierto'], ['lago', 'costa']];
/* palabras de tipo que no cuentan al corregir: «río Nilo», «el Nilo» y «Nilo» valen igual */
const AFGEN = /\b(el|la|los|las|mar|oceano|golfo|canal|estrecho|isla|islas|de|del|cabo|peninsula|cordillera|macizo|monte|montes|desierto|rio|lago|gran|valle)\b/g;
const afCore = s => noAcc(clean(s)).replace(AFGEN, ' ').replace(/\s+/g, ' ').trim();
const afOk = k => { const n = G.AF[k][0], alt = (n.match(/\(([^)]+)\)/) || [])[1]; return [afCore(n.replace(/\(.*\)/, ''))].concat(alt ? [afCore(alt)] : []) };
const AFCORES = Object.keys(G.AF).flatMap(k => afOk(k).map(c => [k, c]));
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
/* mapa mudo: solo se dibujan los seis elementos que se preguntan, cada uno con su número */
function afMap(keys) {
  const P = window.MAPAS.africa.pts;
  const marks = keys.map((k, i) => { const [x, y] = P[k]; return `<g class="afn"><circle cx="${x}" cy="${y}" r="10" fill="#b5652b" stroke="#fff" stroke-width="2.2" /><text x="${x}" y="${y + 4.3}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">${i + 1}</text></g>` }).join('');
  return G.africa({ only: keys }).replace(/<\/svg>$/, marks + '</svg>');
}

/* =====================================================================================
   3 · Línea del tiempo
   ===================================================================================== */
const EVK = ['ciudades', 'acadio', 'babilonico', 'asirio', 'persa'];
const MILOF = y => y > 3000 ? 'IV' : y > 2000 ? 'III' : y > 1000 ? 'II' : 'I';
const MILR = { IV: '4.000 al 3.001', III: '3.000 al 2.001', II: '2.000 al 1.001', I: '1.000 al 1' };
const MILOPT = ['IV', 'III', 'II', 'I'].map(m => m + ' milenio a. C.');
const YRS = [['acadio', 'babilonico'], ['acadio', 'persa'], ['babilonico', 'persa'], ['ciudades', 'acadio'], ['ciudades', 'persa'], ['ciudades', 'babilonico']];

/* =====================================================================================
   5 y 6 · Pueblos y pirámide
   ===================================================================================== */
const PK = Object.keys(B.PUE);
const cap = s => s[0].toUpperCase() + s.slice(1);
const KN = k => G.KINGS[k].n;
const NIVEL = ['Arriba', 'En medio', 'Abajo'];
const QW = idq => C.preguntas.find(p => p.id === idq);

/* =====================================================================================
   7 · Comentario de mapa (expansión del Neolítico)
   ===================================================================================== */
const EXPK = Object.keys(G.EXPS).filter(k => k !== 'origen');
const CONCL = ['Que el Neolítico nació en Oriente Próximo y se extendió poco a poco hacia el oeste y el norte de Europa', 'Que el Neolítico nació en Gran Bretaña', 'Que llegó a toda Europa a la vez', 'Que nunca llegó a Europa'];

/* ---------- generar un examen ---------- */
const SECS = [
  { id: 'hx1', t: 'Mapa físico de África', pts: 1.5, h: 'Escribe el nombre de lo que señala cada número (mar, océano, río, montaña, desierto, lago o isla).' },
  { id: 'hx2', t: 'Comentario de texto', pts: 1.5, h: 'Lee el texto con calma, subraya las palabras clave y contesta.' },
  { id: 'hx3', t: 'Línea del tiempo', pts: 1.5, h: 'Antes de Cristo se cuenta hacia atrás: el número más grande es el más antiguo.' },
  { id: 'hx4', t: '¿Por qué aparecen las ciudades?', pts: 1.5, h: 'Cuéntalo en orden y con tus palabras, desde las aldeas del Neolítico hasta el primer rey.' },
  { id: 'hx5', t: '¿Quiénes habitaron Mesopotamia?', pts: 1.5, h: 'Cinco pueblos, cada uno con su gran rey y con lo más importante que hizo.' },
  { id: 'hx6', t: 'La pirámide social de Mesopotamia', pts: 1.5, h: 'Arriba, en medio y abajo: quién está en cada sitio y qué poder tiene.' },
  { id: 'hx7', t: 'Comentario de mapa', pts: 1, h: 'Sigue los pasos: qué tipo de mapa es, de qué trata, qué dice la leyenda y qué muestra.' }
];
const choice = (key, label, okv, others, why, o = {}) => ({ key, type: 'choice', label, opts: o.keep ? [okv].concat(others) : shuf([okv].concat(others)), ok: okv, why, ...o });

function genExam(eid) {
  RND = eid === 'S' ? Math.random : rng({ A: 1401, B: 2402, C: 3403 }[eid]);
  const Q = {}, F = {};

  /* 1 · África: seis elementos de tipos distintos, numerados de arriba abajo */
  const used = [];
  AFSLOTS.forEach(ts => { const x = pickW(AF2.filter(a => ts.includes(G.AF[a][1]) && !used.includes(a)), 1, a => 'af-' + a, a => AF1.includes(a) ? 2 : 1)[0]; if (x) used.push(x) });
  const P = window.MAPAS.africa.pts, afk = used.sort((a, b) => P[a][1] - P[b][1] || P[a][0] - P[b][0]);
  F.hx1 = F.hx1r = afMap(afk);
  Q.hx1 = afk.map((a, i) => ({ key: 'af-' + a, type: 'text', kind: 'af', af: a, label: `Número ${i + 1}`, labelR: `Número ${i + 1} · <b>${G.afCap(a)}</b>`, ok: afOk(a), show: G.afCap(a), why: G.AF[a][2] }));

  /* 2 · Comentario de texto */
  const T = pickW(B.TXT, 1, t => 'txt-' + t.id)[0], OT = B.TXT.filter(o => o.id !== T.id);
  F.hx2 = `<div class="perg"><div class="pt">📜 ${T.t}</div><p>${T.x}</p><div class="ps">${T.src}</div></div>`;
  Q.hx2 = [
    choice('txt-tipo-' + T.id, '¿Qué tipo de texto es?', B.TIPOS[T.tipo], B.TIPOS.filter((_, i) => i !== T.tipo), 'Leyes = jurídico · Poema = literario · Un rey que cuenta sus hazañas = histórico.'),
    choice('txt-quien-' + T.id, '¿Quién es el autor o el protagonista?', T.quien, shuf(OT).slice(0, 3).map(o => o.quien), 'Busca en el texto el nombre del rey y su ciudad.'),
    choice('txt-pueblo-' + T.id, '¿De qué pueblo de Mesopotamia habla?', 'Los ' + T.pueblo, PK.filter(p => p !== T.pueblo).map(p => 'Los ' + p), 'Uruk → sumerios · Acad → acadios · Babilonia → babilonios · Asiria → asirios · Ciro → persas.', { keep: true }),
    choice('txt-idea-' + T.id, '¿Cuál es la idea principal?', T.idea, shuf(OT).slice(0, 2).map(o => o.idea), 'La idea principal resume todo el texto en una frase.'),
    choice('txt-rel-' + T.id, '¿Con qué parte del tema lo relacionas?', T.rel, shuf(OT.filter(o => o.rel !== T.rel)).slice(0, 2).map(o => o.rel), 'Piensa en lo que has estudiado de ese pueblo.')
  ];
  Q.hx2[2].opts = PK.map(p => 'Los ' + p);

  /* 3 · Línea del tiempo */
  const evMil = pickW(['acadio', 'babilonico', 'asirio', 'persa'], 1, x => 'tl-mil-' + x)[0], yEv = -G.EV[evMil][1];
  let yM; do { yM = rint(1, 39) * 100 } while (yM % 1000 === 0);
  let ya, yb; do { ya = rint(3, 39) * 100; yb = rint(3, 39) * 100 } while (Math.abs(ya - yb) < 300);
  const [ea, eb] = pickW(YRS, 1, p => 'tl-años-' + p.join('-'))[0], da = -G.EV[ea][1], db = -G.EV[eb][1];
  Q.hx3 = [
    { key: 'tl-order', type: 'order', label: 'Ordena los acontecimientos del más <b>antiguo</b> al más <b>moderno</b>. Toca en orden.', html: true, items: EVK.map(e => `${G.EV[e][4]} ${G.EV[e][0]}`), why: EVK.map(e => `${G.EV[e][0]}: ${G.EV[e][2]}`).join(' · ') + '. Truco: <b>S</b>ara <b>A</b>lquila <b>B</b>arcos <b>A</b> <b>P</b>epe.' },
    choice('tl-mil-' + evMil, `¿En qué milenio está el <b>${G.EV[evMil][0]}</b>, ${G.EV[evMil][2]}?`, MILOFT(MILOF(yEv)), MILOPT.filter(m => m !== MILOFT(MILOF(yEv))), `El ${MILOF(yEv)} milenio a. C. va del ${MILR[MILOF(yEv)]} a. C.`, { keep: true, html: true }),
    choice('tl-mil-año', `¿En qué milenio está el año <b>${yr(yM)} a. C.</b>?`, MILOFT(MILOF(yM)), MILOPT.filter(m => m !== MILOFT(MILOF(yM))), `El ${MILOF(yM)} milenio a. C. va del ${MILR[MILOF(yM)]} a. C.`, { keep: true, html: true }),
    choice('tl-antigua', '¿Qué fecha es <b>más antigua</b> (pasó antes)?', yr(Math.max(ya, yb)) + ' a. C.', [yr(Math.min(ya, yb)) + ' a. C.'], 'Antes de Cristo se cuenta hacia atrás: cuanto más grande es el número, más antiguo.', { html: true }),
    { key: 'tl-años-' + ea + '-' + eb, type: 'text', kind: 'num', label: `Del <b>${G.EV[ea][0]}</b> (${yr(da)} a. C.) al <b>${G.EV[eb][0]}</b> (${yr(db)} a. C.), ¿cuántos años pasaron?`, html: true, ok: [String(da - db)], show: yr(da - db) + ' años', why: `Las dos fechas son a. C.: se resta el número grande menos el pequeño. ${yr(da)} − ${yr(db)} = ${yr(da - db)}.` }
  ];
  Q.hx3.forEach(q => { if (q.type === 'choice') q.opts = q.keep ? MILOPT.slice() : q.opts });
  Q.hx3[3].opts = shuf(Q.hx3[3].opts);
  F.hx3r = G.timeline({ events: EVK });

  /* 4 · ¿Por qué aparecen las ciudades? (redactar) */
  const qc = QW('ciudades');
  Q.hx4 = qc ? [{ key: 'ciu-escribe', type: 'write', label: qc.q, html: true, ideas: qc.ideas, modelo: qc.modelo, qid: 'ciudades' }] : [];

  /* 5 · ¿Quiénes habitaron Mesopotamia? */
  const pd = pickW(PK, 3, p => 'pue-dato-' + p);
  const kr = pickW(PK, 2, p => 'pue-rey-' + p);
  const tf = pickW(B.TF6, 1, f => 'pue-vf-' + f[0].slice(0, 24))[0];
  Q.hx5 = pd.map(p => { const d = B.PUE[p].d[Math.floor(RND() * B.PUE[p].d.length)]; return choice('pue-dato-' + p, `«${d}». ¿Qué pueblo era?`, 'Los ' + p, PK.filter(x => x !== p).map(x => 'Los ' + x), `Los <b>${p}</b>: ${B.PUE[p].d.join('; ').toLowerCase()}.`, { keep: true }) });
  Q.hx5.forEach(q => q.opts = PK.map(x => 'Los ' + x));
  Q.hx5.push(choice('pue-rey-' + kr[0], `¿Quién fue el gran rey de los <b>${kr[0]}</b>?`, KN(B.PUE[kr[0]].rey), PK.filter(x => x !== kr[0]).map(x => KN(B.PUE[x].rey)), G.KINGS[B.PUE[kr[0]].rey].d, { html: true }));
  Q.hx5.push(choice('pue-rey-' + kr[1], `¿De qué pueblo fue rey <b>${KN(B.PUE[kr[1]].rey)}</b>?`, 'De los ' + kr[1], PK.filter(x => x !== kr[1]).map(x => 'De los ' + x), G.KINGS[B.PUE[kr[1]].rey].d, { html: true }));
  Q.hx5[Q.hx5.length - 1].opts = PK.map(x => 'De los ' + x);
  Q.hx5.push({ key: 'pue-orden', type: 'order', label: 'Ordena los pueblos del más <b>antiguo</b> al más <b>moderno</b>. Toca en orden.', html: true, items: PK.map(cap), why: 'Sumerios → acadios → babilonios → asirios → persas. Truco: <b>S</b>ara <b>A</b>lquila <b>B</b>arcos <b>A</b> <b>P</b>epe.' });
  Q.hx5.push(choice('pue-vf-' + tf[0].slice(0, 24), `«${tf[0]}».`, tf[1] ? 'Verdadero' : 'Falso', [tf[1] ? 'Falso' : 'Verdadero'], tf[1] ? 'Es verdadero.' : 'Es falso: ' + tf[2], { keep: true }));
  Q.hx5[Q.hx5.length - 1].opts = ['Verdadero', 'Falso'];

  /* 6 · Pirámide social: dónde va cada uno + explicarla */
  const pyr = pickW(B.PYR_IT.slice(0, 6), 2, p => 'pyr-' + strip(p[0]).slice(0, 20)).concat(pickW(B.PYR_IT.slice(6), 2, p => 'pyr-' + strip(p[0]).slice(0, 20)));
  const qp = QW('piramide');
  Q.hx6 = shuf(pyr).map(p => ({ ...choice('pyr-' + strip(p[0]).slice(0, 20), `${p[0]}: ¿en qué parte de la pirámide va?`, NIVEL[p[1]], [], p[2]), opts: NIVEL.slice() }))
    .concat(qp ? [{ key: 'pyr-escribe', type: 'write', label: qp.q, html: true, ideas: qp.ideas, modelo: qp.modelo, qid: 'piramide', w: 3 }] : []);
  F.hx6r = G.pyramid();

  /* 7 · Comentario de mapa */
  const place = pickW(EXPK, 1, x => 'map-cuando-' + x)[0], band = G.EXPS[place][1];
  const qx = pickW([1, 4, 5, 6], 1, i => 'map-q' + i)[0];
  F.hx7 = G.expansion({ pts: [place], names: true, id: 'x' + eid }) + G.expLegend();
  const bandTxt = i => `${G.EXP[i][2]} (${G.EXP[i][1]})`;
  Q.hx7 = [
    choice('map-tipo', strip(B.QMAP[0][0]).replace(/^\d\) /, ''), B.QMAP[0][1][0], B.QMAP[0][1].slice(1), B.QMAP[0][2]),
    choice('map-q' + qx, strip(B.QMAP[qx][0]).replace(/^\d\) /, ''), B.QMAP[qx][1][0], B.QMAP[qx][1].slice(1), B.QMAP[qx][2]),
    choice('map-leyenda', '¿Qué nos dice la leyenda de este mapa?', B.QMAP[2][1][0], B.QMAP[2][1].slice(1), B.QMAP[2][2]),
    choice('map-cuando-' + place, `¿Cuándo llegó el Neolítico a <b>${G.EXPS[place][0]}</b> (el punto del mapa)?`, bandTxt(band), shuf([0, 1, 2, 3, 4, 5, 6].filter(i => i !== band)).slice(0, 3).map(bandTxt), `Mira el color de la zona del punto y búscalo en la leyenda: ${bandTxt(band)}.`, { html: true }),
    choice('map-conclusion', 'Conclusión: ¿qué muestra el mapa?', CONCL[0], CONCL.slice(1), 'El Neolítico salió de Oriente Próximo (rojo) y fue llegando poco a poco hacia el oeste y el norte, hasta Gran Bretaña y Escandinavia (verde oscuro).')
  ];

  RND = Math.random;
  return SECS.map(s => ({ ...s, items: Q[s.id], fig: F[s.id] || '', figR: F[s.id + 'r'] || F[s.id] || '' }));
}
function MILOFT(m) { return m + ' milenio a. C.' }

/* ---------- corrección ---------- */
function lcs(a, b) { const d = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0)); for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = a[i - 1] === b[j - 1] ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]); return d[a.length][b.length] }
function gradeItem(q, ans) {
  if (q.type === 'order') {
    const a = ans || [];
    if (!a.length) return { sc: 0, ok: false, blank: true };
    const ok = a.length === q.items.length && a.every((x, i) => x === q.items[i]);
    return { sc: ok ? 1 : a.length < q.items.length ? 0 : (lcs(a, q.items) - 1) / (q.items.length - 1), ok };
  }
  if (q.type === 'write') {
    const t = normW(ans);
    if (strip(ans).trim().length < 5) return { sc: 0, ok: false, blank: true, est: q.ideas.map(() => 'falta') };
    const est = q.ideas.map(i => (i.re || []).every(r => new RegExp(r).test(t)) ? 'ok' : 'falta');
    const sc = est.filter(e => e === 'ok').length / est.length;
    return { sc, ok: sc === 1, est };
  }
  if (q.type === 'text') {
    const raw = String(ans || '').trim();
    if (!raw) return { sc: 0, ok: false, blank: true };
    if (q.kind === 'num') { const n = raw.replace(/[.\s]/g, '').match(/\d+/); return { sc: n && n[0] === q.ok[0] ? 1 : 0, ok: !!n && n[0] === q.ok[0] } }
    const a = afCore(raw);
    if (!a) return { sc: 0, ok: false, blank: true };
    if (q.ok.includes(a)) return { sc: 1, ok: true, note: /[áéíóú]/i.test(q.show) && !/[áéíóú]/i.test(raw) ? `Ojo con la tilde: se escribe «${q.show}».` : '' };
    /* también vale si escribe el nombre dentro de algo más largo («península de Somalia o Cuerno de África»), siempre que no nombre otro elemento */
    const hasW = (txt, w) => (' ' + txt + ' ').includes(' ' + w + ' ');
    if (q.ok.some(o => hasW(a, o)) && !AFCORES.some(([k2, c]) => k2 !== q.af && !q.ok.includes(c) && hasW(a, c))) return { sc: 1, ok: true, note: '' };
    const near = q.ok.some(o => o.length >= 5 && lev(a, o) <= (o.length >= 9 ? 2 : 1));
    if (near) return { sc: 1, ok: true, note: `¡Bien! Pero ojo con cómo se escribe: «${q.show}».` };
    return { sc: 0, ok: false };
  }
  if (!ans) return { sc: 0, ok: false, blank: true };
  return { sc: ans === q.ok ? 1 : 0, ok: ans === q.ok };
}
function grade(E, A) {
  let total = 0;
  const secs = E.map(s => {
    const rs = s.items.map(q => ({ q, a: A[q.key], ...gradeItem(q, A[q.key]) }));
    const wt = rs.reduce((t, r) => t + (r.q.w || 1), 0);
    const p = wt ? s.pts * rs.reduce((t, r) => t + r.sc * (r.q.w || 1), 0) / wt : 0;
    total += p;
    return { s, rs, p };
  });
  return { total: Math.round(total * 100) / 100, secs };
}

/* ---------- estado ---------- */
const BASE = { best: {}, hist: [], fails: {}, n: 0 };
const ls = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } } };
let S = Object.assign(JSON.parse(JSON.stringify(BASE)), (() => { try { return JSON.parse(ls.get(KEY) || 'null') } catch (e) { return null } })() || {});
function save(now) { ls.set(KEY, JSON.stringify(S)); if (window.Cuenta) Cuenta.save(APP, S, now) }
const ev = (k, d) => { if (window.Cuenta) Cuenta.ev(k, d) };
function show(sid) { $$('.scr').forEach(s => s.classList.toggle('on', s.id === sid)); window.scrollTo(0, 0) }
const notaLab = n => n >= 9 ? '¡Sobresaliente!' : n >= 7 ? '¡Notable!' : n >= 6 ? 'Bien' : n >= 5 ? 'Aprobado' : 'A repasar';
const notaColor = n => n >= 9 ? '#2fa866' : n >= 7 ? '#119c8f' : n >= 5 ? '#e07a10' : '#e0484d';
const tabli = m => window.TABLI ? TABLI(m) : '';
const answered = (q, a) => q.type === 'order' ? a && a.length === q.items.length : q.type === 'write' ? a && strip(a).trim().length >= 5 : a && String(a).trim();

function home() {
  const d0 = new Date(); d0.setHours(0, 0, 0, 0); const d = Math.round((EXAM_DAY - d0) / 864e5);
  const bs = ['A', 'B', 'C'].map(x => S.best[x]).filter(x => x != null), term = bs.length ? bs.reduce((a, b) => a + b, 0) / 3 : 0;
  const card = (x, name, sub) => `<button class="exb" data-x="${x}"><span class="exl">${x === 'S' ? '🎲' : x}</span><span class="ext"><b>${name}</b><small>${sub}</small></span><span class="exn">${S.best[x] != null ? fmt(S.best[x]) + '<small>mejor</small>' : '<small>sin hacer</small>'}</span></button>`;
  $('#home').innerHTML = `<div class="pad">
    <a class="tohub" href="../../#historia">← Historia</a>
    <h1 class="tt">Mini examen <span>de Historia</span> 📝</h1>
    ${d >= 0 ? `<div class="count">📅 Examen ${d === 0 ? '<b>hoy</b>: ¡a por ello!' : d === 1 ? '<b>mañana</b>' : `en <b>${d} días</b>`}</div>` : ''}
    <div class="guide">${tabli('wow')}<div class="bubble"><b>¡Como el examen de verdad!</b> Las 7 partes de tu examen, en orden: el mapa de África, el comentario de texto, la línea del tiempo, las ciudades, los pueblos de Mesopotamia, la pirámide social y el comentario de mapa. No sabrás si aciertas hasta que lo entregues… y luego te explico cada fallo.</div></div>
    <div class="card"><h3>🌡️ Termómetro del examen</h3><div class="row"><div class="bar"><i style="width:${Math.round(term * 10)}%;background:${notaColor(term)}"></i></div><b>${fmt(term)}</b></div><p class="mut">Media de tus mejores notas en los exámenes A, B y C.</p></div>
    ${card('A', 'Examen A', '7 ejercicios · unos 25 minutos')}${card('B', 'Examen B', 'Otras preguntas, mismo formato')}${card('C', 'Examen C', 'Otras preguntas, mismo formato')}${card('S', 'Examen sorpresa', 'Cambia cada vez y repite lo que has fallado')}
    <a class="lexi-link" href="../dudas/">💬 ¿Tienes una duda? Pregúntale a Tabli</a>
    <a class="lexi-link" href="../contesta/">✍️ Practica las preguntas de redactar en «Contesta»</a>
  </div>`;
  $$('.exb').forEach(b => b.onclick = () => start(b.dataset.x));
  show('home');
}

let CUR = null; // { id, E, A, t0 }
function start(eid) {
  WMUL = eid === 'S' ? key => 1 + 2 * Math.min(3, S.fails[key] || 0) : () => 1;
  CUR = { id: eid, E: genExam(eid), A: {}, t0: Date.now() };
  ev('exam-start', { id: eid });
  const lab = q => q.html ? q.label : esc(q.label);
  const qHtml = q => {
    if (q.type === 'text') return `<div class="it"><label><span class="lb">${lab(q)}</span><input type="text" data-k="${esc(q.key)}" autocomplete="off" autocapitalize="off" spellcheck="false" ${q.kind === 'num' ? 'inputmode="numeric" placeholder="años"' : 'placeholder="…"'}></label></div>`;
    if (q.type === 'write') return `<div class="it"><div class="lb">${lab(q)}</div><textarea class="wr" data-k="${esc(q.key)}" rows="7" spellcheck="false" placeholder="Escribe aquí tu respuesta, con tus palabras…"></textarea></div>`;
    if (q.type === 'order') return `<div class="it"><div class="lb">${lab(q)}</div><div class="ordx" data-k="${esc(q.key)}">${shuf(q.items).map(o => `<button data-v="${esc(o)}"><i></i><span>${esc(o)}</span></button>`).join('')}</div><button class="ordr" data-k="${esc(q.key)}">↺ Empezar de nuevo</button></div>`;
    return `<div class="it"><div class="lb">${lab(q)}</div><div class="ops ${q.opts.some(o => o.length > 28) ? 'long' : ''}" data-k="${esc(q.key)}">${q.opts.map(o => `<button data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`;
  };
  $('#exam').innerHTML = `<div class="top"><button class="back" id="qb">←</button><h2>Examen ${eid === 'S' ? 'sorpresa' : eid}</h2><span class="prog" id="prog"></span></div>
    <div class="pad">${CUR.E.map((s, i) => `<section class="sec"><h3><span>${i + 1}.</span> ${esc(s.t)} <em>${fmt(s.pts)} ${s.pts === 1 ? 'punto' : 'puntos'}</em></h3><p class="hint">${esc(s.h)}</p>${s.fig ? `<div class="mapbox">${s.fig}</div>` : ''}${s.items.map(qHtml).join('')}</section>`).join('')}
    <button class="big" id="send">📤 Entregar el examen</button></div>`;
  const all = CUR.E.flatMap(s => s.items), total = all.length;
  const prog = () => { $('#prog').textContent = `${all.filter(q => answered(q, CUR.A[q.key])).length}/${total}` };
  $$('#exam input[data-k], #exam textarea[data-k]').forEach(inp => inp.oninput = () => { CUR.A[inp.dataset.k] = inp.value; prog() });
  $$('#exam .ops').forEach(box => {
    const k = box.dataset.k;
    box.querySelectorAll('button').forEach(b => b.onclick = () => { CUR.A[k] = b.dataset.v; box.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); prog() });
  });
  $$('#exam .ordx').forEach(box => {
    const k = box.dataset.k;
    const paint = () => { const seq = CUR.A[k] || []; box.querySelectorAll('button').forEach(b => { const i = seq.indexOf(b.dataset.v); b.classList.toggle('on', i >= 0); b.querySelector('i').textContent = i >= 0 ? i + 1 : '' }); prog() };
    box.querySelectorAll('button').forEach(b => b.onclick = () => { const seq = (CUR.A[k] || []).slice(), i = seq.indexOf(b.dataset.v); if (i >= 0) seq.splice(i, 1); else seq.push(b.dataset.v); CUR.A[k] = seq; paint() });
    box.parentNode.querySelector('.ordr').onclick = () => { CUR.A[k] = []; paint() };
  });
  prog();
  $('#qb').onclick = () => { if (Object.keys(CUR.A).length && !confirm('¿Salir del examen? Se perderán tus respuestas.')) return; home() };
  $('#send').onclick = () => {
    const blanks = total - all.filter(q => answered(q, CUR.A[q.key])).length;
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
  save(true);
  const mal = R.secs.filter(x => x.p < x.s.pts * 0.75).map(x => x.s.t);
  ev('exam', { id: CUR.id, nota: n, min, mal });
  R.secs.forEach(x => x.rs.forEach(r => {
    ev('q', { id: 'hx:' + r.q.key, l: x.s.t + ': ' + strip(r.q.label).slice(0, 70), b: x.s.id, first: true, ok: r.ok, m: 'examen' });
    if (r.q.type === 'write' && !r.blank) ev('exam-txt', { qid: r.q.qid, nota: Math.round(r.sc * 100) / 10, r: String(r.a || '').slice(0, 900) });
  }));
  const ansTxt = r => r.q.type === 'order' ? (r.a || []).map((x, i) => `${i + 1}. ${x}`).join('  ') : (r.a || '');
  const okTxt = q => q.type === 'order' ? q.items.map((x, i) => `${i + 1}. ${x}`).join('  ') : q.show || q.ok;
  const tabliQ = (x, r) => '../dudas/?q=' + encodeURIComponent(r.q.type === 'write'
    ? `En el mini examen me han faltado ideas en esta pregunta: «${strip(r.q.label).slice(0, 160)}». ¿Me ayudas a explicarla bien?`
    : `En el mini examen he fallado esto (${x.s.t}): «${strip(r.q.label).slice(0, 160)}». Yo puse «${String(ansTxt(r)).slice(0, 120) || 'nada'}» y era «${String(okTxt(r.q)).slice(0, 160)}». ¿Me lo explicas?`);
  const mood = n >= 7 ? 'wow' : n >= 5 ? 'happy' : 'oops';
  const msg = n >= 9 ? '¡Examen de sobresaliente! 🏆 Así el lunes vas a por todas.' : n >= 7 ? '¡Muy bien! Repasa los fallos de abajo y el siguiente, a por el 9.' : n >= 5 ? '¡Aprobado! Mira bien los fallos: cada uno tiene su explicación y puedes preguntarme lo que no entiendas.' : 'No pasa nada: para eso es el simulacro. Lee cada fallo y su explicación, y vuelve a intentarlo.';
  const icon = r => r.ok ? '✅' : r.sc > 0 ? '🟡' : '❌';
  const cls = r => r.ok ? 'ok' : r.sc > 0 ? 'half' : 'ko';
  const rowHtml = (x, r) => {
    if (r.q.type === 'write') return `<div class="rr ${cls(r)}"><span class="ic">${icon(r)}</span><div>
      <div class="lb">${r.q.label}</div>
      <div class="mine">${esc(r.a || '') || '<i>En blanco</i>'}</div>
      <ul class="idl">${r.q.ideas.map((it, i) => `<li class="${r.est[i] === 'ok' ? 'si' : 'no'}"><span>${r.est[i] === 'ok' ? '✅' : '⬜'}</span><div>${esc(it.t)}${r.est[i] === 'ok' ? '' : `<em>💡 ${esc(it.pista)}</em>`}</div></li>`).join('')}</ul>
      <details class="modelo"><summary>📖 Ver la respuesta modelo</summary><p>${r.q.modelo}</p></details>
      <div class="why">Tienes ${r.est.filter(e => e === 'ok').length} de ${r.q.ideas.length} ideas clave. Aquí se corrige por palabras clave: si dijiste una idea con otras palabras, puede que no la vea. En «Contesta», Tabli te la corrige de verdad.</div>
      <a class="ask" href="../contesta/">✍️ Practicar esta pregunta en Contesta</a> · <a class="ask" href="${tabliQ(x, r)}">💬 Pregúntale a Tabli</a></div></div>`;
    return `<div class="rr ${cls(r)}"><span class="ic">${icon(r)}</span><div>
      <div class="lb">${r.q.labelR || (r.q.html ? r.q.label : esc(r.q.label))}</div>
      <div class="ya">Tu respuesta: <b>${esc(ansTxt(r)) || 'en blanco'}</b>${r.ok ? '' : ` · Correcta: <b>${esc(okTxt(r.q))}</b>`}</div>
      ${(!r.ok || r.note) ? `<div class="why">${r.note ? esc(r.note) + ' ' : ''}${r.ok ? '' : r.q.why || ''}</div>` : ''}
      ${r.ok ? '' : `<a class="ask" href="${tabliQ(x, r)}">💬 Pregúntale a Tabli por qué</a>`}</div></div>`;
  };
  $('#res').innerHTML = `<div class="pad">
    <h1 class="tt">Examen ${CUR.id === 'S' ? 'sorpresa' : CUR.id} <span>corregido</span></h1>
    <div class="stamp" style="--k:${notaColor(n)}"><div class="nota">${fmt(n)}<small>/10</small></div><div><b>${notaLab(n)}</b><p>${min} min · ${R.secs.reduce((t, x) => t + x.rs.filter(r => r.ok).length, 0)} de ${R.secs.reduce((t, x) => t + x.rs.length, 0)} respuestas bien</p></div></div>
    <div class="guide">${tabli(mood)}<div class="bubble">${msg}</div></div>
    ${R.secs.map((x, i) => `<section class="sec ${x.p >= x.s.pts - 0.001 ? 'full' : ''}"><h3><span>${i + 1}.</span> ${esc(x.s.t)} <em>${fmt(x.p)} / ${fmt(x.s.pts)}</em></h3>
      ${x.s.figR ? `<div class="mapbox">${x.s.figR}</div>` : ''}${x.rs.map(r => rowHtml(x, r)).join('')}</section>`).join('')}
    <button class="big" id="again">🔁 Hacer otro examen</button>
    <a class="lexi-link" href="../tema-2/">🏺 Repasar el tema 2</a></div>`;
  $('#again').onclick = home;
  show('res');
  if (n >= 7) confetti();
}
function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = ['#b5652b', '#f0c419', '#2f6fd6', '#7a52c7', '#2fa866'];
  for (let i = 0; i < 40; i++) { const e = document.createElement('i'); e.style.left = Math.random() * 100 + '%'; e.style.background = cols[i % cols.length]; e.style.animationDelay = Math.random() * .6 + 's'; box.appendChild(e) }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
}

window.HIS_EXAM = { genExam, grade, gradeItem, afCore, afOk }; // para las pruebas automáticas
(async () => {
  if (window.Cuenta) { try { await Cuenta.gate(); S = Object.assign(JSON.parse(JSON.stringify(BASE)), await Cuenta.load(APP, S)) } catch (e) { } }
  home();
})();
})();
