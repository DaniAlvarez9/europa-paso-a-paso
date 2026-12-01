/* Lengua 1º ESO · Unidad 3 · Bloque 5 (extra): GRADOS DEL ADJETIVO (Léxico, pág. 88) y LENGUAS DE ESPAÑA
   (Diversidad lingüística, pág. 89). Mapa de comunidades: ../mapa-espana.js. */
(function () {
const { pick, shuffle } = M;
const T3 = window.T3 = window.T3 || { blocks: {}, medals: [], test: {} };
const X = (t, au) => `<div>${t}${au ? `<small>${au}</small>` : ''}</div>`;

/* =====================================================================================
   Grados del adjetivo
   ===================================================================================== */
/* [frase, ¿bien?, corrección, explicación] */
const ADJ = [
  ['Soy más mejor que tú jugando al fútbol.', 0, 'Soy mejor que tú jugando al fútbol.', '«Mejor» ya significa «más bueno»: no lleva «más».'],
  ['Mi hermano es más mayor que yo.', 0, 'Mi hermano es mayor que yo.', '«Mayor» ya significa «más grande»: no lleva «más».'],
  ['Mi hermano es mayor que yo.', 1, '', '«Mayor» ya es comparativo: está bien.'],
  ['Tu padre es tan mayor como el mío.', 1, '', 'Es la excepción: «tan mayor como» se puede usar hablando de la edad.'],
  ['Mi bisabuela ya es muy mayor.', 1, '', 'Hablando de la edad, «muy mayor» sí se puede decir.'],
  ['Esta pizza es muy óptima.', 0, 'Esta pizza es óptima.', '«Óptimo» ya es el grado máximo: no admite «muy».'],
  ['Hizo un tiempo pésimo.', 1, '', '«Pésimo» ya es el grado máximo y va sin «muy»: está bien.'],
  ['Hizo un tiempo muy pésimo.', 0, 'Hizo un tiempo pésimo.', '«Pésimo» ya es el grado máximo: no admite «muy».'],
  ['Esa es la razón más principal.', 0, 'Esa es la razón principal.', '«Principal» no admite «más» ni «muy».'],
  ['Mi nota es menor que la tuya.', 1, '', '«Menor» ya es comparativo: está bien.'],
  ['Mi nota es más menor que la tuya.', 0, 'Mi nota es menor que la tuya.', '«Menor» ya significa «más pequeño»: no lleva «más».'],
  ['Su nivel es más superior que el mío.', 0, 'Su nivel es superior al mío.', '«Superior» ya es comparativo: no lleva «más».'],
  ['Su amistad es eterna.', 1, '', '«Eterno» ya es el grado máximo y va solo: está bien.'],
  ['Su amistad es muy eterna.', 0, 'Su amistad es eterna.', '«Eterno» no admite «muy».'],
  ['Fue el momento más culminante del partido.', 0, 'Fue el momento culminante del partido.', '«Culminante» ya es el punto máximo: no lleva «más».'],
  ['El universo es infinito.', 1, '', '«Infinito» ya es el grado máximo: está bien.'],
  ['El universo es muy infinito.', 0, 'El universo es infinito.', '«Infinito» no admite «muy».'],
  ['Esta tarta está peor que la de ayer.', 1, '', '«Peor» ya es comparativo: está bien.'],
  ['Esta tarta está más peor que la de ayer.', 0, 'Esta tarta está peor que la de ayer.', '«Peor» ya significa «más malo»: no lleva «más».'],
  ['Mi casa es más mayor que la tuya.', 0, 'Mi casa es más grande que la tuya.', '«Mayor» ya es «más grande»: o «mayor» o «más grande», pero no «más mayor».']
];

/* =====================================================================================
   Lenguas de España
   ===================================================================================== */
const LG_ = { gal: { n: 'Gallego', ico: '🌊', c: '#2f6fd6' }, cat: { n: 'Catalán / valenciano', ico: '🌻', c: '#e07a10' }, vas: { n: 'Vasco (euskera)', ico: '⛰️', c: '#3c9a3c' }, cas: { n: 'Solo castellano', ico: '🏰', c: '#7a52c7' } };
/* comunidades con lengua cooficial (además del castellano) */
const COOF = { '12': ['gal', 'gallego'], '16': ['vas', 'vasco'], '15': ['vas', 'vasco (en una parte de Navarra)'], '09': ['cat', 'catalán'], '04': ['cat', 'catalán'], '10': ['cat', 'valenciano'] };
const langOf = id => COOF[id] ? `${COOF[id][1]} y castellano` : 'solo castellano';
const ASK = { gal: ['gallego', ['12']], cat: ['catalán', ['09', '04']], val: ['valenciano', ['10']], vas: ['vasco', ['16', '15']] };
const SALUDO = [['Bos días', 'gal'], ['Grazas', 'gal'], ['Adeus', 'gal'], ['Boa noite', 'gal'], ['Bon dia', 'cat'], ['Gràcies', 'cat'], ['Adéu', 'cat'], ['Bona nit', 'cat'],
  ['Egun on', 'vas'], ['Eskerrik asko', 'vas'], ['Agur', 'vas'], ['Gabon', 'vas'], ['Buenos días', 'cas'], ['Gracias', 'cas'], ['Adiós', 'cas'], ['Buenas noches', 'cas']];
const SAL_N = { gal: 'gallego', cat: 'catalán (o valenciano)', vas: 'vasco', cas: 'castellano' };
/* verdadero o falso */
const LVF = [
  ['El castellano es la lengua oficial de todo el Estado.', 1, 'Lo dice el artículo 3 de la Constitución.'],
  ['Todos los españoles tienen el deber de conocer el castellano y el derecho a usarlo.', 1, 'Lo dice el artículo 3 de la Constitución.'],
  ['Las demás lenguas españolas son oficiales en sus comunidades autónomas.', 1, 'Según sus Estatutos (artículo 3 de la Constitución).'],
  ['El vasco procede del latín, como las demás lenguas de España.', 0, 'El vasco <b>no</b> procede del latín: ya se hablaba antes de que llegaran los romanos.'],
  ['El gallego se desarrolló junto al portugués.', 1, 'Formaban una zona lingüística común, aunque luego evolucionaron por separado.'],
  ['En la Comunidad Valenciana, el catalán recibe el nombre de valenciano.', 1, ''],
  ['El catalán se extendió por el este de la Península gracias a la Corona de Aragón.', 1, 'En la Edad Media.'],
  ['El castellano lo hablan casi 600 millones de personas en el mundo.', 1, ''],
  ['El euskera batúa es el vasco común que se usa para escribir y en los colegios.', 1, 'Lo acordó la Academia de la Lengua Vasca.'],
  ['En Galicia se habla catalán y castellano.', 0, 'En Galicia se habla <b>gallego</b> y castellano.'],
  ['Las ikastolas son las escuelas donde se enseña en vasco.', 1, ''],
  ['En España, solo se habla castellano.', 0, 'En España conviven varias lenguas: unos 17 millones de personas viven con dos lenguas.'],
  ['El castellano se habla también en Guinea Ecuatorial.', 1, 'Es lengua oficial allí.']
];

/* paso nuevo: tocar en el mapa. st = {q, ok:[ids], why(id)} */
M.addType('mapa', (w, st, api) => {
  const Mp = window.MAPA_ES;
  w.innerHTML = `<div class="q">${st.q}</div><svg class="mapa" viewBox="0 0 ${Mp.W} ${Mp.H}"><rect class="caja" x="${Mp.box[0]}" y="${Mp.box[1]}" width="${Mp.box[2]}" height="${Mp.box[3]}" rx="8"/>${Mp.r.map(r => `<path class="cc" data-id="${r.id}" d="${r.d}"><title>${r.n}</title></path>`).join('')}</svg><div class="mapn"></div>`;
  const nm = w.querySelector('.mapn');
  api.setHint(k => { if (k === 0) return st.hint || 'Recuerda: gallego en el noroeste, vasco en el norte, catalán en el noreste y en las islas Baleares, valenciano en el este.'; st.ok.forEach(id => w.querySelector(`.cc[data-id="${id}"]`).classList.add('hint')); return 'Mira la que parpadea.' });
  w.querySelectorAll('.cc').forEach(p => p.onclick = () => {
    const id = p.dataset.id, r = Mp.r.find(x => x.id === id);
    if (st.ok.includes(id)) { w.querySelectorAll('.cc').forEach(x => x.onclick = null); st.ok.forEach(o => w.querySelector(`.cc[data-id="${o}"]`).classList.add('ok')); nm.innerHTML = `✅ <b>${r.n}</b>: ${langOf(id)}.`; api.right(st.okMsg); api.next() }
    else { p.classList.add('no'); setTimeout(() => p.classList.remove('no'), 700); nm.innerHTML = `<b>${r.n}</b>: ${langOf(id)}.`; api.wrong(st.why ? st.why(id) : `Esa es <b>${r.n}</b>: allí se habla ${langOf(id)}.`) }
  });
});

/* =====================================================================================
   Ejercicios
   ===================================================================================== */
function exAdj() {
  const [s, ok, fix, x] = pick(ADJ);
  const steps = [{ type: 'choice', keep: true, cls: 'two', q: `<div class="chooseq" style="font-size:20px">${s}</div>¿Se dice así?`, opts: ['✅ Se dice', '❌ No se dice'], ans: ok ? 0 : 1, hints: ['Mayor, menor, mejor, peor, superior e inferior ya son comparativos. Óptimo, pésimo, principal, eterno o infinito ya son el máximo.'], why: () => x, okMsg: ok ? x : '' }];
  if (!ok) { const others = shuffle(ADJ.filter(a => !a[1] && a[0] !== s)).slice(0, 1).map(a => a[0]); steps.push({ type: 'choice', cls: 'long', q: '¿Cómo se dice bien?', opts: [fix, s, ...others.filter(o => o !== fix)], ans: 0, why: () => `Se dice: <b>${fix}</b>`, okMsg: x }) }
  return { skill: 'adj', label: 'Grados del adjetivo (más mayor, muy óptimo…)', title: '🔝 ¿Se dice o no se dice?', steps, sol: ok ? `Se dice. ${x}` : `No se dice. Correcto: <b>${fix}</b>. ${x}` };
}
function exMapaToca() {
  const k = pick(Object.keys(ASK)), [n, ids] = ASK[k];
  return { skill: 'mapa-' + k, label: `Mapa: dónde se habla ${n}`, title: '🗺️ ¿Dónde se habla?',
    steps: [{ type: 'mapa', q: `Toca ${ids.length > 1 ? 'una comunidad' : 'la comunidad'} donde se habla <b>${n}</b>:`, ok: ids, okMsg: ids.length > 1 ? `El ${n} se habla en ${ids.map(i => MAPA_ES.r.find(r => r.id === i).n).join(' y en ')}.` : '' }],
    sol: `${n}: ${ids.map(i => MAPA_ES.r.find(r => r.id === i).n).join(', ')}` };
}
function exMapaQue() {
  const ids = ['12', '16', '09', '04', '10', '15', '01', '13', '07', '11', '14'], id = pick(ids), r = MAPA_ES.r.find(x => x.id === id), ans = COOF[id] ? COOF[id][0] : 'cas', ks = Object.keys(LG_);
  const svg = `<svg class="mapa mini" viewBox="0 0 ${MAPA_ES.W} ${MAPA_ES.H}">${MAPA_ES.r.map(x => `<path class="cc${x.id === id ? ' sel' : ''}" d="${x.d}"/>`).join('')}</svg>`;
  return { skill: 'mapa-que', label: 'Mapa: qué lengua se habla en cada comunidad', title: '🗺️ ¿Qué lengua se habla aquí?',
    steps: [{ type: 'choice', keep: true, cls: 'long', q: `${svg}<div class="q">En <b>${r.n}</b> (en rojo), ¿qué lengua es oficial además del castellano?</div>`, opts: ks.map(k => `${LG_[k].ico} ${LG_[k].n}`), ans: ks.indexOf(ans), hints: ['Seis comunidades son bilingües: Galicia, País Vasco, parte de Navarra, Cataluña, Baleares y Comunidad Valenciana.'], why: () => `En ${r.n} se habla ${langOf(id)}.`, okMsg: `En ${r.n}: ${langOf(id)}.` }],
    sol: `${r.n}: ${langOf(id)}` };
}
function exLatin() {
  return { skill: 'latin', label: 'La lengua que no viene del latín', title: '📜 ¿Cuál NO procede del latín?',
    steps: [{ type: 'choice', q: 'Todas estas lenguas de España vienen del latín… menos una. ¿Cuál?', opts: ['⛰️ El vasco', '🏰 El castellano', '🌊 El gallego', '🌻 El catalán'], ans: 0, hints: ['Es una lengua que ya se hablaba antes de que llegaran los romanos.'], why: i => `El ${['vasco', 'castellano', 'gallego', 'catalán'][i]} sí viene del latín.`, okMsg: 'El vasco ya se hablaba <b>antes de que llegaran los romanos</b>: no viene del latín.' }],
    sol: 'El vasco' };
}
function exLenguaVF() {
  const [t, v, x] = pick(LVF);
  return { skill: 'lenguas-vf', label: 'Lenguas de España: verdadero o falso', title: '🇪🇸 ¿Verdadero o falso?',
    steps: [{ type: 'choice', keep: true, cls: 'two', q: `<div class="chooseq" style="font-size:18px">${t}</div>`, opts: ['✅ Verdadero', '❌ Falso'], ans: v ? 0 : 1, hints: ['Piensa en el artículo 3 de la Constitución y en de dónde viene cada lengua.'], why: () => v ? `Es verdad. ${x}` : `Es falso: ${x}`, okMsg: x }], sol: v ? `Verdadero. ${x}` : `Falso: ${x}` };
}
function exSaludo() {
  const [w, k] = pick(SALUDO), ks = ['gal', 'cat', 'vas', 'cas'];
  return { skill: 'saludo', label: 'Curiosidad: ¿en qué lengua está?', title: '👋 ¿En qué lengua está?',
    steps: [{ type: 'choice', keep: true, cls: 'long', q: `<div class="chooseq">«${w}»</div>`, opts: ks.map(x => `${LG_[x].ico} ${SAL_N[x].charAt(0).toUpperCase() + SAL_N[x].slice(1)}`), ans: ks.indexOf(k), hints: ['El gallego se parece al portugués; el catalán, al francés; y el vasco no se parece a ninguna, porque no viene del latín.'], why: () => `«${w}» es ${SAL_N[k]}.`, okMsg: `«${w}» es ${SAL_N[k]}.` }], sol: `${SAL_N[k]}` };
}
const mix = (lvl, table) => { const ws = table.map(r => r[lvl - 1]), tot = ws.reduce((a, b) => a + b, 0); let x = Math.random() * tot; for (let i = 0; i < table.length; i++) { x -= ws[i]; if (x < 0) return table[i][3](lvl) } return table[0][3](lvl) };
const genExtra = lvl => mix(lvl, [[30, 30, 30, () => exAdj()], [16, 14, 12, () => exMapaToca()], [12, 12, 12, () => exMapaQue()], [8, 8, 8, () => exLatin()], [20, 22, 24, () => exLenguaVF()], [8, 8, 8, () => exSaludo()]]);

/* demo: mapa de las lenguas */
M.addDemo('mapa', host => {
  const Mp = window.MAPA_ES, col = id => COOF[id] ? LG_[COOF[id][0]].c : '#e9e2d4';
  host.innerHTML = `<svg class="mapa" viewBox="0 0 ${Mp.W} ${Mp.H}"><rect class="caja" x="${Mp.box[0]}" y="${Mp.box[1]}" width="${Mp.box[2]}" height="${Mp.box[3]}" rx="8"/>${Mp.r.map(r => `<path class="cc" data-id="${r.id}" d="${r.d}" style="fill:${col(r.id)}"><title>${r.n}</title></path>`).join('')}</svg>
    <div class="leyenda">${['gal', 'vas', 'cat'].map(k => `<span><i style="background:${LG_[k].c}"></i>${LG_[k].n}</span>`).join('')}<span><i style="background:#e9e2d4"></i>Solo castellano</span></div><div class="tinfo">👆 Toca una comunidad para ver qué lenguas se hablan.</div>`;
  host.querySelectorAll('.cc').forEach(p => p.onclick = () => { const r = Mp.r.find(x => x.id === p.dataset.id); host.querySelectorAll('.cc').forEach(x => x.classList.toggle('sel2', x === p)); host.querySelector('.tinfo').innerHTML = `<b>${r.n}</b>: ${langOf(r.id)}.`; M.ui.tone(true) });
});

/* =====================================================================================
   Sala de juegos: ¡Se dice o no se dice!
   ===================================================================================== */
const COMS = [['Galicia', 'gal'], ['País Vasco', 'vas'], ['Navarra (una parte)', 'vas'], ['Cataluña', 'cat'], ['Islas Baleares', 'cat'], ['Comunidad Valenciana', 'cat'], ['Andalucía', 'cas'], ['Madrid', 'cas'], ['Castilla y León', 'cas'], ['Castilla-La Mancha', 'cas'], ['Extremadura', 'cas'], ['Murcia', 'cas'], ['Cantabria', 'cas'], ['La Rioja', 'cas'], ['Canarias', 'cas']];
const CIUD = [['A Coruña', 'gal', 'Galicia'], ['Vigo', 'gal', 'Galicia'], ['Lugo', 'gal', 'Galicia'], ['Bilbao', 'vas', 'País Vasco'], ['San Sebastián', 'vas', 'País Vasco'], ['Vitoria', 'vas', 'País Vasco'], ['Barcelona', 'cat', 'Cataluña'], ['Girona', 'cat', 'Cataluña'], ['Palma', 'cat', 'Islas Baleares'], ['Valencia', 'cat', 'Comunidad Valenciana'], ['Castellón', 'cat', 'Comunidad Valenciana'], ['Sevilla', 'cas', 'Andalucía'], ['Toledo', 'cas', 'Castilla-La Mancha'], ['Salamanca', 'cas', 'Castilla y León']];
const ARC_EXT = {
  id: 'sedice', name: '¡Se dice o no se dice!', ico: '🎤', secs: 60, medals: [60, 110, 170],
  intro: '¿Está bien dicho? ¿Qué lengua se habla ahí? ¡Responde antes de que caiga la frase!',
  bins: {
    si: { label: 'Se dice', ico: '✅', c: '#2fa866', sub: 'está bien', help: 'está bien dicho' }, no: { label: 'No se dice', ico: '❌', c: '#e0484d', sub: 'más mayor, muy óptimo…', help: 'tiene un error (más mayor, muy óptimo…)' },
    gal: { label: 'Gallego', ico: '🌊', c: '#2f6fd6', sub: 'Galicia', help: 'Galicia' }, cat: { label: 'Catalán / valenciano', ico: '🌻', c: '#e07a10', sub: 'Cataluña, Baleares, Valencia', help: 'Cataluña, Baleares y Comunidad Valenciana' },
    vas: { label: 'Vasco', ico: '⛰️', c: '#3c9a3c', sub: 'País Vasco, Navarra', help: 'País Vasco y una parte de Navarra' }, cas: { label: 'Castellano', ico: '🏰', c: '#7a52c7', sub: 'solo castellano', help: 'solo castellano (o palabras en castellano)' }
  },
  levels: [
    { name: '¿Se dice o no?', desc: 'Más mayor, muy óptimo, más peor…', bins: ['si', 'no'], base: 7000, pass: 100, maxLv: 1 },
    { name: 'Lenguas de España', desc: 'Comunidades, ciudades y saludos', bins: ['gal', 'cat', 'vas', 'cas'], base: 7000, pass: 100, maxLv: 2 },
    { name: '¡Viaje exprés!', desc: 'Lo mismo, pero a toda velocidad', bins: ['gal', 'cat', 'vas', 'cas'], base: 5200, pass: 999, maxLv: 2 }
  ],
  items: [
    ...ADJ.map(([s, ok, , x]) => ({ t: s, k: ok ? 'si' : 'no', lv: 1, why: x })),
    ...COMS.map(([c, k]) => ({ t: c, k, lv: 1, why: k === 'cas' ? `En ${c} solo es oficial el castellano.` : `En ${c} se habla ${k === 'gal' ? 'gallego' : k === 'vas' ? 'vasco' : c === 'Comunidad Valenciana' ? 'valenciano' : 'catalán'} y castellano.` })),
    ...CIUD.map(([c, k, cc]) => ({ t: `📍 ${c}`, k, lv: 1, why: k === 'cas' ? `${c} está en ${cc}: allí solo es oficial el castellano.` : `${c} está en ${cc}: allí se habla ${k === 'gal' ? 'gallego' : k === 'vas' ? 'vasco' : cc === 'Comunidad Valenciana' ? 'valenciano' : 'catalán'} y castellano.` })),
    ...SALUDO.map(([w, k]) => ({ t: `«${w}»`, k, lv: 2, why: `«${w}» es ${SAL_N[k]}.` }))
  ]
};

T3.blocks.l5 = { id: 'l5', num: 5, name: 'Extra: adjetivos y lenguas', desc: 'Grados del adjetivo y lenguas de España', ico: '🇪🇸', c: '--c2', gen: genExtra, arcade: ARC_EXT,
  hello: 'Dos cosas cortas que también entran: <b>cómo no equivocarte con los adjetivos</b> («más mayor» ❌) y <b>las lenguas de España</b>, con un mapa para tocar. 🗺️',
  slides: [
    { t: '🔝 Mayor, menor, mejor, peor', say: 'Los adjetivos mayor, menor, mejor, peor, inferior y superior son comparativos. Mayor significa más grande, así que decir más mayor es incorrecto. La excepción es tan mayor como, hablando de la edad, y muy mayor, también hablando de la edad.',
      html: `<p><b>Mayor, menor, mejor, peor, inferior y superior</b> ya son <b>comparativos</b>: llevan el «más» dentro.</p>
        <table class="stb"><tr><td>mayor</td><td>= más grande</td></tr><tr><td>menor</td><td>= más pequeño</td></tr><tr><td>mejor</td><td>= más bueno</td></tr><tr><td>peor</td><td>= más malo</td></tr></table>
        <div class="cols"><div><h4>❌ No se dice</h4>más mayor<br>más mejor<br>más peor</div><div><h4>✅ Sí se dice</h4>mayor que yo<br>mejor que tú<br>peor que ayer</div></div>
        <div class="tip"><span>👵</span><div>Excepción, <b>hablando de la edad</b>: «tu padre es <b>tan mayor como</b> el mío» y «mi abuela es <b>muy mayor</b>».</div></div>`,
      try: () => exAdj() },
    { t: '🚫 Los que ya son el máximo', say: 'Tampoco admiten más ni muy los adjetivos que ya expresan el grado máximo: óptimo, pésimo, principal, eterno, culminante, infinito.',
      html: `<p>Algunos adjetivos ya expresan el <b>grado máximo</b> y no admiten «más» ni «muy»:</p>
        <div class="exs">${X('<mark>óptimo</mark> (el mejor posible) — ❌ muy óptimo')}${X('<mark>pésimo</mark> (el peor posible) — ❌ muy pésimo')}${X('<mark>principal</mark>, <mark>eterno</mark>, <mark>culminante</mark>, <mark>infinito</mark> — ❌ más principal, muy eterno')}</div>`,
      check: ['¿Cuál está bien dicha?', ['El tiempo fue pésimo.', 'El tiempo fue muy pésimo.', 'El tiempo fue más pésimo.'], '«Pésimo» ya es el máximo: va solo.', '¿Cuál no lleva «más» ni «muy»?'] },
    { t: '🇪🇸 Las lenguas de España', say: 'Una lengua es el sistema que usa una comunidad para comunicarse. En España conviven varias lenguas: unos diecisiete millones de personas viven con dos. Seis comunidades son bilingües: Galicia, el País Vasco y parte de Navarra, Cataluña y Baleares, y la Comunidad Valenciana.',
      html: `<p>Una <b>lengua</b> es el sistema o código que usa una comunidad para comunicarse.</p><p>En España <b>conviven varias lenguas</b>: el 40 % de los españoles (unos 17 millones) vive con dos. Son bilingües:</p><p style="font-size:15px">Toca el mapa 👇</p>`, demo: { type: 'mapa' } },
    { t: '📜 La Constitución (artículo 3)', say: 'El artículo tres de la Constitución dice: uno, el castellano es la lengua oficial del Estado y todos tienen el deber de conocerla y el derecho a usarla. Dos, las demás lenguas españolas son también oficiales en sus comunidades autónomas. Tres, la riqueza de las distintas modalidades lingüísticas es un patrimonio cultural que hay que respetar y proteger.',
      html: `<ol class="dsteps"><li>El <b>castellano</b> es la lengua <b>oficial del Estado</b>. Todos tenemos el <b>deber</b> de conocerla y el <b>derecho</b> a usarla.</li><li>Las <b>demás lenguas</b> españolas son también <b>oficiales en sus comunidades</b>, según sus Estatutos.</li><li>Esa <b>riqueza</b> de lenguas es un <b>patrimonio cultural</b> que hay que respetar y proteger.</li></ol>`,
      check: ['Según la Constitución, el castellano…', ['es la lengua oficial de todo el Estado', 'es la única lengua que se habla en España', 'solo es oficial en Castilla'], '¡Eso es! Y las demás son oficiales en sus comunidades.', 'Lee el punto 1.'] },
    { t: '🌳 ¿De dónde viene cada lengua?', say: 'El castellano, el gallego y el catalán proceden del latín. El vasco no: ya se hablaba antes de que llegaran los romanos.',
      html: `<table class="stb"><tr><td>🏰 Castellano</td><td>Del <b>latín</b>. Oficial en todo el Estado y en la América hispanohablante. ¡Casi <b>600 millones</b> de hablantes!</td></tr><tr><td>🌊 Gallego</td><td>Del <b>latín</b>. Nació junto al <b>portugués</b>, aunque luego se separaron.</td></tr><tr><td>🌻 Catalán y valenciano</td><td>Del <b>latín</b>. Se extendió con la <b>Corona de Aragón</b>. En Valencia se llama <b>valenciano</b>.</td></tr><tr><td>⛰️ Vasco</td><td><b>No viene del latín</b>: se hablaba <b>antes de los romanos</b>. El vasco común es el <b>euskera batúa</b>, el de las <b>ikastolas</b> (escuelas).</td></tr></table>`,
      try: () => exLatin() },
    { t: '👋 Saluda en cada lengua', say: 'Una curiosidad: así se dice buenos días en cada lengua. Gallego: bos días. Catalán: bon dia. Vasco: egun on.',
      html: `<table class="stb"><tr><td>🏰 Castellano</td><td>Buenos días · Gracias · Adiós</td></tr><tr><td>🌊 Gallego</td><td>Bos días · Grazas · Adeus</td></tr><tr><td>🌻 Catalán / valenciano</td><td>Bon dia · Gràcies · Adéu</td></tr><tr><td>⛰️ Vasco</td><td>Egun on · Eskerrik asko · Agur</td></tr></table>
        <div class="tip"><span>💡</span><div>¿Ves que el vasco no se parece a las demás? ¡Es porque <b>no viene del latín</b>!</div></div>`,
      try: () => exSaludo() },
    { t: '📋 Chuleta del extra', say: 'Repaso.',
      html: `<table class="stb"><tr><td>🔝 Adjetivos</td><td>Mayor, menor, mejor, peor, superior, inferior: <b>sin «más»</b>. Óptimo, pésimo, principal, eterno, infinito: <b>sin «más» ni «muy»</b>. Excepción: <b>tan mayor como</b> / <b>muy mayor</b> (edad).</td></tr><tr><td>🇪🇸 Lenguas</td><td>Castellano en todo el Estado + gallego (Galicia), vasco (País Vasco y parte de Navarra), catalán (Cataluña y Baleares) y valenciano (C. Valenciana). Todas del latín <b>menos el vasco</b>.</td></tr></table>` }
  ] };
T3.medals.push(['viajera', '🗺️', 'Viajera por España', 'Consigue la estrella del extra', S => !!S.stars.l5]);
T3.test.l5 = { ADJ, LVF, SALUDO, gens: { exAdj, exMapaToca, exMapaQue, exLatin, exLenguaVF, exSaludo }, check: err => { if (!window.MAPA_ES || MAPA_ES.r.length < 19) err('l5 sin mapa'); Object.values(ASK).forEach(([n, ids]) => ids.forEach(i => { if (!MAPA_ES.r.find(r => r.id === i)) err('l5 id ' + i) })) } };
})();
