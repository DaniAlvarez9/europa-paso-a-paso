/* Lengua Castellana y Literatura 1º ESO · Unidad 3 «La lengua y los hablantes (III)».
   Fuente: libro de Laura (PDF en LAURA/Lengua - Tema 3) y su cuaderno (fotos del 1 de diciembre).
   Bloques del tema (en el orden del libro): 1 El texto y los conectores · 2 El nombre · 3 Los recursos literarios ·
   4 Las mayúsculas · 5 Extra (grados del adjetivo y lenguas de España).
   Cada bloque vive en su archivo (b1-texto.js … b5-extra.js) y se registra en window.T3; este archivo monta el tema,
   la gamificación común (puntos, rangos, racha, medallas) y la sala de juegos. */
(function () {
const L = window.LG, T3 = window.T3 = window.T3 || { blocks: {}, medals: [], test: {} };
const ORDER = ['l1', 'l2', 'l3', 'l4', 'l5'], BLOCKS = ORDER.map(id => T3.blocks[id]).filter(Boolean);

/* =====================================================================================
   Gamificación del tema
   ===================================================================================== */
const G = L.game({
  goal: 10,
  ranks: [[0, '✏️', 'Aprendiz de letras'], [100, '📒', 'Lectora'], [300, '🖋️', 'Escritora'], [600, '🔍', 'Detective de palabras'], [1000, '🎭', 'Poeta'], [1600, '📜', 'Académica'], [2500, '👑', 'Maestra de la lengua']],
  medals: [
    ['primer', '🎉', 'Primera palabra', 'Haz tu primer ejercicio'],
    ['meta', '🎯', 'Meta cumplida', 'Llega a la meta de un día'],
    ['racha3', '🔥', 'Racha de 3', 'Estudia 3 días seguidos'],
    ['racha5', '🔥', 'Racha de 5', 'Estudia 5 días seguidos'],
    ['racha7', '🌋', 'Semana de fuego', 'Estudia 7 días seguidos'],
    ['arcade', '🕹️', 'Jugona', 'Juega tu primera partida'],
    ['record', '🏆', 'Récord batido', 'Supera tu propio récord'],
    ['combo10', '⚡', 'Combo x10', '10 aciertos seguidos en un juego'],
    ['oro', '🥇', 'Medalla de oro', 'Consigue el oro en un nivel'],
    ['diez', '💯', 'Diez seguidos', '10 ejercicios seguidos sin fallos'],
    ...T3.medals,
    ['cien', '💪', 'Cien', '100 ejercicios en total', S => Object.values(S.done || {}).reduce((a, c) => a + c, 0) >= 100],
    ['tema', '👑', 'Tema completo', 'Supera el Desafío final', S => !!S.stars.final]
  ]
});


/* =====================================================================================
   Zona Bonus: jefes con los fallos de su cuaderno (1 de diciembre)
   ===================================================================================== */
const g = id => (T3.test[id] || {}).gens || {};
const B3 = g('l3'), B2 = g('l2');
const BOSSES = [
  { id: 'len-metamorfo', name: 'Metamorfo', sub: 'metáfora, personificación e hipérbole (la gran trampa)', mon: { c: '#d1406e', shape: 'blob', eyes: 2, top: 'horns', sym: '🎭' },
    intro: '¡Soy Metamorfo! Convierto unas cosas en otras… ¿Sabrás si es metáfora, personificación o hipérbole?',
    taunts: ['Metáfora: una cosa ES otra que se le parece. «Tus dientes son perlas».', 'Personificación: una cosa HACE algo de persona. «La luna nos miraba».', 'Hipérbole: exagera hasta lo imposible. «Te lo he dicho mil veces».', 'Si aparece «como», ¡es un símil!'],
    friend: '¡Me has desenmascarado! Ya distingues todas mis formas. 🎭',
    skills: [{ k: 'persometa', w: 3, f: l => B3.exPersoMeta(l) }, { k: 'figura', w: 2, f: l => B3.exFigura(Math.min(2, l)) }, { k: 'detector', w: 1.5, f: l => B3.exDetector(l) }, { k: 'similmeta', w: 1, f: l => B3.exSimilMeta(l) }] },
  { id: 'len-hachazo', name: 'Don Hachazo', sub: 'el género: el hacha, el águila, yerno → nuera…', mon: { c: '#e07a10', shape: 'box', eyes: 2, top: 'crown', sym: '🪓' },
    intro: '¡Soy Don Hachazo! ¿A que crees que «hacha» es masculino porque decimos «el hacha»? ¡Ja, ja!',
    taunts: ['El hacha, el águila, el aula… ¡son femeninos! Las hachas, el águila blanca.', 'El femenino de yerno es nuera. ¡Y el de rey, reina, con i!', 'Macho → hembra, con hache.', 'El día, el mapa, el problema: masculinos aunque acaben en -a.'],
    friend: '¡Me rindo! Ya no caes en mis trampas del género. 🪓',
    skills: [{ k: 'genero', w: 3, f: l => B2.exGenero(Math.max(2, l)) }, { k: 'femenino', w: 2.5, f: l => B2.exFemenino(l) }, { k: 'bienmal', w: 1.5, f: () => B2.exBienMal() }] },
  { id: 'len-plurax', name: 'Plúrax', sub: 'plurales con trampa: álbumes, cafés, coches cama…', mon: { c: '#7a52c7', shape: 'ghost', eyes: 2, top: 'antenna', sym: '➕' },
    intro: 'Soy Plúrax y me multiplico… ¡pero mal! ¿Sabes el plural de álbum o de café?',
    taunts: ['Café → cafés. ¡Nada de cafeses!', 'Álbum → álbumes.', 'La crisis → las crisis: no cambia.', 'Coche cama → coches cama: solo el primero va en plural.'],
    friend: '¡Uf! Ya no me multiplico mal… ¡gracias a ti! ➕',
    skills: [{ k: 'plural', w: 3, f: l => B2.exPlural(Math.max(2, l)) }, { k: 'solonum', w: 1, f: () => B2.exSoloNum() }, { k: 'bienmal', w: 1.5, f: () => B2.exBienMal() }] },
  { id: 'len-colectron', name: 'Colectrón', sub: 'el árbol del sustantivo: individual o colectivo', mon: { c: '#119c8f', shape: 'egg', eyes: 1, top: 'leaf', sym: '🌳' },
    intro: '¡Soy Colectrón, el guardián del árbol! ¿Un ejército es individual o colectivo? ¿Y un aula?',
    taunts: ['Un ejército son muchos soldados: ¡colectivo!', 'Un aula es un solo sitio: individual.', 'Si es abstracto, te paras ahí.', 'Contable: puedes decir «dos, tres…».'],
    friend: '¡Te sabes mi árbol de memoria! Puedes trepar cuando quieras. 🌳',
    skills: [{ k: 'arbol', w: 3, f: l => B2.exArbol(Math.max(2, l)) }, { k: 'colectivo', w: 2, f: () => B2.exColectivo() }] }
].filter(b => b.skills.every(s => { try { return !!s.f(1) } catch (e) { return false } }));

/* =====================================================================================
   Tema
   ===================================================================================== */
window.TEMA = {
  app: 'len-t3', key: 'laura-len-t3-v1', title: 'Lengua · Tema 3', docTitle: 'Lengua · Tema 3', lang: 'es-ES',
  htitle: 'Lengua · <span>Tema 3</span> ✍️',
  hello: '¡Hola, Laura! Bienvenida a <b>Lengua</b> ✍️ Aquí repasamos el tema 3 con explicaciones cortas, ejercicios y una <b>sala de juegos</b> 🕹️ para batir tus récords. Cada ejercicio te da puntos para subir de rango y, si llegas a la <b>meta de cada día</b>, mantienes tu racha 🔥. Pulsa <b>«Tu siguiente paso»</b> y te llevo. 👇',
  bonus: { desc: 'Jefes con lo que más te cuesta: figuras, género, plurales y el árbol', bosses: BOSSES },
  /* orden que recomienda «Tu siguiente paso»: primero lo que más le cuesta (cuaderno del 1 de diciembre) */
  priority: ['l3', 'l2', 'l1', 'l4', 'l5'],
  allOpen: true, blockNum: b => b.num,
  modes: { arcade: (host, b, api) => L.arcade(host, b, api, G) },
  onEx: G.onEx, onStar: G.onStar, homeMsg: G.homeMsg, homeExtra: G.homeExtra, homeBind: G.homeBind,
  blocks: BLOCKS
};
startMates();
})();
