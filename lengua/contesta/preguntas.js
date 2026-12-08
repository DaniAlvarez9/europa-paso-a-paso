/* Lengua 1.º ESO · Tema 3 «La lengua y los hablantes III» · «Contesta como en el examen» (preguntas de teoría).
   Encargo del 8-12-2026, víspera del examen: Mamen le pregunta la teoría («¿cuáles son las propiedades del texto?»)
   y Laura no sabe explicarla con sus palabras. Mismo motor que Biología (shared/contesta.js).
   Todo sale de lengua/tema-3 (libro págs. 74-91, esquema de la profesora del aula virtual y ficha de repaso):
   no se añade nada que no esté ahí. Pesa más (w) lo que más falla según el panel y la ficha de repaso:
   conectores, propiedades del texto, el árbol del sustantivo (lo dejó en blanco), género, metáfora/metonimia/personificación.
   Cada idea: t (lo que debe decir), pista (sin dar la respuesta) y re (palabras clave sin tildes para corregir sin conexión). */
function LEXI(mood) {
  const mouth = {
    happy: '<path d="M33 50q7 7 14 0" fill="none" stroke="#5a1730" stroke-width="3" stroke-linecap="round"/>',
    wow: '<ellipse cx="40" cy="51" rx="4.5" ry="5.5" fill="#5a1730"/>',
    oops: '<path d="M33 53q3.5-4 7 0t7 0" fill="none" stroke="#5a1730" stroke-width="3" stroke-linecap="round"/>',
    think: '<path d="M34 52h12" stroke="#5a1730" stroke-width="3" stroke-linecap="round"/>'
  }[mood || 'happy'];
  const brows = mood === 'oops' ? '<path d="M24 30l8 3M56 30l-8 3" stroke="#5a1730" stroke-width="2.5" stroke-linecap="round"/>' : '';
  const star = mood === 'wow' ? '<path d="M67 8l2 5 5 1-4 3 1 5-4-3-5 3 2-5-4-3 5-1z" fill="#ffd34d"/>' : '';
  return `<svg class="lexi" viewBox="0 0 80 80">
  <path d="M40 18C30 12 18 12 8 15v48c10-3 22-3 32 3 10-6 22-6 32-3V15c-10-3-22-3-32 3z" fill="#fde4ec" stroke="#d1406e" stroke-width="3" stroke-linejoin="round"/>
  <path d="M40 18v48" stroke="#d1406e" stroke-width="2.5"/>
  <path d="M14 24h18M48 24h18" stroke="#f3a3bf" stroke-width="2.5" stroke-linecap="round"/>
  <ellipse cx="28" cy="39" rx="6" ry="7" fill="#fff" stroke="#f3a3bf" stroke-width="1.5"/><ellipse cx="52" cy="39" rx="6" ry="7" fill="#fff" stroke="#f3a3bf" stroke-width="1.5"/>
  <circle cx="29.5" cy="40.5" r="3.4" fill="#5a1730"/><circle cx="53.5" cy="40.5" r="3.4" fill="#5a1730"/>
  <circle cx="31" cy="39" r="1.1" fill="#fff"/><circle cx="55" cy="39" r="1.1" fill="#fff"/>
  <ellipse cx="19" cy="49" rx="4" ry="2.6" fill="#f7a6b8" opacity=".9"/><ellipse cx="61" cy="49" rx="4" ry="2.6" fill="#f7a6b8" opacity=".9"/>
  ${brows}${mouth}${star}</svg>`;
}
window.CONTESTA = {
  app: 'len-des', key: 'laura-len-des-v1',
  materia: 'Lengua Castellana y Literatura', curso: '1.º ESO', tema: 'La lengua y los hablantes (III)',
  color: '#d1406e', dark: '#a82f57', soft: '#fde4ec',
  volver: { href: '../../#lengua', txt: '← Lengua' },
  examen: new Date(2026, 11, 9),
  mascota: { nombre: 'Lexi', svg: mood => LEXI(mood) },
  bloques: { b1: 'El texto', b2: 'El nombre', b3: 'Figuras literarias', b4: 'Mayúsculas', b5: 'Lenguas y adjetivo' },
  repasar: b => `../tema-3/#bloque=l${b.slice(1)}`,
  dudas: q => '../dudas/?q=' + encodeURIComponent('No entiendo bien esta pregunta: «' + q.q.replace(/<[^>]+>/g, '') + '». ¿Me lo explicas?'),
  preguntas: [
    /* ---------------- Bloque 1 · El texto ---------------- */
    {
      id: 'propiedades', b: 'b1', tipo: 'clasifica', w: 3,
      q: '¿Cuáles son las <b>propiedades del texto</b>? Explica en qué consiste cada una.',
      pide: ['Cuáles son las tres propiedades', 'Qué es la adecuación', 'Qué es la coherencia', 'Qué es la cohesión'],
      empieza: 'Las propiedades más importantes del texto son',
      ideas: [
        { t: 'Las tres propiedades más importantes son la adecuación, la coherencia y la cohesión.', pista: '¿Cuáles son las tres? Truco: ¿a quién va?, ¿tiene sentido?, ¿está bien unido?', re: ['adecua', 'coheren', 'cohesi'] },
        { t: 'Adecuación: adaptar el texto a la situación (a quién va dirigido, si es formal o coloquial, si es oral o escrito, las fórmulas de cortesía).', pista: 'La adecuación tiene que ver con «¿a quién va?». ¿A qué se adapta el texto?', re: ['adecua', '(situaci|dirig|formal|coloquial|receptor|quien|cortesia|oral|escrit)'] },
        { t: 'Coherencia: organiza el texto para transmitir una idea con sentido: sin divagaciones, con una estructura ordenada y con la información necesaria (ni mucha ni poca).', pista: 'La coherencia tiene que ver con «¿tiene sentido?». ¿Cómo tienen que ir las ideas?', re: ['coheren', '(sentido|orden|divag|informaci|ramas|estructur)'] },
        { t: 'Cohesión: enlaza las oraciones y los párrafos del texto, con conectores (y con sinónimos, hiperónimos y pronombres para no repetir).', pista: 'La cohesión tiene que ver con «¿está bien unido?». ¿Qué une y con qué?', re: ['cohesi', '(conector|une |unir|unen|enlaz|pronombre|sinonim|repet)'] }
      ],
      modelo: 'Las propiedades más importantes del texto son la <b>adecuación</b>, la <b>coherencia</b> y la <b>cohesión</b>. La <b>adecuación</b> consiste en adaptar el texto a la situación: a quién va dirigido, si es formal o coloquial, si es oral o escrito y las fórmulas de cortesía. La <b>coherencia</b> organiza el texto para que transmita una idea con sentido: sin divagaciones, con una estructura ordenada y con la información necesaria, ni mucha ni poca. Por último, la <b>cohesión</b> enlaza las oraciones y los párrafos del texto; para ello usamos <b>conectores</b> y, para no repetir palabras, sinónimos, hiperónimos y pronombres.'
    },
    {
      id: 'conectores', b: 'b1', tipo: 'clasifica', w: 3,
      q: '¿Qué son los <b>conectores</b>? Explica los tres tipos y pon un ejemplo de cada uno.',
      pide: ['Para qué sirven los conectores', 'Los 3 tipos y qué hace cada uno', 'Un ejemplo de cada tipo'],
      empieza: 'Los conectores son palabras o expresiones que sirven para',
      ideas: [
        { t: 'Los conectores unen las oraciones y los párrafos de un texto (sirven para la cohesión).', pista: '¿Para qué sirven? ¿Qué unen?', re: ['(une|unir|enlaz|relacion|junt)'] },
        { t: 'Argumentativos: añaden ideas, las oponen o indican una consecuencia. Ej.: además, sin embargo, por tanto.', pista: 'Hay un tipo que sirve para añadir, oponer o decir una consecuencia. ¿Cómo se llama y qué ejemplo tiene?', re: ['argument', '(ademas|sin embargo|no obstante|por tanto|pero|por eso|en cambio|tambien|asi que|incluso|por consiguiente|aun asi|en consecuencia)'] },
        { t: 'Reformuladores: dicen lo mismo de otra manera (lo explican, lo corrigen o lo resumen). Ej.: es decir, o sea, mejor dicho, en definitiva.', pista: '¿Qué tipo sirve para decir lo mismo de otra manera? Pon un ejemplo.', re: ['reformul', '(es decir|o sea|mejor dicho|en definitiva|esto es|en otras palabras|mas bien|dicho de otro modo)'] },
        { t: 'Estructuradores: ordenan el texto o ponen ejemplos. Ej.: en primer lugar, a continuación, por último, por ejemplo.', pista: 'Falta el tipo que sirve para ordenar. ¿Cómo se llama y qué ejemplo tiene?', re: ['estructur', '(en primer lugar|a continuacion|por ultimo|por ejemplo|para empezar|en segundo lugar|por cierto|por un lado)'] }
      ],
      modelo: 'Los conectores son palabras o expresiones que sirven para <b>unir las oraciones y los párrafos</b> de un texto, es decir, para darle cohesión. Hay tres tipos. Los <b>argumentativos</b> añaden ideas, las oponen o indican una consecuencia; por ejemplo, <b>además</b>, <b>sin embargo</b> o <b>por tanto</b>. Los <b>reformuladores</b> dicen lo mismo de otra manera, para explicarlo, corregirlo o resumirlo; por ejemplo, <b>es decir</b>, <b>o sea</b>, <b>mejor dicho</b> o <b>en definitiva</b>. Por último, los <b>estructuradores</b> ordenan el texto o ponen ejemplos; por ejemplo, <b>en primer lugar</b>, <b>a continuación</b>, <b>por último</b> o <b>por ejemplo</b>.'
    },
    {
      id: 'no-repetir', b: 'b1', tipo: 'explica', w: 2,
      q: '¿Qué podemos usar para <b>no repetir palabras</b> en un texto? Explícalo con ejemplos.',
      pide: ['Los 3 recursos', 'Un ejemplo de cada uno'],
      empieza: 'Para no repetir palabras en un texto podemos usar',
      ideas: [
        { t: 'Sinónimos: palabras con el mismo significado (rápido y veloz).', pista: '¿Cómo se llaman las palabras que significan lo mismo? Pon un ejemplo.', re: ['sinonim'] },
        { t: 'Hiperónimos: la palabra general en lugar de la concreta (fruta en vez de fresa).', pista: 'Puedes cambiar una palabra por la palabra general que la incluye. ¿Cómo se llama esa palabra?', re: ['hiperonim'] },
        { t: 'Pronombres: él, ella, lo, la… en lugar del nombre (Tengo un hámster. Se llama Bola y él come pipas).', pista: 'Falta un recurso: unas palabras cortas que sustituyen al nombre (él, ella, lo…). ¿Cómo se llaman?', re: ['pronombre'] }
      ],
      modelo: 'Para no repetir palabras en un texto podemos usar <b>sinónimos</b>, que son palabras con el mismo significado, como <i>rápido</i> y <i>veloz</i>; <b>hiperónimos</b>, que son palabras generales que incluyen a otras, como <i>fruta</i> en lugar de <i>fresa</i>; y <b>pronombres</b>, como <i>él</i>, <i>ella</i> o <i>lo</i>, que sustituyen al nombre. Por ejemplo: «Tengo un hámster. <b>Se llama</b> Bola y <b>lo</b> cuido mucho».'
    },
    {
      id: 'hiperonimos', b: 'b1', tipo: 'explica', w: 1,
      q: 'Explica qué son los <b>hiperónimos</b> y los <b>hipónimos</b>. Pon un ejemplo.',
      pide: ['Qué es un hiperónimo', 'Qué es un hipónimo', 'Un ejemplo'],
      empieza: 'Un hiperónimo es',
      ideas: [
        { t: 'El hiperónimo es la palabra general, que incluye a otras.', pista: '¿El hiperónimo es la palabra general o la concreta?', re: ['hiperonim', '(general|incluye|engloba|grupo|tipo)'] },
        { t: 'Los hipónimos son las palabras concretas, los tipos incluidos en el hiperónimo.', pista: '¿Y los hipónimos? ¿Qué relación tienen con la palabra general?', re: ['hiponim', '(concret|tipo|incluid|dentro|especific)'] },
        { t: 'Ejemplo: fruta es el hiperónimo de fresa, manzana o pera (la fresa es un tipo de fruta).', pista: 'Pon un ejemplo con una palabra general y algunos de sus tipos. Truco: «la fresa es un tipo de…».', re: ['(fruta|bebida|pais|religion|insecto|mar|deporte|idioma|ave|animal|color|flor|mueble|instrumento|herramienta|ropa|planeta)'] }
      ],
      modelo: 'El <b>hiperónimo</b> es la palabra <b>general</b> que incluye a otras, y los <b>hipónimos</b> son las palabras <b>concretas</b>, los tipos que están incluidos en él. Por ejemplo, <b>fruta</b> es el hiperónimo de <b>fresa</b>, <b>manzana</b> y <b>pera</b>, que son sus hipónimos. Truco: la fresa es un tipo de fruta.'
    },
    {
      id: 'sinonimos', b: 'b1', tipo: 'compara', w: 1,
      q: '¿Qué diferencia hay entre los <b>sinónimos</b> y los <b>antónimos</b>? Pon un ejemplo de cada uno.',
      pide: ['Qué son los sinónimos y un ejemplo', 'Qué son los antónimos y un ejemplo'],
      empieza: 'Dos palabras son sinónimas cuando',
      ideas: [
        { t: 'Sinónimos: palabras que tienen el mismo significado (rápido y veloz).', pista: '¿Qué tienen en común dos palabras sinónimas? Pon un ejemplo.', re: ['sinonim', '(mismo|igual|parecid)'] },
        { t: 'Antónimos: palabras que tienen significados contrarios (subir y bajar).', pista: '¿Y las antónimas? ¿Cómo son sus significados? Pon un ejemplo.', re: ['antonim', '(contrari|opuest)'] }
      ],
      modelo: 'Dos palabras son <b>sinónimas</b> cuando tienen el <b>mismo significado</b>, como <i>rápido</i> y <i>veloz</i>. En cambio, son <b>antónimas</b> cuando tienen significados <b>contrarios</b>, como <i>subir</i> y <i>bajar</i>.'
    },
    /* ---------------- Bloque 2 · El nombre ---------------- */
    {
      id: 'arbol', b: 'b2', tipo: 'clasifica', w: 3,
      q: 'Clasifica los <b>sustantivos según su significado</b>. Explica cada tipo y pon un ejemplo (es el árbol del sustantivo de tu profe).',
      pide: ['Común o propio', 'Abstracto o concreto', 'Contable o incontable', 'Individual o colectivo', 'Un ejemplo de cada tipo'],
      empieza: 'Según su significado, los sustantivos pueden ser',
      ideas: [
        { t: 'Común o propio: el propio nombra a uno en concreto y va con mayúscula (Granada); el común, a cualquiera de su clase (aula).', pista: 'Empieza por la primera rama del árbol: ¿cuáles son los dos tipos? Uno va con mayúscula.', re: ['comun', 'propio'] },
        { t: 'Si es común, puede ser abstracto (no se puede tocar ni percibir con los sentidos: ilusión) o concreto (sí: curso).', pista: 'Si es común, ¿se puede tocar o no? ¿Cómo se llaman esos dos tipos?', re: ['abstract', 'concret'] },
        { t: 'Si es concreto, puede ser contable (se puede contar: chicos) o incontable (no se puede contar: aire).', pista: 'Si es concreto, ¿se puede contar (dos, tres…) o no?', re: ['(^|[^n])contable', '(incontable|no contable)'] },
        { t: 'Si es contable, puede ser individual (nombra a uno: alumno) o colectivo (en singular nombra a un grupo: alumnado).', pista: 'Falta la última rama: ¿nombra a uno solo o, en singular, a un grupo?', re: ['individual', 'colectiv'] }
      ],
      modelo: 'Según su significado, los sustantivos pueden ser <b>comunes</b> o <b>propios</b>: los propios nombran a uno en concreto y van con mayúscula, como <i>Granada</i>, y los comunes a cualquiera de su clase, como <i>aula</i>. Si son comunes, pueden ser <b>abstractos</b>, que no se pueden tocar ni percibir con los sentidos, como <i>ilusión</i>, o <b>concretos</b>, como <i>curso</i>. Si son concretos, pueden ser <b>contables</b>, que se pueden contar, como <i>chicos</i>, o <b>incontables</b>, como <i>aire</i>. Y si son contables, pueden ser <b>individuales</b>, que nombran a uno solo, como <i>alumno</i>, o <b>colectivos</b>, que en singular nombran a un grupo, como <i>alumnado</i>.'
    },
    {
      id: 'nombre', b: 'b2', tipo: 'explica', w: 2,
      q: '¿Qué es el <b>nombre</b> o sustantivo? Explica cuáles son sus partes.',
      pide: ['Qué designa el nombre', 'Qué es la raíz', 'Los dos tipos de afijos, con ejemplos'],
      empieza: 'El nombre o sustantivo es la palabra que',
      ideas: [
        { t: 'El nombre o sustantivo es la palabra que designa personas, animales, cosas, lugares o ideas.', pista: '¿Qué nombra un sustantivo? Di al menos tres cosas.', re: ['(persona|animal|cosa|lugar|idea|objeto|design|nombra)'] },
        { t: 'La raíz es la parte que da el significado.', pista: '¿Cómo se llama la parte que da el significado?', re: ['raiz'] },
        { t: 'Los afijos derivativos forman palabras nuevas (niñez, monedero).', pista: 'Hay afijos que forman palabras nuevas. ¿Cómo se llaman? Pon un ejemplo.', re: ['derivativ'] },
        { t: 'Los afijos flexivos indican el género y el número (niña, niños).', pista: '¿Qué afijos indican el género y el número?', re: ['flexiv'] }
      ],
      modelo: 'El <b>nombre</b> o sustantivo es la palabra que designa <b>personas, animales, cosas, lugares o ideas</b>. Truco: si le puedes poner <i>el</i> o <i>la</i> delante, seguramente es un nombre. Tiene una <b>raíz</b>, que da el significado, y puede llevar <b>afijos</b>. Los afijos <b>derivativos</b> forman palabras nuevas, como <i>niñez</i> o <i>monedero</i>, y los afijos <b>flexivos</b> indican el género y el número, como <i>niña</i> o <i>niños</i>.'
    },
    {
      id: 'genero', b: 'b2', tipo: 'clasifica', w: 3,
      q: 'Explica cómo se forma el <b>femenino</b> de los sustantivos. Pon ejemplos.',
      pide: ['Cambiando o añadiendo una -a', 'Con otras terminaciones', 'Solo con el determinante', 'Con una palabra distinta (heteronimia)'],
      empieza: 'Los sustantivos pueden formar el femenino',
      ideas: [
        { t: 'Cambiando la -o o la -e por -a, o añadiendo -a (alumno → alumna, nene → nena, señor → señora).', pista: '¿Cuál es la forma más normal de hacer el femenino? Pon un ejemplo.', re: ['(alumna|nina|nena|monja|senora|profesora|doctora|medica|gata|perra|directora|ministra|cambi|anad|-a\\b| a\\b)'] },
        { t: 'Con otras terminaciones: -esa, -isa, -ina, -triz (alcalde → alcaldesa, héroe → heroína, actor → actriz).', pista: 'Hay femeninos con terminaciones especiales. ¿Cuál es el femenino de «héroe» o de «actor»?', re: ['(esa|isa|ina|triz|alcaldesa|heroina|actriz|princesa|tigresa|gallina|reina|condesa|duquesa|poetisa)'] },
        { t: 'Solo con el determinante: el/la conserje, el/la taxista, el/la cantante.', pista: 'Hay palabras que son iguales en masculino y en femenino. ¿Qué es lo único que cambia?', re: ['determinante|el (conserje|taxista|cantante|estudiante|pianista|espia|periodista)|la (conserje|taxista|cantante|estudiante|pianista|espia|periodista)|el y la|el o la|el/la'] },
        { t: 'Con una palabra distinta, que se llama heteronimia (caballo → yegua, carnero → oveja, hombre → mujer, yerno → nuera).', pista: 'A veces el femenino es otra palabra completamente distinta. ¿Cómo se llama eso? ¿Cuál es el femenino de «caballo»?', re: ['(heteronim|yegua|oveja|mujer|nuera|vaca|madre|madrina|hembra|amazona|palabra distinta|otra palabra|palabras distintas)'] }
      ],
      modelo: 'Los sustantivos pueden formar el femenino de varias maneras. La más normal es <b>cambiando la -o o la -e por -a</b>, o <b>añadiendo -a</b>: <i>alumno → alumna</i>, <i>nene → nena</i>, <i>señor → señora</i>. Otros usan <b>otras terminaciones</b>, como -esa, -isa, -ina o -triz: <i>alcalde → alcaldesa</i>, <i>héroe → heroína</i>, <i>actor → actriz</i>. Algunos son iguales y solo cambia el <b>determinante</b>: <i>el conserje → la conserje</i>. Y otros usan una <b>palabra distinta</b>, que se llama <b>heteronimia</b>: <i>caballo → yegua</i>, <i>carnero → oveja</i>, <i>yerno → nuera</i>.'
    },
    {
      id: 'plural', b: 'b2', tipo: 'explica', w: 2,
      q: 'Explica cómo se forma el <b>plural</b> de los sustantivos, también los casos especiales.',
      pide: ['La regla general (vocal y consonante)', 'Los que acaban en -z', 'Los que acaban en -s', 'Los que acaban en -í o -ú', 'Los compuestos de dos palabras'],
      empieza: 'Para formar el plural, si el nombre acaba en vocal',
      ideas: [
        { t: 'Si acaba en vocal, se añade -s (mesa → mesas); si acaba en consonante, se añade -es (árbol → árboles).', pista: 'Empieza por la regla general: ¿qué se añade si acaba en vocal? ¿Y en consonante?', re: ['vocal', 'consonant'] },
        { t: 'Si acaba en -z, la z se cambia por c y se añade -es (regaliz → regalices).', pista: '¿Qué pasa con la z en el plural? Piensa en «regaliz».', re: ['(\\bz\\b|zeta|regalic|lapices|peces|luces|veces|actrices|nueces)'] },
        { t: 'Si acaba en -s y no es aguda, no cambia (la crisis → las crisis, la caries → las caries); si es aguda, añade -es (holandés → holandeses).', pista: '¿Qué pasa con las palabras que ya acaban en -s, como «crisis» o «caries»?', re: ['(crisis|caries|lunes|no cambia|igual|se queda|virus|holandeses|autobuses|dosis|tesis)'] },
        { t: 'Si acaba en -í o -ú tónicas, admite dos plurales (esquís o esquíes, rubís o rubíes).', pista: '¿Qué pasa con palabras como «esquí» o «rubí»?', re: ['(esquis|esquies|rubis|rubies|bisturi|tabu|dos plurales)'] },
        { t: 'En los compuestos de dos nombres separados, solo va en plural el primero (coche cama → coches cama).', pista: 'Falta el caso de dos nombres separados, como «coche cama». ¿Cuál va en plural?', re: ['(coches cama|coche cama|hombres rana|primer|compuest)'] }
      ],
      modelo: 'Para formar el plural, si el nombre acaba en <b>vocal</b>, se añade <b>-s</b> (<i>mesa → mesas</i>), y si acaba en <b>consonante</b>, se añade <b>-es</b> (<i>árbol → árboles</i>). Si acaba en <b>-z</b>, la z se cambia por <b>c</b>: <i>regaliz → regalices</i>. Si acaba en <b>-s</b> y no es aguda, <b>no cambia</b>: <i>la crisis → las crisis</i>, <i>la caries → las caries</i>; pero si es aguda, añade -es: <i>holandés → holandeses</i>. Los que acaban en <b>-í o -ú tónicas</b> admiten dos plurales: <i>esquís</i> o <i>esquíes</i>, <i>rubís</i> o <i>rubíes</i>. Y en los compuestos de dos nombres separados, solo va en plural el <b>primero</b>: <i>coches cama</i>.'
    },
    {
      id: 'aguila', b: 'b2', tipo: 'porque', w: 2,
      q: '¿Por qué decimos <b>«el águila»</b> o <b>«el hacha»</b> si son palabras femeninas?',
      pide: ['La razón (cómo empiezan)', 'Cómo demuestras que siguen siendo femeninas'],
      empieza: 'Decimos «el águila» porque',
      ideas: [
        { t: 'Porque empiezan por a o ha tónica (que se pronuncia fuerte), y en singular llevan «el».', pista: '¿Por qué letra empiezan «águila», «hacha», «aula» o «agua»? ¿Cómo suena esa a?', re: ['(tonica|fuerte|acent|empieza por a|empiezan por a|por a |por ha|\\ba\\b)'] },
        { t: 'Pero siguen siendo femeninas: en plural llevan «las» y el adjetivo va en femenino (las águilas, el agua fría).', pista: '¿Cómo sabes que siguen siendo femeninas? Pásalas al plural o ponles un adjetivo.', re: ['(las aguilas|las hachas|las aulas|las aguas|las almas|las armas|fria|blanca|afilada|vacia|femenin)'] }
      ],
      modelo: 'Decimos «el águila» o «el hacha» porque son palabras femeninas que <b>empiezan por a o ha tónica</b>, y en singular llevan <i>el</i> para que suene mejor. Pero <b>siguen siendo femeninas</b>: en plural llevan <i>las</i> (<i>las águilas</i>, <i>las hachas</i>) y el adjetivo va en femenino (<i>el agua fría</i>, <i>el hacha afilada</i>). Pasa lo mismo con <i>aula</i>, <i>agua</i>, <i>alma</i> o <i>arma</i>.'
    },
    /* ---------------- Bloque 3 · Figuras literarias ---------------- */
    {
      id: 'simil-metafora', b: 'b3', tipo: 'compara', w: 3,
      q: '¿Qué diferencia hay entre el <b>símil</b> y la <b>metáfora</b>? Pon un ejemplo de cada uno.',
      pide: ['En qué se parecen', 'Qué es el símil y un ejemplo', 'Qué es la metáfora y un ejemplo'],
      empieza: 'El símil y la metáfora se parecen en que',
      ideas: [
        { t: 'Los dos relacionan dos cosas que se parecen.', pista: '¿En qué se parecen las dos figuras?', re: ['(parec|relacion|compar|semeja)'] },
        { t: 'En el símil aparece la palabra que compara: como, parece, igual que (Tus dientes son como perlas).', pista: '¿Qué palabra aparece siempre en el símil? Pon un ejemplo.', re: ['simil', '(como|parece|igual que|cual)'] },
        { t: 'En la metáfora no aparece «como»: se dice directamente que una cosa ES otra (Tus dientes son perlas).', pista: '¿Y en la metáfora? ¿Aparece «como» o se dice directamente que una cosa es otra? Pon un ejemplo.', re: ['metafora', '(sin como|no (aparece|hay|lleva|tiene|usa)|directamente|\\bes\\b|son )'] }
      ],
      modelo: 'El símil y la metáfora se parecen en que los dos <b>relacionan dos cosas que se parecen</b>. En el <b>símil</b> aparece la palabra que compara, como <b>como</b>, <b>parece</b> o <b>igual que</b>: «Tus dientes son <b>como</b> perlas». En cambio, en la <b>metáfora</b> no aparece «como»: se dice <b>directamente que una cosa es otra</b>: «Tus dientes <b>son</b> perlas».'
    },
    {
      id: 'metafora-personif', b: 'b3', tipo: 'compara', w: 3,
      q: '¿Qué diferencia hay entre la <b>metáfora</b> y la <b>personificación</b>? Pon un ejemplo de cada una.',
      pide: ['Qué es la metáfora y un ejemplo', 'Qué es la personificación y un ejemplo'],
      empieza: 'En la metáfora',
      ideas: [
        { t: 'En la metáfora, una cosa recibe el nombre de otra que se le parece (La luna es una moneda de plata).', pista: '¿Qué pasa en la metáfora? ¿Una cosa ES otra o HACE algo? Pon un ejemplo.', re: ['metafora', '(es |son |nombre|parece|otra)'] },
        { t: 'En la personificación, una cosa, un animal o una idea hace algo propio de las personas (La luna nos miraba).', pista: '¿Y en la personificación? ¿Qué hace la cosa? Pon un ejemplo.', re: ['personifica', '(persona|human|hace|acciones|cualidad)'] }
      ],
      modelo: 'En la <b>metáfora</b>, una cosa <b>recibe el nombre de otra</b> que se le parece; es decir, una cosa <b>ES</b> otra: «La luna <b>es</b> una moneda de plata». En cambio, en la <b>personificación</b>, una cosa, un animal o una idea <b>hace algo propio de las personas</b>: «La luna nos <b>miraba</b>» o «Las ventanas abrían sus párpados».'
    },
    {
      id: 'metonimia', b: 'b3', tipo: 'compara', w: 2,
      q: '¿Qué es la <b>metonimia</b> y en qué se diferencia de la <b>metáfora</b>? Pon un ejemplo.',
      pide: ['Qué es la metonimia', 'La diferencia con la metáfora', 'Un ejemplo'],
      empieza: 'La metonimia consiste en',
      ideas: [
        { t: 'En la metonimia se nombra una cosa con el nombre de otra que está relacionada o cerca de ella (el recipiente, el autor, el lugar…).', pista: '¿Qué relación hay entre las dos cosas en la metonimia: se parecen o están relacionadas?', re: ['metonimia', '(relacion|cerca|cercan|autor|recipiente|lugar|parte)'] },
        { t: 'En la metáfora, en cambio, las dos cosas se parecen.', pista: '¿Y en la metáfora? ¿Qué tienen en común las dos cosas?', re: ['metafora', 'parec'] },
        { t: 'Ejemplo: «Se bebió tres vasos» (el agua) o «He leído a Cervantes» (su libro).', pista: 'Pon un ejemplo: piensa en «beberse un vaso» o «leer a Cervantes».', re: ['(vaso|cervantes|picasso|clase|cabezas|copa|plato|botella)'] }
      ],
      modelo: 'En la <b>metonimia</b> se nombra una cosa con el nombre de otra que está <b>relacionada o cerca</b> de ella, por ejemplo, el recipiente por lo que contiene o el autor por su obra: «Se bebió tres <b>vasos</b>» (el agua) o «He leído a <b>Cervantes</b>» (su libro). En cambio, en la <b>metáfora</b> las dos cosas <b>se parecen</b>: «La aurora dejó perlas matutinas» es metáfora, porque las gotas de rocío se parecen a perlas.'
    },
    {
      id: 'hiperbole-sin-ant', b: 'b3', tipo: 'clasifica', w: 2,
      q: 'Explica qué son la <b>hipérbole</b>, la <b>sinestesia</b> y la <b>antítesis</b>. Pon un ejemplo de cada una.',
      pide: ['Qué es cada una', 'Un ejemplo de cada una'],
      empieza: 'La hipérbole es',
      ideas: [
        { t: 'Hipérbole: una exageración, algo imposible de verdad (Te lo he dicho mil veces).', pista: '¿Qué hace la hipérbole? Pon un ejemplo.', re: ['hiperbole', '(exager|imposible|mil|tonelada|codos)'] },
        { t: 'Sinestesia: mezcla dos sentidos distintos (un amarillo chillón, una voz dulce).', pista: '¿Qué mezcla la sinestesia? Pon un ejemplo.', re: ['sinestesia', '(sentido|mezcl|chillon|dulce|sonora|agria|amarg)'] },
        { t: 'Antítesis: pone juntas dos ideas contrarias (Unos ríen y otros lloran; Nacer es empezar a morir).', pista: '¿Qué junta la antítesis? Pon un ejemplo.', re: ['antitesis', '(contrari|opuest|rien|lloran|nacer|morir)'] }
      ],
      modelo: 'La <b>hipérbole</b> es una <b>exageración</b>: cuenta algo de forma desmedida, imposible de verdad, como «Te lo he dicho <b>mil veces</b>». La <b>sinestesia</b> <b>mezcla dos sentidos</b> distintos, como «un amarillo <b>chillón</b>» (vista y oído) o «una mirada <b>sonora y agria</b>». Y la <b>antítesis</b> pone juntas <b>dos ideas contrarias</b> para que resalten, como «Unos <b>ríen</b> y otros <b>lloran</b>» o «<b>Nacer</b> es empezar a <b>morir</b>».'
    },
    /* ---------------- Bloque 4 · Mayúsculas ---------------- */
    {
      id: 'mayusculas', b: 'b4', tipo: 'clasifica', w: 2,
      q: '¿Cuándo se escribe <b>mayúscula</b>? ¿Y qué palabras van siempre con <b>minúscula</b>?',
      pide: ['Al menos 4 casos de mayúscula', 'Las palabras que van con minúscula'],
      empieza: 'Se escribe mayúscula',
      ideas: [
        { t: 'Al principio del texto y después de un punto.', pista: '¿Qué pasa al empezar un texto o después de un punto?', re: ['(principio|empez|primera palabra|inicio|comienz)', 'punto'] },
        { t: 'Después de un signo de interrogación o exclamación que cierra la frase (¿Vienes? Te espero).', pista: '¿Y después de «?» o «!»?', re: ['(interroga|exclama|pregunta|\\?|!)'] },
        { t: 'En los nombres propios (Laura, Granada, Pirineos).', pista: '¿Qué tipo de nombres van siempre con mayúscula?', re: ['propio'] },
        { t: 'En la primera palabra del título de una obra y en las siglas (ONU, ONG).', pista: '¿Y en los títulos de libros o películas? ¿Y en las siglas?', re: ['(titulo|sigla|onu|ong|libro|pelicula)'] },
        { t: 'Van con minúscula los días de la semana, los meses, las estaciones y los idiomas (martes, marzo, primavera, inglés).', pista: 'Ahora lo contrario: ¿qué palabras parecen de mayúscula pero van con minúscula?', re: ['minuscul', '(dias|semana|mes|estacion|idioma|lunes|martes|marzo|enero|primavera|ingles)'] }
      ],
      modelo: 'Se escribe <b>mayúscula</b> en la primera palabra de un texto y <b>después de un punto</b>; después de un signo de <b>interrogación o exclamación</b> que cierra la frase; en los <b>nombres propios</b>, como <i>Laura</i> o <i>Granada</i>; en la <b>primera palabra del título</b> de una obra; y en las <b>siglas</b>, como <i>ONU</i>. En cambio, van con <b>minúscula</b> los <b>días de la semana</b>, los <b>meses</b>, las <b>estaciones</b> y los <b>idiomas</b>: <i>martes</i>, <i>marzo</i>, <i>primavera</i>, <i>inglés</i>.'
    },
    /* ---------------- Bloque 5 · Lenguas de España y grados del adjetivo ---------------- */
    {
      id: 'lenguas', b: 'b5', tipo: 'explica', w: 2,
      q: '¿Qué <b>lenguas</b> se hablan en España? Explica dónde son oficiales y de dónde vienen.',
      pide: ['El castellano', 'Las otras lenguas y dónde se hablan', 'De dónde viene cada una'],
      empieza: 'En España conviven varias lenguas.',
      ideas: [
        { t: 'El castellano es la lengua oficial de todo el Estado (todos tienen el deber de conocerla y el derecho a usarla).', pista: '¿Qué lengua es oficial en toda España?', re: ['castellan', '(oficial|estado|toda espana|todo el pais|constituci)'] },
        { t: 'El gallego (Galicia), el catalán (Cataluña, Baleares y la Comunidad Valenciana) y el vasco (País Vasco y parte de Navarra) son también oficiales en sus comunidades.', pista: '¿Qué otras lenguas hay y en qué comunidades se hablan?', re: ['gallego', 'catalan', '(vasco|euskera)'] },
        { t: 'El castellano, el gallego y el catalán vienen del latín; el vasco no, porque ya se hablaba antes de que llegaran los romanos.', pista: '¿De qué lengua vienen casi todas? ¿Cuál es la excepción?', re: ['latin', '(vasco|euskera)'] }
      ],
      modelo: 'En España conviven varias lenguas. El <b>castellano</b> es la lengua <b>oficial de todo el Estado</b>: todos tenemos el deber de conocerla y el derecho a usarla. Además, hay otras lenguas que también son oficiales en sus comunidades: el <b>gallego</b> en Galicia, el <b>catalán</b> en Cataluña, Baleares y la Comunidad Valenciana, y el <b>vasco</b> en el País Vasco y parte de Navarra. El castellano, el gallego y el catalán vienen del <b>latín</b>; el vasco no, porque ya se hablaba <b>antes de que llegaran los romanos</b>.'
    },
    {
      id: 'adjetivo', b: 'b5', tipo: 'porque', w: 1,
      q: '¿Por qué no se puede decir <b>«más mayor»</b> ni <b>«muy óptimo»</b>?',
      pide: ['Qué pasa con «mayor»', 'Qué pasa con «óptimo»'],
      empieza: 'No se puede decir «más mayor» porque',
      ideas: [
        { t: '«Mayor» ya es comparativo (significa «más grande»), igual que menor, mejor, peor, superior e inferior; por eso «más mayor» es incorrecto (solo se dice «muy mayor» o «tan mayor como» hablando de la edad).', pista: '¿Qué significa «mayor»? ¿Hace falta ponerle «más» delante?', re: ['(comparativ|mas grande|ya es|ya significa|ya lleva|ya tiene)'] },
        { t: '«Óptimo» ya expresa el grado máximo (como pésimo, principal o eterno), así que no admite «más» ni «muy».', pista: '¿«Óptimo» puede ser «más óptimo» que otra cosa? ¿Qué grado expresa ya?', re: ['(maximo|superlativ|lo mas|ya es|el mejor|optimo)'] }
      ],
      modelo: 'No se puede decir «más mayor» porque <b>mayor ya es comparativo</b>: significa «más grande», igual que <i>menor</i>, <i>mejor</i>, <i>peor</i>, <i>superior</i> e <i>inferior</i> (solo se admite «muy mayor» o «tan mayor como» hablando de la edad). Y no se puede decir «muy óptimo» porque <b>óptimo ya expresa el grado máximo</b>, como <i>pésimo</i>, <i>principal</i> o <i>eterno</i>, así que no admite <i>más</i> ni <i>muy</i>.'
    }
  ]
};
