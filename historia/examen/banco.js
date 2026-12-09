/* Historia 1.º ESO · Tema 2 · Banco del mini examen (encargo del 9-12-2026).
   Copiado tal cual de historia/tema-2/contenido.js (cuaderno de Laura y lo preparado para el tema): aquí no se inventa nada.
   Si se cambia algo en el tema, hay que cambiarlo también aquí. Necesita window.GH (../tema-2/graficos.js). */
(function () {
const G = window.GH;
const sw = c => `<i class="sw" style="background:${c}"></i>`;
const QMAP = [
  ['1) ¿Qué tipo de mapa es el de la expansión del Neolítico?', ['Un mapa histórico de colores', 'Un mapa físico', 'Un mapa del tiempo (meteorológico)', 'Un plano de una ciudad'], 'Como en tu cuaderno: «Nos encontramos ante un mapa histórico de colores».'],
  ['2) ¿De qué tema histórico trata el mapa?', ['De la expansión del Neolítico', 'De los ríos de Europa', 'De los imperios de Mesopotamia', 'Del clima de Europa'], 'Trata de la expansión del Neolítico.'],
  ['3) ¿Qué nos dice la leyenda de este mapa?', ['En qué época llegó el Neolítico a cada zona', 'Qué montañas hay', 'Qué idioma se habla', 'Cuántos habitantes hay'], 'Cada color es una época: del rojo (9500 – 7000 a. C.) al verde oscuro (4300 – 3800 a. C.).'],
  ['¿Qué color tiene la zona más antigua?', [`${sw(G.EXP[0][0])} Rojo`, `${sw(G.EXP[6][0])} Verde oscuro`, `${sw(G.EXP[3][0])} Amarillo`, `${sw(G.EXP[4][0])} Verde clarito`], 'El rojo: 9500 – 7000 a. C., en Oriente Próximo.'],
  ['¿Hacia dónde se fue extendiendo el Neolítico?', ['Desde Oriente Próximo hacia el oeste y el norte de Europa', 'Desde Gran Bretaña hacia el sur', 'Desde España hacia el este', 'Desde África hacia el norte'], 'Salió de Oriente Próximo y fue llegando a Grecia, Europa central y, al final, a Gran Bretaña y Escandinavia.'],
  ['¿A qué zonas llegó el Neolítico en último lugar?', ['Gran Bretaña y Escandinavia', 'Grecia y Anatolia', 'Oriente Próximo', 'Hungría'], 'Verde oscuro: 4300 – 3800 a. C.'],
  ['¿Cuánto tardó, más o menos, en extenderse por toda Europa?', ['Unos 6.000 años', 'Unos 60 años', 'Unos 600 años', 'Un año'], 'Del 9500 al 3800 a. C. pasan unos 5.700 años: ¡casi 6.000!']
];
const PUE = {
  sumerios: { rey: 'gilgamesh', e: '🏙️', zone: 'sumer', d: ['Vivían en ciudades-estado (no eran un imperio)', 'Desarrollaron la escritura cuneiforme', 'Sus reyes y sacerdotes eran muy poderosos'] },
  acadios: { rey: 'sargon', e: '⚔️', zone: 'acad', d: ['Fueron el primer imperio de la humanidad', 'Unificaron Mesopotamia'] },
  babilonios: { rey: 'hammurabi', e: '⚖️', d: ['Elaboraron el primer código de leyes de la historia'] },
  asirios: { rey: 'asurbanipal', e: '🛡️', zone: 'asiria', d: ['Fueron un imperio militar muy poderoso'] },
  persas: { rey: 'ciro', e: '👑', d: ['Crearon un imperio inmenso, desde la actual Turquía hasta la India'] }
};
const TF6 = [
  ['Los sumerios formaron un gran imperio', false, 'los sumerios vivían en <b>ciudades-estado</b>; el primer imperio fue el de los acadios.'],
  ['Los sumerios desarrollaron la escritura cuneiforme', true], ['Los acadios unificaron Mesopotamia', true],
  ['El gran rey de los acadios fue Hammurabi', false, 'fue <b>Sargón</b>. Hammurabi era babilonio.'], ['Los babilonios elaboraron el primer código de leyes de la historia', true],
  ['Los asirios fueron un imperio militar muy poderoso', true], ['El gran rey de los persas fue Ciro', true],
  ['El Imperio persa iba desde la actual Turquía hasta la India', true], ['Gilgamesh fue rey de Uruk', true], ['Asurbanipal fue rey de los persas', false, 'Asurbanipal fue rey de los <b>asirios</b>.']
];
const PYR_IT = [
  ['👑 El rey', 0, 'El rey está arriba del todo: tiene todo el poder.'], ['🧔 Un noble', 0, 'La nobleza está arriba, con el rey: tiene privilegios.'], ['🙏 Un sacerdote muy poderoso', 0, 'Tu cuaderno dice que los reyes y sacerdotes eran muy poderosos: arriba.'],
  ['⚖️ Un comerciante', 1, 'Los comerciantes están en medio: poder económico, pero no político.'], ['🧑‍🌾 Un campesino', 1, 'En tu pirámide, los campesinos están en medio, con los comerciantes.'],
  ['⛓️ Un esclavo', 2, 'Los esclavos están abajo: no tenían derechos.'],
  ['«Tienen privilegios y todo el poder»', 0, 'Eso es el rey y la nobleza.'], ['«Tienen poder económico, pero no político»', 1, 'Eso es de comerciantes y campesinos.'], ['«No tienen derechos»', 2, 'Eso es de los esclavos.'], ['«Controlan las tierras»', 0, 'La pequeña parte privilegiada controlaba las tierras.']
];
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
const METHOD = ['Leer el texto y subrayar las palabras clave', 'Clasificar el texto: tipo, autor y época', 'Explicar la idea principal', 'Relacionar el texto con lo que has estudiado', 'Terminar con una conclusión'];
const CHAIN3 = ['La gente del Neolítico se junta en pequeños grupos: las aldeas', 'La población crece y las aldeas se convierten en pequeñas ciudades', 'Hay muchas necesidades: agricultores, ganaderos, mercaderes y guerreros', 'Hay mucha violencia entre poblaciones', 'Construyen murallas y organizan los primeros ejércitos', 'El jefe de los guerreros (caudillo militar) gana poder y riqueza', 'El caudillo se convierte en rey 👑'];
window.HIS_B = { QMAP, PUE, TF6, PYR_IT, TXT, TIPOS, METHOD, CHAIN3 };
})();
