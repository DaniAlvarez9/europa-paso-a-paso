/* Biología 1º ESO · Tema 2 Microorganismos · Mini examen (simulacro).
   Encargo del 2-12-2026: el examen es el viernes 4 de diciembre y Laura ya ha completado todo el tema.
   Todo el contenido sale de biologia/tema-2/contenido.js (pizarra de la profesora, resumen y ficha).
   10 preguntas, 10 puntos. Como en clase: sin corrección hasta entregar; después, nota, corrección
   explicada y repaso de los fallos con ayuda. Pesa más lo que más falla (datos del panel del 2-12-2026):
   protozoos (tripanosoma, toxoplasma, esporozoos), procesos ordenados, «las bacterias son unicelulares»,
   fitoplancton, aerobias, flora intestinal, mohos, líquenes y fermentación. */
(function () {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const nota = x => (Math.round(x * 100) / 100).toLocaleString('es-ES', { maximumFractionDigits: 2 });
const EXAM_DAY = new Date(2026, 11, 4); // viernes 4 de diciembre de 2026

/* ---------- azar con semilla (los exámenes A, B y C son siempre iguales) ---------- */
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
let RND = Math.random;
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(RND() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
let WMUL = () => 1; // multiplicador de peso (usadas en otro examen fijo / historial del sorpresa)
/* Pistas cruzadas: preguntas que se chivan la respuesta unas a otras. En un mismo examen solo puede salir
   una de cada grupo (p. ej., «el tripanosoma se mueve con un ___» delataría al tripanosoma de la pregunta 4). */
const GROUPS = {
  tripa: ['w-flagelo', 'v-tripacil', 'p-tripa', 'p-ftripa'], parame: ['w-cilios', 'v-paramepseudo', 'p-parame', 'p-fparame'], ameba: ['w-pseudopodos', 'v-amebapseudo', 'p-ameba', 'p-fameba'],
  espo: ['w-inmovil', 'v-esporoflag', 'p-toxo', 'p-plasmo', 'p-despo'], malaria: ['w-plasmodium', 'i-plasmo', 'r-plasmo'], plancton: ['w-fitoplancton', 'w-zooplancton', 'v-fitoproto', 'a-fito', 'z-algasimpo', 'z-protomalo'],
  mareas: ['a-mareas', 'i-mareas'], agar: ['a-agar', 'i-agar'], levad: ['w-levadura', 'i-levad'], ferm: ['w-fermentacion', 'w-co2', 'v-fermox', 'o-ferm', 'o-ferm-q', 'z-globos'],
  liquen: ['w-liquen', 'r-liquen'], liqind: ['i-liquen', 'v-liquenind'], penic: ['v-penicilina', 'i-penic'], esporas: ['o-hongo', 'o-hongo-q', 'w-esporas', 'v-setarep'],
  bipart: ['o-bact', 'o-bact-q', 'w-biparticion', 'v-bipsex'], prof: ['o-prof', 'o-prof-q', 'v-rojasup', 'a-profroja', 'a-profverde', 'a-profparda', 'a-nomroja'],
  algauto: ['o-foto', 'o-foto-q', 'v-algahet', 'v-algafoto', 'z-protoalga', 'w-autotrofo', 'w-heterotrofo'], hongoauto: ['v-hongoauto', 'z-hongoplanta', 'w-autotrofo', 'w-heterotrofo'], protohet: ['v-protohet', 'z-protohongo', 'z-protoalga', 'w-heterotrofo'],
  clorof: ['w-clorofila', 'z-hongoplanta'], bactuni: ['w-unicelular', 'v-bactpluri', 'z-bactuni'], unicel: ['w-unicelular', 'a-euglena', 'a-volvox', 'a-lechuga'],
  procar: ['w-procariota', 'w-eucariota', 'v-adn', 'z-bactuni', 'z-bactproto'], protoanim: ['v-protoanim', 'z-bactproto'], aerob: ['w-aerobia', 'v-aerob', 'b-aerobia'], flora: ['w-simbiotica', 'v-flora', 'b-flora'],
  sapro: ['w-saprofita', 'b-suelo'], virus: ['v-virusvivo', 'z-virus'], euglena: ['a-euglena', 'r-euglena'], lechuga: ['a-lechuga', 'r-lechuga'], salmo: ['r-salmo', 'i-salmo'], lacto: ['r-lacto', 'i-lacto']
};
const TAGS = {}; Object.entries(GROUPS).forEach(([g, ks]) => ks.forEach(k => (TAGS[k] = TAGS[k] || []).push(g)));
let TAKEN = new Set();
const free = x => !(TAGS[x.key] || []).some(t => TAKEN.has(t));
const take = k => (TAGS[k] || []).forEach(t => TAKEN.add(t));
/* elige n elementos sin repetir, con probabilidad según su peso y respetando una condición */
function pickW(pool, n, ok) {
  const out = [];
  /* 1.º con todas las condiciones; si no hay bastantes, se relajan las de la pregunta y, como último recurso, las pistas cruzadas */
  for (const pass of [x => free(x) && (!ok || ok(out, x)), x => free(x), () => true]) {
    while (out.length < n) {
      const cand = pool.filter(x => !out.includes(x) && pass(x));
      if (!cand.length) break;
      const ws = cand.map(x => (x.w || 1) * WMUL(x.key)), tot = ws.reduce((a, b) => a + b, 0);
      let r = RND() * tot, i = 0; while (i < cand.length - 1 && r >= ws[i]) { r -= ws[i]; i++ }
      out.push(cand[i]); take(cand[i].key);
    }
    if (out.length >= n) break;
  }
  return out;
}
const count = (arr, f) => arr.filter(f).length;

/* ---------- textos de apoyo ---------- */
const BLKN = { b1: 'Mapa del tema', b2: 'Bacterias', b3: 'Protozoos', b4: 'Algas', b5: 'Hongos' };
const blkLink = b => `../tema-2/#bloque=${b}`;
const TOP = {
  bx1: 'Los reinos', bx2: 'Completa la palabra', bx3: 'Verdadero o falso', bx4: 'Protozoos: cómo se mueven', bx5: 'Ordena el proceso',
  bx6: 'Bacterias', bx7: 'Partes de la seta', bx8: 'Algas', bx9: 'Enfermedades y utilidades', bx10: 'Razona la respuesta'
};

/* ============ 1 · LOS REINOS ============ */
const REINO_OPTS = [['Monera', 'bacterias'], ['Protoctista', 'protozoos y algas'], ['Fungi', 'hongos'], ['No es ser vivo', 'virus']];
const RI = { monera: 0, proto: 1, fungi: 2, virus: 3 };
const REINOS = [
  ['bacteria', 'Bacteria', '', 'monera', 1, 'Las bacterias forman el reino Monera.'],
  ['arquea', 'Arquea', 'las bacterias más primitivas', 'monera', 1, 'Las arqueas son del reino Monera, junto con las bacterias.'],
  ['lacto', 'Bacteria del yogur', 'Lactobacillus', 'monera', 1, 'Es una bacteria: reino Monera.'],
  ['salmo', 'Salmonella', 'produce la salmonelosis', 'monera', 1, 'Es una bacteria: reino Monera.'],
  ['ameba', 'Ameba', '', 'proto', 1, 'La ameba es un protozoo: reino Protoctista.'],
  ['parame', 'Paramecio', '', 'proto', 1, 'El paramecio es un protozoo: reino Protoctista.'],
  ['tripa', 'Tripanosoma', '', 'proto', 2, 'El tripanosoma es un protozoo (flagelado): reino Protoctista.'],
  ['plasmo', 'Plasmodium', 'produce la malaria', 'proto', 2, 'Plasmodium es un protozoo (esporozoo): reino Protoctista.'],
  ['toxo', 'Toxoplasma', '', 'proto', 2, 'Toxoplasma es un protozoo (esporozoo): reino Protoctista.'],
  ['euglena', 'Euglena', 'alga unicelular', 'proto', 2, 'Las algas, aunque sean unicelulares, son del reino Protoctista.'],
  ['lechuga', 'Lechuga de mar', 'alga pluricelular', 'proto', 1, 'Las algas son del reino Protoctista, igual que los protozoos.'],
  ['volvox', 'Volvox', 'alga que forma colonias', 'proto', 1, 'El volvox es un alga: reino Protoctista.'],
  ['levadura', 'Levadura', '', 'fungi', 2, 'Las levaduras son hongos unicelulares: reino Fungi.'],
  ['moho', 'Moho del pan', '', 'fungi', 3, 'Los mohos son hongos: reino Fungi.'],
  ['champi', 'Champiñón', '', 'fungi', 1, 'El champiñón es un hongo que forma setas: reino Fungi.'],
  ['niscalo', 'Níscalo', '', 'fungi', 2, 'El níscalo es un hongo que forma setas: reino Fungi.'],
  ['liquen', 'Liquen', 'hongo + alga', 'fungi', 2, 'Los líquenes están en el reino Fungi (son la simbiosis de un hongo y un alga).'],
  ['virus', 'Virus', '', 'virus', 1, 'El virus no es un ser vivo: no está formado por células.']
].map(([key, n, h, a, w, why]) => ({ key: 'r-' + key, n, h, a, w, why }));
function q1() {
  const it = pickW(REINOS, 4, (out, x) => count(out, y => y.a === x.a) < 2 && (out.length < 3 || new Set([...out, x].map(y => y.a)).size >= 3));
  return {
    tid: 'bx1', title: '¿A qué <b>reino</b> pertenece cada uno?<small>Si no es un ser vivo, márcalo.</small>',
    parts: shuf(it).map(x => ({ kind: 'choice', key: x.key, blk: 'b1', pts: .25, label: x.n, sub: x.h, opts: REINO_OPTS, ans: RI[x.a], why: x.why, l: 'Reino · ' + x.n }))
  };
}

/* ============ 2 · COMPLETA LA PALABRA (la escribe ella) ============ */
const WORDS = [
  ['procariota', 'Una célula <b>sin núcleo</b>, con el ADN libre en el citoplasma, es una célula', ['procariota'], 'procariota', 2, 'b1', 'Procariota = sin núcleo. Es la célula de las bacterias.', ['eucariota']],
  ['eucariota', 'Una célula <b>con núcleo</b> es una célula', ['eucariota'], 'eucariota', 1, 'b1', 'Eucariota = con núcleo, como la de protozoos, algas y hongos.', ['procariota']],
  ['autotrofo', 'Un ser vivo que <b>fabrica</b> su propia materia orgánica es', ['autotrofo', 'autotrofa'], 'autótrofo', 1, 'b1', 'Auto = por sí mismo: fabrica su alimento (la mayoría, por fotosíntesis).', ['heterotrofo']],
  ['heterotrofo', 'Un ser vivo que <b>no puede</b> fabricar su alimento y se alimenta de otros seres vivos es', ['heterotrofo', 'heterotrofa'], 'heterótrofo', 1, 'b1', 'Hetero = de otros: se alimenta de otros seres vivos.', ['autotrofo']],
  ['unicelular', 'Las bacterias tienen <b>una sola célula</b>: son seres', ['unicelulares', 'unicelular'], 'unicelulares', 3, 'b2', 'Una sola célula = unicelular. ¡Las bacterias NO son pluricelulares!', ['pluricelulares']],
  ['quitina', 'La pared celular de los hongos es de', ['quitina'], 'quitina', 1, 'b5', 'Los hongos tienen pared celular de quitina.', []],
  ['pseudopodos', 'La ameba se mueve estirando su citoplasma en «falsos pies», que se llaman', ['pseudopodos', 'pseudopodo', 'seudopodos'], 'pseudópodos', 2, 'b3', 'Pseudo = falso, podo = pie: pseudópodos.', []],
  ['cilios', 'El paramecio se mueve con filamentos <b>cortos y muy numerosos</b> llamados', ['cilios', 'cilio'], 'cilios', 2, 'b3', 'Cilios: cortos y muchos, como pestañas. Los usan los ciliados, como el paramecio.', []],
  ['flagelo', 'El tripanosoma se mueve con un filamento <b>largo</b> que se mueve como un látigo: un', ['flagelo', 'flagelos'], 'flagelo', 3, 'b3', 'Flagelo = látigo. El tripanosoma es un flagelado.', []],
  ['inmovil', 'Los esporozoos, como Plasmodium y Toxoplasma, no se desplazan: son', ['inmoviles', 'inmovil'], 'inmóviles', 3, 'b3', 'Los esporozoos son inmóviles y patógenos.', ['moviles']],
  ['biparticion', 'Las bacterias se reproducen de forma asexual partiéndose en dos. Esto se llama', ['biparticion'], 'bipartición', 2, 'b2', 'Bi-partición = partirse en dos.', ['pluriparticion']],
  ['micelio', 'El conjunto de todas las hifas de un hongo se llama', ['micelio'], 'micelio', 1, 'b5', 'Muchas hifas juntas forman el micelio.', []],
  ['fermentacion', 'Las levaduras obtienen energía de los azúcares <b>sin oxígeno</b>. Ese proceso se llama', ['fermentacion'], 'fermentación', 2, 'b5', 'Fermentación: sin O₂, y liberan CO₂ y etanol.', []],
  ['fitoplancton', 'Las <b>algas</b> que son la base de la cadena trófica forman el', ['fitoplancton'], 'fitoplancton', 3, 'b4', 'Fito = planta: el fitoplancton son algas. Los protozoos son el zooplancton.', ['zooplancton']],
  ['zooplancton', 'Los <b>protozoos</b> que forman parte de la cadena alimentaria acuática son el', ['zooplancton'], 'zooplancton', 2, 'b3', 'Zoo = animal: el zooplancton. Las algas son el fitoplancton.', ['fitoplancton']],
  ['aerobia', 'Una bacteria que <b>necesita</b> oxígeno para vivir es una bacteria', ['aerobia', 'aerobio', 'aerobica'], 'aerobia', 3, 'b2', 'Aerobia = necesita O₂. Las anaerobias no lo usan.', ['anaerobia']],
  ['simbiotica', 'Las bacterias de la flora intestinal nos ayudan y nosotros a ellas: son bacterias', ['simbioticas', 'simbiotica'], 'simbióticas', 3, 'b2', 'Simbióticas: los dos salen ganando.', []],
  ['levadura', 'El hongo <b>unicelular</b> que se usa para hacer pan, vino y cerveza es la', ['levadura', 'levaduras'], 'levadura', 1, 'b5', 'La levadura (Saccharomyces cerevisiae) es un hongo unicelular.', []],
  ['liquen', 'La simbiosis de un hongo y un alga forma un', ['liquen', 'liquenes'], 'liquen', 1, 'b5', 'Liquen = hongo + alga. Es del reino Fungi.', []],
  ['plasmodium', 'El protozoo que produce la malaria o paludismo se llama', ['plasmodium', 'plasmodio'], 'Plasmodium', 2, 'b3', 'Plasmodium produce la malaria; lo transmite el mosquito Anopheles.', []],
  ['clorofila', 'Las algas hacen la fotosíntesis gracias al pigmento verde de sus cloroplastos: la', ['clorofila'], 'clorofila', 1, 'b4', 'La clorofila está en los cloroplastos. Los hongos no la tienen.', []],
  ['co2', 'En la fermentación, las levaduras liberan etanol y un gas que hincha el globo: el', ['dioxido de carbono', 'co2', 'co 2', 'dioxido carbono', 'anhidrido carbonico'], 'dióxido de carbono (CO₂)', 2, 'b5', 'El CO₂ hincha el globo (y hace que el pan sea esponjoso).', []],
  ['saprofita', 'Las bacterias que se alimentan de materia orgánica en descomposición se llaman descomponedoras o', ['saprofitas', 'saprofita', 'saprofitos', 'saprofito'], 'saprófitas', 1, 'b2', 'Saprófitas: se alimentan de restos, como las bacterias del suelo.', []],
  ['esporas', 'La seta es el cuerpo reproductor del hongo: libera', ['esporas', 'espora'], 'esporas', 1, 'b5', 'La seta libera esporas, que darán lugar a nuevos hongos.', []]
].map(([key, pre, acc, show, w, blk, why, rej]) => ({ key: 'w-' + key, pre, acc, show, w, blk, why, rej }));
function q2() {
  const it = pickW(WORDS, 4, (out, x) => count(out, y => y.blk === x.blk) < 2);
  return {
    tid: 'bx2', title: 'Completa con la palabra que falta.<small>✏️ Escríbela tú, como en el examen.</small>',
    parts: it.map(x => ({ kind: 'text', key: x.key, blk: x.blk, pts: .25, pre: x.pre, acc: x.acc, rej: x.rej, show: x.show, why: x.why, l: 'Completa · ' + x.show }))
  };
}

/* ============ 3 · VERDADERO O FALSO (y corrige la falsa) ============ */
const VF = [
  ['bactpluri', 'Las bacterias son <u>pluricelulares</u>.', false, ['unicelulares', 'eucariotas', 'autótrofas'], 3, 'b1', 'Falso: las bacterias tienen una sola célula. Son unicelulares.'],
  ['virusvivo', 'Los virus son seres <u>vivos</u>.', false, ['no vivos', 'unicelulares', 'procariotas'], 1, 'b1', 'Falso: los virus no están formados por células. Son seres no vivos.'],
  ['adn', 'Las bacterias tienen el ADN <u>dentro del núcleo</u>.', false, ['libre en el citoplasma', 'en el flagelo', 'en la pared de quitina'], 2, 'b2', 'Falso: las bacterias son procariotas (sin núcleo). Su ADN está libre en el citoplasma.'],
  ['bipsex', 'La bipartición es una reproducción <u>sexual</u>.', false, ['asexual', 'por gametos', 'por esporas'], 2, 'b2', 'Falso: es asexual. Solo hace falta un progenitor que se parte en dos.'],
  ['aerob', 'Las bacterias <u>aerobias</u> se mueren si hay oxígeno.', false, ['anaerobias estrictas', 'anaerobias facultativas', 'simbióticas'], 3, 'b2', 'Falso: las aerobias necesitan O₂. Las que mueren con O₂ son las anaerobias estrictas.'],
  ['flora', 'La flora intestinal está formada por bacterias <u>patógenas</u>.', false, ['simbióticas', 'parásitas', 'saprófitas'], 3, 'b2', 'Falso: son simbióticas. Nos ayudan (defensas y nutrientes) y nosotros a ellas.'],
  ['protohet', 'Todos los protozoos son heterótrofos.', true, null, 2, 'b3', 'Verdadero: ningún protozoo fabrica su alimento.'],
  ['protoanim', 'Los protozoos tienen célula eucariota de tipo animal.', true, null, 1, 'b3', 'Verdadero: protozoo suena a zoo, tipo animal.'],
  ['esporoflag', 'Los esporozoos, como Plasmodium, <u>se mueven con flagelos</u>.', false, ['son inmóviles', 'se mueven con cilios', 'se mueven con pseudópodos'], 3, 'b3', 'Falso: los esporozoos son inmóviles (y patógenos).'],
  ['paramepseudo', 'El paramecio se mueve con <u>pseudópodos</u>.', false, ['cilios', 'flagelos', 'esporas'], 2, 'b3', 'Falso: el paramecio es un ciliado: se mueve con cilios. Los pseudópodos son de la ameba.'],
  ['tripacil', 'El tripanosoma se mueve con <u>cilios</u>.', false, ['un flagelo', 'pseudópodos', 'esporas'], 3, 'b3', 'Falso: el tripanosoma es un flagelado: se mueve con un flagelo, como un látigo.'],
  ['amebapseudo', 'La ameba se mueve con pseudópodos, que son prolongaciones del citoplasma.', true, null, 1, 'b3', 'Verdadero: la ameba es un rizópodo.'],
  ['anopheles', 'La malaria se transmite por la picadura del mosquito Anopheles.', true, null, 1, 'b3', 'Verdadero: el mosquito Anopheles transmite el Plasmodium.'],
  ['algahet', 'Las algas son <u>heterótrofas</u>.', false, ['autótrofas', 'procariotas', 'parásitas'], 1, 'b4', 'Falso: todas las algas son autótrofas: hacen la fotosíntesis.'],
  ['algafoto', 'Todas las algas hacen la fotosíntesis.', true, null, 1, 'b4', 'Verdadero: todas son autótrofas fotosintéticas.'],
  ['nori', 'El alga nori es <u>unicelular</u>.', false, ['pluricelular', 'procariota', 'un hongo'], 1, 'b4', 'Falso: nori, wakame y la lechuga de mar son pluricelulares.'],
  ['rojasup', 'Las algas <u>rojas</u> son las que viven más cerca de la superficie.', false, ['verdes', 'pardas', 'feofitas'], 1, 'b4', 'Falso: arriba viven las verdes; las rojas, a más profundidad.'],
  ['fitoproto', 'El fitoplancton está formado por <u>protozoos</u>.', false, ['algas', 'hongos', 'virus'], 3, 'b4', 'Falso: el fitoplancton son algas (fito = planta). Los protozoos forman el zooplancton.'],
  ['hongoauto', 'Los hongos son <u>autótrofos</u>, como las plantas.', false, ['heterótrofos', 'procariotas', 'protozoos'], 2, 'b5', 'Falso: no tienen cloroplastos ni clorofila. Son heterótrofos.'],
  ['tejidos', 'Los hongos pluricelulares forman tejidos.', false, null, 1, 'b5', 'Falso: los hongos se caracterizan por NO formar tejidos.'],
  ['fermox', 'Las levaduras hacen la fermentación <u>con oxígeno</u>.', false, ['sin oxígeno', 'con luz del sol', 'con clorofila'], 2, 'b5', 'Falso: la fermentación se hace sin oxígeno (O₂).'],
  ['penicilina', 'De algunos mohos se extrae la penicilina, un antibiótico.', true, null, 1, 'b5', 'Verdadero: ¡un hongo que nos cura!'],
  ['liquenind', 'Los líquenes son indicadores de la contaminación.', true, null, 2, 'b5', 'Verdadero: donde hay líquenes, el aire está limpio.'],
  ['setarep', 'La seta es el cuerpo reproductor del hongo.', true, null, 1, 'b5', 'Verdadero: la seta libera las esporas.']
].map(([key, s, v, fix, w, blk, why]) => ({ key: 'v-' + key, s, v, fix, w, blk, why }));
function q3() {
  const F = pickW(VF.filter(x => !x.v), 2, (o, x) => count(o, y => y.blk === x.blk) < 1);
  const T = pickW(VF.filter(x => x.v), 2, (o, x) => count(o, y => y.blk === x.blk) < 1);
  const E = pickW(VF.filter(x => !F.includes(x) && !T.includes(x)), 1, (o, x) => count([...F, ...T], y => y.blk === x.blk) < 2);
  return {
    tid: 'bx3', title: '¿Verdadera (V) o falsa (F)?<small>Si es falsa, elige también qué hay que poner en lugar de lo subrayado.</small>',
    parts: shuf([...F, ...T, ...E]).map(x => ({ kind: 'vf', key: x.key, blk: x.blk, pts: .2, s: x.s, v: x.v, fix: x.fix, why: x.why, l: 'V/F · ' + x.s.replace(/<[^>]+>/g, '') }))
  };
}

/* ============ 4 · PROTOZOOS: CÓMO SE MUEVEN ============ */
const MOV_OPTS = [['Ciliados', 'con cilios'], ['Flagelados', 'con flagelos'], ['Rizópodos', 'con pseudópodos'], ['Esporozoos', 'inmóviles']];
const MV = { cilia: 0, flag: 1, rizo: 2, espo: 3 };
const PROTOS = [
  ['parame', 'Paramecio', null, 'cilia', 2, 'El paramecio es un ciliado: se mueve con cilios (cortos y muy numerosos).'],
  ['tripa', 'Tripanosoma', null, 'flag', 4, 'El tripanosoma es un flagelado: se mueve con un flagelo, como un látigo.'],
  ['ameba', 'Ameba', null, 'rizo', 2, 'La ameba es un rizópodo: se mueve con pseudópodos («falsos pies»).'],
  ['plasmo', 'Plasmodium', null, 'espo', 3, 'Plasmodium es un esporozoo: inmóvil y patógeno (produce la malaria).'],
  ['toxo', 'Toxoplasma', null, 'espo', 4, 'Toxoplasma es un esporozoo: inmóvil y patógeno (produce la toxoplasmosis).'],
  ['dcil', 'Se mueve agitando filamentos cortos y muy numerosos', null, 'cilia', 1, 'Filamentos cortos y numerosos = cilios: es un ciliado.'],
  ['dflag', 'Se mueve con un filamento largo, como un látigo', null, 'flag', 2, 'Filamento largo como un látigo = flagelo: es un flagelado.'],
  ['drizo', 'Estira prolongaciones de su citoplasma: «falsos pies»', null, 'rizo', 3, 'Falsos pies = pseudópodos: es un rizópodo.'],
  ['despo', 'No se mueve y produce enfermedades', null, 'espo', 2, 'Inmóvil y patógeno: es un esporozoo.'],
  ['fparame', 'El protozoo del dibujo', 'paramecio', 'cilia', 1, 'Tiene muchos pelillos cortos: cilios. ¡Es un paramecio, un ciliado!'],
  ['fameba', 'El protozoo del dibujo', 'ameba', 'rizo', 1, 'Estira su citoplasma en «falsos pies»: es una ameba, un rizópodo.'],
  ['ftripa', 'El protozoo del dibujo', 'tripanosoma', 'flag', 1, 'Tiene un filamento largo: un flagelo. Es un tripanosoma, un flagelado.']
].map(([key, n, fig, a, w, why]) => ({ key: 'p-' + key, n, fig, a, w, why }));
function q4() {
  const must = pickW(PROTOS.filter(x => x.key === 'p-tripa' || x.key === 'p-toxo'), 1);
  const rest = pickW(PROTOS.filter(x => !must.includes(x)), 3, (out, x) => {
    const all = [...must, ...out];
    if (count(all, y => y.a === x.a) >= 2) return false;
    if (x.fig && all.some(y => y.fig)) return false;
    if ((TAGS[x.key] || []).some(t => all.some(y => (TAGS[y.key] || []).includes(t)))) return false;
    if (all.length === 3 && new Set([...all, x].map(y => y.a)).size < 3) return false;
    return true;
  });
  return {
    tid: 'bx4', title: 'Clasifica estos protozoos según <b>cómo se desplazan</b>.',
    parts: shuf([...must, ...rest]).map(x => ({ kind: 'choice', key: x.key, blk: 'b3', pts: .25, label: x.n, fig: x.fig, opts: MOV_OPTS, ans: MV[x.a], why: x.why, l: 'Protozoos · ' + (x.fig ? 'dibujo ' + x.fig : x.n) }))
  };
}

/* ============ 5 · ORDENA EL PROCESO ============ */
const PROC = [
  { key: 'o-hongo', w: 3, blk: 'b5', title: 'Ordena la <b>reproducción de un hongo</b>:', steps: ['El micelio está enterrado en el suelo', 'Del micelio se forma el cuerpo reproductor: la seta', 'La seta libera esporas', 'Las esporas dan lugar a nuevos hongos'], why: 'La seta es el cuerpo reproductor: sale del micelio y libera las esporas.',
    q2: { key: 'o-hongo-q', label: 'Los hongos se reproducen por…', opts: ['Esporas', 'Bipartición', 'Gametos', 'Pseudópodos'], ans: 0, why: 'Los hongos se reproducen por esporas, que libera la seta.' } },
  { key: 'o-bact', w: 3, blk: 'b2', title: 'Ordena la <b>reproducción de una bacteria</b>:', steps: ['La bacteria crece y duplica su ADN', 'Se estrangula por la parte central', 'Se forman dos células hijas iguales'], why: 'Primero duplica el ADN, después se estrangula y al final hay dos hijas.',
    q2: { key: 'o-bact-q', label: '¿Cómo se llama esta reproducción?', opts: ['Bipartición (asexual)', 'Por gametos (sexual)', 'Por esporas', 'Pluripartición'], ans: 0, why: 'Una bacteria se parte en dos: bipartición. Es asexual: solo hace falta un progenitor.' } },
  { key: 'o-foto', w: 3, blk: 'b4', title: 'Ordena la <b>fotosíntesis</b> de las algas:', steps: ['Materia inorgánica', '+ luz del sol', 'Materia orgánica + oxígeno (O₂)'], why: 'Con la luz del sol, la materia inorgánica se transforma en materia orgánica y se libera O₂.',
    q2: { key: 'o-foto-q', label: '¿Qué tipo de nutrición tienen las algas?', opts: ['Autótrofa: hacen la fotosíntesis', 'Heterótrofa: comen a otros seres', 'Parásita', 'Saprófita'], ans: 0, why: 'Todas las algas son autótrofas: fabrican su alimento con la fotosíntesis.' } },
  { key: 'o-ferm', w: 2, blk: 'b5', title: 'Ordena lo que pasa en el <b>experimento de los globos</b>:', steps: ['Las levaduras se alimentan del azúcar', 'Lo fermentan, sin oxígeno', 'Liberan dióxido de carbono (CO₂) y etanol', 'El CO₂ hincha el globo'], why: 'Las levaduras fermentan el azúcar sin O₂ y sueltan CO₂, que hincha el globo.',
    q2: { key: 'o-ferm-q', label: '¿Qué globo NO se hincha?', opts: ['El de la botella sin levadura', 'El de la botella con levadura y poco azúcar', 'El de la botella con levadura y mucho azúcar', 'Se hinchan todos igual'], ans: 0, why: 'Sin levadura no hay fermentación ni CO₂, así que el globo no se hincha.' } },
  { key: 'o-prof', w: 1, blk: 'b4', title: 'Ordena las algas <b>de la superficie al fondo</b>:', steps: ['Algas verdes', 'Algas pardas', 'Algas rojas'], why: 'Semáforo del revés: verde arriba, pardo en medio, rojo abajo.',
    q2: { key: 'o-prof-q', label: 'Las algas rojas también se llaman…', opts: ['Rodofitas', 'Clorofitas', 'Feofitas', 'Esporozoos'], ans: 0, why: 'Rodofitas = rojas (empiezan igual).' } }
];
function q5(fixed) {
  const p = fixed ? PROC.find(x => x.key === fixed) : pickW(PROC, 1)[0]; take(p.key);
  const o2 = shuf(p.q2.opts.map((t, i) => [t, i]));
  return {
    tid: 'bx5', title: p.title + '<small>Toca los pasos en orden. Si te equivocas, toca el hueco para quitarlo.</small>',
    parts: [
      { kind: 'order', key: p.key, blk: p.blk, pts: .75, steps: p.steps, shown: shuf(p.steps.map((_, i) => i)), why: p.why, l: 'Ordena · ' + p.title.replace(/<[^>]+>/g, '').replace(/:$/, '') },
      { kind: 'choice', key: p.q2.key, blk: p.blk, pts: .25, label: p.q2.label, opts: o2.map(([t]) => [t]), col: true, ans: o2.findIndex(([, i]) => i === p.q2.ans), why: p.q2.why, l: p.q2.label, perm: true }
    ]
  };
}

/* ============ 6 · BACTERIAS ============ */
const BSET = {
  forma: { q: '¿Qué forma tiene esta bacteria?', opts: [['Coco', 'esférica'], ['Bacilo', 'de bastón'], ['Vibrio', 'de coma'], ['Espirilo', 'de espiral']] },
  nutri: { q: '¿Cómo se alimenta?', opts: [['Autótrofa', 'fabrica su alimento'], ['Saprófita', 'come restos'], ['Simbiótica', 'los dos ganan'], ['Patógena', 'causa enfermedad']] },
  resp: { q: '¿Cómo respira?', opts: [['Aerobia', ''], ['Anaerobia facultativa', ''], ['Anaerobia estricta', '']] }
};
const BACT = [
  ['coco', 'forma', '', 'coco', 0, 1, 'Redonda como un coco: coco (esférica).'],
  ['bacilo', 'forma', '', 'bacilo', 1, 1, 'Forma de bastón: bacilo.'],
  ['vibrio', 'forma', '', 'vibrio', 2, 1, 'Forma de coma: vibrio.'],
  ['espirilo', 'forma', '', 'espirilo', 3, 1, 'Forma de espiral: espirilo.'],
  ['foto', 'nutri', 'Bacteria fotosintética: fabrica su materia orgánica con la luz', null, 0, 2, 'Fabrica su propio alimento: autótrofa.'],
  ['suelo', 'nutri', 'Bacterias del suelo: comen restos de plantas y cadáveres', null, 1, 2, 'Se alimentan de materia en descomposición: saprófitas o descomponedoras.'],
  ['flora', 'nutri', 'Flora intestinal: vive en tu intestino y te ayuda', null, 2, 3, 'Salís ganando las dos partes: simbióticas.'],
  ['tuber', 'nutri', 'Bacteria de la tuberculosis: vive a costa de otro ser y le produce una enfermedad', null, 3, 1, 'Produce enfermedades: patógena (parásita).'],
  ['aerobia', 'resp', 'Necesita oxígeno (O₂) para vivir', null, 0, 3, 'Si necesita O₂, es aerobia.'],
  ['facult', 'resp', 'No usa el O₂, pero puede vivir con él sin morirse', null, 1, 1, 'Anaerobia facultativa: con O₂ no se muere.'],
  ['estricta', 'resp', 'Si hay oxígeno, se muere', null, 2, 2, 'Anaerobia estricta: el O₂ la mata.']
].map(([key, set, n, fig, ans, w, why]) => ({ key: 'b-' + key, set, n, fig, ans, w, why }));
function q6() {
  const pick = s => pickW(BACT.filter(x => x.set === s), 1);
  const base = [...pick('forma'), ...pick('nutri'), ...pick('resp')];
  const extra = pickW(BACT.filter(x => x.set !== 'forma' && !base.includes(x)), 1);
  const order = { forma: 0, nutri: 1, resp: 2 };
  return {
    tid: 'bx6', title: 'Bacterias: contesta en cada caso.',
    parts: [...base, ...extra].sort((a, b) => order[a.set] - order[b.set]).map(x => ({ kind: 'choice', key: x.key, blk: 'b2', pts: .25, label: x.set === 'forma' ? BSET.forma.q : x.n, sub: x.set === 'forma' ? '' : BSET[x.set].q, fig: x.fig, opts: BSET[x.set].opts, ans: x.ans, why: x.why, l: 'Bacterias · ' + (x.fig ? 'forma ' + x.fig : x.n.split(':')[0]) }))
  };
}

/* ============ 7 · PARTES DE LA SETA ============ */
const SETA_PARTS = [['sombrerillo', 'Sombrerillo', 1, [100, 30]], ['laminillas', 'Laminillas', 3, [62, 72]], ['anillo', 'Anillo', 2, [126, 84]], ['pie', 'Pie', 1, [100, 106]], ['volva', 'Volva', 3, [134, 124]], ['hifas', 'Hifas', 2, [64, 147]]]
  .map(([id, n, w, xy]) => ({ key: 's-' + id, id, n, w, xy }));
const SETA_WHY = { sombrerillo: 'Es la parte de arriba: el sombrerillo.', laminillas: 'Debajo del sombrerillo, donde están las esporas: las laminillas.', anillo: 'El anillo rodea el pie, como una falda.', pie: 'El «tallo» de la seta es el pie.', volva: 'La base de la seta, en el suelo, es la volva.', hifas: 'Los filamentos bajo tierra son las hifas (todas juntas forman el micelio).' };
function setaNum(list) {
  const base = setaFig().replace('</svg>', '');
  return base + list.map((p, i) => `<g><circle cx="${p.xy[0]}" cy="${p.xy[1]}" r="10" fill="#ffd34d" stroke="#1f2a37" stroke-width="2"/><text x="${p.xy[0]}" y="${p.xy[1] + 4.5}" font-family="Fredoka,sans-serif" font-weight="700" font-size="13" text-anchor="middle" fill="#1f2a37">${i + 1}</text></g>`).join('') + '</svg>';
}
function q7() {
  const it = pickW(SETA_PARTS, 4).sort((a, b) => a.xy[1] - b.xy[1]);
  const opts = SETA_PARTS.map(p => [p.n]);
  return {
    tid: 'bx7', title: '¿Cómo se llama cada parte señalada de la seta?', figHTML: setaNum(it),
    parts: it.map((p, i) => ({ kind: 'choice', key: p.key, blk: 'b5', pts: .25, label: `Número ${i + 1}`, opts, ans: SETA_PARTS.indexOf(p), why: SETA_WHY[p.id], l: 'Seta · ' + p.n }))
  };
}

/* ============ 8 · ALGAS ============ */
const ALGAS = [
  ['nomverde', 'nom', 'Las algas <b>verdes</b> se llaman…', ['Clorofitas', 'Rodofitas', 'Feofitas'], 1, 'Clorofitas = mucha clorofila (verde).'],
  ['nomroja', 'nom', 'Las algas <b>rojas</b> se llaman…', ['Rodofitas', 'Clorofitas', 'Feofitas'], 2, 'Rodofitas = rojas: un pigmento rojo oculta la clorofila.'],
  ['nomparda', 'nom', 'Las algas <b>pardas</b> se llaman…', ['Feofitas', 'Rodofitas', 'Clorofitas'], 2, 'Feofitas = pardas: pigmentos marrones ocultan la clorofila.'],
  ['profroja', 'prof', '¿Dónde viven las algas <b>rojas</b>?', ['A más profundidad', 'Cerca de la superficie', 'A profundidad media'], 1, 'Semáforo del revés: el rojo, abajo del todo.'],
  ['profverde', 'prof', '¿Dónde viven las algas <b>verdes</b>?', ['Cerca de la superficie', 'A profundidad media', 'A más profundidad'], 1, 'Las verdes viven más cerca de la superficie.'],
  ['profparda', 'prof', '¿Dónde viven las algas <b>pardas</b>?', ['A profundidad media', 'Cerca de la superficie', 'A más profundidad'], 1, 'Las pardas viven a profundidad media.'],
  ['euglena', 'cel', 'La <b>euglena</b> es un alga…', ['Unicelular', 'Pluricelular'], 1, 'La euglena tiene una sola célula.'],
  ['volvox', 'cel', 'El <b>volvox</b>, que forma colonias, es un alga…', ['Unicelular', 'Pluricelular'], 2, 'El volvox es unicelular, aunque viva en colonias.'],
  ['lechuga', 'cel', 'La <b>lechuga de mar</b> es un alga…', ['Pluricelular', 'Unicelular'], 1, 'La lechuga de mar, el nori y el wakame son pluricelulares.'],
  ['fito', 'planc', '¿Qué es el <b>fitoplancton</b>?', ['Algas que son la base de la cadena trófica', 'Protozoos de la cadena alimentaria', 'Hongos que viven en el mar'], 3, 'Fito = planta: algas. Los protozoos son el zooplancton.'],
  ['mareas', 'impo', '¿Qué provocan las toxinas de algunas algas?', ['Las mareas rojas', 'La malaria', 'El pie de atleta'], 2, 'Esas algas son perjudiciales: producen mareas rojas.'],
  ['agar', 'impo', '¿Qué se extrae de las algas para hacer gelatinas y medios de cultivo?', ['El agar-agar', 'La penicilina', 'La quitina'], 1, 'El agar-agar se extrae de las algas. La penicilina sale de un moho.'],
  ['eugmov', 'mov', '¿Cómo se desplaza la <b>euglena</b>?', ['Con flagelos', 'Con pseudópodos', 'No se mueve'], 2, 'Algunas algas unicelulares tienen flagelos, como la euglena.'],
  ['celula', 'cel2', 'La célula de las algas es eucariota de tipo…', ['Vegetal: con cloroplastos y pared', 'Animal', 'Procariota'], 1, 'Tienen cloroplastos con clorofila y pared: tipo vegetal.']
].map(([key, cat, label, opts, w, why]) => ({ key: 'a-' + key, cat, label, opts, w, why }));
function q8() {
  const it = pickW(ALGAS, 4, (out, x) => !out.some(y => y.cat === x.cat));
  return {
    tid: 'bx8', title: 'Las algas: contesta en cada caso.',
    parts: it.map(x => { const o = shuf(x.opts.map((t, i) => [t, i])); return { kind: 'choice', key: x.key, blk: 'b4', pts: .25, label: x.label, opts: o.map(([t]) => [t]), ans: o.findIndex(([, i]) => i === 0), col: x.opts.some(t => t.length > 22), why: x.why, l: 'Algas · ' + x.label.replace(/<[^>]+>/g, '') } })
  };
}

/* ============ 9 · ENFERMEDADES Y UTILIDADES ============ */
const IMPO = [
  ['plasmo', 'Plasmodium', 'Malaria o paludismo', 'proto', 3, 'b3', 'Plasmodium produce la malaria o paludismo (la transmite el mosquito Anopheles).'],
  ['toxo', 'Toxoplasma', 'Toxoplasmosis', 'proto', 3, 'b3', 'Toxoplasma gondii produce la toxoplasmosis.'],
  ['ameba', 'Ameba «comecerebros»', 'Amebiosis', 'proto', 2, 'b3', 'La ameba «comecerebros» produce la amebiosis.'],
  ['depura', 'Protozoos saprófitos', 'Depuran aguas residuales', 'proto', 1, 'b3', 'Los protozoos saprófitos depuran las aguas residuales: son beneficiosos.'],
  ['salmo', 'Salmonella', 'Salmonelosis', 'bact', 1, 'b2', 'Salmonella produce la salmonelosis: es perjudicial.'],
  ['lacto', 'Lactobacillus', 'Yogur y queso', 'bact', 1, 'b2', 'Lactobacillus ayuda a fabricar el yogur: es beneficiosa.'],
  ['descomp', 'Bacterias descomponedoras', 'Fertilizan los suelos', 'bact', 1, 'b2', 'Las descomponedoras ayudan a fertilizar los suelos.'],
  ['pie', 'Algunos hongos', 'Pie de atleta', 'hongo', 1, 'b5', 'Algunos hongos causan enfermedades, como el pie de atleta.'],
  ['penic', 'Algunos mohos', 'Penicilina (antibiótico)', 'hongo', 2, 'b5', 'De algunos mohos se extrae la penicilina.'],
  ['levad', 'Levaduras', 'Pan, vino y cerveza', 'hongo', 2, 'b5', 'Las levaduras fermentan: sirven para el pan, el vino y la cerveza.'],
  ['liquen', 'Líquenes', 'Indicadores de la contaminación', 'hongo', 3, 'b5', 'Los líquenes son indicadores de la contaminación.'],
  ['mareas', 'Algunas algas', 'Mareas rojas', 'alga', 2, 'b4', 'Las toxinas de algunas algas provocan las mareas rojas.'],
  ['agar', 'Algas', 'Agar-agar para gelatinas', 'alga', 1, 'b4', 'De las algas se extrae el agar-agar.']
].map(([key, who, ans, g, w, blk, why]) => ({ key: 'i-' + key, who, ans, g, w, blk, why }));
/* estas dos también valen para otros grupos (bacterias y protozoos depuran aguas; bacterias, protozoos y hongos ayudan al suelo): nunca como distractor */
const NO_DIS = ['Fertilizan los suelos', 'Depuran aguas residuales'];
function q9() {
  const it = pickW(IMPO, 4, (out, x) => count(out, y => y.g === x.g) < 2 && !(x.g === 'alga' && out.some(y => y.g === 'alga')));
  return {
    tid: 'bx9', title: 'Une cada microorganismo con la <b>enfermedad</b> que produce o con su <b>utilidad</b>.',
    parts: it.map(x => {
      const dis = shuf(IMPO.filter(y => y.g !== x.g && !NO_DIS.includes(y.ans))).slice(0, 3).map(y => y.ans);
      const o = shuf([x.ans, ...dis]);
      return { kind: 'choice', key: x.key, blk: x.blk, pts: .25, label: x.who, opts: o.map(t => [t]), ans: o.indexOf(x.ans), why: x.why, l: 'Utilidad · ' + x.who };
    })
  };
}

/* ============ 10 · RAZONA ============ */
const RAZ = [
  ['hongoplanta', '¿Por qué los hongos <b>no</b> son plantas?', ['No tienen cloroplastos ni clorofila', 'Son heterótrofos: no pueden hacer la fotosíntesis'], ['Son muy pequeños', 'Viven en el agua', 'No están formados por células'], 2, 'b5', 'Una seta parece una planta, pero no tiene clorofila: no hace la fotosíntesis y se alimenta de otros seres vivos.'],
  ['virus', '¿Por qué los virus <b>no</b> son seres vivos?', ['No están formados por células', 'Por eso no pertenecen a ningún reino de seres vivos'], ['Son demasiado pequeños', 'No se mueven', 'Viven dentro de otros seres'], 1, 'b1', 'Sin células no hay ser vivo: por eso el virus va aparte, fuera de los reinos.'],
  ['bactproto', '¿En qué se diferencian una <b>bacteria</b> y un <b>protozoo</b>?', ['La bacteria es procariota: su célula no tiene núcleo', 'El protozoo es eucariota (con núcleo) de tipo animal'], ['El protozoo es pluricelular', 'La bacteria tiene el ADN dentro del núcleo', 'Los protozoos hacen la fotosíntesis'], 3, 'b3', 'Los dos son unicelulares, pero el protozoo tiene núcleo (eucariota) y la bacteria no (procariota).'],
  ['protoalga', '¿Cuál es la principal diferencia entre los <b>protozoos</b> y las <b>algas</b>?', ['Los protozoos son heterótrofos', 'Las algas son autótrofas: hacen la fotosíntesis'], ['Las algas no tienen núcleo', 'Los protozoos son de otro reino', 'Las algas no son seres vivos'], 2, 'b4', 'Los dos son del reino Protoctista. Cambia la nutrición: protozoo = heterótrofo; alga = autótrofa.'],
  ['protohongo', '¿En qué se parecen los <b>protozoos</b> y los <b>hongos</b>?', ['Los dos son eucariotas', 'Los dos son heterótrofos'], ['Los dos son siempre unicelulares', 'Los dos hacen la fotosíntesis', 'Los dos son procariotas'], 1, 'b5', 'Se parecen en que son eucariotas y heterótrofos. Se diferencian en que los protozoos son unicelulares y los hongos, unicelulares o pluricelulares.'],
  ['globos', 'Experimento de los globos: el globo de la botella <b>sin levadura</b> no se hincha. ¿Por qué?', ['Sin levadura no hay fermentación', 'No se libera dióxido de carbono (CO₂)'], ['Le falta oxígeno', 'Le falta luz del sol', 'Tiene demasiado azúcar'], 3, 'b5', 'Las levaduras fermentan el azúcar y sueltan CO₂, que hincha el globo. Sin levadura, nada.'],
  ['protomalo', '¿Podemos decir que <b>todos</b> los protozoos son perjudiciales? Elige lo que lo demuestra.', ['No: los saprófitos depuran las aguas residuales', 'No: algunos forman parte del zooplancton (cadena alimentaria)'], ['Sí: todos son parásitos', 'Sí: todos producen la malaria', 'No: todos hacen la fotosíntesis'], 2, 'b3', 'Hay protozoos beneficiosos: depuran aguas, fertilizan suelos y forman parte del zooplancton.'],
  ['bactuni', '¿Por qué decimos que las bacterias son <b>unicelulares y procariotas</b>?', ['Tienen una sola célula', 'Su célula no tiene núcleo: el ADN está libre en el citoplasma'], ['Tienen muchas células', 'Tienen el ADN dentro del núcleo', 'Tienen pared de quitina'], 3, 'b1', 'Unicelular = una sola célula. Procariota = sin núcleo, con el ADN suelto en el citoplasma.'],
  ['algasimpo', '¿Por qué las algas son tan importantes en el mar?', ['Producen oxígeno (O₂) con la fotosíntesis', 'El fitoplancton es la base de la cadena trófica'], ['Producen la malaria', 'Fabrican quitina', 'Se comen a los peces'], 2, 'b4', 'Producen O₂, son hábitat de peces y el fitoplancton es la base de la cadena trófica.']
].map(([key, q, good, bad, w, blk, why]) => ({ key: 'z-' + key, q, good, bad, w, blk, why }));
function q10() {
  const x = pickW(RAZ, 1)[0];
  const o = shuf([...x.good.map(t => [t, true]), ...x.bad.map(t => [t, false])]);
  return {
    tid: 'bx10', title: x.q + '<small>✏️ Contéstala primero en tu cuaderno con tus palabras. Después marca las <b>DOS</b> ideas que no pueden faltar en tu respuesta.</small>',
    parts: [{ kind: 'multi', key: x.key, blk: x.blk, pts: 1, opts: o.map(([t]) => t), ans: o.map(([, g], i) => g ? i : -1).filter(i => i >= 0), pick: 2, why: x.why, l: 'Razona · ' + x.q.replace(/<[^>]+>/g, '') }]
  };
}

/* ---------- montar un examen ---------- */
function makeExam(seed, proc, mul) {
  RND = rng(seed); WMUL = mul || (() => 1); TAKEN = new Set();
  /* primero lo que más importa (protozoos, el proceso y la de razonar); después, el resto sin pistas cruzadas */
  const byTid = {}; [q4(), q5(proc), q10(), q9(), q8(), q6(), q1(), q3(), q2(), q7()].forEach(q => byTid[q.tid] = q);
  const qs = Object.keys(TOP).map(t => byTid[t]);
  RND = Math.random; WMUL = () => 1;
  return qs;
}
const keysOf = qs => qs.flatMap(q => q.parts.map(p => p.key));
const EXAMS = [{ id: 'A', name: 'Examen A', seed: 4101, proc: 'o-hongo', c: '#119c8f' }, { id: 'B', name: 'Examen B', seed: 4202, proc: 'o-bact', c: '#7a52c7' }, { id: 'C', name: 'Examen C', seed: 4303, proc: 'o-foto', c: '#2f6fd6' }, { id: 'S', name: 'Examen sorpresa', seed: 0, c: '#e07a10', desc: 'Preguntas nuevas cada vez · se fija en tus fallos' }];
/* A, B y C se reparten el temario: lo que ya salió en uno pesa menos en el siguiente (pero lo que más falla puede repetirse) */
const FIXED = {}; (() => { const used = new Set(); EXAMS.filter(x => x.id !== 'S').forEach(x => { FIXED[x.id] = makeExam(x.seed, x.proc, k => used.has(k) ? .25 : 1); keysOf(FIXED[x.id]).forEach(k => used.add(k)) }) })();
function examFor(x) {
  if (x.id !== 'S') { // se reconstruye en el mismo orden para tener los mismos valores de partida
    const used = new Set(); let out;
    for (const e of EXAMS.filter(e => e.id !== 'S')) { const qs = makeExam(e.seed, e.proc, k => used.has(k) ? .25 : 1); keysOf(qs).forEach(k => used.add(k)); if (e.id === x.id) { out = qs; break } }
    return out;
  }
  const H = S.hist || {};
  return makeExam(Math.floor(Math.random() * 1e9), null, k => { const h = H[k]; if (!h) return 1; if (!h.last) return 3; return h.ok >= 2 && h.ok / h.n >= .75 ? .5 : 1 });
}

/* ---------- corrección de una parte ---------- */
const normTxt = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/₂/g, '2').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(el|la|los|las|un|una|unos|unas) /, '');
function lev(a, b) { const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]); for (let j = 1; j <= n; j++)d[0][j] = j; for (let i = 1; i <= m; i++)for (let j = 1; j <= n; j++)d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n] }
function textMatch(p, raw) {
  const v0 = normTxt(raw); if (!v0) return { ok: false };
  const v = normTxt(String(raw).replace(/\(.*?\)/g, '')) || v0, acc = [...new Set([...p.acc, normTxt(p.show.replace(/ \(.*\)$/, ''))])];
  if ((p.rej || []).some(r => v === r || v === r + 's' || lev(v, r) <= 1)) return { ok: false };
  for (const a of acc) {
    if (v === a) { const base = p.show.replace(/ \(.*\)$/, ''), rawL = String(raw).replace(/\(.*?\)/g, '').trim().toLowerCase().replace(/[.,;:!¡?¿]+$/, '').replace(/^(el|la|los|las|un|una|unos|unas) /, ''); return { ok: true, exact: a === normTxt(base) ? rawL === base.toLowerCase() : true } }
    const tol = a.length >= 9 ? 2 : a.length >= 5 ? 1 : 0;
    if (lev(v, a) <= tol) return { ok: true, exact: false };
  }
  return { ok: false };
}
/* devuelve los puntos conseguidos y si está entera bien */
function grade(p, a) {
  if (p.kind === 'choice') return a === p.ans ? p.pts : 0;
  if (p.kind === 'text') return textMatch(p, a).ok ? p.pts : 0;
  if (p.kind === 'vf') {
    if (!a || a.v == null) return 0;
    if (p.v) return a.v === true ? p.pts : 0;
    if (a.v !== false) return 0;
    if (!p.fix) return p.pts;
    return p.pts / 2 + (a.fix === 0 ? p.pts / 2 : 0);
  }
  if (p.kind === 'order') return Array.isArray(a) && a.length === p.steps.length && a.every((m, j) => p.shown[m] === j) ? p.pts : 0;
  if (p.kind === 'multi') return Array.isArray(a) ? Math.round(a.filter(i => p.ans.includes(i)).length * p.pts / p.ans.length * 100) / 100 : 0;
  return 0;
}
function answeredPart(p, a) {
  if (p.kind === 'choice') return a != null;
  if (p.kind === 'text') return !!normTxt(a);
  if (p.kind === 'vf') return a && (a.v === true || (a.v === false && (!p.fix || a.fix != null)));
  if (p.kind === 'order') return Array.isArray(a) && a.length === p.steps.length && a.every(m => m != null);
  if (p.kind === 'multi') return Array.isArray(a) && a.length === p.pick;
  return false;
}

/* ---------- estado y cuenta ---------- */
const APP = 'bio-exam', KEY = 'laura-bio-exam-v1';
let S = { stars: {}, best: {}, tries: {}, hist: {}, log: [], diploma: 0 };
try { const r = localStorage.getItem(KEY); if (r) S = Object.assign(S, JSON.parse(r)) } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { } if (window.Cuenta) Cuenta.save(APP, S) };
const show = id => $$('.scr').forEach(s => s.classList.toggle('on', s.id === id));
const sheet = h => { $('#sheet').innerHTML = h; $('#over').classList.add('on') }, closeSheet = () => $('#over').classList.remove('on');
$('#over').onclick = e => { if (e.target.id === 'over') closeSheet() };
const gradeLab = n => n >= 9 ? ['Sobresaliente', '🏅', '#2fa866'] : n >= 7 ? ['Notable', '🌟', '#119c8f'] : n >= 6 ? ['Bien', '👍', '#7a52c7'] : n >= 5 ? ['Aprobado', '✅', '#e07a10'] : ['¡A repasar!', '💪', '#d9467a'];
const prep = () => Math.round(['A', 'B', 'C'].reduce((a, k) => a + (S.best[k] || 0), 0) / 3 * 10);
let AC;
function tone(ok, big) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const seq = big ? [660, 880, 1100] : ok ? [660, 880] : [300, 220]; seq.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = ok ? 'triangle' : 'sine'; o.frequency.value = f; g.gain.setValueAtTime(.0001, AC.currentTime + i * .1); g.gain.exponentialRampToValueAtTime(.15, AC.currentTime + i * .1 + .02); g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + i * .1 + .18); o.connect(g).connect(AC.destination); o.start(AC.currentTime + i * .1); o.stop(AC.currentTime + i * .1 + .2) }) } catch (e) { } }
function tap() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = 520; g.gain.setValueAtTime(.0001, AC.currentTime); g.gain.exponentialRampToValueAtTime(.06, AC.currentTime + .01); g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + .08); o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + .1) } catch (e) { } }
function confetti() { const c = document.createElement('div'); c.className = 'confetti'; const cols = ['#119c8f', '#2f6fd6', '#ef8a17', '#d9467a', '#7a52c7', '#2fa866']; for (let i = 0; i < 60; i++) { const e = document.createElement('i'); e.style.left = Math.random() * 100 + '%'; e.style.background = cols[i % 6]; e.style.animationDelay = Math.random() * .5 + 's'; e.style.animationDuration = 1.2 + Math.random() * .9 + 's'; c.appendChild(e) } document.body.appendChild(c); setTimeout(() => c.remove(), 2600) }
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- portada ---------- */
function daysLeft() { const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((EXAM_DAY - t) / 864e5) }
function nextExam() { const pend = EXAMS.filter(x => x.id !== 'S' && S.best[x.id] == null); if (pend.length) return pend[0].id; const low = EXAMS.filter(x => x.id !== 'S' && (S.best[x.id] || 0) < 7).sort((a, b) => (S.best[a.id] || 0) - (S.best[b.id] || 0)); return low.length ? low[0].id : 'S' }
function home() {
  show('home'); const d = daysLeft();
  $('#count').innerHTML = d < 0 ? '' : `<span class="count ${d <= 1 ? 'hoy' : ''}">📅 Examen de Microorganismos: ${d === 0 ? '<b>¡es hoy! Mucha suerte 🍀</b>' : d === 1 ? '<b>¡es mañana!</b>' : `viernes 4 de diciembre · quedan <b>${d} días</b>`}</span>`;
  const tried = Object.keys(S.best).length, best = Math.max(0, ...Object.values(S.best)), nx = nextExam(), p = prep();
  const msg = !tried ? '¡Hola, Laura! Soy <b>Micro</b>. Ya te sabes todo el tema… ¿pero lo sabrías <b>en un examen</b>? Aquí tienes simulacros como los de clase: <b>10 preguntas, nota sobre 10</b>, y no ves la corrección hasta entregar. Empieza por el <b>Examen A</b>. 🔬'
    : S.diploma ? `¡Tienes el <b>diploma</b>! 🎓 Ahora, para no oxidarte, prueba el <b>examen sorpresa</b>: cambia cada vez y se fija en lo que fallas.`
      : `Tu mejor nota: <b>${nota(best)}</b>. ${nx === 'S' ? '¡A por el sorpresa!' : `Te toca el <b>Examen ${nx}</b>.`} ${best >= 9 ? '¡Vas como un cohete! 🚀' : 'Cada examen que haces te prepara mejor. 💪'}`;
  $('#hguide').innerHTML = guide(tried ? (best >= 7 ? 'wow' : 'happy') : 'happy', msg);
  $('#prep').innerHTML = `<div class="prep"><h3>🌡️ ¿Lista para el examen?</h3><div class="row"><div class="bar"><i style="width:${p}%"></i></div><span class="pc">${p} %</span></div>
    <div class="dip">🎓 Diploma de Micro: 7 o más en A, B y C<span class="sl">${['A', 'B', 'C'].map(k => `<i class="${(S.best[k] || 0) >= 7 ? 'on' : ''}">${(S.best[k] || 0) >= 7 ? '✓' : k}</i>`).join('')}</span></div>
    ${S.diploma ? '<div style="text-align:center;margin-top:6px"><button id="seeDip" style="text-decoration:underline;font-weight:800;color:#8a6200">Ver mi diploma 🎓</button></div>' : ''}</div>`;
  if ($('#seeDip')) $('#seeDip').onclick = diplomaSheet;
  $('#exams').innerHTML = EXAMS.map(x => { const b = S.best[x.id]; return `<button class="exc ${x.id === nx ? 'next' : ''}" data-id="${x.id}" style="--c:${x.c}"><span class="ei">${x.id === 'S' ? '🎲' : x.id}</span><span><h3>${x.name}</h3><p>${x.desc || '10 preguntas · todo el tema'}${S.tries[x.id] ? ` · ${S.tries[x.id]} intento${S.tries[x.id] > 1 ? 's' : ''}` : ''}</p>${x.id === nx ? '<span class="nx">▶ Te toca este</span>' : ''}</span><span class="best">${b != null ? `${nota(b)}<small>${gradeLab(b)[1]} mejor nota</small>` : '<small>sin hacer</small>'}</span></button>` }).join('');
  $$('.exc').forEach(b => b.onclick = () => start(EXAMS.find(x => x.id === b.dataset.id)));
}

/* ---------- el examen ---------- */
let EX = null, clockIv = null;
function start(x) {
  EX = { x, qs: examFor(x), cur: 0, t0: Date.now() }; EX.ans = EX.qs.map(q => q.parts.map(() => null));
  $('#etitle').textContent = '🔬 ' + x.name; show('exam');
  clearInterval(clockIv); const tick = () => $('#clock').textContent = '⏱️ ' + Math.floor((Date.now() - EX.t0) / 60000) + ' min · sin corrección hasta entregar'; tick(); clockIv = setInterval(tick, 15000);
  $('#eback').onclick = () => { if (confirm('¿Salir del examen? Se perderán tus respuestas.')) { clearInterval(clockIv); home() } };
  if (window.Cuenta) Cuenta.ev('exam-start', { id: x.id });
  renderQ();
}
const qAnswered = i => EX.qs[i].parts.every((p, k) => answeredPart(p, EX.ans[i][k]));
const optHTML = ([t, s]) => `${t}${s ? `<small>${s}</small>` : ''}`;
function partHTML(p, k, a, n) {
  const ln = n > 1 ? `<span class="ln">${String.fromCharCode(97 + k)}</span>` : '';
  if (p.kind === 'choice') return `<div class="qp" data-k="${k}"><div class="plab">${ln}${p.fig ? `<span class="pfig">${IC[p.fig]}</span>` : ''}<span>${p.label}${p.sub ? `<small>${p.sub}</small>` : ''}</span></div><div class="chips ${p.col ? 'col' : ''}">${p.opts.map((o, j) => `<button data-j="${j}" class="${a === j ? 'on' : ''}">${optHTML(o)}</button>`).join('')}</div></div>`;
  if (p.kind === 'text') return `<div class="qp" data-k="${k}"><div class="plab">${ln}<span class="fill">${p.pre} <input type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="next" value="${esc(a || '')}" aria-label="Escribe la palabra">.</span></div></div>`;
  if (p.kind === 'vf') return `<div class="qp" data-k="${k}"><div class="plab">${ln}<span class="stmt">${p.s}</span></div><div class="vf"><button data-v="1" class="${a && a.v === true ? 'on' : ''}">V</button><button data-v="0" class="${a && a.v === false ? 'on' : ''}">F</button></div>${p.fix && a && a.v === false ? `<div class="fix"><p>✏️ Corrígela: en lugar de lo subrayado, pon…</p><div class="chips">${p.fixShown.map(j => `<button data-f="${j}" class="${a.fix === j ? 'on' : ''}">${p.fix[j]}</button>`).join('')}</div></div>` : ''}</div>`;
  if (p.kind === 'order') { const A = a || []; return `<div class="qp" data-k="${k}">${n > 1 ? `<div class="plab"><span class="ln">a</span><span>Pon los pasos en orden</span></div>` : ''}<div class="oslots">${p.steps.map((_, j) => `<button class="oslot ${A[j] != null ? 'full' : ''}" data-j="${j}"><b>${j + 1}</b><span>${A[j] != null ? p.steps[p.shown[A[j]]] : 'Toca un paso de abajo'}</span></button>`).join('')}</div><div class="opool">${p.shown.map((s, m) => A.includes(m) ? '' : `<button data-m="${m}">${p.steps[s]}</button>`).join('')}</div></div>` }
  if (p.kind === 'multi') { const A = a || []; return `<div class="qp" data-k="${k}"><p class="mcount">Elegidas: <b>${A.length}</b> de ${p.pick}</p><div class="chips col">${p.opts.map((o, j) => `<button data-j="${j}" class="${A.includes(j) ? 'on' : ''}">${A.includes(j) ? '☑️ ' : '⬜ '}${o}</button>`).join('')}</div></div>` }
}
function renderQ() {
  const i = EX.cur, q = EX.qs[i], A = EX.ans[i], pts = q.parts.reduce((a, p) => a + p.pts, 0), last = EX.qs.length - 1;
  q.parts.forEach(p => { if (p.kind === 'vf' && p.fix && !p.fixShown) p.fixShown = shuf(p.fix.map((_, j) => j)) });
  $('#qdots').innerHTML = EX.qs.map((_, k) => `<button class="${k === i ? 'cur' : qAnswered(k) ? 'done' : ''}" data-k="${k}">${k + 1}</button>`).join('');
  $$('#qdots button').forEach(b => b.onclick = () => { EX.cur = +b.dataset.k; renderQ() });
  $('#body').innerHTML = `<div class="qcard"><span class="qtag">Pregunta ${i + 1} de 10 · ${TOP[q.tid]}</span><span class="qpts">${nota(pts)} punto${pts === 1 ? '' : 's'}</span><div class="qtitle">${q.title}</div>${q.figHTML ? `<div class="qfig">${q.figHTML}</div>` : ''}${q.parts.map((p, k) => partHTML(p, k, A[k], q.parts.length)).join('')}</div>
    <div class="enav">${i ? '<button class="big alt" id="prev" style="flex:1">← Anterior</button>' : ''}${i < last ? '<button class="big" id="nextq" style="flex:2">Siguiente →</button>' : '<button class="big go" id="deliver" style="flex:2">✅ Entregar el examen</button>'}</div>${i < last ? '<button class="big alt" id="deliver2" style="font-size:15px;padding:10px">Entregar ya</button>' : ''}`;
  bindParts(q, A, () => markDots());
  const nx = $('#nextq'); if (nx) nx.onclick = () => { EX.cur++; renderQ() };
  const pv = $('#prev'); if (pv) pv.onclick = () => { EX.cur--; renderQ() };
  [$('#deliver'), $('#deliver2')].forEach(b => b && (b.onclick = deliverAsk));
  $('#body').scrollTop = 0;
}
/* enlaza los controles de las partes (examen): guardan la respuesta sin corregir */
function bindParts(q, A, changed) {
  $$('#body .qp').forEach(el => {
    const k = +el.dataset.k, p = q.parts[k];
    const redraw = () => { el.outerHTML = partHTML(p, k, A[k], q.parts.length); bindParts(q, A, changed) };
    if (p.kind === 'choice') el.querySelectorAll('.chips button').forEach(b => b.onclick = () => { A[k] = +b.dataset.j; tap(); el.querySelectorAll('.chips button').forEach(x => x.classList.toggle('on', x === b)); changed() });
    if (p.kind === 'text') { const inp = el.querySelector('input'); inp.oninput = () => { A[k] = inp.value; changed() }; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const all = $$('#body .fill input'), n = all.indexOf(inp); if (all[n + 1]) all[n + 1].focus(); else inp.blur() } } }
    if (p.kind === 'vf') {
      el.querySelectorAll('.vf button').forEach(b => b.onclick = () => { const v = b.dataset.v === '1'; A[k] = { v, fix: A[k] && A[k].v === v ? A[k].fix : null }; tap(); redraw(); changed() });
      el.querySelectorAll('.fix button').forEach(b => b.onclick = () => { A[k].fix = +b.dataset.f; tap(); el.querySelectorAll('.fix button').forEach(x => x.classList.toggle('on', x === b)); changed() });
    }
    if (p.kind === 'order') {
      el.querySelectorAll('.opool button').forEach(b => b.onclick = () => { const cur = A[k] || []; const j = p.steps.findIndex((_, s) => cur[s] == null); if (j < 0) return; cur[j] = +b.dataset.m; A[k] = cur; tap(); redraw(); changed() });
      el.querySelectorAll('.oslot.full').forEach(b => b.onclick = () => { const cur = A[k]; cur[+b.dataset.j] = null; A[k] = cur; redraw(); changed() });
    }
    if (p.kind === 'multi') el.querySelectorAll('.chips button').forEach(b => b.onclick = () => { let cur = (A[k] || []).slice(); const j = +b.dataset.j; if (cur.includes(j)) cur = cur.filter(x => x !== j); else { cur.push(j); if (cur.length > p.pick) cur.shift() } A[k] = cur; tap(); redraw(); changed() });
  });
}
function markDots() { $$('#qdots button').forEach((b, k) => b.classList.toggle('done', k !== EX.cur && qAnswered(k))) }
function deliverAsk() {
  const left = EX.qs.map((_, k) => k).filter(k => !qAnswered(k));
  if (!left.length) return deliver();
  sheet(`${MIC('think')}<h2>¿Entregar ya?</h2><p>Te ${left.length === 1 ? 'falta por completar la pregunta' : 'faltan por completar las preguntas'} <b>${left.map(k => k + 1).join(', ')}</b>. En el examen de verdad, ¡intenta no dejar nada en blanco!</p><button class="big" id="dk">Volver y completar</button><button class="big alt" id="dy">Entregar así</button>`);
  $('#dk').onclick = () => { closeSheet(); EX.cur = left[0]; renderQ() }; $('#dy').onclick = () => { closeSheet(); deliver() };
}

/* ---------- entregar y corregir ---------- */
function deliver() {
  clearInterval(clockIv);
  const mins = Math.max(1, Math.round((Date.now() - EX.t0) / 60000)), before = prep();
  const res = EX.qs.map((q, i) => { const got = q.parts.map((p, k) => grade(p, EX.ans[i][k])); return { q, got, sum: got.reduce((a, b) => a + b, 0), tot: q.parts.reduce((a, p) => a + p.pts, 0) } });
  const n = Math.round(res.reduce((a, r) => a + r.sum, 0) * 100) / 100, x = EX.x;
  const wasBest = S.best[x.id];
  S.tries[x.id] = (S.tries[x.id] || 0) + 1; if (wasBest == null || n > wasBest) S.best[x.id] = n; if (n >= 5 && x.id !== 'S') S.stars[x.id] = 1;
  S.hist = S.hist || {};
  res.forEach((r, i) => r.q.parts.forEach((p, k) => { const h = S.hist[p.key] || (S.hist[p.key] = { n: 0, ok: 0, last: 0 }); const ok = r.got[k] === p.pts; h.n++; if (ok) h.ok++; h.last = ok ? 1 : 0 }));
  S.log = (S.log || []).concat([{ id: x.id, n, t: Date.now(), m: mins }]).slice(-30);
  const newDip = !S.diploma && ['A', 'B', 'C'].every(k => (S.best[k] || 0) >= 7); if (newDip) S.diploma = Date.now();
  save();
  if (window.Cuenta) {
    res.forEach((r, i) => r.q.parts.forEach((p, k) => Cuenta.ev('q', { b: r.q.tid, m: 'examen', id: p.key, l: p.l.length > 70 ? p.l.slice(0, 68) + '…' : p.l, ok: r.got[k] === p.pts, first: true })));
    Cuenta.ev('exam', { id: x.id, nota: n, min: mins, mal: res.filter(r => r.sum < r.tot).map(r => TOP[r.q.tid]) });
  }
  EX.res = res; EX.nota = n; EX.mins = mins; EX.before = before; EX.newBest = wasBest != null && n > wasBest;
  results();
  if (n >= 5) { confetti(); tone(true, true) } else tone(false);
  if (newDip) setTimeout(diplomaSheet, 1400);
}
function showAns(p, a) {
  if (a == null || (p.kind === 'text' && !normTxt(a)) || (Array.isArray(a) && !a.some(x => x != null)) || (p.kind === 'vf' && a.v == null)) return '<i>sin contestar</i>';
  if (p.kind === 'choice') return p.opts[a][0];
  if (p.kind === 'text') return esc(a);
  if (p.kind === 'vf') return (a.v ? 'V' : 'F') + (p.fix && a.v === false ? (a.fix != null ? ` → «${p.fix[a.fix]}»` : ' (sin corregir)') : '');
  if (p.kind === 'order') return '<br>' + a.map((m, j) => m == null ? `${j + 1}. —` : `${j + 1}. ${p.steps[p.shown[m]]}`).join('<br>');
  if (p.kind === 'multi') return a.map(i => `«${p.opts[i]}»`).join(' y ');
}
function showRight(p) {
  if (p.kind === 'choice') return p.opts[p.ans][0];
  if (p.kind === 'text') return p.show;
  if (p.kind === 'vf') return p.v ? 'V' : 'F' + (p.fix ? ` → «${p.fix[0]}»` : '');
  if (p.kind === 'order') return '<br>' + p.steps.map((s, j) => `${j + 1}. ${s}`).join('<br>');
  if (p.kind === 'multi') return p.ans.map(i => `«${p.opts[i]}»`).join(' y ');
}
function partLine(p, a, got) {
  const ok = got === p.pts, half = got > 0 && !ok;
  const head = p.kind === 'choice' ? `${p.fig ? `<span style="display:inline-block;width:54px;vertical-align:middle">${IC[p.fig]}</span> ` : ''}<b>${p.label}</b>` : p.kind === 'text' ? `<b>${p.pre} ___</b>` : p.kind === 'vf' ? `<b>${p.s}</b>` : '';
  const spell = p.kind === 'text' && ok && (() => { const m = textMatch(p, a); return !m.exact })() ? ` <span class="muted">(se escribe «${p.show}»)</span>` : '';
  return `<div class="rline">${head}<div>${ok ? '✅' : half ? '🟡' : '❌'} Tu respuesta: <span class="${ok ? 'right' : 'yours'}">${showAns(p, a)}</span>${spell}${ok ? '' : ` · correcta: <span class="right">${showRight(p)}</span>`}</div>${ok ? '' : `<div class="w">💡 ${p.why}</div>`}</div>`;
}
function results() {
  const { res, nota: n, mins, x } = EX, [lab, ic, col] = gradeLab(n), wrongParts = [];
  res.forEach((r, i) => r.q.parts.forEach((p, k) => { if (r.got[k] < p.pts) wrongParts.push({ q: r.q, p, a: EX.ans[i][k] }) }));
  const blocks = [...new Set(wrongParts.map(w => w.p.blk))].sort();
  const after = prep(), perfect = res.filter(r => r.sum === r.tot).length;
  show('result');
  $('#result').innerHTML = `<h1>${x.name}: corrección</h1>
    <div class="stamp" style="--c:${col}"><div class="nota">${nota(n)}<small>/10</small></div><span class="lab">${ic} ${lab}</span><p>${perfect} de 10 preguntas perfectas · ${mins} min${EX.newBest ? ' · 🏆 ¡tu mejor nota en este examen!' : ''}</p>${x.id !== 'S' && after > EX.before ? `<span class="up">🌡️ Preparación: ${EX.before} % → ${after} % ⬆️</span>` : ''}</div>
    ${guide(n >= 7 ? 'wow' : n >= 5 ? 'happy' : 'think', n >= 9 ? '¡Impresionante! Así se llega al examen del viernes. 🏆' : n >= 5 ? `¡Aprobado! ${wrongParts.length ? 'Ahora lo importante: <b>repite los fallos con ayuda</b>. Así no se te escapan el viernes.' : ''}` : 'Tranquila: para eso están los exámenes de prueba. <b>Repite los fallos con ayuda</b> y vuelve a intentarlo. ¡Verás cómo sube! 💪')}
    ${wrongParts.length ? `<button class="big" id="redo">🔁 Repetir los fallos con ayuda (${wrongParts.length})</button>` : ''}
    <div class="rlist">${res.map((r, i) => `<details class="ritem ${r.sum === r.tot ? 'r-ok' : r.sum > 0 ? 'r-half' : 'r-no'}" ${r.sum < r.tot ? 'open' : ''}><summary><span class="rk">${r.sum === r.tot ? '✅' : r.sum > 0 ? '🟡' : '❌'}</span><span>${i + 1}. ${TOP[r.q.tid]}</span><span class="rp">${nota(r.sum)} / ${nota(r.tot)}</span></summary>
      <div class="rb"><div style="font-weight:700;color:var(--muted);margin-bottom:4px">${r.q.title.replace(/<small>.*<\/small>/, '')}</div>${r.q.figHTML ? `<div class="qfig" style="max-width:200px">${r.q.figHTML}</div>` : ''}${r.q.parts.map((p, k) => partLine(p, EX.ans[i][k], r.got[k])).join('')}</div></details>`).join('')}</div>
    ${n < 8 ? `<a class="big" href="../esquema/" style="display:block;text-align:center;background:#7a52c7;box-shadow:0 3px 0 #5a3a9c;margin-bottom:12px">🧠 Para que se te quede: el esquema</a>` : ''}
    ${blocks.length ? `<div class="tips" style="margin-bottom:12px"><h3>📚 Para repasar en el tema</h3><div class="topics">${blocks.map(b => `<a href="${blkLink(b)}">${BLKN[b]} →</a>`).join('')}</div></div>` : ''}
    <button class="big" id="again">📝 Hacer otro examen</button><button class="big alt" id="same">${x.id === 'S' ? '🎲 Otro examen sorpresa' : '🔁 Repetir este examen'}</button>`;
  $('#result').scrollTop = 0;
  if ($('#redo')) $('#redo').onclick = () => redo(wrongParts);
  $('#again').onclick = home; $('#same').onclick = () => start(x);
}
function diplomaSheet() {
  const me = window.Cuenta && Cuenta.me, name = me ? (me.name || me.user) : 'Laura', d = new Date(S.diploma || Date.now());
  sheet(`<div class="diploma"><div style="font-size:40px">🎓</div><h3>Diploma de Micro</h3><p>Se concede a</p><div class="who">${esc(name)}</div><p>por sacar un 7 o más en los tres exámenes de prueba de <b>Microorganismos</b>.</p><p style="font-size:13px">¡Lista para el examen! · ${d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}</p><span class="seal">🏅</span></div>${guide('wow', `¡Lo has conseguido! ${(d => d === 0 ? 'Hoy' : d === 1 ? 'Mañana' : d > 1 ? 'El viernes' : 'En tu próximo examen')(daysLeft())}, en el examen, acuérdate: <b>lee bien cada pregunta</b> y piensa antes de contestar. ¡Tú puedes! 💚`)}<button class="big" onclick="document.getElementById('over').classList.remove('on')">¡Gracias, Micro!</button>`);
  confetti(); tone(true, true);
}

/* ---------- repetir los fallos con ayuda: corrección al momento y explicación ---------- */
function redo(list) {
  show('exam'); $('#etitle').textContent = '🔁 Repaso de los fallos'; $('#clock').textContent = 'Con corrección al momento'; $('#qdots').innerHTML = '';
  $('#eback').onclick = () => results();
  let k = 0, firstOk = 0;
  const one = () => {
    if (k >= list.length) {
      $('#body').innerHTML = `<div class="pcard" style="text-align:center">${MIC('wow')}<h2>¡Repaso terminado!</h2><p style="font-weight:700;color:var(--muted)">${firstOk} de ${list.length} a la primera. Ahora que los has entendido, prueba otro examen y verás cómo sube la nota. 💪</p></div><button class="big" id="again2">📝 Hacer otro examen</button><button class="big alt" id="back2">Volver a la corrección</button>`;
      $('#again2').onclick = home; $('#back2').onclick = results; confetti(); tone(true, true); return;
    }
    const { q, p } = list[k];
    $('#body').innerHTML = `<div class="pbar"><i style="width:${100 * k / list.length}%"></i></div><div class="pcard"><span class="qtag">Fallo ${k + 1} de ${list.length} · ${TOP[q.tid]}</span><div class="qtitle">${q.title.replace(/<small>.*<\/small>/, '')}</div>${q.figHTML ? `<div class="qfig">${q.figHTML}</div>` : ''}<div id="pp"></div><div id="pfb"></div></div><div id="pnext"></div>`;
    practice($('#pp'), p, first => {
      if (first) firstOk++;
      if (window.Cuenta) Cuenta.ev('q', { b: q.tid, m: 'repaso', id: p.key + ':repaso', l: 'Repaso · ' + p.l.slice(0, 60), ok: first, first: false });
      k++; $('#pnext').innerHTML = `<button class="big" id="nx">${k < list.length ? 'Siguiente →' : 'Terminar'}</button>`; $('#nx').onclick = one; $('#nx').scrollIntoView({ block: 'end', behavior: 'smooth' });
    });
    $('#body').scrollTop = 0;
  };
  one();
}
function fb(ok, why, extra) { $('#pfb').innerHTML = `<div class="fb ${ok ? 'okk' : 'no'}">${MIC(ok ? 'happy' : 'oops')}<div class="t"><strong>${ok ? pk(['¡Bien!', '¡Eso es!', '¡Ahora sí!', '¡Genial!']) : pk(['¡Casi!', 'Uy, no era esa', 'No pasa nada'])}</strong>${why}${extra || ''}</div></div>` }
const pk = a => a[Math.floor(Math.random() * a.length)];
/* una parte en modo práctica: hay que acertarla para seguir; done(primeraVez) */
function practice(host, p, done) {
  let tries = 0; const finish = () => done(tries === 0);
  if (p.kind === 'choice') {
    host.innerHTML = `<div class="plab">${p.fig ? `<span class="pfig">${IC[p.fig]}</span>` : ''}<span>${p.label}${p.sub ? `<small>${p.sub}</small>` : ''}</span></div><div class="chips ${p.col ? 'col' : ''}">${p.opts.map((o, j) => `<button data-j="${j}">${optHTML(o)}</button>`).join('')}</div>`;
    host.querySelectorAll('button').forEach(b => b.onclick = () => { const j = +b.dataset.j, ok = j === p.ans; tone(ok); if (ok) { b.classList.add('ok'); host.querySelectorAll('button').forEach(x => { x.disabled = true; if (x !== b) x.classList.add('dim') }); fb(true, p.why); finish() } else { tries++; b.classList.add('bad'); b.disabled = true; fb(false, p.why + '<br><b>Prueba otra vez.</b>') } });
  }
  if (p.kind === 'text') {
    host.innerHTML = `<div class="plab"><span class="fill">${p.pre} <input type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done">.</span></div><button class="big" id="chk">Comprobar</button>`;
    const inp = host.querySelector('input'), chk = host.querySelector('#chk');
    const go = () => { if (!normTxt(inp.value)) return; const m = textMatch(p, inp.value); tone(m.ok);
      if (m.ok) { inp.disabled = true; chk.remove(); inp.style.borderColor = 'var(--ok)'; fb(true, p.why, m.exact ? '' : `<br>Ojo: se escribe <b>«${p.show}»</b>.`); finish() }
      else { tries++; inp.style.borderColor = 'var(--bad)'; fb(false, tries === 1 ? `Pista: empieza por <b>«${p.show.slice(0, Math.min(3, p.show.length - 2))}…»</b>.` : `Es <b>«${p.show}»</b>. ${p.why}<br><b>Escríbela tú para que se te quede.</b>`); inp.select() } };
    chk.onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go() } }; setTimeout(() => inp.focus(), 50);
  }
  if (p.kind === 'vf') {
    const fixShown = p.fix ? shuf(p.fix.map((_, j) => j)) : null;
    host.innerHTML = `<div class="plab"><span class="stmt">${p.s}</span></div><div class="vf"><button data-v="1">V</button><button data-v="0">F</button></div><div id="pfix"></div>`;
    host.querySelectorAll('.vf button').forEach(b => b.onclick = () => { const v = b.dataset.v === '1', ok = v === p.v; tone(ok);
      if (!ok) { tries++; b.classList.add('bad'); b.disabled = true; fb(false, `Piénsalo otra vez: ${p.v ? 'esta frase es correcta' : 'algo de esta frase está mal'}.`); return }
      b.classList.add('ok'); host.querySelectorAll('.vf button').forEach(x => x.disabled = true);
      if (p.v || !p.fix) { fb(true, p.why); return finish() }
      fb(true, '¡Es falsa! Ahora corrígela: ¿qué hay que poner en lugar de lo subrayado?');
      host.querySelector('#pfix').innerHTML = `<div class="fix"><div class="chips">${fixShown.map(j => `<button data-f="${j}">${p.fix[j]}</button>`).join('')}</div></div>`;
      host.querySelectorAll('#pfix button').forEach(c => c.onclick = () => { const ok2 = +c.dataset.f === 0; tone(ok2); if (ok2) { c.classList.add('ok'); host.querySelectorAll('#pfix button').forEach(x => { x.disabled = true; if (x !== c) x.classList.add('dim') }); fb(true, p.why); finish() } else { tries++; c.classList.add('bad'); c.disabled = true; fb(false, 'Esa no la corrige. Prueba otra.') } });
    });
  }
  if (p.kind === 'order') {
    const shown = shuf(p.steps.map((_, i) => i)); let cur = [];
    const draw = () => {
      host.innerHTML = `<div class="oslots">${p.steps.map((_, j) => `<div class="oslot ${cur[j] != null ? 'full ok' : ''}"><b>${j + 1}</b><span>${cur[j] != null ? p.steps[cur[j]] : '…'}</span></div>`).join('')}</div><div class="opool">${shown.filter(s => !cur.includes(s)).map(s => `<button data-s="${s}">${p.steps[s]}</button>`).join('')}</div>`;
      host.querySelectorAll('.opool button').forEach(b => b.onclick = () => { const s = +b.dataset.s, ok = s === cur.length; tone(ok);
        if (!ok) { tries++; b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 600); fb(false, `Ese no va en el paso ${cur.length + 1}. ${p.why}`); return }
        cur.push(s); if (cur.length === p.steps.length) { draw(); fb(true, p.why); finish() } else { $('#pfb').innerHTML = ''; draw() } });
    }; draw();
  }
  if (p.kind === 'multi') {
    let sel = [];
    const draw = (lock) => { host.innerHTML = `<p class="mcount">Marca las <b>${p.pick}</b> ideas que no pueden faltar.</p><div class="chips col">${p.opts.map((o, j) => `<button data-j="${j}" class="${lock ? (p.ans.includes(j) ? 'ok' : sel.includes(j) ? 'bad' : 'dim') : sel.includes(j) ? 'on' : ''}" ${lock ? 'disabled' : ''}>${o}</button>`).join('')}</div>${lock ? '' : `<button class="big" id="chk" ${sel.length === p.pick ? '' : 'disabled style="opacity:.5"'}>Comprobar</button>`}`;
      if (lock) return;
      host.querySelectorAll('.chips button').forEach(b => b.onclick = () => { const j = +b.dataset.j; if (sel.includes(j)) sel = sel.filter(x => x !== j); else { sel.push(j); if (sel.length > p.pick) sel.shift() } tap(); draw() });
      const c = host.querySelector('#chk'); if (c) c.onclick = () => { if (sel.length !== p.pick) return; const good = sel.filter(j => p.ans.includes(j)).length, ok = good === p.pick; tone(ok);
        if (ok) { draw(true); fb(true, p.why); finish() } else { tries++; fb(false, `${good ? 'Una está bien, pero la otra no.' : 'Ninguna de las dos es clave.'} Pista: ${p.why}`); sel = sel.filter(j => p.ans.includes(j)); draw() } };
    }; draw();
  }
}

/* ---------- arranque ---------- */
home();
(async () => { if (!window.Cuenta) return; const me = await Cuenta.gate(); if (me) { S = Object.assign({ stars: {}, best: {}, tries: {}, hist: {}, log: [], diploma: 0 }, await Cuenta.load(APP, S)); try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { } if ($('#home').classList.contains('on')) home() } })();
window.__exam = { GROUPS, makeExam, examFor, EXAMS, FIXED, grade, answeredPart, textMatch, normTxt, get EX() { return EX }, start, get S() { return S }, deliver, POOLS: { REINOS, WORDS, VF, PROTOS, PROC, BACT, SETA_PARTS, ALGAS, IMPO, RAZ } };
})();
