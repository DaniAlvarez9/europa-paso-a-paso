/* Lengua 1º ESO · Unidad 3 · Bloque 1: EL TEXTO (págs. 74-77): propiedades (adecuación, coherencia y cohesión),
   conectores discursivos y mecanismos para no repetir (sinónimos, hiperónimos y pronombres).
   Más las fichas del aula virtual: hipónimos e hiperónimos, sinónimos y antónimos; y el truco del cuaderno de Laura:
   «la fresa es UN TIPO DE fruta» → fruta es el hiperónimo.
   OJO: en la tabla de conectores de la pág. 74 del libro, las explicaciones de argumentativos y reformuladores están
   intercambiadas; la buena es la de la pág. 91 («La unidad en 10 preguntas»), que es la que se usa aquí. */
(function () {
const { pick, shuffle } = M;
const T3 = window.T3 = window.T3 || { blocks: {}, medals: [], test: {} };
const X = (t, au) => `<div>${t}${au ? `<small>${au}</small>` : ''}</div>`;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* =====================================================================================
   Conectores
   ===================================================================================== */
const TIPO = {
  arg: { n: 'Argumentativo', ico: '💬', c: '#2f6fd6', sub: 'añadir · oponer · consecuencia', key: 'relacionan dos partes del texto: sirven para <b>añadir</b> ideas, <b>oponerlas</b> o indicar una <b>consecuencia</b>' },
  ref: { n: 'Reformulador', ico: '🔄', c: '#d1406e', sub: 'decirlo de otra manera', key: 'explican o retoman lo ya dicho <b>de otra manera</b>' },
  est: { n: 'Estructurador', ico: '🧱', c: '#e07a10', sub: 'ordenar · ejemplos', key: 'sirven para <b>ordenar</b> el texto o añadir <b>ejemplos</b> e incisos' }
};
/* [conector, tipo, para qué, frase de ejemplo (con el conector), básico?] */
const CON = [
  ['además', 'arg', 'añadir una idea', 'Es muy lista y, <mark>además</mark>, muy simpática.', 1],
  ['también', 'arg', 'añadir una idea', 'Me gusta el fútbol y <mark>también</mark> el baloncesto.', 0],
  ['incluso', 'arg', 'añadir una idea', 'Invitó a todos; <mark>incluso</mark> vino su abuela.', 0],
  ['asimismo', 'arg', 'añadir una idea', 'Hay que traer el libro y, <mark>asimismo</mark>, el cuaderno.', 0],
  ['sin embargo', 'arg', 'oponer ideas', 'Estudié mucho; <mark>sin embargo</mark>, el examen me salió mal.', 1],
  ['no obstante', 'arg', 'oponer ideas', 'Hacía frío; <mark>no obstante</mark>, salimos a pasear.', 0],
  ['en cambio', 'arg', 'oponer ideas', 'A mí me encanta el mar; a mi hermano, <mark>en cambio</mark>, la montaña.', 0],
  ['aun así', 'arg', 'oponer ideas', 'Estaba cansada; <mark>aun así</mark>, terminó los deberes.', 0],
  ['pero', 'arg', 'oponer ideas', 'Quería ir al cine, <mark>pero</mark> no tenía dinero.', 1],
  ['por tanto', 'arg', 'indicar una consecuencia', 'Ha llovido toda la noche; <mark>por tanto</mark>, el suelo está mojado.', 1],
  ['por consiguiente', 'arg', 'indicar una consecuencia', 'No entregó el trabajo; <mark>por consiguiente</mark>, tiene que repetirlo.', 1],
  ['así que', 'arg', 'indicar una consecuencia', 'No he dormido nada, <mark>así que</mark> estoy agotada.', 0],
  ['por eso', 'arg', 'indicar una consecuencia', 'Saqué un diez; <mark>por eso</mark> estoy tan contenta.', 1],
  ['en consecuencia', 'arg', 'indicar una consecuencia', 'Llegó tarde; <mark>en consecuencia</mark>, perdió el autobús.', 0],
  ['es decir', 'ref', 'explicar de otra manera', 'Es un animal ovíparo, <mark>es decir</mark>, nace de un huevo.', 1],
  ['o sea', 'ref', 'explicar de otra manera', 'Vuelvo el lunes, <mark>o sea</mark>, dentro de tres días.', 1],
  ['esto es', 'ref', 'explicar de otra manera', 'Es una planta carnívora, <mark>esto es</mark>, come insectos.', 0],
  ['mejor dicho', 'ref', 'corregir lo dicho', 'Llegó a las ocho; <mark>mejor dicho</mark>, a las ocho y media.', 1],
  ['en otras palabras', 'ref', 'explicar de otra manera', 'No has estudiado nada; <mark>en otras palabras</mark>, tienes que esforzarte más.', 0],
  ['más bien', 'ref', 'corregir lo dicho', 'No es tímido; <mark>más bien</mark>, es muy prudente.', 0],
  ['en definitiva', 'ref', 'resumir lo dicho', 'Visitamos Roma, París y Londres; <mark>en definitiva</mark>, tres capitales preciosas.', 1],
  ['dicho de otro modo', 'ref', 'explicar de otra manera', 'Ganamos cinco a cero; <mark>dicho de otro modo</mark>, les dimos una paliza.', 0],
  ['en primer lugar', 'est', 'ordenar', '<mark>En primer lugar</mark>, lavamos las verduras.', 1],
  ['en segundo lugar', 'est', 'ordenar', '<mark>En segundo lugar</mark>, las cortamos en trozos.', 0],
  ['a continuación', 'est', 'ordenar', 'Leímos el cuento y, <mark>a continuación</mark>, hicimos un dibujo.', 1],
  ['por último', 'est', 'ordenar', '<mark>Por último</mark>, recogimos la clase.', 1],
  ['para empezar', 'est', 'ordenar', '<mark>Para empezar</mark>, os presentaré el tema.', 0],
  ['por un lado', 'est', 'ordenar', '<mark>Por un lado</mark>, el móvil es útil; por otro, nos distrae.', 0],
  ['por ejemplo', 'est', 'poner un ejemplo', 'Hay frutas con mucha vitamina C, <mark>por ejemplo</mark>, la naranja.', 1],
  ['por cierto', 'est', 'añadir un inciso', 'Mañana hay examen. <mark>Por cierto</mark>, ¿vienes al cumple de Lucía?', 1]
];
const conOf = k => CON.filter(c => c[1] === k);
/* huecos: [frase con ___, correcto, mal1, mal2, explicación] (cada opción de un tipo distinto o que no encaja) */
const HUECO = [
  ['Me encanta el chocolate; ___, hoy no me apetece.', 'sin embargo', 'es decir', 'a continuación', 'Opone dos ideas (me encanta / no me apetece).'],
  ['Ha llovido toda la noche; ___, el partido se ha suspendido.', 'por tanto', 'por ejemplo', 'mejor dicho', 'Indica una consecuencia de la lluvia.'],
  ['Es un animal ovíparo, ___, nace de un huevo.', 'es decir', 'sin embargo', 'por último', 'Explica qué significa «ovíparo» con otras palabras.'],
  ['Primero lavamos las verduras; ___, las cortamos.', 'a continuación', 'sin embargo', 'es decir', 'Ordena los pasos: primero… y luego…'],
  ['Hay frutas muy ricas en vitamina C, ___, la naranja y el kiwi.', 'por ejemplo', 'por tanto', 'sin embargo', 'Pone ejemplos de esas frutas.'],
  ['Ana estudia mucho; ___, ayuda a sus compañeros.', 'además', 'es decir', 'por último', 'Añade otra idea buena sobre Ana.'],
  ['Llegó tarde; ___, llegó tardísimo: a las once.', 'mejor dicho', 'por ejemplo', 'además', 'Corrige lo que acaba de decir para precisarlo.'],
  ['Hemos visitado Roma, París y Londres; ___, tres capitales europeas.', 'en definitiva', 'sin embargo', 'a continuación', 'Resume lo dicho con otras palabras.'],
  ['En primer lugar, os presento el tema. ___, haremos preguntas.', 'Por último', 'Sin embargo', 'Es decir', 'Cierra la lista ordenada.'],
  ['Estábamos hablando de los deberes. ___, ¿vienes mañana al cumple?', 'Por cierto', 'Por tanto', 'Es decir', 'Introduce un tema nuevo, un inciso.'],
  ['El examen era difícil; ___, aprobé con un ocho.', 'aun así', 'por tanto', 'es decir', 'Opone dos ideas (difícil / aprobé).'],
  ['No he dormido nada, ___ estoy agotada.', 'así que', 'sin embargo', 'por ejemplo', 'Indica la consecuencia de no dormir.'],
  ['Esta planta es carnívora, ___, se alimenta de insectos.', 'o sea', 'sin embargo', 'en primer lugar', 'Explica qué significa «carnívora».'],
  ['A Pablo le gusta el mar; a Marta, ___, la montaña.', 'en cambio', 'por tanto', 'por ejemplo', 'Opone los gustos de los dos.'],
  ['Saqué un diez en el examen; ___, me regalaron un libro.', 'por eso', 'es decir', 'por cierto', 'Indica una consecuencia del diez.']
];
/* puzles: frases en orden correcto */
const PUZ = [
  ['Para hacer un bocadillo, en primer lugar, cortamos el pan.', 'A continuación, ponemos el jamón y el queso.', 'Por último, cerramos el pan y ¡a comer!'],
  ['Ayer quería salir a montar en bici.', 'Sin embargo, empezó a llover muchísimo.', 'Por eso, me quedé en casa viendo una película.'],
  ['El agua es imprescindible para la vida.', 'Además, cubre la mayor parte del planeta.', 'Por tanto, debemos cuidarla y no malgastarla.'],
  ['Mañana es la excursión al museo.', 'En primer lugar, nos reuniremos a las ocho en la puerta.', 'A continuación, subiremos al autobús.', 'Por último, comeremos en el parque de al lado.'],
  ['Los gatos son animales muy independientes.', 'Por ejemplo, pueden pasar horas solos sin aburrirse.', 'Sin embargo, también les gusta que los acaricien.', 'En definitiva, son unas mascotas estupendas.'],
  ['Para cuidar una planta, primero hay que elegir un sitio con luz.', 'Después, hay que regarla cuando la tierra esté seca.', 'Por último, conviene quitarle las hojas secas.'],
  ['Mi hermano quería un perro.', 'Mis padres, en cambio, preferían un gato.', 'Al final, adoptamos los dos, así que la casa es un zoo.']
];
/* coherencia: textos con una frase que no pinta nada: [frases..., índice de la intrusa] */
const INTR = [
  [['El viernes fuimos de excursión a la sierra.', 'Caminamos dos horas hasta llegar a un lago.', 'Mi prima tiene un perro que se llama Toby.', 'Allí comimos y jugamos hasta la hora de volver.'], 2],
  [['Las abejas son insectos muy importantes.', 'Gracias a ellas, muchas plantas dan fruto.', 'Ayer vi una película de miedo buenísima.', 'Por eso, debemos protegerlas.'], 2],
  [['Para preparar el examen, ordené mis apuntes.', 'Después hice un esquema de cada tema.', 'El jersey azul es mi favorito.', 'Al final, repasé con mi madre la tarde anterior.'], 2],
  [['El baloncesto se juega con dos equipos de cinco jugadores.', 'Mi abuela hace unas croquetas riquísimas.', 'Gana el equipo que mete más puntos.', 'Cada partido se divide en cuatro cuartos.'], 1],
  [['Madrid es la capital de España.', 'Tiene museos muy famosos, como el Prado.', 'Los pingüinos viven en lugares muy fríos.', 'También tiene parques enormes, como el Retiro.'], 2],
  [['Las ballenas son mamíferos, aunque vivan en el mar.', 'Mi color preferido es el verde.', 'Respiran aire, así que suben a la superficie.', 'Además, sus crías se alimentan de leche.'], 1],
  [['Los volcanes expulsan lava cuando entran en erupción.', 'La lava es roca fundida a altísima temperatura.', 'Mañana tengo clase de guitarra.', 'Al enfriarse, la lava se convierte en roca.'], 2]
];
/* ¿qué propiedad falla? [situación y texto, propiedad, explicación] */
const PROP = [
  ['Carta al director del instituto: «¡Qué pasa, tío! Mola tu insti, pero mándanos menos deberes, ¿vale?»', 'adecuacion', 'Al director se le escribe en registro <b>formal</b>: falla la <b>adecuación</b>.'],
  ['Mensaje de WhatsApp a tu mejor amiga: «Estimada Lucía: le comunico que mañana no podré asistir al parque. Atentamente, Laura.»', 'adecuacion', 'A una amiga no se le escribe tan formal: falla la <b>adecuación</b>.'],
  ['«Mañana tengo examen de Lengua. Los delfines son mamíferos. Me encanta la pizza. El examen es a las nueve.»', 'coherencia', 'Las ideas no tienen relación entre sí: falla la <b>coherencia</b>.'],
  ['«Por último, apagamos las velas. En primer lugar, compramos la tarta. A continuación, la decoramos.»', 'coherencia', 'Las ideas están desordenadas: falla la <b>coherencia</b> (la estructura).'],
  ['Un turista te pregunta cómo llegar al museo y le dices: «Sigue por ahí».', 'coherencia', 'Falta información necesaria: falla la <b>coherencia</b>.'],
  ['«Tengo un hámster. El hámster se llama Bola. El hámster come pipas. El hámster duerme de día.»', 'cohesion', 'Repite todo el rato «el hámster» y no usa pronombres ni sinónimos: falla la <b>cohesión</b>.'],
  ['«Quería ir a la playa. Llovía. Me quedé en casa.»', 'cohesion', 'Faltan conectores que unan las ideas (sin embargo, por eso): falla la <b>cohesión</b>.'],
  ['En una exposición oral, Pablo habla tan bajito que nadie le oye.', 'coherencia', 'En un texto oral, el volumen y el tono también cuentan: falla la <b>coherencia</b>.']
];
const PN = { adecuacion: '🎭 Adecuación', coherencia: '🎯 Coherencia', cohesion: '🔗 Cohesión' };
/* adecuación: [situación, adecuado, inadecuado1, inadecuado2] */
const ADEC = [
  ['Pides permiso a la directora para salir antes.', 'Buenos días, ¿podría salir hoy a las doce para ir al médico?', 'Oye, que me piro a las doce, ¿vale?', 'Hola, guapa, me voy a las doce.'],
  ['Quedas con tu amiga por WhatsApp.', '¡Quedamos a las cinco en el parque! 😊', 'Le comunico que la cita será a las 17:00 horas.', 'Estimada amiga: solicito su presencia en el parque.'],
  ['Escribes a una tienda porque tu pedido no ha llegado.', 'Buenos días: les escribo porque mi pedido aún no ha llegado. Gracias.', '¡Eh! ¿Dónde está mi paquete o qué?', 'Me habéis timado, que lo sepáis.'],
  ['Presentas un trabajo en clase.', 'Buenos días. Hoy os voy a hablar de los volcanes.', 'Bueno, pues nada, los volcanes molan y ya.', 'Ejem… volcanes… eso, que explotan.'],
  ['Felicitas a tu abuela por WhatsApp.', '¡Felicidades, abuela! Te quiero mucho ❤️', 'Muy señora mía: reciba mi felicitación.', 'Felis cumple.']
];
/* no repetir: [texto, palabra repetida, sustituto, mecanismo] */
const MEC = { sin: '🟰 Sinónimo', hip: '🌳 Hiperónimo', pro: '👉 Pronombre' };
const REP = [
  ['Vivimos en una casa pequeña. La <mark>vivienda</mark> tiene un jardín precioso.', 'casa', 'vivienda', 'sin'],
  ['El médico me recetó un jarabe. El <mark>doctor</mark> dijo que lo tomara tres días.', 'médico', 'doctor', 'sin'],
  ['El colegio está cerca. La <mark>escuela</mark> tiene un patio enorme.', 'colegio', 'escuela', 'sin'],
  ['Entré en la habitación sin hacer ruido. El <mark>cuarto</mark> estaba a oscuras.', 'habitación', 'cuarto', 'sin'],
  ['En el bosque había robles y pinos. Los <mark>árboles</mark> eran altísimos.', 'robles y pinos', 'árboles', 'hip'],
  ['Tengo un perro y un gato. Los <mark>animales</mark> se llevan genial.', 'perro y gato', 'animales', 'hip'],
  ['Plantamos margaritas y amapolas. Las <mark>flores</mark> crecieron enseguida.', 'margaritas y amapolas', 'flores', 'hip'],
  ['Compramos fresas y melón. La <mark>fruta</mark> estaba riquísima.', 'fresas y melón', 'fruta', 'hip'],
  ['El sofá es muy cómodo. Ese <mark>mueble</mark> lo compramos en rebajas.', 'sofá', 'mueble', 'hip'],
  ['Ayer vi a Marta en el parque. <mark>La</mark> saludé desde lejos.', 'Marta', 'la', 'pro'],
  ['Mi hermana toca el violín. <mark>Ella</mark> ensaya todas las tardes.', 'mi hermana', 'ella', 'pro'],
  ['Mi estuche es azul y el de Pablo, verde. El <mark>suyo</mark> es más grande.', 'el estuche de Pablo', 'suyo', 'pro'],
  ['Luis ha ganado la carrera. <mark>Él</mark> no se lo esperaba.', 'Luis', 'él', 'pro'],
  ['Esa señora vive aquí desde hace años. <mark>La</mark> conozco desde pequeña.', 'esa señora', 'la', 'pro']
];
/* hiperónimos (fichas del aula virtual y cuaderno): [hiperónimo, hipónimos] */
const HIP = [['fruta', ['fresa', 'sandía', 'melón', 'plátano', 'manzana']], ['supermercado', ['Día', 'Mercadona', 'Carrefour']], ['asignatura', ['Lengua', 'Mates', 'Historia', 'Música']],
  ['vehículo', ['coche', 'camión', 'moto', 'autobús']], ['animal', ['perro', 'gato', 'caballo', 'oveja']], ['pájaro', ['golondrina', 'colibrí', 'canario', 'gorrión']], ['cítrico', ['limón', 'naranja', 'pomelo', 'mandarina']],
  ['cereal', ['trigo', 'avena', 'maíz', 'arroz']], ['sentido', ['olfato', 'vista', 'oído', 'gusto', 'tacto']], ['herramienta', ['martillo', 'tenaza', 'destornillador', 'sierra']], ['pez', ['bacalao', 'salmón', 'trucha', 'atún']],
  ['felino', ['tigre', 'puma', 'león', 'lince']], ['cubierto', ['tenedor', 'cuchara', 'cuchillo']], ['sentimiento', ['amor', 'ira', 'odio', 'felicidad', 'tristeza']], ['planeta', ['Tierra', 'Marte', 'Júpiter', 'Venus']],
  ['flor', ['rosa', 'margarita', 'amapola', 'tulipán']], ['metal', ['oro', 'plata', 'hierro', 'cobre']], ['deporte', ['fútbol', 'baloncesto', 'tenis', 'natación']], ['continente', ['Europa', 'Asia', 'África', 'América']],
  ['electrodoméstico', ['nevera', 'lavadora', 'microondas', 'horno']], ['bebida', ['agua', 'zumo', 'leche', 'limonada']], ['mueble', ['mesa', 'silla', 'armario', 'sofá']], ['instrumento', ['guitarra', 'piano', 'violín', 'flauta']]];
/* categorías que se solapan (un pájaro también es un animal…): nunca salen como intruso ni como opción falsa */
const REL = { animal: ['pájaro', 'pez', 'felino'], fruta: ['cítrico'], pájaro: ['animal'], pez: ['animal'], felino: ['animal'], cítrico: ['fruta'] };
const related = (a, b) => a === b || (REL[a] || []).includes(b) || (REL[b] || []).includes(a);
/* sinónimos y antónimos (ficha del aula virtual) */
const SIN = [['bajar', 'descender'], ['ocultar', 'esconder'], ['principio', 'inicio'], ['camino', 'senda'], ['fatigado', 'cansado'], ['rápido', 'veloz'], ['caminar', 'andar'], ['cumbre', 'cima'],
  ['comenzar', 'empezar'], ['chillar', 'gritar'], ['cómodo', 'confortable'], ['cartera', 'monedero'], ['contento', 'alegre'], ['hermoso', 'bonito'], ['perder', 'extraviar']];
const ANT = [['principio', 'final'], ['alegría', 'tristeza'], ['acabar', 'empezar'], ['hermosa', 'fea'], ['divertido', 'aburrido'], ['pronto', 'tarde'], ['fácil', 'difícil'], ['error', 'acierto'], ['calor', 'frío'],
  ['subir', 'bajar'], ['callar', 'hablar'], ['entrar', 'salir'], ['lejos', 'cerca'], ['claro', 'oscuro'], ['valiente', 'cobarde']];
/* verdadero o falso */
const VF = [
  ['La adecuación consiste en adaptar el texto a la situación (a quién va, por qué canal…).', 1, ''],
  ['Un texto coherente puede tener divagaciones si son interesantes.', 0, 'Un texto coherente desarrolla la idea <b>sin divagaciones</b>.'],
  ['La cohesión enlaza las oraciones y los párrafos de un texto.', 1, ''],
  ['«Es decir» es un conector estructurador.', 0, '«Es decir» es <b>reformulador</b>: explica lo dicho de otra manera.'],
  ['«Sin embargo» sirve para oponer ideas.', 1, ''],
  ['«Por ejemplo» es un conector estructurador.', 1, ''],
  ['Un hiperónimo es una palabra de significado más amplio que incluye a otras.', 1, ''],
  ['Usar pronombres ayuda a no repetir palabras.', 1, ''],
  ['Un texto coherente debe dar toda la información posible: cuanta más, mejor.', 0, 'Debe dar la información necesaria, <b>ni mucho ni poco</b>.'],
  ['«Además» sirve para añadir ideas.', 1, ''],
  ['«Por consiguiente» indica una consecuencia.', 1, ''],
  ['«Fruta» es un hipónimo de «fresa».', 0, 'Al revés: la fresa es <b>un tipo de</b> fruta, así que «fruta» es el <b>hiperónimo</b>.'],
  ['«Alegre» y «contento» son antónimos.', 0, 'Significan lo mismo: son <b>sinónimos</b>.'],
  ['Las propiedades más importantes del texto son la adecuación, la coherencia y la cohesión.', 1, '']
];

/* =====================================================================================
   Ejercicios
   ===================================================================================== */
const TK = ['arg', 'ref', 'est'], TN = k => `${TIPO[k].ico} ${TIPO[k].n}`;
const whyTipo = (c, ch) => `«${c[0]}» no es ${TIPO[ch].n.toLowerCase()}: sirve para <b>${c[2]}</b>, así que es <b>${TIPO[c[1]].n.toLowerCase()}</b> (${TIPO[c[1]].key.replace(/<[^>]+>/g, '')}).`;
function exTipoCon(lvl) {
  const c = pick(lvl === 1 ? CON.filter(x => x[4]) : CON), ctx = lvl > 1;
  return { skill: 'tipocon-' + c[1], label: `Tipo de conector (${TIPO[c[1]].n.toLowerCase()})`, title: '🔗 ¿Qué tipo de conector es?',
    steps: [{ type: 'choice', keep: true, cls: 'long', q: `<div class="chooseq">${ctx ? c[3] : `«${c[0]}»`}</div>`, opts: TK.map(TN), ans: TK.indexOf(c[1]), hints: ['¿Sirve para añadir, oponer o sacar una consecuencia? ¿Para decirlo de otra manera? ¿O para ordenar y poner ejemplos?', `«${c[0]}» sirve para ${c[2]}.`],
      why: i => whyTipo(c, TK[i]), okMsg: `«${c[0]}» sirve para ${c[2]}.` }],
    sol: `«${c[0]}» → <b>${TIPO[c[1]].n}</b>: sirve para ${c[2]}.` };
}
function exHueco() {
  const [s, a, b, c, x] = pick(HUECO);
  return { skill: 'hueco', label: 'Elige el conector que encaja', title: '🧩 ¿Qué conector encaja?',
    steps: [{ type: 'choice', q: `<div class="chooseq">${s.replace('___', '<span class="gapl">___</span>')}</div>`, opts: [a, b, c], ans: 0, hints: ['Lee la frase con cada opción. ¿Cuál tiene sentido?'], why: i => `Con «${[a, b, c][i]}» no tiene sentido. ${x}`, okMsg: x }],
    sol: `${s.replace('___', '<b>' + a + '</b>')}<br>${x}` };
}
function exPuzle(lvl) {
  const p = pick(lvl === 1 ? PUZ.filter(x => x.length === 3) : PUZ);
  return { skill: 'puzle', label: 'Ordena el texto (coherencia y conectores)', title: '🧩 Ordena el texto',
    steps: [{ type: 'order', q: 'Toca las frases en el orden correcto. ¡Los conectores te dan pistas!', items: p, okMsg: 'Ahora el texto es <b>coherente</b>: las ideas van en orden.' }],
    sol: p.join(' ') };
}
function exIntruso() {
  const [fr, k] = pick(INTR);
  return { skill: 'intruso', label: 'Coherencia: encuentra la frase intrusa', title: '🕵️ ¿Qué frase sobra?',
    steps: [{ type: 'choice', keep: true, cls: 'long', q: 'Un texto coherente no se va por las ramas. ¿Qué frase <b>no tiene que ver</b> con el tema?', opts: fr, ans: k, hints: ['¿De qué trata el texto? Busca la frase que habla de otra cosa.'], why: () => 'Esa sí tiene que ver con el tema. Busca la que habla de otra cosa.', okMsg: 'Esa frase es una <b>divagación</b>: rompe la coherencia.' }],
    sol: `Sobra: «${fr[k]}»` };
}
function exProp() {
  const [t, p, x] = pick(PROP), ks = Object.keys(PN);
  return { skill: 'prop-' + p, label: 'Qué propiedad del texto falla', title: '🔍 ¿Qué propiedad falla?',
    steps: [{ type: 'choice', keep: true, cls: 'long', q: `<div class="chooseq" style="font-size:18px">${t}</div>`, opts: ks.map(k => PN[k]), ans: ks.indexOf(p), hints: ['Adecuación = situación (formal/informal). Coherencia = ideas claras, ordenadas y con la información justa. Cohesión = unir bien las frases (conectores, sin repetir).'], why: () => x, okMsg: x }],
    sol: x };
}
function exAdec() {
  const [s, ok, ...bad] = pick(ADEC), opts = [ok, ...bad];
  return { skill: 'adecuacion', label: 'Adecuación: elige el mensaje adecuado', title: '🎭 ¿Qué mensaje es adecuado?',
    steps: [{ type: 'choice', cls: 'long', q: `Situación: <b>${s}</b>`, opts, ans: 0, hints: ['¿A quién te diriges? ¿Hace falta ser formal o puedes ser coloquial?'], why: () => 'Ese mensaje no se adapta a la situación.', okMsg: 'Se adapta a la situación: es <b>adecuado</b>.' }],
    sol: ok };
}
function exMecanismo() {
  const [t, r, s, m] = pick(REP), ks = Object.keys(MEC);
  return { skill: 'mec-' + m, label: `No repetir: ${MEC[m].slice(3).toLowerCase()}`, title: '🔁 ¿Cómo se ha evitado repetir?',
    steps: [{ type: 'choice', keep: true, cls: 'long', q: `<div class="chooseq" style="font-size:18px">${t}</div>«${s}» sustituye a «${r}». ¿Qué es?`, opts: ks.map(k => MEC[k]), ans: ks.indexOf(m),
      hints: ['Sinónimo = significa lo mismo. Hiperónimo = la palabra general («un tipo de…»). Pronombre = él, ella, la, lo, suyo, este…'], why: () => m === 'hip' ? `«${s}» es la palabra general: ${r} son <b>un tipo de</b> ${s} → hiperónimo.` : m === 'sin' ? `«${s}» significa lo mismo que «${r}» → sinónimo.` : `«${s}» es un pronombre que sustituye a «${r}».`,
      okMsg: m === 'hip' ? `${cap(r)} son un tipo de ${s}: «${s}» es el <b>hiperónimo</b>.` : m === 'sin' ? `«${s}» = «${r}»: <b>sinónimos</b>.` : `«${s}» es un <b>pronombre</b>.` }],
    sol: `«${s}» → ${MEC[m]}` };
}
function exHiper(lvl) {
  const [h, hs] = pick(HIP), r = Math.random();
  if (r < .4) { const others = shuffle(HIP.filter(x => !related(x[0], h))).slice(0, 2).map(x => x[0]), ser = shuffle(hs).slice(0, 3);
    return { skill: 'hiper', label: 'Hiperónimo de una serie', title: '🌳 ¿Cuál es el hiperónimo?', steps: [{ type: 'choice', q: `<div class="chooseq">${ser.join(', ')}</div>Son todos <b>un tipo de</b>…`, opts: [h, ...others], ans: 0, hints: ['Completa: «Son un tipo de ___».'], why: () => `No: ${ser.join(', ')} son un tipo de <b>${h}</b>.`, okMsg: `«${h}» es el <b>hiperónimo</b>; ${ser.join(', ')} son sus <b>hipónimos</b>.` }], sol: `Hiperónimo: <b>${h}</b>` } }
  if (r < .75) { const ins = pick(HIP.filter(x => !related(x[0], h))), intr = pick(ins[1]), ser = shuffle(hs).slice(0, 3), opts = [intr, ...ser];
    return { skill: 'hipo', label: 'El intruso de los hipónimos', title: `🌳 ¿Cuál NO es un tipo de ${h}?`, steps: [{ type: 'choice', q: `¿Cuál <b>no</b> es un tipo de <b>${h}</b>?`, opts, ans: 0, hints: [`Prueba con cada una: «¿Es un tipo de ${h}?»`], why: i => `«${opts[i]}» sí es un tipo de ${h}.`, okMsg: `«${intr}» es un tipo de ${ins[0]}, no de ${h}.` }], sol: `<b>${intr}</b> (es un tipo de ${ins[0]})` } }
  const w = pick(hs), opts = ['🌳 Hiperónimo (la palabra general)', '🍓 Hipónimo (un tipo de…)'];
  return { skill: 'hipohiper', label: '¿Hiperónimo o hipónimo?', title: '🌳 ¿Hiperónimo o hipónimo?', steps: [{ type: 'choice', keep: true, cls: 'long', q: `En la pareja <b>${h} – ${w}</b>, ¿qué es «${w}»?`, opts, ans: 1, hints: [`¿«${w}» es un tipo de ${h}, o al revés?`], why: () => `«${w}» es <b>un tipo de</b> ${h}: es el hipónimo. El hiperónimo es «${h}».`, okMsg: `${cap(w)} es un tipo de ${h} → <b>hipónimo</b>. «${h}» es el hiperónimo.` }], sol: `${w} → hipónimo de ${h}` };
}
function exSinAnt() {
  const sin = Math.random() < .5, [a, b] = pick(sin ? SIN : ANT), pool = (sin ? SIN : ANT).filter(x => x[0] !== a && x[1] !== b).flat();
  const opts = [b, ...shuffle(pool.filter(w => w !== a && w !== b)).slice(0, 2)];
  if (Math.random() < .35) { const ks = ['🟰 Sinónimos', '↔️ Antónimos'];
    return { skill: 'sinant-par', label: '¿Sinónimos o antónimos?', title: '↔️ ¿Sinónimos o antónimos?', steps: [{ type: 'choice', keep: true, cls: 'two', q: `<div class="chooseq">${a} – ${b}</div>`, opts: ks, ans: sin ? 0 : 1, hints: ['¿Significan lo mismo o lo contrario?'], why: () => sin ? 'Significan lo mismo: sinónimos.' : 'Significan lo contrario: antónimos.', okMsg: sin ? 'Significan lo mismo: <b>sinónimos</b>.' : 'Significan lo contrario: <b>antónimos</b>.' }], sol: sin ? 'Sinónimos' : 'Antónimos' } }
  return { skill: sin ? 'sinonimo' : 'antonimo', label: sin ? 'Busca el sinónimo' : 'Busca el antónimo', title: sin ? '🟰 ¿Cuál es el sinónimo?' : '↔️ ¿Cuál es el antónimo?',
    steps: [{ type: 'choice', q: `${sin ? 'Sinónimo (significa lo mismo)' : 'Antónimo (significa lo contrario)'} de <b>${a}</b>:`, opts, ans: 0, hints: [sin ? '¿Cuál podrías poner en su lugar sin cambiar el significado?' : '¿Cuál significa justo lo contrario?'], why: i => `«${opts[i]}» no es ${sin ? 'sinónimo' : 'antónimo'} de «${a}».`, okMsg: `${a} ${sin ? '=' : '↔'} ${b}` }],
    sol: `${a} ${sin ? '=' : '↔'} <b>${b}</b>` };
}
function exVF() {
  const [t, v, fix] = pick(VF);
  return { skill: 'vf-texto', label: 'Verdadero o falso: el texto', title: '✅ ¿Verdadero o falso?',
    steps: [{ type: 'choice', keep: true, cls: 'two', q: `<div class="chooseq" style="font-size:18px">${t}</div>`, opts: ['✅ Verdadero', '❌ Falso'], ans: v ? 0 : 1, hints: ['Léela despacio: a veces una sola palabra la hace falsa.'], why: () => v ? 'Es verdad.' : `Es falsa: ${fix}`, okMsg: v ? '' : fix }],
    sol: v ? 'Verdadero.' : `Falso: ${fix}` };
}
const mix = (lvl, table) => { const ws = table.map(r => r[lvl - 1]), tot = ws.reduce((a, b) => a + b, 0); let x = Math.random() * tot; for (let i = 0; i < table.length; i++) { x -= ws[i]; if (x < 0) return table[i][3](lvl) } return table[0][3](lvl) };
const genTexto = lvl => mix(lvl, [
  [18, 16, 14, exTipoCon], [12, 12, 12, () => exHueco()], [8, 10, 10, exPuzle], [8, 8, 8, () => exIntruso()], [6, 8, 10, () => exProp()], [6, 5, 4, () => exAdec()],
  [10, 10, 10, () => exMecanismo()], [12, 12, 12, exHiper], [10, 10, 10, () => exSinAnt()], [6, 6, 8, () => exVF()]
]);

/* =====================================================================================
   Sala de juegos: Conector exprés
   ===================================================================================== */
const ARC_CON = {
  id: 'conector', name: 'Conector exprés', ico: '🚂', secs: 60, medals: [60, 110, 170],
  intro: 'Llegan conectores y palabras a toda velocidad. ¡Mándalos a su vagón antes de que se escapen!',
  bins: {
    arg: { label: 'Argumen&shy;tativo', ico: '💬', c: '#2f6fd6', sub: 'añadir · oponer · conse&shy;cuencia', help: 'añadir (además), oponer (sin embargo), consecuencia (por tanto)' },
    ref: { label: 'Reformu&shy;lador', ico: '🔄', c: '#d1406e', sub: 'decirlo de otra forma', help: 'decirlo de otra manera (es decir, o sea, mejor dicho)' },
    est: { label: 'Estructu&shy;rador', ico: '🧱', c: '#e07a10', sub: 'ordenar · ejemplos', help: 'ordenar (en primer lugar, por último) y ejemplos (por ejemplo)' },
    sin: { label: 'Sinónimos', ico: '🟰', c: '#119c8f', sub: 'lo mismo', help: 'significan lo mismo (rápido – veloz)' },
    ant: { label: 'Antónimos', ico: '↔️', c: '#7a52c7', sub: 'lo contrario', help: 'significan lo contrario (subir – bajar)' },
    hip: { label: 'Hiperónimo', ico: '🌳', c: '#3c9a3c', sub: 'un tipo de…', help: 'una es un tipo de la otra (fresa – fruta)' }
  },
  levels: [
    { name: 'Los 3 vagones', desc: 'Los conectores, uno a uno', bins: ['arg', 'ref', 'est'], base: 6500, pass: 100, maxLv: 2 },
    { name: 'Conectores en frases', desc: 'El conector, dentro de una frase', bins: ['arg', 'ref', 'est'], base: 8500, pass: 100, maxLv: 3 },
    { name: 'Palabras amigas', desc: 'Sinónimos, antónimos e hiperónimos', bins: ['sin', 'ant', 'hip'], base: 6000, pass: 100, maxLv: 1 },
    { name: '¡Exprés total!', desc: 'Conectores y frases, a toda velocidad', bins: ['arg', 'ref', 'est'], base: 5200, pass: 999, maxLv: 3 }
  ],
  items: [
    ...CON.map(c => ({ t: c[0], k: c[1], lv: c[4] ? 1 : 2, why: `«${c[0]}» sirve para ${c[2]}.` })),
    ...CON.map(c => ({ t: c[3], k: c[1], lv: 3, why: `«${c[0]}» sirve para ${c[2]}.` })),
    ...SIN.map(([a, b]) => ({ t: `${a} – ${b}`, k: 'sin', lv: 1, why: 'Significan lo mismo: sinónimos.' })),
    ...ANT.map(([a, b]) => ({ t: `${a} – ${b}`, k: 'ant', lv: 1, why: 'Significan lo contrario: antónimos.' })),
    ...HIP.map(([h, hs]) => { const w = hs[0]; return { t: `${w} – ${h}`, k: 'hip', lv: 1, why: `${cap(w)} es un tipo de ${h}: «${h}» es el hiperónimo.` } })
  ]
};

/* =====================================================================================
   Bloque
   ===================================================================================== */
const conTable = k => conOf(k).filter(c => c[4]).map(c => c[0]).join(', ');
T3.blocks.l1 = { id: 'l1', num: 1, name: 'El texto y los conectores', desc: 'Coherencia, cohesión y palabras para no repetir', ico: '🔗', c: '--c1', gen: genTexto, arcade: ARC_CON,
  hello: 'Un buen texto no es solo juntar frases: hay que <b>adaptarlo</b>, <b>ordenarlo</b> y <b>unirlo bien</b>. Aquí aprenderás las tres propiedades del texto, los <b>conectores</b> y los trucos para no repetir palabras. 🔗',
  slides: [
    { t: '📝 Las propiedades del texto', say: 'Para que un texto funcione bien, tiene que cumplir unas propiedades. Las más importantes son la adecuación, la coherencia y la cohesión.',
      html: `<p>Para que un texto funcione bien tiene que cumplir unas <b>propiedades</b>. Las tres más importantes:</p>
        <div class="exs">${X('🎭 <b>Adecuación</b>: está adaptado a la situación.')}${X('🎯 <b>Coherencia</b>: las ideas son claras y están ordenadas.')}${X('🔗 <b>Cohesión</b>: las frases están bien unidas.')}</div>
        <p style="font-size:15px">También importan el <b>tipo de texto</b> adecuado, la <b>presentación</b> y la <b>corrección gramatical</b>.</p>`,
      check: ['Las tres propiedades más importantes del texto son…', ['adecuación, coherencia y cohesión', 'introducción, desarrollo y conclusión', 'sujeto, verbo y predicado'], '¡Eso es! Adecuación, coherencia y cohesión.', 'Busca las tres que terminan en -ión.'] },
    { t: '🎭 Adecuación', say: 'La adecuación consiste en adaptar el texto a la situación: a quién va dirigido, si es formal o coloquial, el vocabulario, si es oral o escrito, y las fórmulas de cortesía.',
      html: `<p>La <b>adecuación</b> es adaptar el texto a la <b>situación</b>: a quién va dirigido, para qué y cómo lo comunicas.</p>
        <div class="cols"><div><h4>👔 Formal</h4>«Buenos días, ¿podría salir a las doce?»<span class="ask">A la directora, a una tienda…</span></div><div><h4>😎 Coloquial</h4>«¡Quedamos a las cinco! 😊»<span class="ask">A tus amigos, a tu familia…</span></div></div>
        <div class="tip"><span>💡</span><div>Piensa en el <b>registro</b> (formal o coloquial), el <b>vocabulario</b>, el <b>canal</b> (oral o escrito) y las <b>fórmulas de cortesía</b>.</div></div>`,
      try: () => exAdec() },
    { t: '🎯 Coherencia', say: 'La coherencia es la propiedad que organiza el texto para transmitir una idea con sentido. Un texto es coherente si desarrolla la idea sin divagaciones, tiene una estructura ordenada, da la información necesaria, ni mucho ni poco, y si es oral, usa el volumen y el tono adecuados.',
      html: `<p>Un texto es <b>coherente</b> si todas sus ideas forman un <b>sentido global</b>. Para eso:</p>
        <ol class="dsteps"><li>Desarrolla la idea con claridad y <b>sin divagaciones</b> (no se va por las ramas).</li><li>Tiene una <b>estructura</b> ordenada: partes, oraciones y párrafos en orden lógico.</li><li>Da la <b>información necesaria</b>: ni mucho ni poco.</li><li>Si es oral, usa el <b>volumen y el tono</b> adecuados.</li></ol>`,
      try: () => exIntruso() },
    { t: '🔗 Cohesión: unir las frases', say: 'Con la cohesión enlazamos las oraciones y los párrafos de un texto. Para unirlos usamos los conectores discursivos.',
      html: `<p>La <b>cohesión</b> es el «pegamento» del texto: <b>enlaza</b> las oraciones y los párrafos. Para unirlos usamos los <b>conectores</b>.</p>
        <div class="box" style="text-align:center;font-size:17px;line-height:1.6">Quería ir a la playa. <mark>Sin embargo</mark>, llovía. <mark>Por eso</mark>, me quedé en casa.</div>
        <p style="font-size:15px">Sin los conectores, las frases quedarían sueltas: «Quería ir a la playa. Llovía. Me quedé en casa.»</p>`,
      check: ['¿Para qué sirven los conectores?', ['Para unir las ideas del texto', 'Para poner el título', 'Para escribir con buena letra'], 'Son el pegamento del texto: dan cohesión.', 'Piensa en la palabra «conectar».'] },
    { t: '🚂 Los 3 tipos de conectores', say: 'Hay tres tipos. Argumentativos: añaden ideas, como además, las oponen, como sin embargo, o indican consecuencias, como por tanto. Reformuladores: dicen lo mismo de otra manera, como es decir, o sea, mejor dicho, en definitiva. Estructuradores: ordenan o ponen ejemplos, como en primer lugar, a continuación, por último, por ejemplo.',
      html: `<table class="stb"><tr><td>💬 Argumentativos</td><td>Añadir: <mark>además</mark> · Oponer: <mark>sin embargo</mark>, pero · Consecuencia: <mark>por tanto</mark>, por eso<br><small>Truco: A-O-C → Añadir, Oponer, Consecuencia</small></td></tr><tr><td>🔄 Reformuladores</td><td>Decirlo de otra manera: <mark>es decir</mark>, o sea, mejor dicho, en definitiva<br><small>Truco: RE-formular = volver a decir</small></td></tr><tr><td>🧱 Estructuradores</td><td>Ordenar: <mark>en primer lugar</mark>, a continuación, por último · Ejemplos: <mark>por ejemplo</mark> · Incisos: por cierto<br><small>Truco: ESTRUCTURA = orden</small></td></tr></table>
        <div class="warn"><span>📕</span><div>Ojo: en la <b>página 74</b> de tu libro, las explicaciones de argumentativos y reformuladores salen <b>cambiadas</b>. La buena es la de la <b>página 91</b> (la de esta tabla).</div></div>`,
      try: () => exTipoCon(1) },
    { t: '🔁 Trucos para no repetir', say: 'Además de los conectores, para unir el texto sin repetir palabras usamos sinónimos, hiperónimos y pronombres.',
      html: `<p>Para que el texto no repita palabras todo el rato usamos:</p>
        <div class="exs">${X('🟰 <b>Sinónimos</b> (significan lo mismo): Entré en la <mark class="b">habitación</mark>. La <mark>estancia</mark> estaba oscura.')}${X('🌳 <b>Hiperónimos</b> (palabra general): La <mark class="b">gripe</mark> afectó a millones. Esta <mark>enfermedad</mark>…')}${X('👉 <b>Pronombres</b> (él, ella, la, lo, este, suyo…): Esa <mark class="b">señora</mark> vive aquí. <mark>La</mark> conozco.')}</div>`,
      try: () => exMecanismo() },
    { t: '🌳 Hiperónimo e hipónimo', say: 'El hiperónimo es la palabra general, y los hipónimos son los tipos. Truco de tu cuaderno: la fresa es un tipo de fruta, así que fruta es el hiperónimo y fresa el hipónimo.',
      html: `<p>El <b>hiperónimo</b> es la palabra <b>general</b>; los <b>hipónimos</b> son sus <b>tipos</b>.</p>
        <div class="tip"><span>🔑</span><div>Truco de tu cuaderno: «la fresa es <b>un tipo de</b> ___» → lo que va en el hueco es el <b>hiperónimo</b>: <b>fruta</b>.</div></div>
        <div class="hipb"><b>FRUTA</b><div><span>fresa</span><span>sandía</span><span>melón</span></div></div><div class="hipb"><b>SUPERMERCADO</b><div><span>Día</span><span>Mercadona</span><span>Carrefour</span></div></div><div class="hipb"><b>ASIGNATURAS</b><div><span>Lengua</span><span>Mates</span><span>Historia</span></div></div>
        <p style="font-size:14px;color:var(--muted);font-weight:700">Arriba, el hiperónimo; abajo, los hipónimos.</p>`,
      try: () => exHiper(1) },
    { t: '↔️ Sinónimos y antónimos', say: 'Dos palabras son sinónimas cuando tienen el mismo significado, como rápido y veloz. Son antónimas cuando tienen significados contrarios, como subir y bajar.',
      html: `<div class="cols"><div><h4>🟰 Sinónimos</h4>Significan <b>lo mismo</b>:<br>rápido – <mark>veloz</mark><br>cansado – <mark>fatigado</mark><br>cumbre – <mark>cima</mark></div><div><h4>↔️ Antónimos</h4>Significan <b>lo contrario</b>:<br>subir – <mark>bajar</mark><br>fácil – <mark>difícil</mark><br>principio – <mark>final</mark></div></div>
        <div class="tip"><span>💡</span><div>Los <b>sinónimos</b> sirven para no repetir palabras (cohesión). Y los <b>antónimos</b> te sonarán de la <b>antítesis</b> de las figuras literarias.</div></div>`,
      try: () => exSinAnt() },
    { t: '✍️ Cómo escribir un buen texto', say: 'Para escribir un buen texto: uno, planifica tus ideas y haz un guion. Dos, elige expresiones y vocabulario adecuados. Tres, escribe con buena ortografía. Cuatro, usa bien la puntuación y los párrafos. Cinco, une las oraciones con conectores.',
      html: `<ol class="dsteps"><li><b>Planifica</b>: piensa qué quieres decir y haz un guion.</li><li>Elige el <b>vocabulario</b> adecuado para quien lo va a leer.</li><li>Escribe con buena <b>ortografía</b> (usa el diccionario).</li><li>Usa bien la <b>puntuación</b> y ordena en <b>párrafos</b>.</li><li>Une las ideas con <b>conectores</b>: para ordenar (en primer lugar, a continuación, por último) o aclarar (es decir, o sea).</li></ol>`,
      try: () => exPuzle(1) },
    { t: '📋 Chuleta del texto', say: 'Repaso del texto.',
      html: `<table class="stb"><tr><td>🎭 Adecuación</td><td>Adaptado a la situación (formal o coloquial).</td></tr><tr><td>🎯 Coherencia</td><td>Ideas claras, ordenadas, sin divagar y con la información justa.</td></tr><tr><td>🔗 Cohesión</td><td>Frases bien unidas: conectores, sinónimos, hiperónimos y pronombres.</td></tr><tr><td>💬 Argumentativos</td><td>${conTable('arg')}</td></tr><tr><td>🔄 Reformuladores</td><td>${conTable('ref')}</td></tr><tr><td>🧱 Estructuradores</td><td>${conTable('est')}</td></tr><tr><td>🌳 Hiperónimo</td><td>Palabra general: «la fresa es <b>un tipo de</b> fruta».</td></tr></table>` }
  ] };
T3.medals.push(
  ['conectora', '🔗', 'Conectora', '25 ejercicios del texto y los conectores', S => (S.done.l1 || 0) >= 25],
  ['expres4', '🚂', 'Maquinista', 'Abre el nivel 4 de Conector exprés', S => ((S.arc || {}).conector || {}).b3 >= 100],
  ['texto', '📝', 'Escritora de textos', 'Consigue la estrella del texto', S => !!S.stars.l1]);
T3.test.l1 = { CON, HUECO, PUZ, INTR, HIP, SIN, ANT, gens: { exTipoCon, exHueco, exPuzle, exIntruso, exProp, exAdec, exMecanismo, exHiper, exSinAnt, exVF },
  check: err => { const cs = CON.map(c => c[0]); if (new Set(cs).size !== cs.length) err('l1 conectores repetidos'); HUECO.forEach(h => { if (new Set(h.slice(1, 4)).size !== 3) err('l1 hueco repetido ' + h[0]) }); const ws = HIP.flatMap(h => h[1]); const d = ws.filter((w, i) => ws.indexOf(w) !== i); if (d.length) err('l1 hipónimo en dos series: ' + d.join(', ')) } };
})();
