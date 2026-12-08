/* Lengua 1.º ESO · Tema 3 · Mini examen (simulacro), encargo del 8-12-2026, víspera del examen.
   Mismo formato que la ficha de repaso de la profesora (1.ª evaluación, UD 3): hiperónimos, hipónimos, plurales,
   femeninos, clasificar sustantivos, figuras literarias… más conectores, propiedades del texto, mayúsculas y lenguas.
   10 ejercicios, 10 puntos. Como en clase: sin corrección hasta entregar. Después, nota, corrección explicada
   y un enlace a Lexi («Pregúntale a Lexi») en cada fallo. Exámenes A, B y C fijos y uno sorpresa que repite lo fallado.
   Los datos salen de lengua/tema-3 (banco.js) y de la ficha de repaso. */
(function () {
'use strict';
const B = window.LEX_B;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strip = s => String(s || '').replace(/<[^>]+>/g, '');
const fmt = x => (Math.round(x * 100) / 100).toLocaleString('es-ES', { maximumFractionDigits: 2 });
const noAcc = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
const clean = s => String(s || '').toLowerCase().replace(/[.,;:!¡¿?«»"]/g, ' ').replace(/\s+/g, ' ').trim();
const noArt = s => clean(s).replace(/^(el|la|los|las|un|una) /, '');
const EXAM_DAY = new Date(2026, 11, 9);
const APP = 'len-exam', KEY = 'laura-len-exam-v1';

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

/* ---------- bancos (de lengua/tema-3 y de la ficha de repaso) ---------- */
/* hiperónimos aceptados: el del tema y otros más generales que también son correctos */
const HYPV = {
  'pájaro': ['pájaro', 'ave', 'animal'], 'animal': ['animal', 'mamífero'], 'instrumento': ['instrumento', 'instrumento musical'], 'pez': ['pez', 'pescado', 'animal'],
  'felino': ['felino', 'animal', 'mamífero'], 'cítrico': ['cítrico', 'fruta'], 'sentimiento': ['sentimiento', 'emoción'], 'asignatura': ['asignatura', 'materia'],
  'vehículo': ['vehículo', 'medio de transporte', 'transporte'], 'cubierto': ['cubierto', 'utensilio'], 'electrodoméstico': ['electrodoméstico', 'aparato'],
  'religión': ['religión'], 'país': ['país'], 'mar': ['mar'], 'insecto': ['insecto', 'animal'], 'bebida': ['bebida']
};
const plurals = w => { const n = noAcc(w); const out = [w]; if (/[aeiouáéíóú]$/.test(w)) out.push(w + 's'); else if (/z$/.test(w)) out.push(w.slice(0, -1) + 'ces'); else out.push(noAcc(w) === w ? w + 'es' : n + 'es'); return out };
const HIPER = B.HIP.filter(h => h[0] !== 'supermercado').map(h => ({ key: 'hip-' + h[0], h: h[0], hijos: h[1] }))
  .concat([['bebida', ['vino', 'gaseosa', 'limonada']], ['país', ['Venezuela', 'Honduras', 'Colombia']], ['religión', ['budismo', 'hinduismo', 'cristianismo']], ['insecto', ['cucaracha', 'mosquito', 'mosca']], ['mar', ['Mediterráneo', 'Rojo', 'Negro']]]
    .map(([h, hijos]) => ({ key: 'hipf-' + h, h, hijos, ficha: 1 })));
const accHyper = h => [...new Set((HYPV[h] || [h]).flatMap(plurals))];
/* hipónimos: grupos que no se pisan (un cuchillo no debe poder pasar por herramienta, ni un martillo por instrumento) */
const HIPO_CHOQUE = { herramienta: ['cubierto', 'instrumento'], cubierto: ['herramienta'], instrumento: ['herramienta', 'cubierto'] };
const HIPO_OK = ['fruta', 'vehículo', 'herramienta', 'cubierto', 'planeta', 'flor', 'metal', 'deporte', 'continente', 'electrodoméstico', 'mueble', 'instrumento', 'bebida', 'sentido'];

const FICHA_PL = [['regaliz', ['regalices']], ['rubí', ['rubís', 'rubíes']], ['sí', ['síes']], ['caries', ['caries']], ['carácter', ['caracteres']], ['régimen', ['regímenes']]];
const PLUR = [];
FICHA_PL.forEach(([s, ok]) => PLUR.push({ key: 'pl-' + s, s, ok, ficha: 1 }));
B.PL.forEach(p => { if (!PLUR.some(x => x.s === p[0])) PLUR.push({ key: 'pl-' + p[0], s: p[0], ok: [p[1]], why: p[3] }) });
B.DOS.forEach(d => { if (!PLUR.some(x => x.s === d[0])) PLUR.push({ key: 'pl-' + d[0], s: d[0], ok: [d[1], d[2]], why: 'Acaba en vocal tónica: admite los dos plurales.' }) });

const FORMN = { oa: 'cambia -o por -a', ea: 'cambia -e por -a', a: 'añade -a', otra: 'otra terminación (-esa, -isa, -ina, -triz…)', det: 'solo cambia el determinante (el/la)', het: 'palabra distinta (heteronimia)' };
const FEMS = [{ key: 'fem-jinete', m: 'jinete', f: 'amazona', form: 'het', ficha: 1 }, { key: 'fem-conserje', m: 'el conserje', f: 'la conserje', form: 'det', ficha: 1 }]
  .concat(B.FEM.map(x => ({ key: 'fem-' + noArt(x[0]), m: x[0], f: x[1], form: x[3], ficha: ['héroe', 'carnero', 'caballo'].includes(x[0]) ? 1 : 0 })));

const TREEOPT = { P: 'Propio', A: 'Común · abstracto', I: 'Común · concreto · incontable', CI: 'Común · concreto · contable · individual', CC: 'Común · concreto · contable · colectivo' };
const TREEWHY = { P: 'Nombra a uno en concreto y va con mayúscula: propio.', A: 'Es una idea o un sentimiento, no se puede tocar: común abstracto.', I: 'Se puede percibir, pero no se puede contar (no decimos «tres …»): incontable.', CI: 'Se puede contar y en singular nombra a uno solo: contable individual.', CC: 'Se puede contar y en singular nombra a un grupo: contable colectivo.' };
const ARBOL = B.NOUNS.map(([w, c]) => ({ key: 'arb-' + w, w, c }));
const FIGN = { simil: 'Símil', metafora: 'Metáfora', personificacion: 'Personificación', hiperbole: 'Hipérbole', sinestesia: 'Sinestesia', antitesis: 'Antítesis', metonimia: 'Metonimia' };
/* figuras: solo las de nivel 1 y 2 que no admiten otra lectura (las marcadas con «no» o «nodet» en el tema son ambiguas si se dan las siete opciones) */
const FIGS = B.RAW.filter(r => r[5] <= 2 && !(r[6] && (r[6].no || r[6].nodet))).map(r => ({ key: 'fig-' + r[0].slice(0, 30), t: r[0], f: r[1], why: r[3] }))
  .concat([
    ['Nacer es empezar a morir.', 'antitesis', 'Junta dos ideas contrarias: nacer y morir.'],
    ['El sol era un pan de oro entre las palmeras.', 'metafora', 'Dice que el sol ES un pan de oro, sin «como».'],
    ['Las ventanas abrían sus párpados a la aurora.', 'personificacion', 'Las ventanas hacen algo de persona: abrir los párpados.'],
    ['Me dirigió una mirada sonora y agria.', 'sinestesia', 'Mezcla la vista (mirada) con el oído (sonora) y el gusto (agria).'],
    ['La aurora dejó en el arbusto perlas matutinas.', 'metafora', 'Las gotas de rocío se llaman «perlas» porque SE PARECEN: es metáfora, no metonimia.']
  ].map(([t, f, why]) => ({ key: 'figf-' + t.slice(0, 30), t, f, why, ficha: 1 })));
const TIPON = { arg: 'Argumentativo', ref: 'Reformulador', est: 'Estructurador' };
const TIPOWHY = { arg: 'añade ideas, las opone o indica una consecuencia', ref: 'dice lo mismo de otra manera (explica, corrige o resume)', est: 'ordena el texto o pone ejemplos' };
const CONS = B.CON.map(c => ({ key: 'con-' + c[0], c: c[0], tipo: c[1], para: c[2], ej: c[3] }));
const PROPN = { adecuacion: 'Adecuación', coherencia: 'Coherencia', cohesion: 'Cohesión' };
const PROPS = B.PROP.map(p => ({ key: 'prop-' + strip(p[0]).slice(0, 30), t: p[0], p: p[1], why: p[2] }));
const TVF = B.VF.map(v => ({ key: 'tvf-' + v[0].slice(0, 30), t: v[0], v: !!v[1], why: v[2] }));
const MMWHY = { propio: 'Es un nombre propio: va con mayúscula.', comun: 'No es un nombre propio ni va después de punto: va con minúscula.', dias: 'Los días, los meses y las estaciones van con minúscula.', idioma: 'Los idiomas van con minúscula.', preg: 'Después de «?» o «!» que cierran la frase, mayúscula.', punto: 'Después de punto, mayúscula.', coma: 'Después de coma se sigue con minúscula.', titulo: 'La primera palabra del título de una obra va con mayúscula.', ntitulo: 'En un título solo va con mayúscula la primera palabra (y los nombres propios).', sigla: 'Las siglas se escriben enteras en mayúscula.', inicio: 'La primera palabra de un texto va con mayúscula.' };
const MAYS = B.MM.map(m => ({ key: 'may-' + m[0].slice(0, 30), t: m[0], may: m[1] === 'may', r: m[2], ok: m[4] }));
const BIENS = B.BIEN.map(b => ({ key: 'bien-' + b[0].slice(0, 30), ok: b[0], mal: [b[1], b[2]], why: b[3] }));
const LVFS = B.LVF.map(v => ({ key: 'lvf-' + v[0].slice(0, 30), t: v[0], v: !!v[1], why: v[2] }));
const ADJS = B.ADJ.map(a => ({ key: 'adj-' + a[0].slice(0, 30), t: a[0], v: !!a[1], fix: a[2], why: a[3] }));

/* ---------- generar un examen ---------- */
const SECS = [
  { id: 's1', t: 'Completa con el hiperónimo', pts: 0.5, h: 'Escribe la palabra general que incluye a todas.' },
  { id: 's2', t: 'Marca los cuatro hipónimos', pts: 0.5, h: 'Toca solo las palabras que son un tipo de lo que se pide.' },
  { id: 's3', t: 'Escribe el plural de estos sustantivos', pts: 0.5, h: 'Ojo con las tildes.' },
  { id: 's4', t: 'Escribe el femenino de estos sustantivos', pts: 0.5, h: 'Ojo con la ortografía.' },
  { id: 's5', t: 'Clasifica los sustantivos según su significado', pts: 1, h: 'Baja por el árbol del sustantivo de tu profe.' },
  { id: 's6', t: 'Identifica las figuras literarias', pts: 2, h: 'Pasa el detector: ¿como?, ¿hace algo de persona?, ¿exagera?, ¿mezcla sentidos?, ¿contrarios?, ¿ES otra cosa?, ¿algo relacionado?' },
  { id: 's7', t: '¿De qué tipo es cada conector?', pts: 1.5, h: 'Argumentativo, reformulador o estructurador.' },
  { id: 's8', t: 'Las propiedades del texto', pts: 1.5, h: '¿A quién va? ¿Tiene sentido? ¿Está bien unido?' },
  { id: 's9', t: 'Las mayúsculas', pts: 1, h: 'Fíjate en la palabra subrayada.' },
  { id: 's10', t: 'Lenguas de España y grados del adjetivo', pts: 1, h: 'Verdadero o falso, y si está bien dicho.' }
];
function genExam(id) {
  RND = id === 'S' ? Math.random : rng({ A: 101, B: 202, C: 303 }[id]);
  const k = x => x.key, Q = {};
  /* 2: hipónimos (primero, para que su hiperónimo no salga en el 1) */
  const X = HIPER.filter(h => HIPO_OK.includes(h.h) && !h.ficha && h.hijos.length >= 4);
  const x = pickW(X, 1, k)[0];
  const dis = shuf(X.filter(h => h !== x && !(HIPO_CHOQUE[x.h] || []).includes(h.h)).flatMap(h => h.hijos)).slice(0, 4);
  Q.s2 = [{ key: x.key + '-hipo', type: 'multi', h: x.h, ok: shuf(x.hijos).slice(0, 4), opts: null }];
  Q.s2[0].opts = shuf(Q.s2[0].ok.concat(dis));
  /* 1: hiperónimos (al menos dos de la ficha) */
  const h1 = pickW(HIPER.filter(h => h.ficha && h.h !== x.h), 2, k), h2 = pickW(HIPER.filter(h => !h.ficha && h.h !== x.h && !h1.some(y => y.h === h.h)), 3, k);
  Q.s1 = shuf(h1.concat(h2)).map(h => ({ key: h.key, type: 'text', label: shuf(h.hijos).slice(0, 3).join(', '), ok: accHyper(h.h), show: h.h, loose: true, why: `Son tipos de <b>${esc(h.h)}</b>: «${esc(h.h)}» es el hiperónimo.` }));
  /* 3: plurales (al menos dos de la ficha) */
  const p1 = pickW(PLUR.filter(p => p.ficha), 2, k), p2 = pickW(PLUR.filter(p => !p.ficha), 4, k);
  Q.s3 = shuf(p1.concat(p2)).map(p => {
    const art = (p.ok[0].match(/^(los|las) /) || [])[1], label = art ? (art === 'los' ? 'el ' : 'la ') + p.s : p.s;
    const ok = p.ok.map(noArt); if (/[íú]$/.test(p.s) && p.s !== 'menú' && !ok.includes(p.s + 'es')) ok.push(p.s + 'es');
    return { key: p.key, type: 'text', label, ok, show: p.ok.join(' o '), art: true, why: p.why || '' };
  });
  /* 4: femeninos (al menos dos de la ficha; variados) */
  const f1 = pickW(FEMS.filter(f => f.ficha), 2, k), f2 = pickW(FEMS.filter(f => !f.ficha && !f1.includes(f)), 4, k);
  Q.s4 = shuf(f1.concat(f2)).map(f => ({ key: f.key, type: 'text', label: f.m, ok: [noArt(f.f)], show: f.f, art: true, why: 'Forma el femenino así: ' + FORMN[f.form] + '.' }));
  /* 5: árbol (uno de cada tipo y dos más) */
  const cls = ['P', 'A', 'I', 'CI', 'CC'], a5 = cls.map(c => pickW(ARBOL.filter(n => n.c === c), 1, k)[0]);
  pickW(ARBOL.filter(n => !a5.includes(n) && n.c !== 'P'), 2, k).forEach(n => a5.push(n));
  Q.s5 = shuf(a5).map(n => ({ key: n.key, type: 'choice', label: n.w, opts: cls.map(c => TREEOPT[c]), ok: TREEOPT[n.c], why: TREEWHY[n.c] }));
  /* 6: figuras (una de cada, como en la ficha; dos de la ficha) */
  const fk = Object.keys(FIGN), ff = pickW(FIGS.filter(f => f.ficha), 2, k), f6 = fk.map(t => ff.find(f => f.f === t) || pickW(FIGS.filter(f => f.f === t && !f.ficha), 1, k)[0]);
  Q.s6 = shuf(f6).map(f => ({ key: f.key, type: 'choice', label: f.t, opts: fk.map(t => FIGN[t]), ok: FIGN[f.f], why: f.why }));
  /* 7: conectores (dos de cada tipo) */
  Q.s7 = shuf(['arg', 'ref', 'est'].flatMap(t => pickW(CONS.filter(c => c.tipo === t), 2, k))).map(c => ({ key: c.key, type: 'choice', label: c.ej, html: true, opts: Object.values(TIPON), ok: TIPON[c.tipo], why: `«${esc(c.c)}» es <b>${TIPON[c.tipo].toLowerCase()}</b>: ${TIPOWHY[c.tipo]} (aquí sirve para ${esc(c.para)}).` }));
  /* 8: propiedades (una de cada) + verdadero o falso */
  Q.s8 = shuf(['adecuacion', 'coherencia', 'cohesion'].map(p => pickW(PROPS.filter(x => x.p === p), 1, k)[0])).map(p => ({ key: p.key, type: 'choice', label: '¿Qué propiedad falla? ' + p.t, opts: Object.values(PROPN), ok: PROPN[p.p], why: p.why }))
    .concat(pickW(TVF, 2, k).map(v => ({ key: v.key, type: 'choice', label: v.t, opts: ['Verdadero', 'Falso'], ok: v.v ? 'Verdadero' : 'Falso', why: v.why || (v.v ? 'Es verdadero.' : '') })));
  /* 9: mayúsculas (dos y dos) + ¿cuál está bien escrita? */
  Q.s9 = shuf(pickW(MAYS.filter(m => m.may), 2, k).concat(pickW(MAYS.filter(m => !m.may), 2, k))).map(m => ({ key: m.key, type: 'choice', label: m.t.replace(/\{([^}]+)\}/, '<u>$1</u>'), html: true, opts: ['Mayúscula', 'minúscula'], ok: m.may ? 'Mayúscula' : 'minúscula', why: (MMWHY[m.r] || '') + ` Se escribe «${esc(m.ok)}».` }))
    .concat(pickW(BIENS, 2, k).map(b => ({ key: b.key, type: 'choice', label: '¿Cuál está bien escrita?', opts: shuf([b.ok, ...b.mal]), ok: b.ok, why: b.why, long: true })));
  /* 10: lenguas (V/F) y adjetivo (¿bien dicho?) */
  Q.s10 = pickW(LVFS, 3, k).map(v => ({ key: v.key, type: 'choice', label: v.t, opts: ['Verdadero', 'Falso'], ok: v.v ? 'Verdadero' : 'Falso', why: v.why }))
    .concat(pickW(ADJS, 2, k).map(a => ({ key: a.key, type: 'choice', label: '¿Está bien dicho? «' + a.t + '»', opts: ['Bien dicho', 'Mal dicho'], ok: a.v ? 'Bien dicho' : 'Mal dicho', why: a.why + (a.v ? '' : ` Se dice: «${a.fix}».`) })));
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
const lexi = m => window.LEXI ? LEXI(m) : '';

function home() {
  const d0 = new Date(); d0.setHours(0, 0, 0, 0); const d = Math.round((EXAM_DAY - d0) / 864e5);
  const bs = ['A', 'B', 'C'].map(x => S.best[x]).filter(x => x != null), term = bs.length ? bs.reduce((a, b) => a + b, 0) / 3 : 0;
  const card = (id, name, sub) => `<button class="exb" data-x="${id}"><span class="exl">${id === 'S' ? '🎲' : id}</span><span class="ext"><b>${name}</b><small>${sub}</small></span><span class="exn">${S.best[id] != null ? fmt(S.best[id]) + '<small>mejor</small>' : '<small>sin hacer</small>'}</span></button>`;
  $('#home').innerHTML = `<div class="pad">
    <a class="tohub" href="../../#lengua">← Lengua</a>
    <h1 class="tt">Mini examen <span>de Lengua</span> 📝</h1>
    ${d >= 0 ? `<div class="count">📅 Examen ${d === 0 ? '<b>hoy</b>: ¡a por ello!' : d === 1 ? '<b>mañana</b>' : `en <b>${d} días</b>`}</div>` : ''}
    <div class="guide">${lexi('wow')}<div class="bubble"><b>¡Como el examen de verdad!</b> 10 ejercicios como los de tu ficha de repaso, con su puntuación. No sabrás si aciertas hasta que lo entregues… y luego te explico cada fallo.</div></div>
    <div class="card"><h3>🌡️ Termómetro del examen</h3><div class="row"><div class="bar"><i style="width:${Math.round(term * 10)}%;background:${notaColor(term)}"></i></div><b>${fmt(term)}</b></div><p class="mut">Media de tus mejores notas en los exámenes A, B y C.</p></div>
    ${card('A', 'Examen A', '10 ejercicios · unos 20 minutos')}${card('B', 'Examen B', 'Otras preguntas, mismo formato')}${card('C', 'Examen C', 'Otras preguntas, mismo formato')}${card('S', 'Examen sorpresa', 'Cambia cada vez y repite lo que has fallado')}
    <a class="lexi-link" href="../dudas/">💬 ¿Tienes una duda? Pregúntale a Lexi</a>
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
        ${r.ok ? '' : `<a class="ask" href="${lexiQ(x, r)}">💬 Pregúntale a Lexi por qué</a>`}</div></div>`).join('')}</section>`).join('')}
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

window.LEX_EXAM = { genExam, grade, gradeItem }; // para las pruebas automáticas
(async () => {
  if (window.Cuenta) { try { await Cuenta.gate(); S = Object.assign(JSON.parse(JSON.stringify(BASE)), await Cuenta.load(APP, S)) } catch (e) { } }
  home();
})();
})();
