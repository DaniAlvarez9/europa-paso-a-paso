/* Lengua 1º ESO · Unidad 3 · Bloque 2: EL NOMBRE (págs. 78-82).
   Se sigue el esquema de la profesora (aula virtual): sustantivo → común (aula) / propio (Granada);
   común → abstracto (ilusión) / concreto (curso); concreto → contable (chicos) / incontable (aire);
   contable → individual (alumnos) / colectivo (alumnado).
   Fallos de su cuaderno que se trabajan aposta: «hacha» como masculino (femeninos con a tónica), «yerna» por nuera,
   «reyna», «embra», «álbums», «cafeses», «coches camas», «ejército» como individual y «aula» como colectivo,
   y llamar «pronombres» a «el» y «la» (son artículos). Plurales: la RAE acepta «iglús» e «iglúes». */
(function () {
const { pick, shuffle } = M;
const T3 = window.T3 = window.T3 || { blocks: {}, medals: [], test: {} };
const X = (t, au) => `<div>${t}${au ? `<small>${au}</small>` : ''}</div>`;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* =====================================================================================
   Bancos
   ===================================================================================== */
/* árbol del sustantivo: P propio · A común abstracto · I común concreto incontable · CI contable individual · CC contable colectivo */
const NOUNS = [
  ...['Granada', 'Alonso', 'Laura', 'Madrid', 'Pirineos', 'Ebro', 'Málaga', 'Antonio', 'España', 'Lucía', 'Atlántico', 'Toledo'].map(w => [w, 'P']),
  ...['ilusión', 'amistad', 'miedo', 'alegría', 'libertad', 'pasión', 'compañerismo', 'respeto', 'paciencia', 'pensamiento', 'tristeza', 'valentía', 'honradez', 'bondad', 'envidia', 'sinceridad', 'inteligencia'].map(w => [w, 'A']),
  ...['aire', 'agua', 'harina', 'aceite', 'leche', 'sal', 'azúcar', 'arena', 'oxígeno', 'barro', 'nieve', 'petróleo'].map(w => [w, 'I']),
  ...['alumno', 'lápiz', 'estuche', 'balón', 'árbitro', 'perro', 'lobo', 'teléfono', 'aceituna', 'letra', 'mesa', 'oveja', 'soldado', 'aula', 'silla', 'abeja', 'músico', 'olivo', 'pino', 'barco', 'libro', 'árbol'].map(w => [w, 'CI']),
  ...['alumnado', 'equipo', 'pinar', 'olivar', 'ejército', 'rebaño', 'manada', 'orquesta', 'público', 'enjambre', 'arboleda', 'profesorado', 'cooperativa', 'flota', 'coro', 'jauría', 'vajilla', 'familia'].map(w => [w, 'CC'])
];
const NOTE = { aula: '¡Ojo! «Aula» es un solo sitio, así que es <b>individual</b> (y femenino: «el aula», pero «las aulas»).', ejercito: '¡Ojo! Un ejército son <b>muchos soldados</b>: es <b>colectivo</b>.', alumnado: 'El alumnado son todos los alumnos juntos: colectivo.', vajilla: 'La vajilla es el conjunto de platos, vasos y tazas: colectivo.', familia: 'Una familia son varias personas: colectivo.' };
const noteOf = w => NOTE[w.normalize('NFD').replace(/[̀-ͯ]/g, '')] || '';
const WHY = {
  P: w => `«${w}» es <b>propio</b>: es el nombre de uno en concreto (y va con mayúscula).`,
  comun: w => `«${w}» es <b>común</b>: sirve para cualquiera de su clase.`,
  A: w => `«${w}» es <b>abstracto</b>: es una idea o un sentimiento; no se puede ver, tocar ni oír.`,
  conc: w => `«${w}» es <b>concreto</b>: se puede percibir con los sentidos.`,
  I: w => `«${w}» es <b>incontable</b>: no se puede contar (no decimos «tres ${w}s», sino «mucha ${w}» o «mucho ${w}»).`,
  cont: w => `«${w}» es <b>contable</b>: se puede contar (uno, dos, tres…).`,
  CI: w => noteOf(w) || `«${w}» es <b>individual</b>: en singular nombra a uno solo.`,
  CC: w => noteOf(w) || `«${w}» es <b>colectivo</b>: en singular nombra a un grupo.`
};
const COLECT = [['muchos soldados juntos', 'ejército'], ['muchas ovejas juntas', 'rebaño'], ['muchas abejas juntas', 'enjambre'], ['muchos árboles juntos', 'arboleda'], ['todos los alumnos juntos', 'alumnado'], ['muchos músicos que tocan juntos', 'orquesta'], ['muchos peces que nadan juntos', 'banco'], ['muchos lobos juntos', 'manada'], ['muchos olivos juntos', 'olivar'], ['muchos pinos juntos', 'pinar'], ['todos los profesores juntos', 'profesorado'], ['muchos barcos juntos', 'flota'], ['muchos perros de caza juntos', 'jauría'], ['muchos cantantes juntos', 'coro'], ['todos los platos, vasos y tazas', 'vajilla'], ['varios jugadores que juegan juntos', 'equipo']];

/* género: [nombre, m|f|mf, explicación] */
const ATON = { 'águila': ['las águilas', 'el águila blanca'], 'aula': ['las aulas', 'el aula vacía'], 'hacha': ['las hachas', 'el hacha afilada'], 'agua': ['las aguas', 'el agua fría'], 'alma': ['las almas', 'el alma buena'], 'arma': ['las armas', 'el arma peligrosa'], 'área': ['las áreas', 'el área pequeña'], 'hada': ['las hadas', 'el hada madrina'] };
const GEN = [
  ...Object.entries(ATON).map(([w, [pl, adj]]) => [w, 'f', `<b>Femenino</b>. Decimos «el ${w}» solo porque empieza por <b>a tónica</b>, pero en plural es «${pl}» y decimos «${adj}».`]),
  ['hambre', 'f', '<b>Femenino</b>. Decimos «el hambre» porque empieza por a tónica, pero «tengo mucha hambre».'],
  ...['día', 'mapa', 'planeta', 'problema', 'tema', 'idioma', 'sofá', 'poema'].map(w => [w, 'm', `<b>Masculino</b>, aunque acabe en -a: «el ${w}», «un ${w}».`]),
  ...['mano', 'foto', 'moto', 'radio'].map(w => [w, 'f', `<b>Femenino</b>, aunque acabe en -o: «la ${w}».`]),
  ...['flor', 'nariz', 'sal', 'imagen', 'leche', 'amistad', 'libertad', 'actriz', 'nube', 'llave'].map(w => [w, 'f', `<b>Femenino</b>: «la ${w}».`]),
  ...['lápiz', 'sol', 'puente', 'árbol', 'sabor', 'coche', 'amor', 'tiempo', 'pez', 'diente'].map(w => [w, 'm', `<b>Masculino</b>: «el ${w}».`]),
  ...['pianista', 'atleta', 'taxista', 'cantante', 'testigo', 'joven', 'estudiante', 'artista', 'periodista', 'deportista', 'espía', 'comerciante'].map(w => [w, 'mf', `<b>Sirve para los dos</b>: «el ${w}» y «la ${w}». Solo cambia el artículo.`])
];
const GN = { m: '♂️ Masculino', f: '♀️ Femenino', mf: '⚥ Los dos (el / la)' };

/* femenino: [masculino, femenino, [errores típicos], forma] */
const FORMS = { oa: 'cambiando -o por -a', ea: 'cambiando -e por -a', a: 'añadiendo -a', otra: 'con otra terminación (-esa, -isa, -ina, -triz…)', det: 'solo con el determinante (el / la)', het: 'con una palabra distinta (heteronimia)' };
const FEM = [
  ['rey', 'reina', ['reyna', 'reya'], 'otra'], ['yerno', 'nuera', ['yerna', 'yernina'], 'het'], ['macho', 'hembra', ['macha', 'embra'], 'het'],
  ['caballo', 'yegua', ['caballa', 'caballesa'], 'het'], ['toro', 'vaca', ['tora', 'torina'], 'het'], ['padrino', 'madrina', ['padrina', 'padrinesa'], 'het'],
  ['padre', 'madre', ['padra', 'padresa'], 'het'], ['hombre', 'mujer', ['hombra', 'hombresa'], 'het'], ['carnero', 'oveja', ['carnera', 'carneresa'], 'het'],
  ['gallo', 'gallina', ['galla', 'gallesa'], 'otra'], ['tigre', 'tigresa', ['tigrina', 'tigreta'], 'otra'], ['príncipe', 'princesa', ['príncipa', 'principesa'], 'otra'],
  ['actor', 'actriz', ['actora', 'actresa'], 'otra'], ['alcalde', 'alcaldesa', ['alcalda', 'alcaldina'], 'otra'], ['héroe', 'heroína', ['heroa', 'heroesa'], 'otra'],
  ['duque', 'duquesa', ['duca', 'duquina'], 'otra'], ['conde', 'condesa', ['conda', 'condina'], 'otra'],
  ['señor', 'señora', ['señoresa', 'señorina'], 'a'], ['profesor', 'profesora', ['profesoresa', 'profesorina'], 'a'], ['director', 'directora', ['directriz', 'directoresa'], 'a'],
  ['médico', 'médica', ['médicesa', 'mediquina'], 'oa'], ['ingeniero', 'ingeniera', ['ingenieresa', 'ingenierina'], 'oa'], ['alumno', 'alumna', ['alumnesa', 'alumnina'], 'oa'], ['ministro', 'ministra', ['ministresa', 'ministrina'], 'oa'],
  ['nene', 'nena', ['nenesa', 'nenina'], 'ea'], ['monje', 'monja', ['monjesa', 'monjina'], 'ea'],
  ['el taxista', 'la taxista', ['la taxistesa', 'la taxistina'], 'det'], ['el cantante', 'la cantante', ['la cantanta', 'la cantantesa'], 'det'], ['el espía', 'la espía', ['la espiona', 'la espiesa'], 'det'], ['el pianista', 'la pianista', ['la pianistesa', 'la pianistina'], 'det']
];

/* plural: [singular, plural correcto, [errores], explicación] */
const PL = [
  ['álbum', 'álbumes', ['álbums', 'álbunes'], 'El plural de «álbum» es <b>álbumes</b>.'],
  ['café', 'cafés', ['cafeses', 'caféses'], 'Acaba en vocal: solo se añade <b>-s</b> → cafés.'],
  ['resumen', 'resúmenes', ['resumenes', 'resúmens'], 'Acaba en -n: se añade <b>-es</b>, y como se vuelve esdrújula, lleva tilde: resúmenes.'],
  ['examen', 'exámenes', ['examenes', 'exámens'], 'Se añade <b>-es</b> y lleva tilde porque es esdrújula: exámenes.'],
  ['joven', 'jóvenes', ['jovenes', 'jóvens'], 'Se añade <b>-es</b> y lleva tilde porque es esdrújula: jóvenes.'],
  ['jamón', 'jamones', ['jamónes', 'jamons'], 'Se añade <b>-es</b> y pierde la tilde (ja-mo-nes es llana acabada en -s).'],
  ['canción', 'canciones', ['canciónes', 'cancions'], 'Se añade <b>-es</b> y pierde la tilde: canciones.'],
  ['lápiz', 'lápices', ['lápizes', 'lápizs'], 'La <b>z</b> se cambia por <b>c</b> delante de e: lápices.'],
  ['pez', 'peces', ['pezes', 'pezs'], 'La <b>z</b> se cambia por <b>c</b> delante de e: peces.'],
  ['luz', 'luces', ['luzes', 'luzs'], 'La <b>z</b> se cambia por <b>c</b> delante de e: luces.'],
  ['autobús', 'autobuses', ['autobúses', 'autobusos'], 'Es aguda acabada en -s: se añade <b>-es</b> (y pierde la tilde).'],
  ['holandés', 'holandeses', ['holandéses', 'holandés'], 'Es aguda acabada en -s: se añade <b>-es</b>.'],
  ['crisis', 'las crisis', ['las crisises', 'las crisiss'], 'Es llana acabada en -s: <b>no cambia</b>. El plural lo marca el determinante: la crisis → las crisis.'],
  ['lunes', 'los lunes', ['los luneses', 'los lunesos'], 'Es llana acabada en -s: <b>no cambia</b>: el lunes → los lunes.'],
  ['análisis', 'los análisis', ['los análisises', 'los análisiss'], 'Es esdrújula acabada en -s: <b>no cambia</b>: el análisis → los análisis.'],
  ['paraguas', 'los paraguas', ['los paraguases', 'los paraguaes'], 'Acaba en -s y no es aguda: <b>no cambia</b>.'],
  ['cumpleaños', 'los cumpleaños', ['los cumpleañoses', 'los cumpleañes'], 'Acaba en -s y no es aguda: <b>no cambia</b>.'],
  ['menú', 'menús', ['menuses', 'menúses'], 'Se añade <b>-s</b>: menús.'],
  ['champú', 'champús', ['champuses', 'champúses'], 'Se añade <b>-s</b>: champús («champuses» no es correcto).'],
  ['sofá', 'sofás', ['sofases', 'sofaes'], 'Acaba en vocal: se añade <b>-s</b>.'],
  ['papá', 'papás', ['papases', 'papaes'], 'Acaba en vocal: se añade <b>-s</b>.'],
  ['rey', 'reyes', ['reys', 'reis'], 'Acaba en -y: se añade <b>-es</b> → reyes.'],
  ['ley', 'leyes', ['leys', 'lees'], 'Acaba en -y: se añade <b>-es</b> → leyes.'],
  ['coche cama', 'coches cama', ['coches camas', 'coche camas'], 'Son dos nombres separados: <b>solo el primero</b> va en plural.'],
  ['piso piloto', 'pisos piloto', ['pisos pilotos', 'piso pilotos'], 'Son dos nombres separados: <b>solo el primero</b> va en plural.'],
  ['hombre rana', 'hombres rana', ['hombres ranas', 'hombre ranas'], 'Son dos nombres separados: <b>solo el primero</b> va en plural.'],
  ['telaraña', 'telarañas', ['telasarañas', 'telasaraña'], 'Es una sola palabra: plural normal → telarañas.']
];
/* con dos plurales correctos (-í, -ú tónicas) */
const DOS = [['esquí', 'esquís', 'esquíes', 'esquises'], ['iglú', 'iglús', 'iglúes', 'iglúses'], ['rubí', 'rubíes', 'rubís', 'rubises'], ['tabú', 'tabúes', 'tabús', 'tabuses'], ['bambú', 'bambúes', 'bambús', 'bambuses']];
const SOLO_PL = ['cosquillas', 'víveres', 'enseres', 'añicos', 'nupcias', 'entendederas', 'afueras'], SOLO_SG = ['sed', 'caos', 'pereza', 'vejez', 'salud', 'intolerancia'];
const NORMAL = ['mesa', 'perro', 'libro', 'casa', 'flor', 'árbol', 'coche', 'gato', 'silla', 'zapato'];

/* nombres que cambian de significado con el género: [frase con ___, artículo correcto, el otro, qué significa] */
const CAMBIA = [
  ['Me pusieron ___ cura en la rodilla.', 'la', 'el', '<b>la cura</b> = el remedio para curar una herida'],
  ['___ cura del pueblo dio la misa.', 'el', 'la', '<b>el cura</b> = el sacerdote'],
  ['Mi hermano hace volar ___ cometa en el parque.', 'la', 'el', '<b>la cometa</b> = el juguete que vuela con el viento'],
  ['___ cometa Halley pasa cerca de la Tierra cada 76 años.', 'el', 'la', '<b>el cometa</b> = el astro del espacio'],
  ['Coloca los libros por ___ orden alfabético.', 'el', 'la', '<b>el orden</b> = la colocación'],
  ['El capitán dio ___ orden de salir.', 'la', 'el', '<b>la orden</b> = el mandato'],
  ['Madrid es ___ capital de España.', 'la', 'el', '<b>la capital</b> = la ciudad principal'],
  ['Invirtió todo ___ capital en abrir la tienda.', 'el', 'la', '<b>el capital</b> = el dinero'],
  ['Subimos ___ pendiente de la montaña.', 'la', 'el', '<b>la pendiente</b> = la cuesta'],
  ['Se le cayó ___ pendiente de la oreja.', 'el', 'la', '<b>el pendiente</b> = el adorno de la oreja'],
  ['El médico rellenó ___ parte de baja.', 'el', 'la', '<b>el parte</b> = el informe'],
  ['Me tocó ___ parte más grande de la tarta.', 'la', 'el', '<b>la parte</b> = el trozo'],
  ['Me encanta ___ corte de pelo que te has hecho.', 'el', 'la', '<b>el corte</b> = la forma de cortar'],
  ['El rey vivía con toda ___ corte en el palacio.', 'la', 'el', '<b>la corte</b> = la familia y la gente del rey']
];
/* nombre o adjetivo (pág. 80, act. 12): [palabra, n|a, pareja] */
const NA = [['libertad', 'n', 'libre'], ['libre', 'a', 'libertad'], ['amor', 'n', 'amoroso'], ['amoroso', 'a', 'amor'], ['inteligencia', 'n', 'inteligente'], ['inteligente', 'a', 'inteligencia'], ['tolerancia', 'n', 'tolerante'], ['tolerante', 'a', 'tolerancia'],
  ['dolor', 'n', 'doloroso'], ['doloroso', 'a', 'dolor'], ['paciencia', 'n', 'paciente'], ['amable', 'a', 'amabilidad'], ['amabilidad', 'n', 'amable'], ['alegría', 'n', 'alegre'], ['alegre', 'a', 'alegría'],
  ['tristeza', 'n', 'triste'], ['triste', 'a', 'tristeza'], ['valentía', 'n', 'valiente'], ['valiente', 'a', 'valentía'], ['felicidad', 'n', 'feliz'], ['feliz', 'a', 'felicidad'], ['simpatía', 'n', 'simpático'], ['simpático', 'a', 'simpatía']];
/* cazanombres: los nombres llevan * delante */
const CAZA = [
  'El *perro de *Marta duerme en el *sofá.', 'Mi *abuela prepara una *tarta de *chocolate.', 'El *equipo ganó el *partido con mucha *ilusión.',
  'En *Granada vimos la *Alhambra con mis *primos.', 'La *amistad es un *tesoro muy valioso.', 'El *rebaño de *ovejas bebía *agua del *río.',
  'Los *alumnos del *aula esperaban al *profesor.', 'Sentí *miedo cuando se apagó la *luz.', '*Lucía guarda los *lápices en el *estuche.',
  'El *ejército cruzó los *Pirineos en *invierno.', 'Mi *hermano tiene una *colección de *cromos.', 'La *orquesta tocó una *canción preciosa.',
  'Las *abejas viven en una *colmena junto al *pinar.', 'Mi *madre lee el *periódico en la *terraza.'
];
const NOTNOUN = { el: 'artículo (acompaña al nombre)', la: 'artículo (acompaña al nombre)', los: 'artículo', las: 'artículo', un: 'artículo', una: 'artículo', mi: 'determinante posesivo', mis: 'determinante posesivo', de: 'preposición', del: 'preposición + artículo', al: 'preposición + artículo', en: 'preposición', con: 'preposición', junto: 'adverbio', y: 'conjunción', muy: 'adverbio' };
const nk = w => w.toLowerCase().replace(/[^a-záéíóúüñ]/g, '');

/* raíces (pág. 78): [palabra, raíz, distractores] y terminaciones */
const RAIZ = [['florero', 'flor', ['flore', 'florer']], ['florista', 'flor', ['flori', 'floris']], ['librería', 'libr', ['librer', 'libre']], ['zapatero', 'zapat', ['zapa', 'zapater']], ['panadero', 'pan', ['panad', 'panader']],
  ['olivar', 'oliv', ['oli', 'olivo']], ['pinar', 'pin', ['pina', 'pi']], ['niñez', 'niñ', ['niñe', 'ni']], ['dentista', 'dent', ['denti', 'dentis']], ['frutería', 'frut', ['fruter', 'frutería']], ['lechero', 'lech', ['leche', 'lecher']], ['monedero', 'moned', ['mone', 'monede']]];
const TERM = [['gat<u>a</u>', 'el género (femenino)', 'gata'], ['niñ<u>a</u>', 'el género (femenino)', 'niña'], ['gato<u>s</u>', 'el número (plural)', 'gatos'], ['aceituna<u>s</u>', 'el número (plural)', 'aceitunas'],
  ['libr<u>ería</u>', 'una palabra nueva (derivativo)', 'librería'], ['zapat<u>ero</u>', 'una palabra nueva (derivativo)', 'zapatero'], ['niñ<u>ez</u>', 'una palabra nueva (derivativo)', 'niñez'], ['oliv<u>ar</u>', 'una palabra nueva (derivativo)', 'olivar']];
const TERMS = ['el género (femenino)', 'el número (plural)', 'una palabra nueva (derivativo)'];

/* frases para «¿Bien o mal?»: [frase, bien?, corrección, explicación] */
const BM = [
  ['Me encantan los cafeses de esta cafetería.', 0, 'los cafés', 'Café acaba en vocal: cafés.'], ['Tengo tres álbumes llenos de fotos.', 1, '', 'Álbumes es correcto.'],
  ['El águila voló muy alto.', 1, '', '«Águila» es femenino, pero lleva «el» porque empieza por a tónica.'], ['La águila voló muy alto.', 0, 'El águila', 'Delante de a tónica se dice «el»: el águila.'],
  ['El hacha está muy afilado.', 0, 'muy afilada', '«Hacha» es femenino: el hacha afilada.'], ['Mi cumpleaño es el martes.', 0, 'Mi cumpleaños', 'Se dice «el cumpleaños», con -s también en singular.'],
  ['En el tren había tres coches camas.', 0, 'tres coches cama', 'Solo el primer nombre va en plural: coches cama.'], ['Los análisis salieron muy bien.', 1, '', 'Análisis no cambia en plural.'],
  ['El agua del río está muy fría.', 1, '', '«Agua» es femenino: fría.'], ['El agua del río está muy frío.', 0, 'muy fría', '«Agua» es femenino: el agua fría.'],
  ['La mujer de mi tío es la yerna de mi abuela.', 0, 'la nuera', 'El femenino de yerno es nuera.'], ['La reyna saludó desde el balcón.', 0, 'La reina', 'Reina se escribe con i.'],
  ['Los lápizes están en el estuche.', 0, 'Los lápices', 'La z cambia a c: lápices.'], ['He hecho dos resúmenes del tema.', 1, '', 'Resúmenes es correcto (con tilde).'],
  ['Las crisis nos preocupan a todos.', 1, '', 'Crisis no cambia en plural.'], ['Compré dos paraguases nuevos.', 0, 'dos paraguas', 'Paraguas no cambia en plural.'],
  ['Vimos varios iglúes en el documental.', 1, '', 'Iglúes es correcto (también iglús).'], ['El aula de música está vacía.', 1, '', '«Aula» es femenino: vacía.'],
  ['El aula de música está vacío.', 0, 'está vacía', '«Aula» es femenino: el aula vacía.'], ['Los jamónes de la feria eran buenísimos.', 0, 'Los jamones', 'Jamones pierde la tilde.']
];

/* =====================================================================================
   Ejercicios
   ===================================================================================== */
const tree = path => `<div class="mini">${path.map((p, i) => `<span>${p}</span>`).join('<i>→</i>')}</div>`;
function exArbol(lvl) {
  const pool = NOUNS.filter(n => lvl > 1 || !['aula', 'ejército', 'vajilla', 'público', 'cooperativa'].includes(n[0]));
  const [w, t] = pick(pool), steps = [], path = [];
  const step = (q, opts, ans, why, lab) => { steps.push({ type: 'choice', keep: true, cls: 'two', q, opts, ans, okMsg: why, why: () => why, hints: lab ? [lab] : [] }); path.push(opts[ans].replace(/^\S+\s/, '')) };
  step(`🌳 <b>«${w}»</b>: ¿común o propio?`, ['🏷️ Común', '👑 Propio'], t === 'P' ? 1 : 0, t === 'P' ? WHY.P(w) : WHY.comun(w), '¿Nombra a uno en concreto con su nombre (y mayúscula)?');
  if (t !== 'P') step('¿Abstracto o concreto?', ['💭 Abstracto', '🧱 Concreto'], t === 'A' ? 0 : 1, t === 'A' ? WHY.A(w) : WHY.conc(w), '¿Se puede ver, tocar, oír, oler o saborear?');
  if (t !== 'P' && t !== 'A') step('¿Contable o incontable?', ['🔢 Contable', '🌊 Incontable'], t === 'I' ? 1 : 0, t === 'I' ? WHY.I(w) : WHY.cont(w), '¿Puedes decir «dos, tres…» delante?');
  if (t === 'CI' || t === 'CC') step('¿Individual o colectivo?', ['🧍 Individual', '👥 Colectivo'], t === 'CC' ? 1 : 0, t === 'CC' ? WHY.CC(w) : WHY.CI(w), 'En singular, ¿nombra a uno solo o a un grupo?');
  steps[steps.length - 1].okMsg += `<br>${tree(path)}`;
  return { skill: 'arbol-' + t, label: `Árbol del sustantivo (${{ P: 'propio', A: 'abstracto', I: 'incontable', CI: 'individual', CC: 'colectivo' }[t]})`, title: `🌳 Clasifica en el árbol: «${w}»`, steps, sol: `«${w}»: ${path.join(' → ')}` };
}
function exCaza(lvl) {
  const s = pick(CAZA), targets = s.split(/\s+/).filter(w => w.startsWith('*')).map(w => w.slice(1));
  const text = s.replace(/\*/g, '');
  return { skill: 'caza', label: 'Cazanombres: encuentra todos los nombres', title: '🏹 Cazanombres',
    steps: [{ type: 'tapw', text, targets, q: `Toca <b>todos</b> los nombres (hay ${targets.length}).`, more: '¡Uno cazado! Sigue buscando.', okMsg: `Nombres: ${targets.map(t => t.replace(/[.,]/g, '')).join(', ')}.`,
      hints: ['Un nombre es una persona, un animal, una cosa, un lugar o una idea. Prueba a ponerle «el» o «la» delante.'], why: w => { const k = nk(w); return NOTNOUN[k] ? `«${w}» es ${NOTNOUN[k]}, no un nombre.` : `«${w}» no es un nombre: no nombra a una persona, un animal, una cosa ni una idea.` } }],
    sol: `Nombres: <b>${targets.map(t => t.replace(/[.,]/g, '')).join(', ')}</b>.` };
}
function exNomAdj() {
  const [w, t, p] = pick(NA), isN = t === 'n';
  return { skill: 'nomadj', label: '¿Nombre o adjetivo? (truco de «muy»)', title: '🆚 ¿Nombre o adjetivo?',
    steps: [{ type: 'choice', keep: true, cls: 'two', q: `<div class="chooseq">${w}</div>`, opts: ['🏷️ Nombre', '🎨 Adjetivo'], ans: isN ? 0 : 1, hints: [`Prueba a decir «muy ${w}». ¿Suena bien?`],
      why: () => isN ? `«Muy ${w}» no se dice: es un <b>nombre</b>. Su adjetivo es «${p}».` : `«Muy ${w}» sí se dice: es un <b>adjetivo</b>. Su nombre es «${p}».`, okMsg: isN ? `«Muy ${w}» no se dice → nombre. (El adjetivo es «${p}».)` : `«Muy ${w}» sí se dice → adjetivo. (El nombre es «${p}».)` }],
    sol: `${w} → <b>${isN ? 'nombre' : 'adjetivo'}</b> (pareja: ${p})` };
}
function exGenero(lvl) {
  const pool = GEN.filter(g => lvl > 1 || g[1] !== 'mf'), [w, g, x] = lvl >= 2 && Math.random() < .45 ? pick(GEN.filter(g => ATON[g[0]] || g[0] === 'hambre' || /a$|o$/.test(g[0]) && g[1] !== 'mf')) : pick(pool);
  const keys = lvl > 1 ? ['m', 'f', 'mf'] : ['m', 'f'];
  return { skill: 'genero-' + (ATON[w] || w === 'hambre' ? 'aton' : g), label: ATON[w] || w === 'hambre' ? 'Género: femeninos con «el» (el águila, el hacha)' : '¿Masculino o femenino?', title: '🚹🚺 ¿Masculino o femenino?',
    steps: [{ type: 'choice', keep: true, cls: 'two', q: `<div class="chooseq">${w}</div>`, opts: keys.map(k => GN[k]), ans: keys.indexOf(g), hints: ['Ponle un adjetivo: ¿«blanco» o «blanca»? ¿Y en plural: «los» o «las»?'], why: () => x, okMsg: x }],
    sol: x };
}
function exFemenino(lvl) {
  const [m, f, bad, form] = pick(FEM), opts = [f, ...bad];
  const steps = [{ type: 'choice', q: `¿Cuál es el femenino de <b>${m}</b>?`, opts, ans: 0, hints: ['Piensa cómo lo dirías hablando de una mujer o de una hembra.'], why: () => `El femenino de ${m} es <b>${f}</b>.`, okMsg: '' }];
  if (lvl > 1) { const ks = Object.keys(FORMS), opts2 = [form, ...shuffle(ks.filter(k => k !== form)).slice(0, 2)]; steps.push({ type: 'choice', cls: 'long', q: `¿Cómo se forma <b>${f}</b>?`, opts: opts2.map(k => cap(FORMS[k])), ans: 0, why: i => `No: se forma ${FORMS[form]}.`, okMsg: `${m} → ${f}: ${FORMS[form]}.` }) }
  else steps[0].okMsg = `${m} → ${f}: ${FORMS[form]}.`;
  return { skill: 'femenino-' + form, label: `Formar el femenino (${FORMS[form].split(' (')[0]})`, title: '👑 Forma el femenino', steps, sol: `${m} → <b>${f}</b> (${FORMS[form]})` };
}
function exPlural(lvl) {
  if (lvl > 1 && Math.random() < .2) { const [s, a, b, mal] = pick(DOS), opts = [mal, a, b]; return { skill: 'plural-iu', label: 'Plurales en -í y -ú (dos formas correctas)', title: '➕ ¿Cuál NO es correcto?',
    steps: [{ type: 'choice', q: `Plurales de <b>${s}</b>: ¿cuál <b>NO</b> es correcto?`, opts, ans: 0, hints: ['Las palabras acabadas en -í o -ú tónicas admiten dos plurales: con -s y con -es.'], why: () => `«${a}» y «${b}» son correctos los dos.`, okMsg: `Correctos: ${a} y ${b}.` }], sol: `${s} → ${a} o ${b} (los dos valen)` } }
  const pool = lvl === 1 ? PL.filter(p => !p[0].includes(' ') && !/crisis|análisis|lunes|paraguas|cumpleaños/.test(p[0])) : PL, [s, p, bad, x] = pick(pool);
  return { skill: 'plural', label: `Plural de «${s}»`, title: '➕ ¿Cuál es el plural?',
    steps: [{ type: 'choice', q: `Plural de <b>${s}</b>:`, opts: [p, ...bad], ans: 0, hints: ['¿Acaba en vocal, en consonante, en -s, en -z…? ¿Es aguda o llana?'], why: () => x, okMsg: x }], sol: `${s} → <b>${p}</b>. ${x}` };
}
function exSoloNum() {
  const pl = Math.random() < .55, w = pick(pl ? SOLO_PL : SOLO_SG), others = shuffle(NORMAL).slice(0, 2);
  return { skill: 'solonumero', label: pl ? 'Nombres que solo van en plural' : 'Nombres que solo van en singular', title: pl ? '➕ ¿Cuál se usa solo en plural?' : '1️⃣ ¿Cuál se usa solo en singular?',
    steps: [{ type: 'choice', q: pl ? 'Uno de estos nombres <b>solo se usa en plural</b>:' : 'Uno de estos nombres <b>solo se usa en singular</b>:', opts: [w, ...others], ans: 0, hints: [pl ? '¿Cuál no se puede decir en singular? (¿«una cosquilla»?)' : '¿Cuál suena raro en plural? (¿«unas seds»?)'], why: i => `«${[w, ...others][i]}» se usa en singular y en plural.`, okMsg: pl ? `Decimos «${w}», nunca en singular.` : `Decimos «${w}», nunca en plural.` }],
    sol: `<b>${w}</b> solo se usa en ${pl ? 'plural' : 'singular'}.` };
}
function exCambia() {
  const [s, a, o, x] = pick(CAMBIA), up = s.startsWith('___');
  return { skill: 'cambia', label: 'Nombres que cambian de significado (el cura / la cura)', title: '🔀 ¿El o la?',
    steps: [{ type: 'choice', keep: true, cls: 'two', q: `<div class="chooseq">${s.replace('___', '<span class="gapl">___</span>')}</div>`, opts: up ? [cap(a), cap(o)] : [a, o], ans: 0, hints: ['Este nombre significa una cosa con «el» y otra con «la». ¿Cuál pega aquí?'], why: () => `Aquí es ${x}.`, okMsg: x }],
    sol: x };
}
function exRaiz() {
  if (Math.random() < .5) { const [w, r, bad] = pick(RAIZ); return { skill: 'raiz', label: 'La raíz del nombre', title: '🧱 ¿Cuál es la raíz?', steps: [{ type: 'choice', q: `Raíz de <b>${w}</b>:`, opts: [r + '-', ...bad.map(b => b + '-')], ans: 0, hints: ['La raíz es la parte que comparte con su familia de palabras y le da el significado.'], why: () => `La raíz es <b>${r}-</b>: la comparte con su familia de palabras.`, okMsg: `${w} = <b>${r}</b>-${w.slice(r.length)}` }], sol: `<b>${r}-</b>` } }
  const [h, t] = pick(TERM);
  return { skill: 'afijo', label: 'Afijos: género, número o palabra nueva', title: '🧱 ¿Qué indica la parte subrayada?',
    steps: [{ type: 'choice', keep: true, cls: 'long', q: `<div class="chooseq">${h}</div>`, opts: TERMS, ans: TERMS.indexOf(t), hints: ['¿Cambia el género, el número… o hace una palabra nueva con otro significado?'], why: () => `Indica ${t}.`, okMsg: `Indica ${t}.` }], sol: `Indica ${t}.` };
}
function exColectivo() {
  const [i, c] = pick(COLECT), others = shuffle(COLECT.filter(x => x[1] !== c)).slice(0, 2).map(x => x[1]);
  return { skill: 'colectivo', label: 'El colectivo de cada nombre', title: '👥 ¿Cómo se llama el grupo?',
    steps: [{ type: 'choice', q: `¿Cómo se llama el grupo de <b>${i}</b>?`, opts: [c, ...others], ans: 0, hints: ['El nombre colectivo nombra en singular a todo el grupo.'], why: () => `Se llama <b>${c}</b>.`, okMsg: `«${c}» es un nombre <b>colectivo</b>: en singular nombra a todo el grupo.` }],
    sol: `<b>${c}</b>` };
}
function exBienMal() {
  const [s, ok, fix, x] = pick(BM);
  const steps = [{ type: 'choice', keep: true, cls: 'two', q: `<div class="chooseq">${s}</div>¿Está bien?`, opts: ['✅ Está bien', '❌ Tiene un error'], ans: ok ? 0 : 1, hints: ['Fíjate en el género y en el número de los nombres.'], why: () => ok ? `Está bien: ${x}` : `Tiene un error: ${x}`, okMsg: ok ? x : '' }];
  if (!ok) { const pool = BM.filter(b => !b[1] && b[2] !== fix).map(b => b[2]); steps.push({ type: 'choice', q: '¿Cómo se corrige?', opts: [fix, ...shuffle(pool).slice(0, 2)], ans: 0, why: () => `Se corrige así: <b>${fix}</b>. ${x}`, okMsg: x }) }
  return { skill: 'bienmal', label: 'Corrige errores de género y número', title: '🔍 ¿Bien o mal?', steps, sol: ok ? `Está bien. ${x}` : `Error → <b>${fix}</b>. ${x}` };
}
const mix = (lvl, table) => { const ws = table.map(r => r[lvl - 1]), tot = ws.reduce((a, b) => a + b, 0); let x = Math.random() * tot; for (let i = 0; i < table.length; i++) { x -= ws[i]; if (x < 0) return table[i][3](lvl) } return table[0][3](lvl) };
const genNombre = lvl => mix(lvl, [
  [22, 20, 18, exArbol], [12, 8, 6, exCaza], [8, 6, 4, () => exNomAdj()], [12, 12, 12, exGenero], [10, 10, 10, exFemenino], [10, 12, 14, exPlural],
  [0, 5, 6, () => exSoloNum()], [6, 6, 6, () => exCambia()], [6, 5, 4, () => exRaiz()], [6, 6, 6, () => exColectivo()], [8, 10, 14, () => exBienMal()]
]);

/* =====================================================================================
   Demos
   ===================================================================================== */
const TREE = [['sus', 'SUSTANTIVO', '', 'Es la palabra que nombra personas, animales, cosas, lugares o ideas.'],
  ['pro', 'PROPIO', 'Granada', 'Nombra a uno en concreto para distinguirlo de los demás. Va con mayúscula.'], ['com', 'COMÚN', 'aula', 'Sirve para cualquiera de su clase.'],
  ['abs', 'ABSTRACTO', 'ilusión', 'Ideas y sentimientos: no se pueden ver, tocar ni oír.'], ['con', 'CONCRETO', 'curso', 'Se puede percibir con los sentidos.'],
  ['inc', 'INCONTABLE', 'aire', 'No se puede contar: no decimos «tres aires».'], ['cnt', 'CONTABLE', 'chicos', 'Se puede contar: uno, dos, tres…'],
  ['ind', 'INDIVIDUAL', 'alumnos', 'En singular nombra a uno solo.'], ['col', 'COLECTIVO', 'alumnado', 'En singular nombra a un grupo.']];
M.addDemo('arbol', host => {
  const b = k => { const t = TREE.find(x => x[0] === k); return `<button class="tb t-${k}" data-k="${k}"><b>${t[1]}</b>${t[2] ? `<small>${t[2]}</small>` : ''}</button>` };
  host.innerHTML = `<div class="atree">${b('sus')}<div class="arow">${b('pro')}${b('com')}</div><div class="adown">↓ si es común</div><div class="arow">${b('abs')}${b('con')}</div><div class="adown">↓ si es concreto</div><div class="arow">${b('inc')}${b('cnt')}</div><div class="adown">↓ si es contable</div><div class="arow">${b('ind')}${b('col')}</div></div><div class="tinfo">👆 Toca cada caja para ver qué significa.</div>`;
  host.querySelectorAll('.tb').forEach(e => e.onclick = () => { const t = TREE.find(x => x[0] === e.dataset.k); host.querySelectorAll('.tb').forEach(x => x.classList.toggle('on', x === e)); host.querySelector('.tinfo').innerHTML = `<b>${t[1]}</b>${t[2] ? ` (${t[2]})` : ''}: ${t[3]}`; M.ui.tone(true) });
});

/* =====================================================================================
   Sala de juegos: Atrapanombres
   ===================================================================================== */
const isProp = t => t === 'P';
const ARC_NOM = {
  id: 'atrapa', name: 'Atrapanombres', ico: '🦋', secs: 60, medals: [60, 110, 170],
  intro: 'Caen nombres y formas de palabras. ¡Atrápalos en la cesta buena antes de que lleguen al suelo!',
  bins: {
    comun: { label: 'Común', ico: '🏷️', c: '#119c8f', sub: 'cualquiera', help: 'vale para cualquiera de su clase' }, propio: { label: 'Propio', ico: '👑', c: '#e07a10', sub: 'uno concreto', help: 'el nombre de uno en concreto (mayúscula)' },
    abstracto: { label: 'Abstracto', ico: '💭', c: '#7a52c7', sub: 'idea o sentimiento', help: 'ideas y sentimientos: no se tocan' }, concreto: { label: 'Concreto', ico: '🧱', c: '#3c9a3c', sub: 'se percibe', help: 'se ve, se toca, se oye…' },
    individual: { label: 'Individual', ico: '🧍', c: '#2f6fd6', sub: 'uno solo', help: 'en singular nombra a uno solo' }, colectivo: { label: 'Colectivo', ico: '👥', c: '#d1406e', sub: 'un grupo', help: 'en singular nombra a un grupo' },
    masc: { label: 'Masculino', ico: '♂️', c: '#2f6fd6', sub: 'el / un', help: 'el, un (¡ojo con el águila!)' }, fem: { label: 'Femenino', ico: '♀️', c: '#d1406e', sub: 'la / una', help: 'la, una… y el águila, el hacha' },
    bien: { label: 'Bien', ico: '✅', c: '#2fa866', sub: 'correcto', help: 'está bien escrito' }, mal: { label: 'Mal', ico: '❌', c: '#e0484d', sub: 'tiene error', help: 'tiene un error' }
  },
  levels: [
    { name: '¿Común o propio?', desc: 'Dos cestas para empezar', bins: ['comun', 'propio'], base: 5500, pass: 100 },
    { name: '¿Abstracto o concreto?', desc: '¿Se puede tocar o es una idea?', bins: ['abstracto', 'concreto'], base: 6000, pass: 100 },
    { name: '¿Individual o colectivo?', desc: '¿Uno solo o un grupo? (¡ojo con el ejército!)', bins: ['individual', 'colectivo'], base: 6000, pass: 100 },
    { name: '¿Masculino o femenino?', desc: 'Con trampas: el águila, el mapa, la mano…', bins: ['masc', 'fem'], base: 6000, pass: 100 },
    { name: '¿Bien o mal?', desc: 'Plurales y femeninos con trampa', bins: ['bien', 'mal'], base: 7000, pass: 999 }
  ],
  items: [
    ...NOUNS.map(([w, t]) => ({ t: w, k: isProp(t) ? 'propio' : 'comun', why: isProp(t) ? WHY.P(w) : WHY.comun(w) })),
    ...NOUNS.filter(n => n[1] !== 'P').map(([w, t]) => ({ t: w, k: t === 'A' ? 'abstracto' : 'concreto', why: t === 'A' ? WHY.A(w) : WHY.conc(w) })),
    ...NOUNS.filter(n => n[1] === 'CI' || n[1] === 'CC').map(([w, t]) => ({ t: w, k: t === 'CC' ? 'colectivo' : 'individual', why: t === 'CC' ? WHY.CC(w) : WHY.CI(w) })),
    ...GEN.filter(g => g[1] !== 'mf').map(([w, g, x]) => ({ t: w, k: g === 'm' ? 'masc' : 'fem', why: x.replace(/<[^>]+>/g, '') })),
    ...PL.flatMap(([s, p, bad, x]) => [{ t: `${s} → ${p}`, k: 'bien', why: x.replace(/<[^>]+>/g, '') }, { t: `${s} → ${bad[0]}`, k: 'mal', why: `Se dice «${p}». ` + x.replace(/<[^>]+>/g, '') }]),
    ...FEM.filter(f => f[3] === 'het' || f[3] === 'otra').flatMap(([m, f, bad]) => [{ t: `${m} → ${f}`, k: 'bien', why: `El femenino de ${m} es ${f}.` }, { t: `${m} → ${bad[0]}`, k: 'mal', why: `El femenino de ${m} es ${f}.` }]),
    ...DOS.map(([s, a, b]) => ({ t: `${s} → ${b}`, k: 'bien', why: `Valen las dos: ${a} y ${b}.` }))
  ]
};

/* =====================================================================================
   Bloque
   ===================================================================================== */
T3.blocks.l2 = { id: 'l2', num: 2, name: 'El nombre', desc: 'Clases, género y número del sustantivo', ico: '🏷️', c: '--c3', gen: genNombre, arcade: ARC_NOM,
  hello: 'El <b>nombre</b> (o sustantivo) es la palabra más importante: ¡todo tiene nombre! Aquí verás sus clases con el <b>árbol de tu profe</b>, y las trampas del género y del plural (como <b>el hacha</b> o <b>álbumes</b>). 🌳',
  slides: [
    { t: '🏷️ ¿Qué es el nombre?', say: 'El nombre o sustantivo es la palabra que designa personas, animales, cosas, lugares o ideas. Truco: si puedes ponerle el o la delante, seguramente es un nombre.',
      html: `<p>El <b>nombre</b> o <b>sustantivo</b> es la palabra que <b>designa</b> personas, animales, cosas, lugares o ideas.</p>
        <div class="exs">${X('👩 personas: <mark>Beatriz</mark>, <mark>profesora</mark>, <mark>atleta</mark>')}${X('🐕 animales: <mark>perro</mark>, <mark>águila</mark>')}${X('📚 cosas: <mark>mesa</mark>, <mark>libro</mark>, <mark>pizarra</mark>')}${X('💗 sentimientos e ideas: <mark>amor</mark>, <mark>amistad</mark>, <mark>libertad</mark>')}</div>
        <div class="tip"><span>💡</span><div>Truco: si puedes ponerle <b>el, la, un, una</b> delante y nombra algo, es un nombre: <i>la</i> mesa, <i>el</i> miedo.</div></div>
        <div class="warn"><span>👀</span><div>«El», «la», «los», «las» son <b>artículos</b> (determinantes), <b>no pronombres</b>. Acompañan al nombre.</div></div>`,
      try: () => exCaza(1) },
    { t: '🆚 ¿Nombre o adjetivo?', say: 'A veces el nombre y el adjetivo son de la misma familia, como alegría y alegre. Truco: los adjetivos admiten muy delante. Muy alegre sí. Muy alegría no.',
      html: `<p>A veces un nombre y un adjetivo son de la <b>misma familia</b>: <i>alegría</i> (nombre) y <i>alegre</i> (adjetivo).</p>
        <div class="cols"><div><h4>🎨 Adjetivo</h4>muy <mark>alegre</mark> ✅<br>muy <mark>libre</mark> ✅<span class="ask">Admite «muy»</span></div><div><h4>🏷️ Nombre</h4>muy <mark>alegría</mark> ❌<br>muy <mark>libertad</mark> ❌<span class="ask">No admite «muy»</span></div></div>
        <div class="tip"><span>🔑</span><div>Truco: pon <b>«muy»</b> delante. Si suena bien, es <b>adjetivo</b>; si suena mal, es <b>nombre</b>.</div></div>`,
      try: () => exNomAdj() },
    { t: '🧱 La forma del nombre', say: 'Los nombres tienen una raíz, que da el significado, y pueden llevar afijos. Los afijos derivativos forman palabras nuevas, como niñez o monedero. Los afijos flexivos indican el género y el número, como niña o niños.',
      html: `<p>Todos los nombres tienen una <b>raíz</b>, que da el significado: <span class="rz">árbol</span>, <span class="rz">moned</span>-ero, <span class="rz">oliv</span>-ar.</p>
        <p>Y pueden llevar <b>afijos</b>:</p>
        <div class="exs">${X('🆕 <b>Derivativos</b>: forman una palabra nueva → <span class="rz">niñ</span><span class="af">ería</span>, <span class="rz">niñ</span><span class="af">ez</span>, <span class="rz">libr</span><span class="af">ería</span>')}${X('🚻 <b>Flexivos de género</b>: <span class="rz">niñ</span><span class="af">o</span> / <span class="rz">niñ</span><span class="af">a</span>')}${X('➕ <b>Flexivos de número</b>: aceituna<span class="af">s</span>')}</div>`,
      check: ['En «zapatero», la parte «-ero»…', ['forma una palabra nueva (afijo derivativo)', 'indica el número', 'es la raíz'], 'Zapat- es la raíz y -ero forma una palabra nueva: zapatero.', 'La raíz es «zapat-». ¿Qué hace «-ero»?'] },
    { t: '🚹🚺 El género', say: 'Los nombres son masculinos o femeninos. La mayoría solo tienen un género. Otros forman el femenino cambiando o por a, e por a, añadiendo a, con otras terminaciones, solo con el determinante, o con palabras distintas, que se llama heteronimia.',
      html: `<p>Los nombres son <b>masculinos</b> o <b>femeninos</b>. La mayoría solo tienen uno (<i>el libro, la casa</i>). Los que tienen los dos forman el femenino así:</p>
        <table class="stb"><tr><td>-o → -a</td><td>alumno → alumna, médico → médica</td></tr><tr><td>-e → -a</td><td>nene → nena, monje → monja</td></tr><tr><td>+ a</td><td>doctor → doctora, señor → señora</td></tr><tr><td>Otra terminación</td><td>héroe → heroína, actor → actriz, alcalde → alcaldesa, rey → <mark>reina</mark></td></tr><tr><td>Con el / la</td><td>el cantante → la cantante, el taxista → la taxista</td></tr><tr><td>Palabra distinta<br><small>(heteronimia)</small></td><td>hombre → mujer, toro → vaca, caballo → yegua, yerno → <mark>nuera</mark>, macho → <mark>hembra</mark></td></tr></table>`,
      try: () => exFemenino(1) },
    { t: '⚠️ La trampa de «el águila»', say: 'Ojo: los nombres femeninos que empiezan por a o ha tónica llevan el en singular: el águila, el aula, el hacha, el agua. Pero siguen siendo femeninos: las águilas, el agua fría.',
      html: `<p>Los nombres <b>femeninos</b> que empiezan por <b>a- o ha- tónica</b> llevan <b>«el»</b> en singular… ¡pero siguen siendo femeninos!</p>
        <div class="exs">${X('<mark>el</mark> águila → <mark>las</mark> águilas · el águila <mark>blanca</mark>')}${X('<mark>el</mark> hacha → <mark>las</mark> hachas · el hacha <mark>afilada</mark>')}${X('<mark>el</mark> aula → <mark>las</mark> aulas · el aula <mark>vacía</mark>')}${X('<mark>el</mark> agua → el agua <mark>fría</mark> · <mark>el</mark> hambre → <mark>mucha</mark> hambre')}</div>
        <div class="tip"><span>🔑</span><div>Truco: no te fíes del «el». Ponlo en <b>plural</b> o añádele un <b>adjetivo</b>: «las hachas», «el hacha afilad<b>a</b>» → femenino.</div></div>`,
      try: () => { const e = exGenero(1); return e.title && /aton/.test(e.skill) ? e : { skill: 'genero-aton', label: 'Género: el hacha', title: '🚹🚺 ¿Masculino o femenino?', steps: [{ type: 'choice', keep: true, cls: 'two', q: '<div class="chooseq">hacha</div>', opts: [GN.m, GN.f], ans: 1, why: () => GEN.find(g => g[0] === 'hacha')[2], okMsg: GEN.find(g => g[0] === 'hacha')[2] }], sol: GEN.find(g => g[0] === 'hacha')[2] } } },
    { t: '🔀 El cura y la cura', say: 'Algunas palabras cambian de significado si son masculinas o femeninas: el cura es el sacerdote y la cura es el remedio. El cometa y la cometa. El orden y la orden.',
      html: `<p>Algunos nombres <b>cambian de significado</b> si van con «el» o con «la»:</p>
        <table class="stb"><tr><td>el cura ⛪</td><td>el sacerdote</td></tr><tr><td>la cura 🩹</td><td>el remedio para curar</td></tr><tr><td>el cometa ☄️</td><td>el astro del espacio</td></tr><tr><td>la cometa 🪁</td><td>el juguete que vuela</td></tr><tr><td>el orden / la orden</td><td>la colocación / el mandato</td></tr><tr><td>el capital / la capital</td><td>el dinero / la ciudad principal</td></tr><tr><td>el pendiente / la pendiente</td><td>el adorno de la oreja / la cuesta</td></tr><tr><td>el parte / la parte</td><td>el informe / el trozo</td></tr></table>`,
      try: () => exCambia() },
    { t: '➕ El número: singular y plural', say: 'Si el nombre acaba en vocal, se añade s. Si acaba en consonante, se añade es. Si acaba en z, la z se cambia por c.',
      html: `<p>El <b>número</b> dice si el nombre está en <b>singular</b> (uno) o en <b>plural</b> (varios).</p>
        <table class="stb"><tr><td>Acaba en vocal</td><td><b>+ s</b> → alumna<b>s</b>, aceite<b>s</b>, café<b>s</b> (¡no cafeses!)</td></tr><tr><td>Acaba en consonante</td><td><b>+ es</b> → profesor<b>es</b>, amistad<b>es</b>, álbum<b>es</b></td></tr><tr><td>Acaba en -z</td><td><b>z → c + es</b> → lápi<b>ces</b>, pe<b>ces</b>, lu<b>ces</b></td></tr><tr><td>Acaba en -y</td><td><b>+ es</b> → rey<b>es</b>, ley<b>es</b></td></tr></table>
        <div class="tip"><span>💡</span><div>Ojo con las tildes: resumen → <b>resúmenes</b>, examen → <b>exámenes</b>; y al revés: jamón → <b>jamones</b>, canción → <b>canciones</b>.</div></div>`,
      try: () => exPlural(1) },
    { t: '⚠️ Plurales con trampa', say: 'Si acaba en ese y no es aguda, no cambia: la crisis, las crisis. Si es aguda en ese, añade es: holandeses. Los que acaban en i o u tónicas admiten dos plurales: esquís o esquíes. Si son dos nombres separados, solo el primero va en plural: coches cama.',
      html: `<table class="stb"><tr><td>-s y <b>no</b> aguda</td><td><b>no cambia</b>: la crisis → <mark>las</mark> crisis, el lunes → <mark>los</mark> lunes, el análisis → los análisis</td></tr><tr><td>-s y aguda</td><td><b>+ es</b>: holandés → holandeses, autobús → autobuses</td></tr><tr><td>-í / -ú tónicas</td><td><b>dos plurales</b>: esquís o esquíes, iglús o iglúes, rubíes o rubís</td></tr><tr><td>Dos nombres separados</td><td><b>solo el primero</b>: piso piloto → pisos piloto, coche cama → <mark>coches cama</mark></td></tr><tr><td>Compuestos juntos</td><td>plural normal: telaraña → telarañas</td></tr><tr><td>Solo plural</td><td>cosquillas, víveres, enseres, añicos</td></tr><tr><td>Solo singular</td><td>sed, caos, pereza, vejez</td></tr></table>`,
      try: () => exPlural(2) },
    { t: '🌳 El árbol del sustantivo', say: 'Este es el esquema de tu profe. Un sustantivo es común o propio. Si es común, puede ser abstracto o concreto. Si es concreto, contable o incontable. Y si es contable, individual o colectivo.',
      html: `<p>Este es el <b>esquema de tu profe</b>. Se baja por el árbol paso a paso:</p>`, demo: { type: 'arbol' } },
    { t: '🔑 Trucos para el árbol', say: 'Propio: va con mayúscula y nombra a uno en concreto. Abstracto: no se puede tocar. Contable: puedes decir dos, tres. Colectivo: en singular es un grupo. Ojo: ejército es colectivo y aula es individual.',
      html: `<table class="stb"><tr><td>👑 Propio</td><td>¿Lleva <b>mayúscula</b> y nombra a <b>uno concreto</b>? → Granada, Alonso</td></tr><tr><td>💭 Abstracto</td><td>¿Es una idea o un sentimiento que <b>no se puede tocar</b>? → miedo, amistad</td></tr><tr><td>🔢 Contable</td><td>¿Puedes decir <b>«dos, tres…»</b>? → dos chicos ✅, dos aires ❌</td></tr><tr><td>👥 Colectivo</td><td>¿En singular nombra a <b>un grupo</b>? → alumnado, rebaño, pinar</td></tr></table>
        <div class="warn"><span>👀</span><div>Las dos trampas de tu cuaderno: <b>ejército</b> es <b>colectivo</b> (muchos soldados) y <b>aula</b> es <b>individual</b> (es un solo sitio).</div></div>
        <div class="tip"><span>🌳</span><div>Si es <b>abstracto</b>, ¡te paras ahí! Lo de contable o colectivo solo se pregunta en los concretos.</div></div>`,
      try: () => exArbol(2) },
    { t: '📋 Chuleta del nombre', say: 'Repaso del nombre.',
      html: `<table class="stb"><tr><td>Qué es</td><td>Palabra que nombra personas, animales, cosas, lugares o ideas.</td></tr><tr><td>Forma</td><td>raíz + afijos (derivativos y flexivos de género y número)</td></tr><tr><td>Género</td><td>-o/-a, -e/-a, +a, otra terminación, el/la, palabra distinta. ¡Ojo: <b>el</b> águila es femenino!</td></tr><tr><td>Número</td><td>+s (vocal), +es (consonante), z→ces, -s no aguda no cambia, -í/-ú dos plurales, coches cama</td></tr><tr><td>Clases</td><td>común/propio → abstracto/concreto → contable/incontable → individual/colectivo</td></tr></table>` }
  ] };
T3.medals.push(
  ['nombres', '🏷️', 'Experta en nombres', '25 ejercicios del nombre', S => (S.done.l2 || 0) >= 25],
  ['atrapa5', '🦋', 'Atrapanombres pro', 'Abre el nivel 5 de Atrapanombres', S => ((S.arc || {}).atrapa || {}).b4 >= 100],
  ['reinanom', '🌳', 'Reina del árbol', 'Consigue la estrella del nombre', S => !!S.stars.l2]);
T3.test.l2 = { NOUNS, GEN, FEM, PL, DOS, CAMBIA, NA, CAZA, BM, gens: { exArbol, exCaza, exNomAdj, exGenero, exFemenino, exPlural, exSoloNum, exCambia, exRaiz, exColectivo, exBienMal } };
})();
