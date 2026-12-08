/* Historia 1º ESO · Tema 2 · Del Neolítico a Mesopotamia.
   Fuente: cuaderno de Laura (págs. 11–16 y 23–27; fotos en LAURA/Historia - Tema 2) y la lista del examen (previsto el 9 de diciembre y aplazado al lunes 14):
   1 mapa físico de África · 2 comentario de texto · 3 línea del tiempo · 4 por qué aparecen las ciudades ·
   5 quiénes habitaron Mesopotamia · 6 pirámide social · 7 comentario de mapa.
   El mapa físico de África y el comentario de texto no están en el cuaderno: se trabajan con el contenido habitual de 1º ESO
   y con textos antiguos adaptados (Hammurabi, Gilgamesh, Sargón, Asurbanipal y Ciro).
   Idea de juego: «Construye tu civilización». Cada estrella añade una pieza a la ciudad de Laura (graficos.js · GH.scene)
   y cada «¿Quién soy?» acertado a la primera le da el cromo de ese rey. */
(function () {
const { pick, shuffle, rnd } = M;
const G = window.GH;
const tone = M.ui.tone;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const alive = (el, fn) => { const iv = setInterval(() => { if (!el.isConnected) { clearInterval(iv); fn() } }, 400) };
const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const mix = (lvl, table) => { const ws = table.map(r => r[lvl - 1]), tot = ws.reduce((a, b) => a + b, 0); let x = Math.random() * tot; for (let i = 0; i < table.length; i++) { x -= ws[i]; if (x < 0) return table[i][3](lvl) } return table[0][3](lvl) };
const yr = n => String(n).replace(/(\d)(\d{3})$/, '$1.$2');
const sw = c => `<i class="sw" style="background:${c}"></i>`;

/* =====================================================================================
   Pasos propios
   ===================================================================================== */
/* tocar en un mapa (o en la línea del tiempo, o en la pirámide): st.svg con elementos .f[data-k] */
M.addType('mtap', (w, st, api) => {
  w.innerHTML = `<div class="q">${st.q || ''}</div><div class="mapbox">${st.svg}</div>`;
  api.setHint(i => (st.hints || [])[i]);
  let done = false;
  w.querySelectorAll('.f').forEach(el => el.addEventListener('click', ev => {
    ev.stopPropagation(); if (done) return; const k = el.dataset.k;
    if (k === st.ans) { done = true; el.classList.add('ok'); if (st.after) w.querySelector('.mapbox').innerHTML = st.after; api.right(st.okMsg); api.next() }
    else { el.classList.remove('bad'); void el.getBoundingClientRect(); el.classList.add('bad'); setTimeout(() => el.classList.remove('bad'), 700); api.wrong(st.why ? st.why(k) : '') }
  }));
});
/* ordenar tocando en orden */
M.addType('order', (w, st, api) => {
  const it = st.items, order = shuffle(it.map((_, i) => i)); let k = 0;
  w.innerHTML = `<div class="q">${st.q || ''}</div><ol class="ord"></ol><div class="choices col">${order.map(i => `<button data-i="${i}">${it[i]}</button>`).join('')}</div>`;
  const ol = w.querySelector('.ord');
  api.setHint(i => i === 0 && k === 0 ? (st.first || `Empieza por <b>${it[0]}</b>.`) : `Después de <b>${it[Math.max(0, k - 1)]}</b> viene <b>${it[k]}</b>.`);
  w.querySelectorAll('.choices button').forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (i === k) { b.remove(); ol.insertAdjacentHTML('beforeend', `<li>${it[i]}</li>`); k++; if (k === it.length) { api.right(st.okMsg); api.next() } else tone(true) }
    else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 600); api.wrong(k ? `Piensa: ¿qué viene justo después de <b>${it[k - 1]}</b>?` : (st.startWhy || '¿Por dónde empieza todo?')) }
  });
});
/* clasificar: van saliendo tarjetas y hay que llevarlas a su grupo. st.items: [[texto, grupo, por qué]] */
M.addType('sortq', (w, st, api) => {
  const items = st.keep ? st.items : shuffle(st.items); let i = 0;
  const bk = st.pyr ? `<div class="mapbox pyrbox">${G.pyramid({ tap: true, emojis: false, labels: st.pyrLabels !== false })}</div>` : `<div class="bkts">${st.buckets.map((b, j) => `<button class="bkt f" data-k="${j}">${b}</button>`).join('')}</div>`;
  w.innerHTML = `<div class="q">${st.q || ''}</div><div class="itmw"></div>${bk}<div class="sorted"></div>`;
  const iw = w.querySelector('.itmw'), sorted = w.querySelector('.sorted');
  const draw = () => { iw.innerHTML = `<div class="itm">${items[i][0]}</div><small class="cnt">${i + 1} de ${items.length}</small>` };
  api.setHint(() => items[i] ? (items[i][2] || '') : '');
  draw();
  w.querySelectorAll('.f').forEach(el => el.addEventListener('click', () => {
    if (i >= items.length) return; const k = st.pyr ? +el.dataset.k.slice(1) : +el.dataset.k;
    if (k === items[i][1]) {
      tone(true); el.classList.remove('flash'); void el.getBoundingClientRect(); el.classList.add('flash');
      sorted.insertAdjacentHTML('beforeend', `<span class="chip g${k}">${items[i][0]}</span>`); i++;
      if (i >= items.length) { iw.innerHTML = '<div class="itm done">¡Todo en su sitio! ✅</div>'; api.right(st.okMsg); api.next() } else draw();
    } else { el.classList.remove('bad'); void el.getBoundingClientRect(); el.classList.add('bad'); setTimeout(() => el.classList.remove('bad'), 700); api.wrong(items[i][2] || 'Piénsalo otra vez.') }
  }));
});
/* emparejar: st.pairs [[izquierda, derecha]] */
M.addType('match', (w, st, api) => {
  const P = st.pairs, R = shuffle(P.map((_, i) => i)); let sel = null, done = 0;
  w.innerHTML = `<div class="q">${st.q || ''}</div><div class="mt"><div class="mc">${P.map((p, i) => `<button class="ml" data-i="${i}">${p[0]}</button>`).join('')}</div><div class="mc">${R.map(i => `<button class="mr" data-i="${i}">${P[i][1]}</button>`).join('')}</div></div>`;
  api.setHint(() => { const i = P.findIndex((_, j) => !w.querySelector(`.ml[data-i="${j}"]`).disabled); return i >= 0 ? `<b>${P[i][0]}</b> → <b>${P[i][1]}</b>` : '' });
  w.querySelectorAll('.ml').forEach(b => b.onclick = () => { w.querySelectorAll('.ml').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = +b.dataset.i });
  w.querySelectorAll('.mr').forEach(b => b.onclick = () => {
    if (sel == null) { api.say('info', 'Primero toca algo de la columna de la <b>izquierda</b>. 👈', 'think'); return }
    const L = w.querySelector(`.ml[data-i="${sel}"]`);
    if (+b.dataset.i === sel) { done++; const c = 'p' + (done % 6); L.classList.remove('sel'); [L, b].forEach(x => { x.disabled = true; x.classList.add('paired', c) }); sel = null; tone(true); if (done === P.length) { api.right(st.okMsg); api.next() } }
    else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 600); api.wrong(st.why ? st.why(sel, +b.dataset.i) : `<b>${P[sel][0]}</b> no va con <b>${P[+b.dataset.i][1]}</b>.`) }
  });
});
/* escribir una respuesta de examen y comprobar las ideas clave. st.ideas: [[regex sin tildes, etiqueta]] */
M.addType('write', (w, st, api) => {
  w.innerHTML = `<div class="q">${st.q || ''}</div><textarea class="wr" rows="6" placeholder="Escribe aquí tu respuesta, como en el examen…"></textarea>
    <div class="wrbar"><span class="wrn">0 palabras</span><button class="big wrgo" style="width:auto;margin:0;padding:10px 18px">Comprobar ✅</button></div><div class="ideas"></div>`;
  const ta = w.querySelector('textarea'), id = w.querySelector('.ideas'); let tries = 0;
  ta.oninput = () => { w.querySelector('.wrn').textContent = (ta.value.trim().split(/\s+/).filter(Boolean).length) + ' palabras' };
  api.setHint(i => i === 0 ? `Piensa en estas palabras: ${st.ideas.map(x => x[1].toLowerCase()).slice(0, 4).join(', ')}…` : `Puedes seguir este orden: ${st.ideas.map(x => x[1].toLowerCase()).join(' → ')}.`);
  w.querySelector('.wrgo').onclick = () => {
    const t = norm(ta.value); if (t.split(/\s+/).length < 6) { api.say('info', 'Escribe un poco más: en el examen hay que explicarlo con frases completas. ✍️', 'think'); return }
    const got = st.ideas.map(([re]) => new RegExp(re).test(t)), n = got.filter(Boolean).length; tries++;
    id.innerHTML = `<div class="idt">Ideas clave: <b>${n} de ${st.ideas.length}</b> (necesitas ${st.need})</div>` + st.ideas.map(([, l], i) => `<span class="idc ${got[i] ? 'on' : ''}">${got[i] ? '✅' : (tries >= 2 ? '⬜' : '❔')} ${got[i] || tries >= 2 ? l : '…'}</span>`).join('');
    if (n >= st.need) { ta.readOnly = true; w.querySelector('.wrgo').remove(); api.right(`${n === st.ideas.length ? '¡Respuesta completísima! 🏆' : '¡Respuesta de examen!'}<br><small>Así la escribiría yo:</small><div class="model">${st.model}</div>`); api.next() }
    else api.wrong(tries >= 2 ? 'Te he marcado las ideas que te faltan. Añádelas a tu respuesta y vuelve a comprobar.' : `Llevas <b>${n}</b> ideas clave y necesitas <b>${st.need}</b>. Repasa lo que pasó paso a paso y añade lo que falta.`);
  };
});

/* =====================================================================================
   Fábricas de ejercicios
   ===================================================================================== */
function qEx(bank, skill, label, title) { const [q, o, ex] = pick(bank); return { skill, label, title: title || '🤔 ¡Piensa!', steps: [{ type: 'choice', opts: o, ans: 0, q, hints: [ex || ''], okMsg: ex || '' }], sol: `<b>${o[0]}</b>. ${ex || ''}` } }
function tfEx(bank, skill, label, hint) {
  const [s, t, fix] = pick(bank);
  return { skill, label, title: '✅ ¿Verdadero o falso?', steps: [{ type: 'choice', keep: true, opts: ['✅ Verdadero', '❌ Falso'], ans: t ? 0 : 1, q: `«${s}»`, hints: [hint || ''], why: () => t ? 'Pues es verdad. Léela otra vez despacio.' : 'Hay una palabra que la hace falsa. Búscala.', okMsg: t ? '' : `Lo correcto: ${fix}` }], sol: t ? `<b>Verdadero.</b> «${s}»` : `<b>Falso.</b> ${fix}` };
}
const ordEx = (items, skill, label, title, q, first) => ({ skill, label, title, steps: [{ type: 'order', items, q, first }], sol: '<ol class="ord">' + items.map(x => `<li>${x}</li>`).join('') + '</ol>' });

/* =====================================================================================
   BLOQUE 1 · El Neolítico
   ===================================================================================== */
const TF1 = [
  ['En el Neolítico los seres humanos aprendieron a domesticar plantas y animales', true],
  ['En el Neolítico las personas se hicieron sedentarias: se quedaban a vivir en un sitio', true],
  ['El Neolítico empezó en Europa', false, 'empezó en <b>Oriente Próximo</b>.'],
  ['Al hacerse sedentarios, empezaron a vivir en aldeas y pequeños pueblos', true],
  ['En el Neolítico todos hacían el mismo trabajo', false, 'apareció el <b>trabajo especializado</b>: cada uno tenía su oficio.'],
  ['En el Neolítico aparecieron las jerarquías: unos mandaban más que otros', true],
  ['En el Neolítico no había guerras', false, 'la <b>guerra</b> es una de las grandes novedades del Neolítico.'],
  ['Domesticar el medio significa cultivar plantas y criar animales', true],
  ['En el Neolítico seguían siendo nómadas que se movían todo el tiempo', false, 'se hicieron <b>sedentarios</b>.'],
  ['La agricultura y la ganadería permitieron tener comida sin moverse de sitio', true]
];
const Q1 = [
  ['¿Qué aprendieron a domesticar los seres humanos en el Neolítico?', ['Plantas y animales', 'Solo el fuego', 'Los metales', 'Los ríos'], 'Domesticaron el medio: plantas (agricultura) y animales (ganadería).'],
  ['¿Dónde se originó el Neolítico?', ['En Oriente Próximo', 'En Europa', 'En América', 'En China'], 'Empezó en Oriente Próximo, hacia el 9500 a. C.'],
  ['¿Qué significa ser <b>sedentario</b>?', ['Vivir siempre en el mismo lugar', 'Moverse de un sitio a otro', 'Vivir en una cueva', 'Ser cazador'], 'Sedentario = se queda a vivir en un lugar. Lo contrario es nómada.'],
  ['¿Dónde vivían las personas del Neolítico?', ['En aldeas y pequeños pueblos', 'En grandes ciudades con rascacielos', 'Siempre en cuevas', 'En barcos'], 'Al hacerse sedentarios, construyeron aldeas y pequeños pueblos.'],
  ['¿Cuál de estas cosas es una gran novedad del Neolítico?', ['El trabajo especializado', 'Cazar mamuts', 'Recolectar frutos silvestres', 'Vivir como nómadas'], 'Las grandes novedades: trabajo especializado, jerarquías, aldeas, oficios y guerra.'],
  ['«Neolítico» significa…', ['Piedra nueva', 'Piedra antigua', 'Hierro nuevo', 'Ciudad nueva'], 'Neo = nuevo y lítico = piedra: la época de la piedra pulida.'],
  ['¿Por qué los poblados del Neolítico eran más avanzados?', ['Porque tenían agricultura, ganadería y casas más elaboradas', 'Porque tenían coches', 'Porque vivían en cuevas', 'Porque no trabajaban'], 'Como dice tu cuaderno: estaban más avanzados y tenían hogares más elaborados.']
];
const NEO_SORT = [
  ['🌾 Cultivar trigo', 0, 'Cultivar plantas es agricultura: Neolítico.'], ['🐐 Criar cabras', 0, 'Criar animales es ganadería: Neolítico.'], ['🏘️ Vivir en una aldea', 0, 'Las aldeas aparecen al hacerse sedentarios.'],
  ['🏺 Hacer vasijas de arcilla', 0, 'La arcilla aparece en tu actividad de la página 56.'], ['🔨 Tener un oficio', 0, 'El trabajo especializado es una novedad del Neolítico.'], ['🎣 Pescar con redes junto a la aldea', 0, 'La pesca también aparece en tu actividad de la página 56.'],
  ['🦣 Cazar mamuts y moverse detrás de las manadas', 1, 'Moverse detrás de los animales es de nómadas, antes del Neolítico.'], ['🍓 Recoger frutos silvestres sin cultivarlos', 1, 'Recolectar sin cultivar es de antes del Neolítico.'], ['🏕️ Cambiar de campamento cada poco tiempo', 1, 'Eso es ser nómada: antes del Neolítico.']
];
const CHAIN1 = ['Domestican plantas y animales', 'Tienen comida sin moverse de sitio', 'Se hacen sedentarios', 'Construyen aldeas y pequeños pueblos', 'Aparecen los oficios y el trabajo especializado', 'Aparecen las jerarquías y la guerra'];
const NOV = ['Trabajo especializado', 'Jerarquías (jefes)', 'Aldeas', 'Oficios', 'Guerra'];
function exNovedades() {
  const fake = ['Ordenadores', 'Grandes imperios', 'Vivir como nómadas', 'Coches de caballos', 'La imprenta'];
  const opts = shuffle(NOV).slice(0, 3).concat(shuffle(fake).slice(0, 3));
  return { skill: 'novedades', label: 'Las grandes novedades del Neolítico', title: '✨ Las grandes novedades',
    steps: [{ type: 'sortq', q: '¿Es una gran novedad del Neolítico? Lleva cada tarjeta a su sitio.', buckets: ['✅ Sí, del Neolítico', '❌ No'], items: opts.map(o => [o, NOV.includes(o) ? 0 : 1, NOV.includes(o) ? 'Está en tu lista de grandes novedades: trabajo especializado, jerarquías, aldeas, oficios y guerra.' : 'Eso no estaba en el Neolítico.']) }],
    sol: 'Grandes novedades: ' + NOV.join(', ') + '.' };
}
const gen1 = lvl => mix(lvl, [
  [30, 20, 15, () => qEx(Q1, 'q1', 'Preguntas del Neolítico', '🌾 El Neolítico')],
  [25, 20, 15, () => tfEx(TF1, 'tf1', 'Verdadero o falso: Neolítico', 'Repasa: domesticar plantas y animales, sedentarios, aldeas, Oriente Próximo.')],
  [20, 20, 20, () => ({ skill: 'neosort', label: 'Neolítico o antes', title: '🕰️ ¿Neolítico o antes?', steps: [{ type: 'sortq', q: '¿Esto es del Neolítico o de antes (nómadas)?', buckets: ['🌾 Neolítico', '🏕️ Antes (nómadas)'], items: shuffle(NEO_SORT).slice(0, lvl === 1 ? 4 : 6) }], sol: 'Neolítico = agricultura, ganadería, aldeas, oficios. Antes = caza, recolección, nómadas.' })],
  [15, 20, 20, exNovedades],
  [10, 20, 30, l => { const n = l === 1 ? 4 : l === 2 ? 5 : 6, s = l === 3 ? 0 : rnd(0, CHAIN1.length - n); return ordEx(CHAIN1.slice(s, s + n), 'chain1', 'Ordenar la cadena del Neolítico', '🔗 La cadena del Neolítico', 'Ordena lo que pasó (toca en orden):', `Empieza por <b>${CHAIN1[s]}</b>.`) }]
]);

/* =====================================================================================
   BLOQUE 2 · Mapa de la expansión del Neolítico (y comentario de mapa)
   ===================================================================================== */
const EXPK = Object.keys(G.EXPS);
function exExpPlace(lvl) {
  const k = pick(EXPK), b = G.EXPS[k][1], wrong = shuffle([0, 1, 2, 3, 4, 5, 6].filter(x => x !== b)).slice(0, lvl === 1 ? 2 : 3);
  const opts = [b].concat(wrong).map(i => `${sw(G.EXP[i][0])} ${G.EXP[i][2]}`);
  return { skill: 'expplace', label: 'Cuándo llegó el Neolítico a cada lugar', title: '🗺️ ¿Cuándo llegó?',
    steps: [{ type: 'choice', q: `<div class="mapbox">${G.expansion({ pts: [k], names: true, id: 'q' })}</div>${lvl === 1 ? G.expLegend() : ''}¿Cuándo llegó el Neolítico a <b>${G.EXPS[k][0]}</b>?`, opts, ans: 0, hints: ['Mira de qué color es la zona donde está el punto y búscalo en la leyenda.'], okMsg: `${G.EXPS[k][0]} está en ${G.EXP[b][1]}: <b>${G.EXP[b][2]}</b>.` }],
    sol: `${G.EXP[b][1]}: <b>${G.EXP[b][2]}</b>.` };
}
function exExpTap(lvl) {
  const b = lvl === 1 ? pick([0, 6]) : rnd(0, 6);
  const q = b === 0 ? '👆 Toca la zona donde <b>empezó</b> el Neolítico.' : `👆 Toca la zona a la que llegó el Neolítico entre el <b>${G.EXP[b][2]}</b>.`;
  return { skill: 'exptap', label: 'Encontrar cada época en el mapa', title: '🎨 Las épocas en el mapa',
    steps: [{ type: 'mtap', q, svg: G.expansion({ tapBands: true, id: 't' }) + (lvl < 3 ? G.expLegend() : ''), ans: 'b' + b, hints: [b === 0 ? 'Empezó en Oriente Próximo: la zona roja, junto a los ríos Tigris y Éufrates.' : `Busca el color <b>${G.EXP[b][1]}</b>.`], why: k => { const i = +k.slice(1); return `Esa zona es <b>${G.EXP[i][1]}</b>: ${G.EXP[i][2]}.` }, okMsg: `${G.EXP[b][1][0].toUpperCase() + G.EXP[b][1].slice(1)}: ${G.EXP[b][2]}.` }],
    sol: `La zona ${G.EXP[b][1]}.` };
}
function exExpOrder(lvl) {
  const n = lvl === 1 ? 3 : 4, used = new Set(), ks = shuffle(EXPK).filter(k => { const b = G.EXPS[k][1]; if (used.has(b)) return false; used.add(b); return true }).slice(0, n).sort((a, b) => G.EXPS[a][1] - G.EXPS[b][1]);
  return ordEx(ks.map(k => G.EXPS[k][0]), 'exporder', 'Ordenar por dónde llegó antes el Neolítico', '🧭 ¿Adónde llegó antes?', `<div class="mapbox">${G.expansion({ pts: ks, names: true, id: 'o' })}</div>Ordena del lugar donde llegó <b>antes</b> al lugar donde llegó <b>después</b>:`);
}
const exExpLegend = lvl => { const is = shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, lvl === 1 ? 3 : 4); return { skill: 'explegend', label: 'Leyenda: cada color con sus fechas', title: '🎨 Comenta la leyenda', steps: [{ type: 'match', q: 'Une cada color con sus fechas:', pairs: is.map(i => [`${sw(G.EXP[i][0])} ${G.EXP[i][1]}`, G.EXP[i][2]]) }], sol: G.expLegend() } };
const QMAP = [
  ['1) ¿Qué tipo de mapa es el de la expansión del Neolítico?', ['Un mapa histórico de colores', 'Un mapa físico', 'Un mapa del tiempo (meteorológico)', 'Un plano de una ciudad'], 'Como en tu cuaderno: «Nos encontramos ante un mapa histórico de colores».'],
  ['2) ¿De qué tema histórico trata el mapa?', ['De la expansión del Neolítico', 'De los ríos de Europa', 'De los imperios de Mesopotamia', 'Del clima de Europa'], 'Trata de la expansión del Neolítico.'],
  ['3) ¿Qué nos dice la leyenda de este mapa?', ['En qué época llegó el Neolítico a cada zona', 'Qué montañas hay', 'Qué idioma se habla', 'Cuántos habitantes hay'], 'Cada color es una época: del rojo (9500 – 7000 a. C.) al verde oscuro (4300 – 3800 a. C.).'],
  ['¿Qué color tiene la zona más antigua?', [`${sw(G.EXP[0][0])} Rojo`, `${sw(G.EXP[6][0])} Verde oscuro`, `${sw(G.EXP[3][0])} Amarillo`, `${sw(G.EXP[4][0])} Verde clarito`], 'El rojo: 9500 – 7000 a. C., en Oriente Próximo.'],
  ['¿Hacia dónde se fue extendiendo el Neolítico?', ['Desde Oriente Próximo hacia el oeste y el norte de Europa', 'Desde Gran Bretaña hacia el sur', 'Desde España hacia el este', 'Desde África hacia el norte'], 'Salió de Oriente Próximo y fue llegando a Grecia, Europa central y, al final, a Gran Bretaña y Escandinavia.'],
  ['¿A qué zonas llegó el Neolítico en último lugar?', ['Gran Bretaña y Escandinavia', 'Grecia y Anatolia', 'Oriente Próximo', 'Hungría'], 'Verde oscuro: 4300 – 3800 a. C.'],
  ['¿Cuánto tardó, más o menos, en extenderse por toda Europa?', ['Unos 6.000 años', 'Unos 60 años', 'Unos 600 años', 'Un año'], 'Del 9500 al 3800 a. C. pasan unos 5.700 años: ¡casi 6.000!']
];
const MSTEPS = ['¿Qué tipo de mapa es?', '¿De qué tema histórico trata?', 'Comentar la leyenda (qué significa cada color)', 'Explicar qué muestra el mapa (conclusión)'];
const exMapComment = () => ({ skill: 'mapcom', label: 'Comentario de mapa completo', title: '✍️ Comentario de mapa',
  steps: [{ type: 'choice', q: `<div class="mapbox">${G.expansion({ id: 'c' })}</div>${G.expLegend()}1) ¿Qué tipo de mapa es?`, opts: QMAP[0][1], ans: 0, hints: [QMAP[0][2]], okMsg: 'Un mapa histórico de colores.' },
    { type: 'choice', q: '2) ¿De qué tema histórico trata?', opts: QMAP[1][1], ans: 0, hints: [QMAP[1][2]] },
    { type: 'choice', q: '3) La leyenda: ¿qué significa el color rojo?', opts: ['Las primeras zonas: 9500 – 7000 a. C.', 'Las últimas zonas: 4300 – 3800 a. C.', 'Los mares', 'Las montañas'], ans: 0, hints: ['El rojo es la zona más antigua, donde empezó.'] },
    { type: 'choice', q: '4) Conclusión: ¿qué muestra el mapa?', opts: ['Que el Neolítico nació en Oriente Próximo y se extendió poco a poco hacia el oeste y el norte de Europa', 'Que el Neolítico nació en Gran Bretaña', 'Que llegó a toda Europa a la vez', 'Que nunca llegó a Europa'], ans: 0, hints: ['Fíjate en cómo cambian los colores desde Oriente Próximo hacia el noroeste.'] }],
  sol: 'Es un mapa histórico de colores sobre la expansión del Neolítico. Cada color de la leyenda es una época. Empezó en Oriente Próximo (9500 – 7000 a. C.) y se extendió hacia el oeste y el norte hasta Gran Bretaña y Escandinavia (4300 – 3800 a. C.).' });
const gen2 = lvl => mix(lvl, [
  [25, 20, 15, exExpPlace], [20, 20, 15, exExpTap], [15, 15, 15, exExpLegend], [15, 15, 15, exExpOrder],
  [25, 20, 15, () => qEx(QMAP, 'qmap', 'Comentar el mapa del Neolítico', '🗺️ Comentario de mapa')],
  [0, 10, 25, exMapComment]
]);

/* =====================================================================================
   BLOQUE 3 · ¿Por qué aparecen las ciudades?
   ===================================================================================== */
const CHAIN3 = ['La gente del Neolítico se junta en pequeños grupos: las aldeas', 'La población crece y las aldeas se convierten en pequeñas ciudades', 'Hay muchas necesidades: agricultores, ganaderos, mercaderes y guerreros', 'Hay mucha violencia entre poblaciones', 'Construyen murallas y organizan los primeros ejércitos', 'El jefe de los guerreros (caudillo militar) gana poder y riqueza', 'El caudillo se convierte en rey 👑'];
const MODEL3 = 'Durante el Neolítico la gente tendía a juntarse en pequeños grupos y vivía en <b>aldeas</b>. Con el paso del tiempo la <b>población creció</b> y las aldeas se convirtieron en <b>ciudades</b>, con muchas <b>necesidades</b>: aparecieron <b>agricultores, ganaderos, mercaderes y guerreros</b>. Como había mucha <b>violencia</b>, construyeron <b>murallas</b> para protegerse de otras poblaciones y se organizaron los primeros <b>ejércitos</b>. El jefe de los guerreros, o <b>caudillo militar</b>, fue aumentando su poder y su riqueza hasta convertirse en <b>rey</b>.';
const IDEAS3 = [['aldea', 'Las aldeas'], ['(poblacion|gente|habitantes).{0,40}(crec|aument)|(crec|aument).{0,40}(poblacion|gente|habitantes)|mas gente|mas poblacion', 'La población creció'], ['necesidad|oficio|agricultor|ganader|mercader|comerciant', 'Necesidades y oficios'], ['violen|guerra|atac|proteg|defend', 'La violencia (protegerse)'], ['muralla', 'Las murallas'], ['ejercit|guerrer|soldad', 'Los ejércitos'], ['caudillo|jefe', 'El caudillo militar'], ['\\brey', 'Se convierte en rey']];
const TF3 = [
  ['Con el paso del tiempo la población creció y las aldeas se convirtieron en ciudades', true],
  ['Las ciudades construyeron murallas para protegerse de otras poblaciones', true],
  ['El jefe de los guerreros fue ganando poder hasta convertirse en rey', true],
  ['Durante el Neolítico no había violencia entre los pueblos', false, 'había <b>mucha violencia</b>; por eso construyeron murallas.'],
  ['En las ciudades todos eran agricultores', false, 'había agricultores, ganaderos, mercaderes y guerreros.'],
  ['Los primeros reyes eran sacerdotes elegidos por sorteo', false, 'el rey fue el <b>caudillo militar</b> (el jefe de los guerreros) que ganó poder y riqueza.'],
  ['Las murallas servían para protegerse de otras poblaciones', true],
  ['Con las ciudades se organizaron los primeros ejércitos', true]
];
const Q3 = [
  ['¿Por qué las aldeas se convirtieron en ciudades?', ['Porque la población creció', 'Porque se fueron todos', 'Porque llegó un rey de fuera', 'Porque dejaron de cultivar'], 'Con el paso del tiempo la población creció.'],
  ['¿Para qué construían murallas las ciudades?', ['Para protegerse de otras poblaciones', 'Para decorar', 'Para guardar el agua', 'Para que no entraran los animales salvajes'], 'Había mucha violencia: se protegían de otras poblaciones.'],
  ['¿Quién se convirtió en rey?', ['El caudillo militar, el jefe de los guerreros', 'El mejor agricultor', 'El mercader más simpático', 'El más joven de la aldea'], 'El caudillo militar fue aumentando su poder y su riqueza hasta convertirse en rey.'],
  ['¿Qué oficios aparecen en tu cuaderno para cubrir las necesidades de las ciudades?', ['Agricultores, ganaderos, mercaderes y guerreros', 'Médicos, pilotos y bomberos', 'Solo cazadores', 'Reyes y príncipes'], 'Agricultores, ganaderos, mercaderes y guerreros.'],
  ['¿Qué se organizó a la vez que las murallas?', ['Los primeros ejércitos', 'Las primeras escuelas de baile', 'Los primeros barcos de vapor', 'Las primeras bibliotecas'], 'Murallas + primeros ejércitos.']
];
const GAPS3 = [
  ['La gente del Neolítico se juntaba en pequeños grupos y vivía en ___.', 'aldeas', ['cuevas', 'castillos', 'barcos']],
  ['Con el paso del tiempo la ___ creció.', 'población', ['muralla', 'agricultura', 'violencia']],
  ['Las aldeas se convirtieron en ___.', 'ciudades', ['cuevas', 'imperios', 'montañas']],
  ['Las ciudades tenían muchas ___: agricultores, ganaderos, mercaderes y guerreros.', 'necesidades', ['montañas', 'murallas', 'cuevas']],
  ['Como había mucha violencia, construyeron ___ para protegerse.', 'murallas', ['pirámides', 'barcas', 'escuelas']],
  ['Se organizaron los primeros ___.', 'ejércitos', ['mercados', 'colegios', 'museos']],
  ['El jefe de los guerreros, o ___ militar, fue ganando poder y riqueza.', 'caudillo', ['sacerdote', 'esclavo', 'mercader']],
  ['El caudillo militar acabó convirtiéndose en ___.', 'rey', ['esclavo', 'campesino', 'sacerdote']]
];
function exGaps3(lvl) {
  const n = lvl === 1 ? 2 : 3, s = rnd(0, GAPS3.length - n), g = GAPS3.slice(s, s + n);
  return { skill: 'gaps3', label: 'Completar: por qué aparecen las ciudades', title: '✍️ Completa la explicación',
    steps: g.map(([t, a, w]) => ({ type: 'choice', q: t.replace('___', '<span class="gap">?</span>'), opts: [a].concat(w), ans: 0, hints: ['Recuerda la historia: aldeas → crece la población → ciudades → necesidades → violencia → murallas y ejércitos → caudillo → rey.'], okMsg: t.replace('___', `<b>${a}</b>`) })),
    sol: MODEL3 };
}
const exWrite3 = lvl => ({ skill: 'write3', label: 'Escribir: ¿por qué aparecen las ciudades?', title: '📝 Pregunta de examen',
  steps: [{ type: 'write', q: '<b>¿Por qué aparecen las ciudades?</b> Explícalo con tus palabras, como en el examen.', ideas: IDEAS3, need: lvl === 1 ? 4 : lvl === 2 ? 5 : 6, model: MODEL3 }], sol: MODEL3 });
const gen3 = lvl => mix(lvl, [
  [20, 15, 10, l => { const n = l === 1 ? 4 : l === 2 ? 5 : 7, s = l === 3 ? 0 : rnd(0, CHAIN3.length - n); return ordEx(CHAIN3.slice(s, s + n), 'chain3', 'Ordenar: de aldea a ciudad y rey', '🏙️ De aldea a ciudad', 'Ordena lo que pasó (toca en orden):', `Empieza por: <b>${CHAIN3[s]}</b>.`) }],
  [25, 20, 10, () => qEx(Q3, 'q3', 'Preguntas: el origen de las ciudades', '🏙️ Las primeras ciudades')],
  [20, 15, 10, () => tfEx(TF3, 'tf3', 'Verdadero o falso: las ciudades', 'Aldeas → población → ciudades → violencia → murallas y ejércitos → caudillo → rey.')],
  [25, 25, 15, exGaps3],
  [10, 25, 55, exWrite3]
]);

/* =====================================================================================
   BLOQUE 4 · Civilizaciones fluviales
   ===================================================================================== */
const CIVK = Object.keys(G.CIV);
const exCivTap = lvl => { const k = pick(CIVK); return { skill: 'civtap', label: 'Las civilizaciones fluviales en el mapa', title: '🌊 Civilizaciones fluviales',
  steps: [{ type: 'mtap', q: `👆 Toca dónde estaba la civilización de <b>${G.CIV[k][0]}</b>.`, svg: G.fluviales({ tap: true, show: [] }), ans: k, after: G.fluviales({ show: [k], names: true, hi: k }), hints: [{ meso: 'Busca dos ríos juntos, al lado del golfo Pérsico.', egipto: 'Busca el río que llega al Mediterráneo por África.', india: 'Busca el río al lado del mar, a la derecha de la península arábiga.', china: 'Busca el río de la derecha del todo.' }[k]], why: t => `Esa es <b>${G.CIV[t][0]}</b>, junto a ${G.CIV[t][1]}.`, okMsg: `${G.CIV[k][0]} nació junto a <b>${G.CIV[k][1]}</b>.` }], sol: `${G.CIV[k][0]}, junto a ${G.CIV[k][1]}.` } };
const exCivRiver = lvl => lvl === 1 ? (k => ({ skill: 'civriver', label: 'Cada civilización con su río', title: '🌊 ¿Qué río?', steps: [{ type: 'choice', q: `¿Junto a qué río(s) nació <b>${G.CIV[k][0]}</b>?`, opts: [G.CIV[k][1]].concat(CIVK.filter(x => x !== k).map(x => G.CIV[x][1])), ans: 0, hints: ['Mesopotamia: Tigris y Éufrates · Egipto: Nilo · India: Indo · China: río Amarillo.'] }], sol: G.CIV[k][1] }))(pick(CIVK))
  : { skill: 'civriver', label: 'Cada civilización con su río', title: '🌊 Cada civilización con su río', steps: [{ type: 'match', q: 'Une cada civilización con su río:', pairs: CIVK.map(k => [G.CIV[k][0], G.CIV[k][1]]) }], sol: CIVK.map(k => `${G.CIV[k][0]}: ${G.CIV[k][1]}`).join(' · ') };
const Q4 = [
  ['¿Dónde surgieron las primeras civilizaciones?', ['En torno a los ríos', 'En lo alto de las montañas', 'En medio del desierto', 'En islas lejanas'], 'Por eso se llaman civilizaciones fluviales (de «río»).'],
  ['¿Qué invento marca el inicio de la Historia?', ['La escritura', 'La rueda', 'El fuego', 'La agricultura'], 'Con la escritura termina la Prehistoria y empieza la Historia.'],
  ['¿Qué significa «Mesopotamia»?', ['Tierra entre ríos', 'Tierra de reyes', 'Ciudad grande', 'Desierto de arena'], 'Está entre los ríos Tigris y Éufrates.'],
  ['¿Entre qué dos ríos está Mesopotamia?', ['Tigris y Éufrates', 'Nilo y Congo', 'Indo y Ganges', 'Tajo y Ebro'], 'Tigris y Éufrates.'],
  ['¿Por qué las civilizaciones nacieron junto a los ríos?', ['Porque tenían agua para regar y tierras fértiles', 'Porque no había animales', 'Porque hacía más frío', 'Porque estaban lejos de todo'], 'El agua servía para beber, regar los campos, pescar y transportar cosas en barca.'],
  ['¿Quiénes construyeron las primeras ciudades?', ['Los sumerios, en Sumer', 'Los persas', 'Los romanos', 'Los egipcios en la India'], 'Sumer: primeras ciudades, hacia el 3000 a. C.'],
  ['¿Cuál de estas NO fue una civilización fluvial?', ['Gran Bretaña', 'Egipto', 'China', 'India'], 'Las cuatro civilizaciones fluviales: Mesopotamia, Egipto, India y China.'],
  ['¿Cómo se llama la época anterior a la escritura?', ['Prehistoria', 'Edad Media', 'Historia', 'Edad Moderna'], 'Antes de la escritura: Prehistoria. Después: Historia.']
];
const TF4 = [
  ['Las primeras civilizaciones surgieron en torno a los ríos', true], ['Con la aparición de la escritura empieza la Historia', true],
  ['Egipto nació junto al río Nilo', true], ['China nació junto al río Tigris', false, 'China nació junto al <b>río Amarillo</b>. El Tigris está en Mesopotamia.'],
  ['Mesopotamia significa «tierra entre ríos»', true], ['La escritura apareció antes que la agricultura', false, 'primero fue la agricultura (Neolítico) y mucho después la escritura.'],
  ['Las civilizaciones fluviales fueron cuatro: Mesopotamia, Egipto, India y China', true], ['La India nació junto al río Nilo', false, 'la India nació junto al <b>río Indo</b>.']
];
const gen4 = lvl => mix(lvl, [[30, 25, 20, exCivTap], [20, 20, 20, exCivRiver], [30, 30, 30, () => qEx(Q4, 'q4', 'Preguntas: civilizaciones fluviales y escritura', '🌊 Las primeras civilizaciones')], [20, 25, 30, () => tfEx(TF4, 'tf4', 'Verdadero o falso: civilizaciones fluviales', 'Ríos → civilizaciones fluviales → escritura → Historia.')]]);

/* =====================================================================================
   BLOQUE 5 · Línea del tiempo
   ===================================================================================== */
const MILOF = y => y > 3000 ? 'IV' : y > 2000 ? 'III' : y > 1000 ? 'II' : 'I';
const MILR = { IV: '4.000 al 3.001', III: '3.000 al 2.001', II: '2.000 al 1.001', I: '1.000 al 1' };
const EVK = ['ciudades', 'acadio', 'babilonico', 'asirio', 'persa'];
const exOlder = lvl => { let a = rnd(1, 39) * 100, b; do { b = rnd(1, 39) * 100 } while (Math.abs(a - b) < (lvl === 1 ? 800 : 200)); const old = Math.max(a, b);
  return { skill: 'older', label: 'Qué fecha a. C. es más antigua', title: '⏪ ¿Cuál es más antigua?', steps: [{ type: 'choice', q: '¿Qué fecha es <b>más antigua</b> (pasó antes)?', opts: [`${yr(old)} a. C.`, `${yr(Math.min(a, b))} a. C.`], ans: 0, hints: ['En los años antes de Cristo se cuenta hacia atrás: el número <b>más grande</b> es el más antiguo.'], why: () => 'Cuidado: antes de Cristo, cuanto más grande es el número, más lejos está del nacimiento de Cristo, ¡más antiguo!', okMsg: `${yr(old)} a. C. está más lejos del año 1, así que pasó antes.` }], sol: `${yr(old)} a. C.` } };
const exMilYear = lvl => { const y = lvl === 1 ? pick([3500, 2500, 1500, 500]) : rnd(1, 39) * 100 + (lvl === 3 ? pick([0, 50]) : 0), m = MILOF(y);
  return { skill: 'milyear', label: 'En qué milenio está una fecha', title: '🧱 ¿Qué milenio?', steps: [{ type: 'mtap', q: `👆 ¿En qué milenio está el año <b>${yr(y)} a. C.</b>? Toca su milenio.`, svg: G.timeline({ tap: true }), ans: m, after: G.timeline({ hi: m }), hints: ['IV milenio: del 4000 al 3001 · III: del 3000 al 2001 · II: del 2000 al 1001 · I: del 1000 al 1.'], why: k => `El ${k} milenio va del ${MILR[k]} a. C.`, okMsg: `El ${m} milenio a. C. va del ${MILR[m]} a. C.` }], sol: `${m} milenio a. C.` } };
const exEventMil = () => { const k = pick(['acadio', 'babilonico', 'persa', 'acadio', 'babilonico', 'persa', 'asirio']), y = -G.EV[k][1], m = MILOF(y);
  return { skill: 'evmil', label: 'Situar cada imperio en su milenio', title: '📍 Sitúalo en la línea', steps: [{ type: 'mtap', q: `👆 ¿En qué milenio situarías el <b>${G.EV[k][0]}</b> (${G.EV[k][2]})? Toca su milenio.`, svg: G.timeline({ tap: true }), ans: m, after: G.timeline({ hi: m, events: [k] }), hints: [`${yr(y)} a. C. está entre el ${MILR[m].replace(' al ', ' y el ')}.`], why: k2 => `El ${k2} milenio va del ${MILR[k2]} a. C. ¿Dónde cae el ${yr(y)}?` }], sol: `${m} milenio a. C.` } };
const exOrderEv = lvl => { const n = lvl === 1 ? 3 : lvl === 2 ? 4 : 5; const ks = (n === 5 ? EVK : shuffle(EVK).slice(0, n)).sort((a, b) => G.EV[a][1] - G.EV[b][1]);
  return ordEx(ks.map(k => `${G.EV[k][4]} ${G.EV[k][0]}`), 'orderev', 'Ordenar los imperios en el tiempo', '⏳ ¿Qué fue antes?', 'Ordena del más <b>antiguo</b> al más <b>moderno</b>:', 'Truco: <b>S</b>ara <b>A</b>lquila <b>B</b>arcos <b>A</b> <b>P</b>epe → Sumer, Acad, Babilonia, Asiria, Persia.') };
const YRS = [['acadio', 'babilonico'], ['acadio', 'persa'], ['babilonico', 'persa'], ['ciudades', 'acadio'], ['ciudades', 'persa'], ['ciudades', 'babilonico']];
const exYears = () => { const [a, b] = pick(YRS), ya = -G.EV[a][1], yb = -G.EV[b][1], d = ya - yb;
  return { skill: 'years', label: 'Calcular años entre dos fechas a. C.', title: '🧮 ¿Cuántos años pasaron?', steps: [{ type: 'num', max: 5, q: `Del <b>${G.EV[a][0]}</b> (${yr(ya)} a. C.) al <b>${G.EV[b][0]}</b> (${yr(yb)} a. C.), ¿cuántos años pasaron?`, ans: d, hints: [`Las dos fechas son a. C.: resta el número grande menos el pequeño: ${yr(ya)} − ${yr(yb)}.`], okMsg: `${yr(ya)} − ${yr(yb)} = <b>${yr(d)}</b> años.` }], sol: `${yr(ya)} − ${yr(yb)} = ${yr(d)} años.` } };
const Q5 = [
  ['¿Cuántos años tiene un milenio?', ['1.000', '100', '10', '10.000'], 'Mil años = un milenio. Cien años = un siglo.'],
  ['¿Qué milenio va del 2000 al 1001 a. C.?', ['II milenio a. C.', 'III milenio a. C.', 'I milenio a. C.', 'IV milenio a. C.'], 'El II milenio a. C.'],
  ['¿Qué acontecimiento separa los años a. C. de los años d. C.?', ['El nacimiento de Cristo', 'La invención de la escritura', 'Las primeras ciudades', 'El Imperio persa'], 'a. C. = antes de Cristo; d. C. = después de Cristo.'],
  ['¿Cuál fue el último de estos imperios?', ['El Imperio persa', 'El Imperio acadio', 'El Imperio babilónico', 'El Imperio asirio'], 'Orden: acadio → babilónico → asirio → persa.'],
  ['¿Cuál fue el primer imperio de la humanidad?', ['El Imperio acadio', 'El Imperio persa', 'El Imperio asirio', 'El Imperio babilónico'], 'Los acadios, con Sargón, hacia el 2300 a. C.'],
  ['¿Hacia qué año aparecen las primeras ciudades en Sumer?', ['Hacia el 3000 a. C.', 'Hacia el año 1', 'Hacia el 550 a. C.', 'Hacia el 9500 a. C.'], 'Sumer: primeras ciudades, hacia el 3000 a. C.'],
  ['¿En qué milenio estaría el Imperio persa de Ciro (550 a. C.)?', ['I milenio a. C.', 'II milenio a. C.', 'III milenio a. C.', 'IV milenio a. C.'], 'El I milenio a. C. va del 1000 al 1.']
];
const gen5 = lvl => mix(lvl, [[25, 15, 10, exOlder], [20, 20, 15, exMilYear], [15, 20, 20, exEventMil], [20, 20, 20, exOrderEv], [20, 20, 15, () => qEx(Q5, 'q5', 'Preguntas de la línea del tiempo', '⏳ La línea del tiempo')], [0, 5, 20, exYears]]);

/* =====================================================================================
   BLOQUE 6 · ¿Quién habitó Mesopotamia?
   ===================================================================================== */
const PUE = {
  sumerios: { rey: 'gilgamesh', e: '🏙️', zone: 'sumer', d: ['Vivían en ciudades-estado (no eran un imperio)', 'Desarrollaron la escritura cuneiforme', 'Sus reyes y sacerdotes eran muy poderosos'] },
  acadios: { rey: 'sargon', e: '⚔️', zone: 'acad', d: ['Fueron el primer imperio de la humanidad', 'Unificaron Mesopotamia'] },
  babilonios: { rey: 'hammurabi', e: '⚖️', d: ['Elaboraron el primer código de leyes de la historia'] },
  asirios: { rey: 'asurbanipal', e: '🛡️', zone: 'asiria', d: ['Fueron un imperio militar muy poderoso'] },
  persas: { rey: 'ciro', e: '👑', d: ['Crearon un imperio inmenso, desde la actual Turquía hasta la India'] }
};
const PK = Object.keys(PUE), cap = s => s[0].toUpperCase() + s.slice(1);
const RID = {
  gilgamesh: 'Soy rey de la ciudad de <b>Uruk</b>. Mi pueblo vivía en ciudades-estado y escribía con cuñas sobre tablillas de barro.',
  sargon: 'Yo <b>unifiqué Mesopotamia</b> y fundé el <b>primer imperio</b> de la humanidad.',
  hammurabi: 'Fui rey de <b>Babilonia</b>. En mi época se escribió el <b>primer código de leyes</b> de la historia.',
  asurbanipal: 'Gobierné un <b>imperio militar</b> muy poderoso. Mis soldados y mis carros de guerra daban miedo a todos.',
  ciro: 'Mi imperio era <b>inmenso</b>: iba desde la actual <b>Turquía</b> hasta la <b>India</b>.'
};
const kbtn = k => `<span class="kopt">${G.king(k)}<b>${G.KINGS[k].n}</b></span>`;
const exRiddle = lvl => { const p = pick(PK), k = PUE[p].rey, others = shuffle(PK.filter(x => x !== p)).slice(0, lvl === 1 ? 2 : 3);
  const ex = { skill: 'riddle', label: '¿Quién soy? Reyes de Mesopotamia', title: '🎭 ¿Quién soy?', rey: k,
    steps: [{ type: 'choice', q: `<div class="riddle">«${RID[k]}»</div>¿Qué rey soy?`, opts: [kbtn(k)].concat(others.map(o => kbtn(PUE[o].rey))), ans: 0, hints: [`Soy el gran rey de los <b>${p}</b>.`], okMsg: `¡Soy <b>${G.KINGS[k].n}</b>!` },
      { type: 'choice', q: `¿Y de qué pueblo era ${G.KINGS[k].n}?`, opts: [p].concat(others).map(x => `${PUE[x].e} ${cap(x)}`), ans: 0, hints: [G.KINGS[k].d] }],
    sol: `${G.KINGS[k].n}, rey de los ${p}.` };
  return ex;
};
const exDato = lvl => { const p = pick(PK), d = pick(PUE[p].d);
  return { skill: 'dato', label: 'Qué pueblo hizo cada cosa', title: '🏺 ¿Qué pueblo era?', steps: [{ type: 'choice', q: `«${d}». ¿Quiénes eran?`, opts: [p].concat(shuffle(PK.filter(x => x !== p)).slice(0, lvl === 1 ? 2 : 3)).map(x => `${PUE[x].e} Los ${x}`), ans: 0, hints: ['Truco: Sumerios = ciudades-estado y escritura · Acadios = primer imperio · Babilonios = leyes · Asirios = militares · Persas = imperio inmenso.'], okMsg: `Los <b>${p}</b>: ${PUE[p].d.join('; ').toLowerCase()}.` }], sol: `Los ${p}.` } };
const exMatchKings = lvl => { const ps = lvl === 1 ? shuffle(PK).slice(0, 3) : PK;
  return { skill: 'matchkings', label: 'Cada pueblo con su gran rey', title: '👑 Cada pueblo con su rey', steps: [{ type: 'match', q: 'Une cada pueblo con su gran rey:', pairs: ps.map(p => [`${PUE[p].e} ${cap(p)}`, G.KINGS[PUE[p].rey].n]) }], sol: PK.map(p => `${cap(p)}: ${G.KINGS[PUE[p].rey].n}`).join(' · ') } };
const exMatchDatos = () => ({ skill: 'matchdatos', label: 'Cada pueblo con lo que hizo', title: '🏺 ¿Quiénes habitaron Mesopotamia?', steps: [{ type: 'match', q: 'Une cada pueblo con lo más importante que hizo:', pairs: PK.map(p => [`${PUE[p].e} ${cap(p)}`, PUE[p].d[0]]) }], sol: PK.map(p => `<b>${cap(p)}</b>: ${PUE[p].d.join('; ')}`).join('<br>') });
const exOrderP = () => ordEx(['Sumerios', 'Acadios', 'Babilonios', 'Asirios', 'Persas'], 'orderp', 'Ordenar los pueblos de Mesopotamia', '⏳ ¿En qué orden?', 'Ordena los pueblos del más antiguo al más moderno:', 'Truco: <b>S</b>ara <b>A</b>lquila <b>B</b>arcos <b>A</b> <b>P</b>epe.');
const exMesoTap = () => { const z = pick(['sumer', 'acad', 'asiria']), p = { sumer: 'sumerios', acad: 'acadios', asiria: 'asirios' }[z];
  return { skill: 'mesotap', label: 'Dónde vivía cada pueblo de Mesopotamia', title: '🗺️ ¿Dónde vivían?', steps: [{ type: 'mtap', q: `👆 Toca la zona donde vivían los <b>${p}</b>.`, svg: G.meso({ zones: ['sumer', 'acad', 'asiria'], tap: 'zones' }), ans: z, after: G.meso({ zones: ['sumer', 'acad', 'asiria'], zoneNames: true, hi: z, cities: ['uruk', 'babilonia', 'ninive'] }), hints: ['Sumer está en el sur, cerca del golfo · Acad, en el centro · Asiria, en el norte, junto al Tigris.'], why: k => `Esa es la zona de ${{ sumer: 'Sumer (sumerios)', acad: 'Acad (acadios)', asiria: 'Asiria (asirios)' }[k]}.` }], sol: { sumer: 'Sumer, en el sur', acad: 'Acad, en el centro', asiria: 'Asiria, en el norte' }[z] } };
const TF6 = [
  ['Los sumerios formaron un gran imperio', false, 'los sumerios vivían en <b>ciudades-estado</b>; el primer imperio fue el de los acadios.'],
  ['Los sumerios desarrollaron la escritura cuneiforme', true], ['Los acadios unificaron Mesopotamia', true],
  ['El gran rey de los acadios fue Hammurabi', false, 'fue <b>Sargón</b>. Hammurabi era babilonio.'], ['Los babilonios elaboraron el primer código de leyes de la historia', true],
  ['Los asirios fueron un imperio militar muy poderoso', true], ['El gran rey de los persas fue Ciro', true],
  ['El Imperio persa iba desde la actual Turquía hasta la India', true], ['Gilgamesh fue rey de Uruk', true], ['Asurbanipal fue rey de los persas', false, 'Asurbanipal fue rey de los <b>asirios</b>.']
];
const gen6 = lvl => mix(lvl, [[25, 20, 15, exRiddle], [20, 20, 15, exDato], [15, 15, 15, exMatchKings], [0, 10, 20, exMatchDatos], [10, 10, 10, exOrderP], [15, 10, 10, exMesoTap], [15, 15, 15, () => tfEx(TF6, 'tf6', 'Verdadero o falso: pueblos de Mesopotamia', 'Sumerios (Gilgamesh) · Acadios (Sargón) · Babilonios (Hammurabi) · Asirios (Asurbanipal) · Persas (Ciro).')]]);

/* =====================================================================================
   BLOQUE 7 · La pirámide social
   ===================================================================================== */
const PYR_IT = [
  ['👑 El rey', 0, 'El rey está arriba del todo: tiene todo el poder.'], ['🧔 Un noble', 0, 'La nobleza está arriba, con el rey: tiene privilegios.'], ['🙏 Un sacerdote muy poderoso', 0, 'Tu cuaderno dice que los reyes y sacerdotes eran muy poderosos: arriba.'],
  ['⚖️ Un comerciante', 1, 'Los comerciantes están en medio: poder económico, pero no político.'], ['🧑‍🌾 Un campesino', 1, 'En tu pirámide, los campesinos están en medio, con los comerciantes.'],
  ['⛓️ Un esclavo', 2, 'Los esclavos están abajo: no tenían derechos.'],
  ['«Tienen privilegios y todo el poder»', 0, 'Eso es el rey y la nobleza.'], ['«Tienen poder económico, pero no político»', 1, 'Eso es de comerciantes y campesinos.'], ['«No tienen derechos»', 2, 'Eso es de los esclavos.'], ['«Controlan las tierras»', 0, 'La pequeña parte privilegiada controlaba las tierras.']
];
const exPyrSort = lvl => ({ skill: 'pyrsort', label: 'Colocar a cada uno en la pirámide social', title: '🔺 La pirámide social', steps: [{ type: 'sortq', pyr: true, pyrLabels: lvl < 3, q: `Toca en la pirámide el sitio de cada ${lvl < 3 ? 'personaje' : 'personaje o frase'}:`, items: lvl < 3 ? shuffle(PYR_IT.slice(0, 6)).slice(0, lvl === 1 ? 4 : 6) : shuffle(PYR_IT).slice(0, 7) }], sol: G.pyramid() });
const exPyrTap = () => { const i = rnd(0, 2), q = ['el grupo que tenía <b>privilegios y todo el poder</b>', 'el grupo que tenía <b>poder económico, pero no político</b>', 'el grupo que <b>no tenía derechos</b>'][i];
  return { skill: 'pyrtap', label: 'Reconocer los grupos de la pirámide sin nombres', title: '🔺 Pirámide sin nombres', steps: [{ type: 'mtap', q: `👆 Toca ${q}.`, svg: G.pyramid({ tap: true, labels: false, emojis: false, fill: [], q: true }), ans: 't' + i, after: G.pyramid({ hi: i }), hints: ['Arriba: pocos y con todo el poder. En medio: comerciantes y campesinos. Abajo: los esclavos.'], why: () => 'Piensa en quién está arriba (pocos, con poder) y quién abajo (sin derechos).', okMsg: `${G.PYR[i][0]}: ${G.PYR[i][1].toLowerCase()}` }], sol: G.pyramid({ hi: i }) } };
const Q7 = [
  ['¿Cómo era la sociedad de Mesopotamia?', ['Estaba dividida en grupos muy bien diferenciados', 'Todos eran iguales', 'No había reyes', 'Todos eran esclavos'], 'Como en tu cuaderno: dividida en grupos muy bien diferenciados.'],
  ['¿Quién controlaba las tierras?', ['Una pequeña parte privilegiada', 'Los esclavos', 'Todos por igual', 'Los mercaderes extranjeros'], 'Una pequeña parte privilegiada controlaba las tierras y era mantenida por la mayoría.'],
  ['¿Quién mantenía a los privilegiados?', ['La mayor parte de la población, sin privilegios', 'Los propios reyes', 'Nadie', 'Los dioses'], 'La mayoría de la población, sin privilegios, mantenía a los privilegiados.'],
  ['¿Qué poder tenían los comerciantes y campesinos?', ['Poder económico, pero no político', 'Todo el poder', 'Ningún derecho', 'Poder político, pero no económico'], 'Poder económico, pero no político.'],
  ['¿Qué grupo está en la base de la pirámide?', ['Los esclavos', 'El rey', 'La nobleza', 'Los comerciantes'], 'Abajo, los esclavos: no tenían derechos.'],
  ['¿Qué grupo está en lo alto de la pirámide?', ['El rey y la nobleza', 'Los campesinos', 'Los esclavos', 'Los guerreros'], 'Arriba, el rey y la nobleza: privilegios y todo el poder.']
];
const MODEL7 = 'La sociedad de Mesopotamia estaba <b>dividida en grupos</b> muy bien diferenciados. Una pequeña parte <b>privilegiada</b> controlaba las tierras y era mantenida por la mayoría de la población, que no tenía privilegios. Arriba estaban el <b>rey y la nobleza</b>, que tenían privilegios y todo el poder. En medio, los <b>comerciantes y campesinos</b>, que tenían poder <b>económico</b>, pero no político. Abajo, los <b>esclavos</b>, que no tenían <b>derechos</b>.';
const IDEAS7 = [['dividid|grupos|diferenciad', 'Sociedad dividida en grupos'], ['privilegi', 'Unos pocos privilegiados'], ['\\brey|noblez|noble', 'Arriba: rey y nobleza'], ['todo el poder|poder politic|mandaba', 'Arriba tenían todo el poder'], ['comerciant|campesin', 'En medio: comerciantes y campesinos'], ['economic', 'Poder económico, no político'], ['esclav', 'Abajo: los esclavos'], ['derecho', 'Los esclavos no tenían derechos']];
const exWrite7 = lvl => ({ skill: 'write7', label: 'Escribir: la pirámide social de Mesopotamia', title: '📝 Pregunta de examen', steps: [{ type: 'write', q: `${G.pyramid({ labels: false })}<b>Explica la pirámide social de Mesopotamia.</b> Di qué grupos había y qué poder tenía cada uno.`, ideas: IDEAS7, need: lvl === 1 ? 4 : lvl === 2 ? 5 : 6, model: MODEL7 }], sol: MODEL7 });
const gen7 = lvl => mix(lvl, [[30, 25, 20, exPyrSort], [20, 15, 15, exPyrTap], [30, 25, 15, () => qEx(Q7, 'q7', 'Preguntas de la pirámide social', '🔺 La sociedad de Mesopotamia')], [20, 20, 15, () => tfEx([['El rey y la nobleza tenían privilegios y todo el poder', true], ['Los esclavos tenían los mismos derechos que los nobles', false, 'los esclavos <b>no tenían derechos</b>.'], ['Los comerciantes tenían poder político', false, 'tenían poder <b>económico</b>, pero no político.'], ['La mayoría de la población no tenía privilegios', true], ['Una pequeña parte privilegiada controlaba las tierras', true]], 'tf7', 'Verdadero o falso: pirámide social', 'Arriba: rey y nobleza · En medio: comerciantes y campesinos · Abajo: esclavos.')], [0, 15, 35, exWrite7]]);

/* =====================================================================================
   BLOQUE 8 · Mapa físico de África
   ===================================================================================== */
const AF1 = ['mediterraneo', 'rojo', 'atlantico', 'indico', 'gibraltar', 'madagascar', 'atlas', 'kilimanjaro', 'sahara', 'kalahari', 'nilo', 'congo', 'niger', 'victoria'];
const AF2 = AF1.concat(['guinea', 'suez', 'canarias', 'buenaesperanza', 'etiopia', 'drakensberg', 'namib', 'zambeze', 'orange', 'tanganica', 'chad', 'somalia']);
const AF3 = Object.keys(G.AF);
const afPool = l => l === 1 ? AF1 : l === 2 ? AF2 : AF3;
const afWhere = k => { const [x, y] = window.MAPAS.africa.pts[k], v = y < 120 ? 'norte' : y > 250 ? 'sur' : 'centro', h = x < 130 ? 'oeste' : x > 270 ? 'este' : ''; return v === 'centro' ? (h ? `en el ${h}` : 'en el centro') : `en el ${v}${h ? '-' + h : ''}` };
const afTypeHint = { rio: 'Es un río: busca una línea azul.', lago: 'Es un lago: busca una mancha azul dentro del continente.', desierto: 'Es un desierto: busca una zona punteada de arena.', relieve: 'Es relieve: busca los triángulos marrones o la línea de trazos (el Rift).', agua: 'Es mar: busca un punto blanco en el agua.', costa: 'Es una isla, un cabo o una península: busca un punto blanco en la costa o en el mar.' };
const exAfTap = lvl => { const k = pick(afPool(lvl)), t = G.AF[k][1];
  return { skill: 'aftap', label: 'Mapa de África: encontrar cada elemento', title: '🌍 Mapa físico de África', af: k,
    steps: [{ type: 'mtap', q: `👆 Toca <b>${G.afName(k)}</b>.`, svg: G.africa({ tap: true }), ans: k, after: G.africa({ hi: k, labels: [k] }), hints: [afTypeHint[t], `Está ${afWhere(k)} de África.`], why: x => `Eso es <b>${G.afName(x)}</b>.`, okMsg: G.AF[k][2] }],
    sol: `<div class="mapbox">${G.africa({ hi: k, labels: [k] })}</div>` } };
const exAfName = lvl => { const k = pick(afPool(lvl)), t = G.AF[k][1]; let same = AF3.filter(x => x !== k && G.AF[x][1] === t); if (t === 'costa' || t === 'agua') same = AF3.filter(x => x !== k && (G.AF[x][1] === 'costa' || G.AF[x][1] === 'agua')); if (t === 'desierto') same = same.concat(['atlas', 'etiopia']);
  return { skill: 'afname', label: 'Mapa de África: nombrar lo señalado', title: '🌍 ¿Qué es lo que brilla?', af: k,
    steps: [{ type: 'choice', q: `<div class="mapbox">${G.africa({ hi: k })}</div>¿Qué es lo que está marcado en <span class="hl">amarillo</span>?`, opts: [G.afCap(k)].concat(shuffle(same).slice(0, 3).map(G.afCap)), ans: 0, hints: [`Está ${afWhere(k)} de África.`], okMsg: G.AF[k][2] }],
    sol: G.afCap(k) } };
const QAF = [
  ['¿Cuál es el río más largo de África?', ['El Nilo', 'El Congo', 'El Níger', 'El Zambeze'], 'El Nilo: va de sur a norte y desemboca en el Mediterráneo.'],
  ['¿Cuál es el desierto cálido más grande del mundo?', ['El Sáhara', 'El Kalahari', 'El Namib', 'El Atlas'], 'El Sáhara ocupa casi todo el norte de África.'],
  ['¿Cuál es el pico más alto de África?', ['El Kilimanjaro', 'El Atlas', 'El Drakensberg', 'El Ahaggar'], 'El Kilimanjaro, de 5.895 m.'],
  ['¿Cuál es la isla más grande de África?', ['Madagascar', 'Canarias', 'Cabo Verde', 'Sicilia'], 'Madagascar, en el océano Índico.'],
  ['¿Qué mar separa África de Europa?', ['El Mediterráneo', 'El mar Rojo', 'El Índico', 'El Caribe'], 'El Mediterráneo. En el estrecho de Gibraltar, solo 14 km.'],
  ['¿Qué une el canal de Suez?', ['El Mediterráneo y el mar Rojo', 'El Atlántico y el Índico', 'Dos lagos', 'El Nilo y el Congo'], 'Está en Egipto y lo construyeron personas.'],
  ['¿En qué océano está Madagascar?', ['En el Índico', 'En el Atlántico', 'En el Pacífico', 'En el Ártico'], 'En el Índico, separada de África por el canal de Mozambique.'],
  ['¿Cuál es el lago más grande de África?', ['El Victoria', 'El Chad', 'El Tanganica', 'El Malaui'], 'El lago Victoria, del que sale el Nilo Blanco.'],
  ['¿En qué parte de África está la cordillera del Atlas?', ['En el noroeste', 'En el sur', 'En el este', 'En el centro'], 'En Marruecos, Argelia y Túnez.'],
  ['¿Cuál de estos desiertos está en el sur de África?', ['El Kalahari', 'El Sáhara', 'El Atlas', 'El Tibesti'], 'El Kalahari (y el Namib, junto a la costa).'],
  ['¿Qué océano baña la costa oeste de África?', ['El Atlántico', 'El Índico', 'El Pacífico', 'El Mediterráneo'], 'El Atlántico, por el oeste; el Índico, por el este.'],
  ['¿Dónde desemboca el río Níger?', ['En el golfo de Guinea', 'En el Mediterráneo', 'En el mar Rojo', 'En el lago Chad'], 'Hace una gran curva y llega al golfo de Guinea.'],
  ['¿Cuál es el río más caudaloso de África (el que lleva más agua)?', ['El Congo', 'El Nilo', 'El Orange', 'El Níger'], 'El Congo, que atraviesa la selva del centro de África.']
];
const gen8 = lvl => mix(lvl, [[45, 45, 45, exAfTap], [30, 30, 30, exAfName], [25, 25, 25, () => qEx(QAF, 'qaf', 'Preguntas de África física', '🌍 África')]]);

/* =====================================================================================
   BLOQUE 9 · Comentario de texto
   ===================================================================================== */
const TXT = [
  { id: 'ham', t: 'Las leyes de Hammurabi', src: 'Código de Hammurabi, hacia el 1750 a. C. (adaptado)',
    x: 'Si un hombre libre deja ciego a otro hombre libre, le dejarán ciego a él. Si le rompe un hueso, le romperán un hueso. Pero si deja ciego al esclavo de otro hombre, solo pagará la mitad de lo que vale ese esclavo. Yo, Hammurabi, rey de Babilonia, escribí estas leyes para que el fuerte no abuse del débil.',
    tipo: 0, quien: 'Hammurabi, rey de Babilonia', pueblo: 'babilonios', idea: 'Unas leyes que castigan los daños con un daño igual, pero distinto según el grupo social', rel: 'El primer código de leyes y la pirámide social: los esclavos no tenían los mismos derechos' },
  { id: 'gil', t: 'La muralla de Uruk', src: 'Poema de Gilgamesh (adaptado)',
    x: 'Gilgamesh, rey de Uruk, mandó levantar la gran muralla de su ciudad. ¡Sube a la muralla y camina por ella! Mira sus cimientos y sus ladrillos cocidos. Dentro están la ciudad, los huertos de palmeras y el gran templo de la diosa.',
    tipo: 1, quien: 'Gilgamesh, rey de Uruk', pueblo: 'sumerios', idea: 'Un rey poderoso presume de la gran muralla que protege su ciudad', rel: 'Las ciudades-estado de los sumerios y las murallas para protegerse' },
  { id: 'sar', t: 'Sargón conquista Mesopotamia', src: 'Inscripción de Sargón de Acad, hacia el 2300 a. C. (adaptado)',
    x: 'Sargón, rey de Acad, venció a la ciudad de Uruk y derribó su muralla. Conquistó una ciudad tras otra, desde el mar de abajo hasta el mar de arriba, y todas obedecieron a su ejército.',
    tipo: 2, quien: 'Sargón, rey de Acad', pueblo: 'acadios', idea: 'Sargón conquista todas las ciudades y une Mesopotamia bajo su poder', rel: 'El primer imperio de la humanidad: los acadios unificaron Mesopotamia' },
  { id: 'asu', t: 'Las guerras de Asurbanipal', src: 'Inscripción de Asurbanipal, hacia el 650 a. C. (adaptado)',
    x: 'Yo soy Asurbanipal, gran rey, rey de Asiria. Mis soldados y mis carros de guerra conquistaron muchas ciudades, y los pueblos vencidos tuvieron que pagarme tributos cada año.',
    tipo: 2, quien: 'Asurbanipal, rey de Asiria', pueblo: 'asirios', idea: 'El rey presume de su poder militar y de los pueblos que ha vencido', rel: 'Los asirios fueron un imperio militar muy poderoso' },
  { id: 'cir', t: 'Ciro, rey del mundo', src: 'Cilindro de Ciro, hacia el 539 a. C. (adaptado)',
    x: 'Yo soy Ciro, rey del mundo, gran rey, rey de Babilonia, rey de Sumer y de Acad, rey de las cuatro partes del mundo. Entré en Babilonia en paz y dejé que cada pueblo volviera a sus templos.',
    tipo: 2, quien: 'Ciro, rey de los persas', pueblo: 'persas', idea: 'Ciro conquista Babilonia y se presenta como rey de un imperio enorme', rel: 'Los persas crearon un imperio inmenso, desde la actual Turquía hasta la India' }
];
const TIPOS = ['📜 Jurídico (leyes)', '📖 Literario (un poema)', '🏛️ Histórico (inscripción de un rey)', '🔬 Científico'];
const perg = T => `<div class="perg"><div class="pt">📜 ${T.t}</div><p>${T.x}</p><div class="ps">${T.src}</div></div>`;
const TQ = {
  tipo: T => ({ type: 'choice', q: '¿Qué tipo de texto es?', opts: [TIPOS[T.tipo]].concat(TIPOS.filter((_, i) => i !== T.tipo)), ans: 0, hints: ['Leyes = jurídico · Poema = literario · Un rey que cuenta sus hazañas = histórico.'] }),
  quien: T => ({ type: 'choice', q: '¿Quién es el autor o protagonista?', opts: [T.quien].concat(shuffle(TXT.filter(o => o.id !== T.id)).slice(0, 2).map(o => o.quien)), ans: 0, hints: ['Busca el nombre del rey en el texto.'] }),
  pueblo: T => ({ type: 'choice', q: '¿De qué pueblo de Mesopotamia habla?', opts: [T.pueblo].concat(shuffle(PK.filter(p => p !== T.pueblo)).slice(0, 3)).map(p => `${PUE[p].e} Los ${p}`), ans: 0, hints: ['Fíjate en el rey y en la ciudad: Uruk → sumerios, Acad → acadios, Babilonia → babilonios, Asiria → asirios, Ciro → persas.'] }),
  idea: T => ({ type: 'choice', q: '¿Cuál es la idea principal?', opts: [T.idea].concat(shuffle(TXT.filter(o => o.id !== T.id)).slice(0, 2).map(o => o.idea)), ans: 0, hints: ['La idea principal resume todo el texto en una frase.'] }),
  rel: T => ({ type: 'choice', q: '¿Con qué parte del tema lo relacionas?', opts: [T.rel].concat(shuffle(TXT.filter(o => o.id !== T.id && o.rel !== T.rel)).slice(0, 2).map(o => o.rel)), ans: 0, hints: ['Piensa en lo que has estudiado de ese pueblo.'] })
};
const exText = lvl => { const T = pick(TXT), qs = lvl === 1 ? [pick(['tipo', 'quien', 'pueblo'])] : lvl === 2 ? ['tipo', pick(['pueblo', 'idea'])] : ['tipo', 'quien', 'idea', 'rel'];
  const steps = qs.map((q, i) => { const s = TQ[q](T); if (i === 0) s.q = perg(T) + s.q; return s });
  return { skill: 'text', label: 'Comentario de texto: preguntas', title: '📜 Comentario de texto', steps, sol: `<b>Tipo:</b> ${TIPOS[T.tipo]}<br><b>Autor o protagonista:</b> ${T.quien}<br><b>Idea principal:</b> ${T.idea}<br><b>Relación con el tema:</b> ${T.rel}` } };
const METHOD = ['Leer el texto y subrayar las palabras clave', 'Clasificar el texto: tipo, autor y época', 'Explicar la idea principal', 'Relacionar el texto con lo que has estudiado', 'Terminar con una conclusión'];
const gen9 = lvl => mix(lvl, [[60, 70, 75, exText], [25, 15, 10, () => ordEx(METHOD, 'method', 'Los pasos del comentario de texto', '🪜 Los pasos del comentario', 'Ordena los pasos para comentar un texto:')], [15, 15, 15, () => qEx([
  ['Si el texto es una lista de leyes y castigos, es un texto…', ['Jurídico', 'Literario', 'Científico', 'Deportivo'], 'Las leyes son textos jurídicos.'],
  ['Si el texto es un poema que cuenta las aventuras de un héroe, es un texto…', ['Literario', 'Jurídico', 'Científico', 'Económico'], 'Los poemas son textos literarios.'],
  ['Si un rey cuenta sus conquistas en una inscripción, es un texto…', ['Histórico', 'Literario', 'Científico', 'Jurídico'], 'Narra hechos de un rey: histórico.'],
  ['¿Qué es la idea principal de un texto?', ['Lo más importante que dice, resumido en una frase', 'La primera palabra', 'El título del libro', 'La última frase siempre'], 'Una frase que resume todo el texto.'],
  ['¿Qué hay que hacer al final de un comentario de texto?', ['Relacionarlo con lo estudiado y sacar una conclusión', 'Copiar el texto entero', 'Dibujar un mapa', 'Nada'], 'Relación con el tema + conclusión.']
], 'qtext', 'Preguntas sobre cómo se comenta un texto', '📜 Cómo se comenta')]]);

/* =====================================================================================
   BLOQUE 10 · Simulacro del examen (las 7 partes, en el orden del examen)
   ===================================================================================== */
const PARTS = [
  ['Mapa físico de África', () => exAfTap(3)], ['Comentario de texto', () => exText(3)], ['Línea del tiempo', () => pick([exOrderEv, exEventMil])(3)],
  ['¿Por qué aparecen las ciudades?', () => exWrite3(3)], ['¿Quiénes habitaron Mesopotamia?', () => exMatchDatos()], ['Pirámide social de Mesopotamia', () => exPyrSort(3)], ['Comentario de mapa', () => exMapComment()]
];
let PI = 0;
const gen10 = (lvl, mode) => { const i = mode === 'final' ? rnd(0, 6) : PI++ % 7; const ex = PARTS[i][1](); ex.title = `<span class="ptag">Parte ${i + 1} de 7 · ${PARTS[i][0]}</span>${ex.title}`; ex.label = 'Simulacro · ' + ex.label; return ex };

/* =====================================================================================
   Demos de las explicaciones
   ===================================================================================== */
M.addDemo('expanim', host => {
  host.innerHTML = `<div class="box"><div class="mapbox" id="em">${G.expansion({ upto: 0, id: 'a' })}</div><div class="yr" id="ey">9500 a. C.</div>
    <input type="range" class="rng" min="0" max="6" step="1" value="0" id="er"><div class="rlab"><span>9500 a. C.</span><span>3800 a. C.</span></div>
    <button class="big alt" id="ep" style="margin:4px 0 0">▶️ Ver cómo se extiende</button>${G.expLegend(6)}</div>`;
  const draw = i => { host.querySelector('#em').innerHTML = G.expansion({ upto: i, hi: i, id: 'a' }); host.querySelector('#ey').innerHTML = `${sw(G.EXP[i][0])} ${G.EXP[i][2]}`; host.querySelector('#er').value = i; host.querySelectorAll('.leg span').forEach((s, j) => s.classList.toggle('on', j === i)) };
  host.querySelector('#er').oninput = e => draw(+e.target.value);
  host.querySelector('#ep').onclick = async () => { for (let i = 0; i <= 6; i++) { if (!host.isConnected) return; draw(i); M.ui.tone(true); await sleep(1100) } };
  draw(0);
});
const CITY_ST = [
  [['h1', 'h2'], '🏘️ La gente del Neolítico se junta en <b>pequeños grupos</b> y vive en <b>aldeas</b>.'],
  [['h1', 'h2', 'h4'], '👨‍👩‍👧‍👦 La <b>población crece</b>: las aldeas se convierten en pequeñas <b>ciudades</b> con muchas necesidades: <b>agricultores, ganaderos, mercaderes y guerreros</b>.'],
  [['h1', 'h2', 'h4', 'h3'], '⚔️ Hay <b>mucha violencia</b>: construyen <b>murallas</b> para protegerse de otras poblaciones y se organizan los primeros <b>ejércitos</b>.'],
  [['h1', 'h2', 'h4', 'h3', 'h7'], '👑 El jefe de los guerreros, el <b>caudillo militar</b>, gana poder y riqueza… ¡hasta convertirse en <b>rey</b>!']
];
M.addDemo('cityanim', host => {
  let i = 0;
  host.innerHTML = `<div class="box"><div class="scw" id="cs"></div><div class="cap" id="cc"></div><div class="stp" id="cd"></div><button class="big alt" id="cn" style="margin:6px 0 0">⏩ Avanza el tiempo</button></div>`;
  const draw = () => { host.querySelector('#cs').innerHTML = G.scene(CITY_ST[i][0], { fresh: CITY_ST[i][0][CITY_ST[i][0].length - 1] }); host.querySelector('#cc').innerHTML = CITY_ST[i][1]; host.querySelector('#cd').innerHTML = CITY_ST.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join(''); host.querySelector('#cn').textContent = i < CITY_ST.length - 1 ? '⏩ Avanza el tiempo' : '🔁 Volver a empezar' };
  host.querySelector('#cn').onclick = () => { i = (i + 1) % CITY_ST.length; M.ui.tone(true); draw() };
  draw();
});
M.addDemo('afexp', (host, d) => {
  const groups = d.groups, keys = Object.keys(G.AF).filter(k => groups.includes(G.AF[k][1]));
  host.innerHTML = `<div class="box"><p class="mini">👆 Toca cualquier elemento del mapa para ver qué es.</p><div class="mapbox" id="am"></div><div class="afi" id="ai">…</div><div class="chips">${keys.map(k => `<button data-k="${k}">${G.afCap(k)}</button>`).join('')}</div></div>`;
  const show = k => { host.querySelector('#am').innerHTML = G.africa({ only: keys, tap: true, hi: k, labels: k ? [k] : [] }); bind(); host.querySelector('#ai').innerHTML = k ? `<b>${G.afCap(k)}</b> · ${G.AF[k][2]}` : 'Toca un elemento o un nombre.'; host.querySelectorAll('.chips button').forEach(b => b.classList.toggle('on', b.dataset.k === k)); if (k) Cuenta.ev('af-explore', { k }) };
  const bind = () => host.querySelectorAll('#am .f').forEach(el => el.addEventListener('click', () => show(el.dataset.k)));
  host.querySelectorAll('.chips button').forEach(b => b.onclick = () => show(b.dataset.k));
  show(null);
});
M.addDemo('fluvexp', host => {
  host.innerHTML = `<div class="box"><p class="mini">👆 Toca cada civilización.</p><div class="mapbox" id="fm"></div><div class="afi" id="fi">Mesopotamia, Egipto, India y China.</div></div>`;
  const show = k => { host.querySelector('#fm').innerHTML = G.fluviales({ tap: true, names: true, hi: k }); host.querySelectorAll('#fm .f').forEach(el => el.addEventListener('click', () => show(el.dataset.k))); if (k) host.querySelector('#fi').innerHTML = `<b>${G.CIV[k][0]}</b> nació junto a <b>${G.CIV[k][1]}</b>.` };
  show(null);
});
M.addDemo('meso', (host, d) => { host.innerHTML = `<div class="mapbox">${G.meso(d)}</div>` });
M.addDemo('persia', host => { host.innerHTML = `<div class="mapbox">${G.fluviales({ show: [], persia: true })}</div><p class="mini">Del mar Mediterráneo y la actual Turquía hasta el río Indo, en la India.</p>` });
M.addDemo('tl', (host, d) => {
  host.innerHTML = `<div class="box"><div class="mapbox tlw" id="tm"></div><div class="afi" id="ti">${d.tap ? '👆 Toca un milenio.' : '👆 Toca un acontecimiento de abajo.'}</div>${d.events ? `<div class="chips">${d.events.map(k => `<button data-k="${k}">${G.EV[k][4]} ${G.EV[k][0]}</button>`).join('')}</div>` : ''}</div>`;
  const draw = (hi, ev) => { host.querySelector('#tm').innerHTML = G.timeline({ tap: d.tap, hi, events: ev || d.show || [] }); host.querySelectorAll('#tm .f').forEach(el => el.addEventListener('click', () => { const r = el.dataset.k; draw(r); host.querySelector('#ti').innerHTML = `El <b>${r} milenio a. C.</b> va del ${MILR[r]} a. C.: mil años.` })) };
  host.querySelectorAll('.chips button').forEach(b => b.onclick = () => { const k = b.dataset.k, ix = d.events.indexOf(k); draw(k === 'cristo' ? null : MILOF(-G.EV[k][1]), d.events.slice(0, ix + 1)); host.querySelector('#ti').innerHTML = `${G.EV[k][4]} <b>${G.EV[k][0]}</b>: ${G.EV[k][2]}.`; host.querySelectorAll('.chips button').forEach(x => x.classList.toggle('on', x === b)) });
  draw(null);
});
M.addDemo('pyr', host => {
  host.innerHTML = `<div class="box"><div class="mapbox pyrbox" id="pm"></div><div class="afi" id="pi">👆 Toca cada nivel de la pirámide.</div></div>`;
  const draw = i => { host.querySelector('#pm').innerHTML = G.pyramid({ tap: true, hi: i }); host.querySelectorAll('#pm .f').forEach(el => el.addEventListener('click', () => { const j = +el.dataset.k.slice(1); draw(j); host.querySelector('#pi').innerHTML = `<b>${G.PYR[j][0]}</b>: ${G.PYR[j][1]}` })) };
  draw(null);
});
M.addDemo('king', (host, d) => { const K = G.KINGS[d.k]; host.innerHTML = `<div class="kcard" style="--kc:${K.c}"><div class="kimg">${G.king(d.k)}</div><div><b>${K.n}</b><small>Rey de los ${K.p}</small><p>${K.d}</p></div></div>` });
M.addDemo('wedges', host => {
  host.innerHTML = `<div class="box"><p class="mini">✍️ Escribe tu nombre y mira cómo quedaría en una tablilla de barro (es un juego: la escritura cuneiforme de verdad tenía cientos de signos).</p><input class="wname" maxlength="10" value="Laura"><div id="wt" style="text-align:center;margin-top:8px"></div></div>`;
  const i = host.querySelector('input'), draw = () => host.querySelector('#wt').innerHTML = G.wedges(i.value); i.oninput = draw; draw();
});
M.addDemo('chain', (host, d) => { host.innerHTML = `<div class="chain">${d.items.map((x, j) => `<div class="cl" style="animation-delay:${j * .12}s">${x}</div>`).join('<div class="ca">⬇️</div>')}</div>` });

/* =====================================================================================
   Portada: Tu civilización + álbum de reyes
   ===================================================================================== */
const PART_OF = { h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h5', h6: 'h6', h7: 'h7', h8: 'h8', h9: 'h9', h10: 'h10', final: 'final' };
const NAMES = { h1: 'El Neolítico', h2: 'Mapa de la expansión', h3: '¿Por qué aparecen las ciudades?', h4: 'Civilizaciones fluviales', h5: 'Línea del tiempo', h6: '¿Quién habitó Mesopotamia?', h7: 'La pirámide social', h8: 'Mapa físico de África', h9: 'Comentario de texto', h10: 'Simulacro del examen', final: 'Desafío del tema' };
const builtOf = S => G.SCENE_PARTS.map(p => p[0]).filter(k => S.stars && S.stars[k]);
function homeExtra(S) {
  const built = builtOf(S), n = built.length, next = G.SCENE_PARTS.find(p => !built.includes(p[0]));
  S.civv = S.civv || {}; const fresh = built.find(k => !S.civv[k]);
  const reyes = S.reyes || {}, nk = Object.keys(G.KINGS).filter(k => reyes[k]).length;
  const days = Math.ceil((new Date(2026, 11, 14) - new Date().setHours(0, 0, 0, 0)) / 864e5);
  const BL = window.TEMA.blocks, NB = BL.length, has = id => !!(S.stars || {})[id];
  const open = i => S.unlockAll || i === 0 || (i === NB ? BL.every(b => has(b.id)) : has(BL[i - 1].id) || ((S.done || {})[BL[i - 1].id] || 0) >= 8);
  const items = BL.concat([{ id: 'final', name: 'Desafío del tema', ico: '🏁' }]);
  let ci = items.findIndex((b, i) => open(i) && !has(b.id)); const allDone = ci < 0;
  const left = items.filter(b => !has(b.id)).length, perDay = days > 0 ? Math.ceil(left / days) : left;
  const cur = allDone ? null : items[ci], started = cur && (S.seen || {})[cur.id + '-0'];
  const cta = allDone ? `<button class="cta done" data-i="final"><span class="ci">🏆</span><span class="ct"><small>¡Tema completado!</small><b>Repasa con la Zona Bonus o el Simulacro</b></span><span class="cgo">▶</span></button>`
    : `<button class="cta" data-i="${ci}"><span class="ci">${cur.ico}</span><span class="ct"><small>${started ? 'Continúa por aquí' : (ci === 0 ? 'Empieza por aquí' : 'Siguiente paso')}</small><b>${ci < NB ? (ci + 1) + '. ' : ''}${cur.name}</b></span><span class="cgo">▶</span></button>`;
  return `${days > 0 && days <= 14 ? `<div class="exam">📅 Examen de Historia: <b>${days === 1 ? '¡mañana!' : `dentro de ${days} días`}</b> (lunes 14 de diciembre)${left ? `<br><small>Plan: ${perDay <= 1 ? '<b>1 bloque al día</b>' : `<b>${perDay} bloques al día</b>`} y llegas con todo preparado.</small>` : '<br><small>¡Lo tienes todo! Repasa un poco cada día.</small>'}</div>` : ''}
  ${cta}<button class="howto" id="howto">❓ ¿Cómo funciona?</button>
  <div class="civ"><div class="civh"><span>🏛️ Tu civilización</span><b>${G.sceneTitle(n)}</b></div><div class="scw">${G.scene(built, { fresh })}</div>
    <div class="civn">${next ? `Consigue la ⭐ de <b>${NAMES[next[0]]}</b> y construirás ${next[1]}.` : '¡Has construido un imperio legendario! 🏆'}</div>
    <div class="civp"><i style="width:${Math.round(100 * n / 11)}%"></i></div></div>
  <div class="album"><div class="civh"><span>🎴 Álbum de reyes</span><b>${nk}/5</b></div><div class="kgrid">${Object.keys(G.KINGS).map(k => `<button class="kslot ${reyes[k] ? 'got' : ''}" data-k="${k}">${G.king(k, !reyes[k])}<small>${reyes[k] ? G.KINGS[k].n : '???'}</small></button>`).join('')}</div>
    <p class="mini">${nk < 5 ? 'Consigue cromos acertando a la primera los «¿Quién soy?» del bloque 6.' : '¡Álbum completo! Conoces a todos los grandes reyes de Mesopotamia. 👑'}</p></div>`;
}
function persist(S) { try { localStorage.setItem('laura-his-t2-v1', JSON.stringify(S)) } catch (e) { } Cuenta.save('his-t2', S) }
const TOUR = [
  ['🗺️', 'Sigue el camino', 'Toca el botón grande naranja <b>▶</b> y te llevo siempre al bloque que te toca. Los bloques se abren uno detrás de otro.'],
  ['💡✏️⭐', 'Tres pasos en cada bloque', '<b>💡 Entiende</b>: lee y toca los dibujos. <b>✏️ Practica</b>: ejercicios sin presión, con 💡 pistas. <b>⭐ Reto</b>: ¡gana la estrella del bloque!'],
  ['🏛️', 'Tu civilización crece', 'Cada ⭐ construye algo nuevo en tu ciudad: casas, murallas, un zigurat… ¡hasta un imperio! Y en el bloque 6 ganas los <b>cromos de los reyes</b>.'],
  ['🎁', 'Zona Bonus', 'Cuando quieras repasar, lucha contra los jefes de la Zona Bonus. Vuelven a los pocos días para ver si te acuerdas.']
];
function tour(S, k = 0) {
  const o = document.getElementById('over'), sh = document.getElementById('sheet'), t = TOUR[k], last = k === TOUR.length - 1;
  sh.innerHTML = `<div class="tour"><div class="te">${t[0]}</div><h2>${t[1]}</h2><p>${t[2]}</p><div class="tdots">${TOUR.map((_, j) => `<i class="${j === k ? 'on' : ''}"></i>`).join('')}</div>
    <button class="big" id="tnx">${last ? '¡Vamos allá! 🚀' : 'Siguiente →'}</button>${k ? '<button class="big alt" id="tpv">← Atrás</button>' : ''}</div>`;
  o.classList.add('on');
  sh.querySelector('#tnx').onclick = () => { if (last) { S.tour = 1; persist(S); o.classList.remove('on'); Cuenta.ev('tour') } else tour(S, k + 1) };
  if (k) sh.querySelector('#tpv').onclick = () => tour(S, k - 1);
}
function homeBind(el, S) {
  const cta = el.querySelector('.cta');
  if (cta) cta.onclick = () => { const i = cta.dataset.i, st = document.querySelector(`.stop[data-i="${i === 'final' ? 'bonus' : i}"]`) || document.querySelector('.stop.cur'); if (st) st.click(); Cuenta.ev('cta', { i }) };
  el.querySelector('#howto').onclick = () => tour(S);
  if (!S.tour && !document.getElementById('over').classList.contains('on')) setTimeout(() => { if (!S.tour && !document.getElementById('over').classList.contains('on')) tour(S) }, 700);
  el.querySelectorAll('.kslot').forEach(b => b.onclick = () => {
    const k = b.dataset.k, K = G.KINGS[k], got = (S.reyes || {})[k];
    const o = document.getElementById('over'), sh = document.getElementById('sheet');
    sh.innerHTML = got ? `<div class="kbig">${G.king(k)}</div><h2>${K.n}</h2><p><b>Rey de los ${K.p}</b></p><p>${K.d}</p><button class="big" onclick="closeSheet()">¡Genial!</button>`
      : `<div class="kbig">${G.king(k, true)}</div><h2>Cromo misterioso</h2><p>Acierta a la primera un «¿Quién soy?» sobre este rey para desbloquearlo.</p><button class="big" onclick="closeSheet()">¡A por él!</button>`;
    o.classList.add('on'); Cuenta.ev('cromo-ver', { k, got: !!got });
  });
  const built = builtOf(S), fresh = built.filter(k => !(S.civv || {})[k]);
  if (fresh.length) {
    fresh.forEach(k => S.civv[k] = 1); persist(S);
    const p = G.SCENE_PARTS.find(x => x[0] === fresh[fresh.length - 1]);
    setTimeout(() => { M.ui.confetti(); tone(true, true); toast(`🏗️ ¡Tu civilización crece! Has construido ${p[1]}.`) }, 500);
    Cuenta.ev('civ', { n: built.length });
  }
}
function toast(html) { const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html; document.body.appendChild(t); setTimeout(() => t.classList.add('out'), 3600); setTimeout(() => t.remove(), 4200) }
function onEx(S, b, ex, r) {
  if (ex.rey && r.perfect) { S.reyes = S.reyes || {}; if (!S.reyes[ex.rey]) { S.reyes[ex.rey] = 1; setTimeout(() => { M.ui.confetti(); toast(`🎴 ¡Nuevo cromo! <b>${G.KINGS[ex.rey].n}</b>, rey de los ${G.KINGS[ex.rey].p}`) }, 600); Cuenta.ev('cromo', { k: ex.rey }) } }
}

/* =====================================================================================
   Zona Bonus
   ===================================================================================== */
const BONUS = {
  desc: 'Jefes de repaso: línea del tiempo, pueblos y reyes, y el mapa de África',
  intro: 'Aquí viven los <b>jefes</b> de lo más difícil del tema. Cada acierto les quita vida; si aciertas a la primera, ¡<b>golpe crítico</b>! Al derrotarlos se abre su cofre. <b>Vuelven</b> al cabo de unos días para ver si te acuerdas.',
  bosses: [
    { id: 'his-cronos', name: 'Cronos Patas Arriba', sub: 'la línea del tiempo, los milenios y las fechas antes de Cristo',
      mon: { c: '#2f6fd6', shape: 'egg', eyes: 2, top: 'hat', sym: 'a.C.' },
      intro: '¡Soy Cronos Patas Arriba! Conmigo los años van al revés… ¿A que te lío con las fechas antes de Cristo?',
      taunts: ['Antes de Cristo, ¡el número más grande es el más antiguo!', 'Un milenio son mil años. Del 3000 al 2001 a. C. es el III milenio.', 'Sara Alquila Barcos A Pepe: Sumer, Acad, Babilonia, Asiria, Persia.', 'Primeras ciudades 3000 · Acad 2300 · Babilonia 1750 · Persia 550 a. C.'],
      ouch: ['¡Ay, mi reloj!', '¡Me has dado la vuelta!', '¡Qué puntería con las fechas!', '¡Uf!'],
      friend: '¡Vale, vale! Ya no puedo liarte: ahora soy tu reloj de bolsillo. ⏰',
      skills: [{ k: 'older', w: 2, f: exOlder }, { k: 'milyear', w: 2.5, f: exMilYear }, { k: 'evmil', w: 2, f: exEventMil }, { k: 'orderev', w: 2, f: exOrderEv }, { k: 'years', w: 1, f: exYears }] },
    { id: 'his-lamassu', name: 'Lamassu Guardián', sub: 'los pueblos de Mesopotamia, sus reyes y la pirámide social',
      mon: { c: '#b5652b', shape: 'wide', eyes: 2, top: 'crown', sym: '👑' },
      intro: 'Soy el Lamassu, el toro alado que guarda las puertas de los palacios. Solo dejo pasar a quien conoce a los reyes de Mesopotamia.',
      taunts: ['Gilgamesh de Uruk, Sargón de Acad, Hammurabi de Babilonia, Asurbanipal de Asiria y Ciro de Persia.', 'Los sumerios vivían en ciudades-estado: ¡no eran un imperio!', 'Arriba, el rey y la nobleza; en medio, comerciantes y campesinos; abajo, los esclavos.', 'Los babilonios hicieron el primer código de leyes.'],
      ouch: ['¡Mis alas!', '¡Ay, mi corona!', '¡Me rindo… casi!', '¡Muuu!'],
      friend: '¡Puedes pasar! Desde hoy guardo la puerta de tu civilización. 🏛️',
      skills: [{ k: 'riddle', w: 3, f: exRiddle }, { k: 'dato', w: 2, f: exDato }, { k: 'matchkings', w: 1.5, f: exMatchKings }, { k: 'pyrsort', w: 2, f: exPyrSort }, { k: 'pyrtap', w: 1, f: exPyrTap }] },
    { id: 'his-dromedario', name: 'Dromedario Despistado', sub: 'el mapa físico de África: ríos, lagos, montañas, desiertos y mares',
      mon: { c: '#d4a017', shape: 'blob', eyes: 2, top: 'ears', sym: '🐪' },
      intro: '¡Hola! Soy un dromedario y me he perdido por África… ¿Me ayudas a encontrar el camino?',
      taunts: ['El Nilo va de sur a norte y llega al Mediterráneo.', 'El Kilimanjaro es el techo de África.', 'El Sáhara al norte; el Kalahari y el Namib al sur.', 'Madagascar está en el Índico.'],
      ouch: ['¡Ay, mi joroba!', '¡Arena en los ojos!', '¡Eso sí que es orientarse!', '¡Pfff!'],
      friend: '¡Gracias! Ya sé volver a casa. Ahora te llevo de paseo por el Sáhara. 🐪',
      skills: [{ k: 'aftap', w: 4, f: exAfTap }, { k: 'afname', w: 2.5, f: exAfName }, { k: 'qaf', w: 1.5, f: () => qEx(QAF, 'qaf', 'Preguntas de África física', '🌍 África') }] }
  ]
};

/* =====================================================================================
   Tema
   ===================================================================================== */
window.TEMA = {
  bonus: BONUS, onEx, homeExtra, homeBind,
  app: 'his-t2', key: 'laura-his-t2-v1', title: 'Del Neolítico a Mesopotamia', docTitle: 'Historia · Tema 2',
  htitle: 'Historia · <span>Del Neolítico a Mesopotamia</span>',
  hello: '¡Hola, Laura! 🏺 Bienvenida al tema 2 de Historia. Vas a viajar del año <b>9500 a. C.</b> hasta los grandes imperios de Mesopotamia. Cada ⭐ que consigas hará crecer <b>tu propia civilización</b>: de unas tiendas de nómadas… ¡a un imperio! Y está todo lo que entra en el examen del <b>9 de diciembre</b>.',
  homeMsg: (S, m) => m,
  blocks: [
    { id: 'h1', name: 'El Neolítico', desc: 'Domesticar plantas y animales, sedentarios y aldeas', ico: '🌾', c: '--c5', gen: gen1,
      hello: 'Empezamos por el principio: el momento en que los seres humanos dejaron de ir de un lado a otro… ¡y se quedaron a vivir! 🏡',
      slides: [
        { t: '¿Qué fue el Neolítico? 🌾', html: `<p><b>Neolítico</b> significa «piedra nueva» (<i>neo</i> = nuevo, <i>lítico</i> = piedra): usaban herramientas de piedra pulida.</p><p>Fue una gran revolución: los seres humanos aprendieron a <b>domesticar el medio</b>:</p><ul><li>🌾 <b>plantas</b> → la <b>agricultura</b></li><li>🐐 <b>animales</b> → la <b>ganadería</b></li></ul>`,
          check: ['¿Qué aprendieron a domesticar en el Neolítico?', ['Plantas y animales', 'El fuego', 'Los metales'], 'Plantas (agricultura) y animales (ganadería).', 'Lee la lista otra vez.'] },
        { t: 'De nómadas a sedentarios 🏕️ → 🏡', html: `<div class="vs"><div><span>🏕️</span><b>Antes</b><small>Nómadas: cazaban, recolectaban y se movían detrás de los animales.</small></div><div><span>🏡</span><b>Neolítico</b><small>Sedentarios: cultivan y crían animales, así que se quedan en un sitio.</small></div></div><p>Al hacerse <b>sedentarios</b>, empezaron a vivir en <b>aldeas y pequeños pueblos</b>.</p>`,
          check: ['Sedentario significa…', ['vivir siempre en el mismo sitio', 'moverse de un lugar a otro', 'vivir en cuevas'], 'Sedentario = se queda en un lugar.', 'Mira la casa 🏡 de la derecha.'] },
        { t: '¿Dónde empezó? 📍', html: `<p>El Neolítico empezó en <b>Oriente Próximo</b>, hacia el <b>9500 a. C.</b>, en la zona roja del mapa (junto a los ríos Tigris y Éufrates, donde luego estará Mesopotamia).</p><div class="mapbox">${G.expansion({ upto: 0, pts: ['origen'], id: 's' })}</div>`,
          check: ['¿Dónde se originó el Neolítico?', ['En Oriente Próximo', 'En Europa', 'En América'], 'Oriente Próximo, hacia el 9500 a. C.', 'Mira la zona roja.'] },
        { t: 'Las grandes novedades ✨', html: `<p>Con el Neolítico llegaron cinco <b>grandes novedades</b>:</p><div class="nov"><span>🔨 Trabajo especializado</span><span>🪜 Jerarquías (jefes)</span><span>🏘️ Aldeas</span><span>🧑‍🌾 Oficios</span><span>⚔️ Guerra</span></div><p>Y nuevas actividades (tu actividad de la pág. 56): <b>ganadería, cultivo, construcción, pesca y trabajos con arcilla</b>.</p>`,
          check: ['¿Cuál es una gran novedad del Neolítico?', ['Las jerarquías', 'Los ordenadores', 'Ser nómadas'], 'Trabajo especializado, jerarquías, aldeas, oficios y guerra.', 'Mira las cinco tarjetas.'] },
        { t: 'La cadena del Neolítico 🔗', html: '<p>Todo está unido, como una cadena:</p>', demo: { type: 'chain', items: CHAIN1 } }
      ] },
    { id: 'h2', name: 'Mapa de la expansión', desc: 'Cómo se extendió el Neolítico y cómo se comenta un mapa', ico: '🗺️', c: '--c0', gen: gen2,
      hello: 'Vamos con el mapa que dibujaste en tu cuaderno. ¡Mira cómo se extiende el Neolítico como una mancha de colores! 🎨',
      slides: [
        { t: 'Mira cómo se extiende ▶️', html: '<p>Pulsa el botón o mueve la barra: cada color es una época.</p>', demo: { type: 'expanim' } },
        { t: 'Un mapa histórico de colores 🗺️', html: `<p>Las dos primeras preguntas del comentario (como en tu cuaderno):</p><p><b>1) ¿Qué tipo de mapa es?</b><br>Nos encontramos ante un <b>mapa histórico de colores</b>.</p><p><b>2) ¿De qué tema histórico trata?</b><br>De la <b>expansión del Neolítico</b>.</p>`,
          check: ['¿Qué tipo de mapa es?', ['Un mapa histórico de colores', 'Un mapa físico', 'Un mapa del tiempo'], 'Mapa histórico de colores.', 'Lee la respuesta 1.'] },
        { t: '3) Comenta la leyenda 🎨', html: `<p>Cada color es una época en la que llegó el Neolítico:</p><table class="lg">${G.EXP.map(e => `<tr><td>${sw(e[0])} ${e[1]}</td><td><b>${e[2]}</b></td></tr>`).join('')}</table>`,
          check: ['¿Qué época es el verde oscuro?', ['4300 – 3800 a. C.', '9500 – 7000 a. C.', '5800 – 5300 a. C.'], 'El verde oscuro es la última: Gran Bretaña y Escandinavia.', 'Mira la última fila.'] },
        { t: '4) ¿Qué muestra el mapa? 🧭', html: `<p>El Neolítico nació en <b>Oriente Próximo</b> y se fue extendiendo poco a poco hacia el <b>oeste</b> y el <b>norte</b>:</p><div class="chain small"><div class="cl">🔴 Oriente Próximo</div><div class="ca">➡️</div><div class="cl">🟠 Anatolia y Grecia</div><div class="ca">➡️</div><div class="cl">🟡 Balcanes y costas del Mediterráneo</div><div class="ca">➡️</div><div class="cl">🟢 Europa central y del norte</div><div class="ca">➡️</div><div class="cl">🌲 Gran Bretaña y Escandinavia</div></div><p>¡Tardó unos <b>6.000 años</b> en llegar a toda Europa!</p>`,
          check: ['¿Hacia dónde se extendió?', ['Hacia el oeste y el norte de Europa', 'Hacia el sur de África', 'Hacia América'], '¡Eso es!', 'Sigue las flechas.'] },
        { t: 'Así se comenta un mapa ✍️', html: `<ol class="steps4">${MSTEPS.map(s => `<li>${s}</li>`).join('')}</ol><div class="model"><b>Ejemplo:</b> Es un <b>mapa histórico de colores</b> que trata de la <b>expansión del Neolítico</b>. En la leyenda, cada color es una época: el rojo (9500 – 7000 a. C.) es Oriente Próximo, donde empezó, y el verde oscuro (4300 – 3800 a. C.), Gran Bretaña y Escandinavia, adonde llegó al final. El mapa muestra que el Neolítico nació en Oriente Próximo y se extendió poco a poco hacia el oeste y el norte de Europa.</div>` }
      ] },
    { id: 'h3', name: '¿Por qué aparecen las ciudades?', desc: 'De la aldea a la ciudad amurallada… y al rey', ico: '🏰', c: '--c4', gen: gen3,
      hello: 'Esta es una pregunta de examen seguro. Vamos a verla como una película: pulsa ⏩ y mira cómo cambia la aldea. 🎬',
      slides: [
        { t: 'De aldea a ciudad 🎬', html: '<p>Pulsa <b>⏩ Avanza el tiempo</b> y mira qué pasa:</p>', demo: { type: 'cityanim' } },
        { t: 'Muchas necesidades, nuevos oficios 🧑‍🌾', html: `<p>La población creció y las aldeas se convirtieron en pequeñas ciudades con <b>muchas necesidades</b>. Por eso había:</p><div class="nov"><span>🌾 Agricultores</span><span>🐂 Ganaderos</span><span>⚖️ Mercaderes</span><span>⚔️ Guerreros</span></div><p>Durante el Neolítico había <b>mucha violencia</b>.</p>`,
          check: ['¿Qué oficios aparecen en tu cuaderno?', ['Agricultores, ganaderos, mercaderes y guerreros', 'Pilotos y médicos', 'Solo cazadores'], '¡Esos cuatro!', 'Mira las cuatro tarjetas.'] },
        { t: 'Murallas y ejércitos 🧱⚔️', html: '<p>Como había tanta violencia, las ciudades construyeron <b>murallas</b> para protegerse de otras poblaciones y se organizaron los <b>primeros ejércitos</b>.</p><div class="big-e">🏰 🛡️ ⚔️</div>',
          check: ['¿Para qué eran las murallas?', ['Para protegerse de otras poblaciones', 'Para adornar', 'Para guardar el agua'], 'Para protegerse.', 'Lee la frase otra vez.'] },
        { t: 'Del caudillo al rey 👑', html: '<p>El jefe de los guerreros, o <b>caudillo militar</b>, fue aumentando su <b>poder</b> y su <b>riqueza</b>… hasta convertirse en <b>rey</b>.</p><div class="big-e">⚔️ ➡️ 💰 ➡️ 👑</div>',
          check: ['¿Quién se convirtió en rey?', ['El caudillo militar', 'El mejor agricultor', 'Un mercader'], 'El jefe de los guerreros.', 'Mira los emojis.'] },
        { t: 'Cómo contestarlo en el examen 📝', html: `<p>Cuenta la historia <b>en orden</b>, usando estas palabras clave:</p><div class="nov kw">${IDEAS3.map(x => `<span>${x[1]}</span>`).join('')}</div><div class="model">${MODEL3}</div>` }
      ] },
    { id: 'h4', name: 'Civilizaciones fluviales', desc: 'Mesopotamia, Egipto, India y China; la escritura', ico: '🌊', c: '--c1', gen: gen4,
      hello: 'Las primeras civilizaciones tienen algo en común: ¡todas nacieron junto a un río! 🌊',
      slides: [
        { t: 'Las primeras civilizaciones 🌊', html: '<p>Las primeras civilizaciones nacieron <b>en torno a los ríos</b>: por eso se llaman <b>civilizaciones fluviales</b>. Son cuatro, como en el mapa de tu cuaderno:</p>', demo: { type: 'fluvexp' },
          check: ['¿Junto a qué río nació Egipto?', ['El Nilo', 'El Tigris', 'El Indo'], 'Egipto = Nilo.', 'Toca Egipto en el mapa.'] },
        { t: '¿Por qué junto a los ríos? 💧', html: '<div class="nov"><span>🚰 Agua para beber</span><span>🌾 Agua para regar y tierras fértiles</span><span>🎣 Pesca</span><span>⛵ Transporte en barca</span></div><p>Con mucha comida, la población crecía… ¡y aparecían las ciudades!</p>',
          check: ['¿Por qué nacieron junto a los ríos?', ['Por el agua y las tierras fértiles', 'Porque hacía frío', 'Porque no había nadie'], 'Agua para regar y tierras fértiles.', 'Mira las tarjetas.'] },
        { t: 'Mesopotamia: tierra entre ríos 🏞️', html: '<p><b>Mesopotamia</b> significa «tierra entre ríos»: está entre el <b>Tigris</b> y el <b>Éufrates</b>. Allí, en <b>Sumer</b>, aparecieron las <b>primeras ciudades</b>, como Ur y Uruk.</p>', demo: { type: 'meso', zones: ['sumer'], zoneNames: true, cities: ['ur', 'uruk', 'babilonia', 'ninive'] },
          check: ['¿Qué significa Mesopotamia?', ['Tierra entre ríos', 'Tierra de reyes', 'Ciudad grande'], '¡Entre el Tigris y el Éufrates!', 'Lee la primera frase.'] },
        { t: 'La escritura: empieza la Historia ✍️', html: '<p>En estas civilizaciones <b>aparece la escritura</b>. Y con ella se produce el <b>inicio de la Historia</b>:</p><div class="vs"><div><span>🦴</span><b>Prehistoria</b><small>Antes de la escritura</small></div><div><span>📜</span><b>Historia</b><small>Desde que aparece la escritura</small></div></div><p>Los sumerios escribían con <b>cuñas</b> sobre tablillas de barro: la escritura <b>cuneiforme</b>.</p>', demo: { type: 'wedges' },
          check: ['¿Qué marca el inicio de la Historia?', ['La aparición de la escritura', 'El fuego', 'La rueda'], '¡La escritura!', 'Mira las dos tarjetas.'] }
      ] },
    { id: 'h5', name: 'Línea del tiempo', desc: 'Milenios, años antes de Cristo y los imperios', ico: '⏳', c: '--c2', gen: gen5,
      hello: 'La línea del tiempo tiene un truco: antes de Cristo, ¡los años van al revés! 🙃 Vamos a dominarlo.',
      slides: [
        { t: 'Los años antes de Cristo ⏪', html: '<p>Contamos los años desde el <b>nacimiento de Cristo</b> (año 1).</p><ul><li><b>a. C.</b> = antes de Cristo · <b>d. C.</b> = después de Cristo</li><li>Antes de Cristo se cuenta <b>hacia atrás</b>: cuanto <b>más grande</b> es el número, <b>más antiguo</b>.</li></ul><div class="rule">3000 a. C. es más antiguo que 1000 a. C.</div>',
          check: ['¿Qué es más antiguo?', ['2300 a. C.', '550 a. C.', 'Son iguales'], '2300 está más lejos del año 1.', 'El número más grande es el más antiguo.'] },
        { t: 'Los milenios 🧱', html: '<p>Un <b>milenio</b> son <b>1.000 años</b>. Se escriben con números romanos:</p>', demo: { type: 'tl', tap: true },
          check: ['¿Qué milenio va del 3000 al 2001 a. C.?', ['El III milenio a. C.', 'El II milenio a. C.', 'El IV milenio a. C.'], '¡El III!', 'Toca el segundo milenio por la izquierda.'] },
        { t: 'La línea del tiempo de tu cuaderno 📏', html: '<p>Toca cada acontecimiento para colocarlo en la línea:</p>', demo: { type: 'tl', events: ['ciudades', 'acadio', 'babilonico', 'asirio', 'persa', 'cristo'] } },
        { t: 'Truco para no liarte 🧠', html: '<p>El orden de los pueblos e imperios de Mesopotamia:</p><div class="rule"><b>S</b>ara <b>A</b>lquila <b>B</b>arcos <b>A</b> <b>P</b>epe</div><div class="nov"><span>🏙️ Sumerios (primeras ciudades)</span><span>⚔️ Acadios</span><span>⚖️ Babilonios</span><span>🛡️ Asirios</span><span>👑 Persas</span></div>',
          check: ['¿Qué imperio va después del babilónico?', ['El asirio', 'El acadio', 'El persa'], 'Babilonios → Asirios.', 'Sara Alquila Barcos A Pepe.'] }
      ] },
    { id: 'h6', name: '¿Quién habitó Mesopotamia?', desc: 'Sumerios, acadios, babilonios, asirios y persas', ico: '👑', c: '--c3', gen: gen6,
      hello: '¡Conoce a los cinco pueblos y a sus reyes! Si aciertas a la primera un «¿Quién soy?», ganas el <b>cromo</b> de ese rey. 🎴',
      slides: [
        { t: 'Cinco pueblos, un territorio 🗺️', html: '<p>Mesopotamia fue habitada por varios pueblos, uno detrás de otro: <b>sumerios, acadios, babilonios, asirios y persas</b>.</p>', demo: { type: 'meso', zones: ['sumer', 'acad', 'asiria'], zoneNames: true, cities: ['uruk', 'ur', 'babilonia', 'ninive'] } },
        { t: '🏙️ Los sumerios', html: '<ul><li>Vivían en <b>ciudades-estado</b> (no eran un imperio).</li><li>Tenían <b>reyes y sacerdotes muy poderosos</b>, como <b>Gilgamesh de Uruk</b>.</li><li>Desarrollaron la escritura: el <b>cuneiforme</b>.</li></ul>', demo: { type: 'king', k: 'gilgamesh' },
          check: ['Los sumerios…', ['vivían en ciudades-estado', 'eran un gran imperio', 'vivían en la India'], 'Ciudades-estado, no un imperio.', 'Lee la primera línea.'] },
        { t: '⚔️ Los acadios', html: '<ul><li>Fueron el <b>primer imperio</b> de la humanidad.</li><li><b>Unificaron</b> Mesopotamia.</li><li>Su gran rey fue <b>Sargón</b>.</li></ul>', demo: { type: 'king', k: 'sargon' },
          check: ['¿Quién fue el primer imperio de la humanidad?', ['Los acadios', 'Los sumerios', 'Los persas'], 'Los acadios, con Sargón.', 'Lee la primera línea.'] },
        { t: '⚖️ Los babilonios', html: '<ul><li>Elaboraron el <b>primer código de leyes</b> de la historia.</li><li>Tuvieron un rey importante: <b>Hammurabi</b>.</li></ul>', demo: { type: 'king', k: 'hammurabi' },
          check: ['¿Qué hicieron los babilonios?', ['El primer código de leyes', 'El primer imperio', 'La escritura cuneiforme'], '¡Las leyes de Hammurabi!', 'Mira la balanza ⚖️.'] },
        { t: '🛡️ Los asirios', html: '<ul><li>Fueron un <b>imperio militar</b> muy poderoso.</li><li>Su gran rey fue <b>Asurbanipal</b>.</li></ul>', demo: { type: 'king', k: 'asurbanipal' },
          check: ['¿Cómo era el imperio asirio?', ['Militar y muy poderoso', 'Pequeño y pacífico', 'Sin rey'], 'Imperio militar muy poderoso.', 'Lee la primera línea.'] },
        { t: '👑 Los persas', html: '<ul><li>Crearon un imperio <b>inmenso</b>: desde la actual <b>Turquía</b> hasta la <b>India</b>.</li><li>Su gran rey fue <b>Ciro</b>.</li></ul>', demo: { type: 'persia' },
          check: ['¿Hasta dónde llegaba el Imperio persa?', ['Desde la actual Turquía hasta la India', 'Solo Mesopotamia', 'Hasta España'], '¡Inmenso!', 'Mira el mapa morado.'] },
        { t: 'Resumen para el examen 📝', html: `<table class="lg">${PK.map(p => `<tr><td>${PUE[p].e} <b>${cap(p)}</b><br><small>${G.KINGS[PUE[p].rey].n}</small></td><td>${PUE[p].d.join('<br>')}</td></tr>`).join('')}</table><div class="rule"><b>S</b>ara <b>A</b>lquila <b>B</b>arcos <b>A</b> <b>P</b>epe</div>` }
      ] },
    { id: 'h7', name: 'La pirámide social', desc: 'Quién tenía el poder en Mesopotamia', ico: '🔺', c: '--c0', gen: gen7,
      hello: 'En Mesopotamia no todos eran iguales. Vamos a subir y bajar por la pirámide social. 🔺',
      slides: [
        { t: 'Una sociedad dividida 👥', html: '<p>La sociedad mesopotámica estaba <b>dividida en grupos</b> muy bien diferenciados.</p><p>Una <b>pequeña parte privilegiada</b> tenía el control sobre las <b>tierras</b> y era mantenida por la <b>mayor parte de la población</b>, que no tenía privilegios.</p><div class="big-e">👑 ⬆️ pocos · muchos ⬇️ 🧑‍🌾🧑‍🌾🧑‍🌾</div>',
          check: ['¿Quién controlaba las tierras?', ['Una pequeña parte privilegiada', 'Los esclavos', 'Todos por igual'], 'Unos pocos privilegiados.', 'Lee la segunda frase.'] },
        { t: 'La pirámide social 🔺', html: '<p>Toca cada nivel:</p>', demo: { type: 'pyr' } },
        { t: 'Cómo contestarlo en el examen 📝', html: `<p>Dibuja la pirámide y explica cada nivel con estas palabras clave:</p><div class="nov kw">${IDEAS7.map(x => `<span>${x[1]}</span>`).join('')}</div><div class="model">${MODEL7}</div>` }
      ] },
    { id: 'h8', name: 'Mapa físico de África', desc: 'Mares, costas, relieve, desiertos, ríos y lagos', ico: '🌍', c: '--c5', gen: gen8,
      hello: '¡La primera pregunta del examen! Toca, explora y luego… ¡a encontrar cada cosa en el mapa! 🌍',
      slides: [
        { t: 'Mares, golfos y estrechos 🌊', html: '<p>El agua que rodea África:</p>', demo: { type: 'afexp', groups: ['agua'] } },
        { t: 'Islas, cabos y penínsulas 🏝️', html: '<p>La costa de África:</p>', demo: { type: 'afexp', groups: ['costa'] } },
        { t: 'Relieve: montañas y macizos ⛰️', html: '<p>Los triángulos marrones son montañas. La línea de trazos es el <b>Gran Valle del Rift</b>.</p>', demo: { type: 'afexp', groups: ['relieve'] } },
        { t: 'Desiertos 🏜️', html: '<p>El norte casi entero es el <b>Sáhara</b>. En el sur están el <b>Kalahari</b> y el <b>Namib</b>.</p>', demo: { type: 'afexp', groups: ['desierto'] } },
        { t: 'Ríos y lagos 〰️💧', html: '<p>Fíjate hacia dónde va cada río: el Nilo, ¡hacia el norte!</p>', demo: { type: 'afexp', groups: ['rio', 'lago'] } },
        { t: 'Trucos para recordar 🧠', html: '<div class="nov col"><span>🐍 El <b>Nilo</b> sube de sur a norte, como una serpiente, hasta Egipto.</span><span>🔁 El <b>Níger</b> hace una curva enorme antes de llegar al golfo de Guinea.</span><span>💪 El <b>Congo</b> es el más caudaloso: cruza la selva del centro.</span><span>🏔️ El <b>Kilimanjaro</b> es el techo de África y está cerca del lago Victoria.</span><span>🏜️ Sáhara arriba; Kalahari y Namib abajo (el Namib, pegado al mar).</span><span>🏝️ Madagascar, en el Índico, separada por el canal de Mozambique.</span></div>' }
      ] },
    { id: 'h9', name: 'Comentario de texto', desc: 'Leer, clasificar y relacionar textos de Mesopotamia', ico: '📜', c: '--c6', gen: gen9,
      hello: 'En el examen habrá un texto para comentar. Con estos pasos, ¡lo harás como una historiadora! 🔎',
      slides: [
        { t: 'Los pasos del comentario 🪜', html: `<ol class="steps4">${METHOD.map(s => `<li>${s}</li>`).join('')}</ol>` },
        { t: '¿Qué tipo de texto es? 🏷️', html: '<div class="nov col"><span>📜 <b>Jurídico</b>: leyes y castigos (por ejemplo, el Código de Hammurabi).</span><span>📖 <b>Literario</b>: un poema o una historia (por ejemplo, el Poema de Gilgamesh).</span><span>🏛️ <b>Histórico</b>: un rey cuenta lo que hizo (inscripciones de Sargón, Asurbanipal o Ciro).</span></div>',
          check: ['Una lista de leyes es un texto…', ['jurídico', 'literario', 'científico'], 'Leyes = jurídico.', 'Mira la primera tarjeta.'] },
        { t: 'Un ejemplo resuelto 🔎', html: `${perg(TXT[0])}<div class="model"><b>Tipo:</b> jurídico (leyes). <b>Autor:</b> Hammurabi, rey de Babilonia, hacia el 1750 a. C.<br><b>Idea principal:</b> los daños se castigan con un daño igual («ojo por ojo»), pero no igual para todos: si la víctima es un esclavo, el castigo es menor.<br><b>Relación con el tema:</b> es el primer código de leyes, de los babilonios, y muestra la pirámide social: los esclavos no tenían los mismos derechos.<br><b>Conclusión:</b> las leyes escritas servían para ordenar la sociedad, pero no todas las personas valían lo mismo.</div>` }
      ] },
    { id: 'h10', name: 'Simulacro del examen', desc: 'Las 7 partes del examen, en orden', ico: '📝', c: '--c4', gen: gen10, retoN: 7,
      hello: '¡Ensayo general! Aquí tienes el examen con sus 7 partes, en el mismo orden. Si lo superas, ¡estás lista! 💪',
      slides: [
        { t: 'Así será tu examen 📝', html: `<ol class="steps4">${PARTS.map(p => `<li>${p[0]}</li>`).join('')}</ol><p>En el Reto te tocan las <b>7 partes</b>, una detrás de otra. Necesitas 6 bien para la estrella.</p>` },
        { t: 'Consejos de examen 💡', html: '<div class="nov col"><span>👀 Lee cada pregunta dos veces y subraya lo que te piden.</span><span>🔑 Usa las palabras clave: aldeas, murallas, caudillo, ciudades-estado, código de leyes…</span><span>⏳ Antes de Cristo: el número más grande es el más antiguo.</span><span>🔺 En la pirámide, di qué poder tiene cada grupo.</span><span>🗺️ En el comentario de mapa: tipo, tema, leyenda y conclusión.</span></div>' }
      ] }
  ]
};
startMates();
})();
