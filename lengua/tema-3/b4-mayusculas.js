/* Lengua 1º ESO · Unidad 3 · Bloque 4: USO DE LAS MAYÚSCULAS (pág. 87).
   Mayúscula: primera palabra de un texto; después de punto; después de ? o ! que cierran la frase; primera palabra del
   título de una obra; nombres propios; siglas. Minúscula: días de la semana, meses y estaciones (y los idiomas). */
(function () {
const { pick, shuffle } = M;
const T3 = window.T3 = window.T3 || { blocks: {}, medals: [], test: {} };
const X = (t, au) => `<div>${t}${au ? `<small>${au}</small>` : ''}</div>`;

const R = {
  inicio: 'Es la primera palabra del texto.', punto: 'Va después de un punto.', preg: 'Va después de «?» o «!», que cierran la frase.',
  titulo: 'Es la primera palabra del título de una obra.', propio: 'Es un nombre propio.', sigla: 'Es una sigla: va entera en mayúsculas.',
  dias: 'Los días, los meses y las estaciones van con minúscula.', comun: 'Es un nombre común: va con minúscula.', coma: 'Después de una coma se sigue con minúscula.',
  idioma: 'Los idiomas van con minúscula.', ntitulo: 'En un título, solo la primera palabra va con mayúscula.'
};
/* [frase con {palabra}, may|min, regla, nivel, palabra como debe escribirse] */
const MM = [
  ['Este verano viajamos a {roma}.', 'may', 'propio', 1, 'Roma'], ['Mi perro se llama {toby}.', 'may', 'propio', 1, 'Toby'], ['Me encanta jugar con mi {perro}.', 'min', 'comun', 1, 'perro'],
  ['El río {ebro} pasa por Zaragoza.', 'may', 'propio', 1, 'Ebro'], ['Nos bañamos en el {río} del pueblo.', 'min', 'comun', 1, 'río'], ['Mi mejor amiga se llama {lucía}.', 'may', 'propio', 1, 'Lucía'],
  ['Vivo en {madrid}, cerca del Retiro.', 'may', 'propio', 1, 'Madrid'], ['Ayer vimos un {león} en el zoo.', 'min', 'comun', 1, 'león'], ['Fuimos al museo del {prado}.', 'may', 'propio', 1, 'Prado'],
  ['El {museo} estaba lleno de gente.', 'min', 'comun', 1, 'museo'], ['Los {pirineos} separan España de Francia.', 'may', 'propio', 1, 'Pirineos'], ['Mi {ciudad} favorita es Granada.', 'min', 'comun', 1, 'ciudad'],
  ['Mañana viene mi {abuela} a comer.', 'min', 'comun', 1, 'abuela'], ['Me compré una {camiseta} nueva.', 'min', 'comun', 1, 'camiseta'], ['Mi gata se llama {misi}.', 'may', 'propio', 1, 'Misi'], ['El {mar} estaba en calma.', 'min', 'comun', 1, 'mar'],
  ['Fuimos de excursión a {toledo}.', 'may', 'propio', 1, 'Toledo'], ['El {profesor} nos puso deberes.', 'min', 'comun', 1, 'profesor'],
  ['Nos vemos el próximo {lunes}.', 'min', 'dias', 2, 'lunes'], ['Mi cumpleaños es en {marzo}.', 'min', 'dias', 2, 'marzo'], ['En {primavera} florecen los almendros.', 'min', 'dias', 2, 'primavera'],
  ['El {sábado} hay partido.', 'min', 'dias', 2, 'sábado'], ['Las vacaciones empiezan en {julio}.', 'min', 'dias', 2, 'julio'], ['El {otoño} es mi estación favorita.', 'min', 'dias', 2, 'otoño'],
  ['Hoy es {martes}, 1 de diciembre.', 'min', 'dias', 2, 'martes'], ['Mi prima vive en {francia}.', 'may', 'propio', 2, 'Francia'], ['Mi prima habla {francés}.', 'min', 'idioma', 2, 'francés'],
  ['Sabe decir «hola» en {alemán}.', 'min', 'idioma', 2, 'alemán'],
  ['¿Estás ahí? {sí}, ya voy.', 'may', 'preg', 3, 'Sí'], ['¡Qué susto! {casi} me caigo.', 'may', 'preg', 3, 'Casi'], ['Hacía frío. {nos} pusimos el abrigo.', 'may', 'punto', 3, 'Nos'],
  ['Hacía frío, {así} que nos pusimos el abrigo.', 'min', 'coma', 3, 'así'], ['Fui a la tienda. {compré} pan y leche.', 'may', 'punto', 3, 'Compré'], ['Fui a la tienda y {compré} pan.', 'min', 'comun', 3, 'compré'],
  ['Hemos leído {la} vuelta al mundo en ochenta días.', 'may', 'titulo', 3, 'La'], ['Hemos leído La vuelta al mundo en ochenta {días}.', 'min', 'ntitulo', 3, 'días'],
  ['Mi película favorita es {lo} que el viento se llevó.', 'may', 'titulo', 3, 'Lo'], ['Trabaja en una {ong} que ayuda a los animales.', 'may', 'sigla', 3, 'ONG'], ['España forma parte de la {ue}.', 'may', 'sigla', 3, 'UE'],
  ['{mañana} tengo examen de Lengua.', 'may', 'inicio', 3, 'Mañana']
];
const show = (s, w) => s.replace(/\{(.+?)\}/, (_, x) => `<mark>${w || x}</mark>`);
/* textos en minúscula para tocar las que llevan mayúscula (cada palabra marcada aparece por primera vez donde va la mayúscula) */
const TX = [
  ['el sábado fuimos a sevilla con mi tía carmen. allí vimos la giralda y el río guadalquivir. ¡qué calor hacía! en julio siempre hace mucho calor.', ['el', 'sevilla', 'carmen', 'allí', 'giralda', 'guadalquivir', 'qué', 'en']],
  ['mi prima lucía vive en bilbao. trabaja en una ong y los martes practica inglés con una amiga. ¿sabes qué me regaló? un libro: la vuelta al mundo en ochenta días.', ['mi', 'lucía', 'bilbao', 'trabaja', 'ong', 'sabes', 'un', 'la']],
  ['en primavera visitamos el museo del prado, en madrid. vimos cuadros de goya y de velázquez. ¡me encantó! dentro de poco iremos a barcelona.', ['en', 'prado', 'madrid', 'vimos', 'goya', 'velázquez', 'me', 'dentro', 'barcelona']],
  ['la próxima semana llega a los cines la nueva película de lola viajera. sus aventuras empiezan en egipto y terminan en méxico. el estreno será el viernes.', ['la', 'lola', 'viajera', 'sus', 'egipto', 'méxico', 'el']],
  ['hola, me llamo laura. vivo en madrid con mi familia. mis comidas favoritas son la pizza y la tortilla. ¿cuáles son las tuyas? escríbeme pronto.', ['hola', 'laura', 'vivo', 'madrid', 'mis', 'cuáles', 'escríbeme']]
];
/* ¿cuál está bien escrita? [bien, mal1, mal2, explicación] */
const BIEN = [
  ['Nos vemos el lunes en Madrid.', 'Nos vemos el Lunes en Madrid.', 'Nos vemos el lunes en madrid.', 'Los días, con minúscula; las ciudades, con mayúscula.'],
  ['En primavera iremos a Toledo.', 'En Primavera iremos a Toledo.', 'en primavera iremos a toledo.', 'Las estaciones, con minúscula; Toledo, con mayúscula.'],
  ['¿Vienes? Te espero en la puerta.', '¿Vienes? te espero en la puerta.', '¿vienes? Te espero en la puerta.', 'Después de «?» que cierra la frase va mayúscula.'],
  ['Mi primo vive en Francia y habla francés.', 'Mi primo vive en Francia y habla Francés.', 'Mi primo vive en francia y habla francés.', 'Los países, con mayúscula; los idiomas, con minúscula.'],
  ['Trabaja en la ONU desde marzo.', 'Trabaja en la onu desde marzo.', 'Trabaja en la ONU desde Marzo.', 'Las siglas, enteras en mayúscula; los meses, con minúscula.'],
  ['¡Qué frío! Ponte el abrigo.', '¡qué frío! Ponte el abrigo.', '¡Qué frío! ponte el abrigo.', 'Al empezar y después de «!» que cierra la frase va mayúscula.'],
  ['Mi libro favorito es Platero y yo.', 'Mi libro favorito es Platero Y Yo.', 'Mi libro favorito es platero y yo.', 'En los títulos solo va con mayúscula la primera palabra (y los nombres propios).']
];

/* =====================================================================================
   Ejercicios
   ===================================================================================== */
const MN = ['🔠 Mayúscula', '🔡 minúscula'];
function exMayMin(lvl) {
  const [s, k, r, , w] = pick(MM.filter(x => x[3] <= lvl));
  return { skill: 'maymin-' + r, label: `¿Mayúscula o minúscula? (${R[r].replace(/\.$/, '').toLowerCase()})`, title: '🔠 ¿Mayúscula o minúscula?',
    steps: [{ type: 'choice', keep: true, cls: 'two', q: `<div class="chooseq" style="font-size:20px">${show(s)}</div>¿Cómo se escribe la palabra marcada?`, opts: MN, ans: k === 'may' ? 0 : 1, hints: ['¿Es un nombre propio? ¿Va después de punto, «?» o «!»? ¿Es un día, un mes o una estación?'], why: () => `${R[r]} Se escribe <b>${w}</b>.`, okMsg: `${R[r]} → <b>${w}</b>` }],
    sol: `${show(s, w)}<br>${R[r]}` };
}
function exMayTap() {
  const [t, tg] = pick(TX);
  return { skill: 'maytap', label: 'Corrige el texto: toca las mayúsculas', title: '🖍️ El corrector rojo',
    steps: [{ type: 'tapw', text: t, targets: tg, q: `Este texto está todo en minúscula. Toca las <b>${tg.length}</b> palabras que deberían ir con <b>mayúscula</b>.`, more: '¡Bien visto! Sigue buscando.', okMsg: '¡Texto corregido!',
      hints: ['Mira el principio, lo que va después de cada punto, «?» y «!», y los nombres propios. ¡Los días, los meses y los idiomas, no!'], why: w => /^(lunes|martes|miércoles|jueves|viernes|sábado|domingo|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|primavera|verano|otoño|invierno)/.test(w.toLowerCase()) ? `«${w}» va con minúscula: los días, los meses y las estaciones no llevan mayúscula.` : /^(inglés|francés|español|alemán)/.test(w.toLowerCase()) ? `«${w}» va con minúscula: los idiomas no llevan mayúscula.` : `«${w}» va con minúscula.` }],
    sol: `Con mayúscula: <b>${tg.join(', ')}</b>.` };
}
function exMayRegla() {
  const it = pick(MM.filter(x => x[1] === 'may')), [s, , r, , w] = it, rs = ['inicio', 'punto', 'preg', 'titulo', 'propio', 'sigla'], opts = [r, ...shuffle(rs.filter(x => x !== r)).slice(0, 2)];
  return { skill: 'mayregla', label: '¿Por qué lleva mayúscula?', title: '🤔 ¿Por qué lleva mayúscula?',
    steps: [{ type: 'choice', cls: 'long', q: `<div class="chooseq" style="font-size:20px">${show(s, w)}</div>`, opts: opts.map(x => R[x]), ans: 0, hints: ['Mira qué hay justo antes de la palabra y qué tipo de palabra es.'], why: () => `No: ${R[r].charAt(0).toLowerCase() + R[r].slice(1)}`, okMsg: R[r] }],
    sol: R[r] };
}
function exMayBien() {
  const [b, m1, m2, x] = pick(BIEN);
  return { skill: 'maybien', label: '¿Cuál está bien escrita? (mayúsculas)', title: '✍️ ¿Cuál está bien escrita?',
    steps: [{ type: 'choice', cls: 'long', q: 'Solo una está bien escrita:', opts: [b, m1, m2], ans: 0, hints: ['Revisa las mayúsculas de cada palabra, una a una.'], why: () => x, okMsg: x }], sol: `<b>${b}</b><br>${x}` };
}
const mix = (lvl, table) => { const ws = table.map(r => r[lvl - 1]), tot = ws.reduce((a, b) => a + b, 0); let x = Math.random() * tot; for (let i = 0; i < table.length; i++) { x -= ws[i]; if (x < 0) return table[i][3](lvl) } return table[0][3](lvl) };
const genMay = lvl => mix(lvl, [[40, 32, 26, exMayMin], [16, 22, 26, () => exMayTap()], [16, 18, 18, () => exMayRegla()], [28, 28, 30, () => exMayBien()]]);

/* =====================================================================================
   Sala de juegos: El corrector rojo
   ===================================================================================== */
const ARC_MAY = {
  id: 'corrector', name: 'El corrector rojo', ico: '🖍️', secs: 60, medals: [60, 110, 170],
  intro: 'Llegan frases con una palabra marcada. ¿Va con mayúscula o con minúscula? ¡Corrígelas antes de que caigan!',
  bins: { may: { label: 'MAYÚSCULA', ico: '🔠', c: '#d1406e', sub: 'Roma, Lucía, ONG…', help: 'nombres propios, después de punto, ? o !, títulos y siglas' }, min: { label: 'minúscula', ico: '🔡', c: '#2f6fd6', sub: 'lunes, marzo, perro…', help: 'nombres comunes, días, meses, estaciones e idiomas' } },
  levels: [
    { name: '¿Propio o común?', desc: 'Nombres propios y comunes', bins: ['may', 'min'], base: 6500, pass: 100, maxLv: 1 },
    { name: 'Días y meses', desc: 'Con días, meses, estaciones e idiomas', bins: ['may', 'min'], base: 7000, pass: 100, maxLv: 2 },
    { name: '¡Corrector total!', desc: 'Puntos, «?», «!», títulos y siglas', bins: ['may', 'min'], base: 7500, pass: 999, maxLv: 3 }
  ],
  items: MM.map(([s, k, r, lv]) => ({ t: show(s), k, lv, why: R[r] }))
};

T3.blocks.l4 = { id: 'l4', num: 4, name: 'Las mayúsculas', desc: 'Cuándo va mayúscula y cuándo no', ico: '🔠', c: '--c5', gen: genMay, arcade: ARC_MAY,
  hello: 'Las mayúsculas son fáciles… ¡si te sabes las reglas! Son pocas y aquí las vas a dominar. 🖍️',
  slides: [
    { t: '🔠 ¿Cuándo va mayúscula?', say: 'Se escriben con mayúscula: la primera palabra de un texto; la palabra que va después de un punto; la que va después de un signo de interrogación o exclamación que cierra la frase; la primera palabra del título de una obra; los nombres propios; y las siglas.',
      html: `<ol class="dsteps"><li>La <b>primera palabra</b> de un texto: <mark>O</mark>s dejo el río…</li><li>Después de <b>punto</b>: …y animales felices. <mark>T</mark>odo para vosotros.</li><li>Después de <b>«?» o «!»</b> que cierran la frase: ¿Estás ahí? <mark>S</mark>í.</li><li>La <b>primera palabra del título</b> de una obra: <mark>L</mark>o que el viento se llevó, <mark>R</mark>omancero gitano.</li><li>Los <b>nombres propios</b>: <mark>U</mark>ffizi, <mark>M</mark>ombasa, <mark>A</mark>nnapurna.</li><li>Las <b>siglas</b>: <mark>ONG</mark>, <mark>UE</mark>.</li></ol>`,
      try: () => exMayRegla() },
    { t: '🔡 Con minúscula', say: 'Se escriben con minúscula los días de la semana, los meses del año y las estaciones: martes, marzo, primavera. Y también los idiomas: inglés, francés.',
      html: `<p>Se escriben con <b>minúscula</b>:</p>
        <div class="exs">${X('📅 Los <b>días de la semana</b>: <mark>m</mark>artes, <mark>s</mark>ábado')}${X('🗓️ Los <b>meses</b>: <mark>m</mark>arzo, <mark>j</mark>ulio')}${X('🌸 Las <b>estaciones</b>: <mark>p</mark>rimavera, <mark>o</mark>toño')}${X('🗣️ Y también los <b>idiomas</b>: <mark>i</mark>nglés, <mark>f</mark>rancés (pero <b>F</b>rancia, con mayúscula)')}</div>
        <div class="warn"><span>👀</span><div>El error más típico: «el <s>L</s>unes», «en <s>M</s>arzo». ¡Siempre en minúscula!</div></div>`,
      try: () => exMayMin(2) },
    { t: '📚 Títulos y siglas', say: 'En los títulos de libros, películas o cuadros, solo va con mayúscula la primera palabra, y los nombres propios que haya. Las siglas se escriben enteras en mayúscula: ONG, UE, ONU.',
      html: `<div class="cols"><div><h4>📚 Títulos</h4>Solo la <b>primera palabra</b>:<br><mark>L</mark>a vuelta al mundo en ochenta días<br><small>(y los nombres propios: Platero y yo)</small></div><div><h4>🔤 Siglas</h4><b>Enteras</b> en mayúscula:<br><mark>ONG</mark>, <mark>UE</mark>, <mark>ONU</mark></div></div>`,
      try: () => exMayBien() },
    { t: '🖍️ ¡A corregir!', say: 'Ahora te toca a ti ser la profe: corrige el texto tocando las palabras que deberían ir con mayúscula.',
      html: '<p>Ahora tú eres la <b>profe</b> 👩‍🏫: este texto está todo en minúscula. ¡Corrígelo!</p>', try: () => exMayTap() },
    { t: '📋 Chuleta de mayúsculas', say: 'Repaso de las mayúsculas.',
      html: `<table class="stb"><tr><td>🔠 Mayúscula</td><td>Al empezar · después de punto · después de «?» o «!» que cierran · 1.ª palabra del título · nombres propios · siglas</td></tr><tr><td>🔡 minúscula</td><td>Días · meses · estaciones · idiomas · después de coma · nombres comunes</td></tr></table>` }
  ] };
T3.medals.push(['correctora', '🖍️', 'Correctora roja', 'Consigue la estrella de las mayúsculas', S => !!S.stars.l4]);
T3.test.l4 = { MM, TX, BIEN, gens: { exMayMin, exMayTap, exMayRegla, exMayBien },
  check: err => { TX.forEach(([t, tg]) => { const T = LG.tokens(t), G = LG.groups(T, tg); if (G.some(g => !g)) err('l4 texto sin palabra ' + t.slice(0, 30)); const firsts = G.map(g => g && g[0]); const n = T.map(x => x.n); tg.forEach((w, i) => { const pos = firsts[i]; if (pos == null) return; const prev = pos === 0 ? '.' : T[pos - 1].w.slice(-1); const isStart = pos === 0 || /[.?!:]/.test(prev); if (!isStart && w === w.toLowerCase() && ['el', 'la', 'en', 'mi', 'un', 'me', 'y', 'mis', 'sus', 'allí', 'qué', 'sabes', 'trabaja', 'vimos', 'dentro', 'hola', 'escríbeme', 'vivo', 'cuáles'].includes(w)) err('l4 «' + w + '» no está al principio ni tras punto: ' + t.slice(0, 40)) }) }); MM.forEach(m => { if (!/\{.+\}/.test(m[0])) err('l4 sin palabra marcada ' + m[0]) }) } };
})();
