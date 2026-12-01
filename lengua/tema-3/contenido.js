/* Lengua Castellana y Literatura 1º ESO · Unidad 3 «La lengua y los hablantes (III)».
   Fuente: libro de Laura (PDF en LAURA/Lengua - Tema 3) y su cuaderno (fotos del 1 de diciembre).
   Bloques del tema (en el orden del libro): 1 El texto y los conectores · 2 El nombre · 3 Los recursos literarios ·
   4 Las mayúsculas · 5 Extra (grados del adjetivo y lenguas de España). Se construyen por piezas; empezamos por el 3,
   que es lo que más le cuesta (actividades 14, 15 y 16 de la pág. 85: confunde metáfora, personificación e hipérbole,
   y no reconoce el símil ni la metonimia).
   Todas las frases de práctica son propias o expresiones populares; los versos son de autores clásicos (dominio público). */
(function () {
const { pick, shuffle } = M;
const L = window.LG;

/* =====================================================================================
   Las 7 figuras
   ===================================================================================== */
const F = {
  simil: { n: 'Símil', ico: '🪞', c: '#2f6fd6', sub: 'con «como»', key: 'compara dos cosas y aparece la palabra que compara: «como», «parece», «igual que»…' },
  metafora: { n: 'Metáfora', ico: '🎭', c: '#d1406e', sub: 'una cosa ES otra', key: 'dice que una cosa ES otra que se le parece, sin «como».' },
  personificacion: { n: 'Personificación', ico: '🧸', c: '#e07a10', sub: 'hace cosas de persona', key: 'una cosa, un animal o una idea hace algo propio de las personas.' },
  hiperbole: { n: 'Hipérbole', ico: '🎈', c: '#7a52c7', sub: 'exagera', key: 'exagera muchísimo, hasta algo imposible de verdad.' },
  sinestesia: { n: 'Sinestesia', ico: '🌈', c: '#119c8f', sub: 'mezcla sentidos', key: 'mezcla dos sentidos distintos (vista, oído, gusto, tacto, olfato).' },
  antitesis: { n: 'Antítesis', ico: '☯️', c: '#1f3a5f', sub: 'ideas contrarias', key: 'enfrenta dos ideas contrarias.' },
  metonimia: { n: 'Metonimia', ico: '🔗', c: '#3c9a3c', sub: 'algo cercano', key: 'nombra algo por otra cosa relacionada o cercana (el recipiente, el autor, el lugar, una parte), no por algo parecido.' }
};
const FK = Object.keys(F), CORE = ['simil', 'metafora', 'personificacion', 'hiperbole'];
const FN = k => `${F[k].ico} ${F[k].n}`;

/* Banco de frases: [texto, figura, palabra(s) clave, explicación, significado, nivel, extra]
   extra: au (autor) · no:[figuras que también se podrían defender → nunca salen como opción incorrecta] ·
   nodet (no sirve para el detector) · notap (no sirve para «toca la palabra») · tg:[palabras a tocar] · s (sentidos) · rel (relación de la metonimia) */
const RAW = [
  // ---- símil
  ['Trabaja como un mulo.', 'simil', 'como', 'Compara a una persona con un mulo, un animal que trabaja muchísimo.', 'Trabaja muchísimo.', 1, { no: ['hiperbole'] }],
  ['Ese defensa está como un toro.', 'simil', 'como', 'Compara al defensa con un toro: fuerte y grande.', 'Está muy fuerte.', 1],
  ['Duerme como un tronco.', 'simil', 'como', 'Compara a quien duerme con un tronco, que no se mueve nada.', 'Duerme profundamente.', 1],
  ['Es fuerte como un roble.', 'simil', 'como', 'Compara a una persona con un roble, un árbol muy fuerte.', 'Es muy fuerte.', 1],
  ['Sus ojos brillan como dos estrellas.', 'simil', 'como', 'Compara los ojos con estrellas por su brillo.', '', 1],
  ['Corre como el viento.', 'simil', 'como', 'Compara a quien corre con el viento, que va rapidísimo.', 'Corre muy deprisa.', 1],
  ['Tu piel es suave como la seda.', 'simil', 'como', 'Compara la piel con la seda, una tela muy suave.', '', 1],
  ['Se puso rojo como un tomate.', 'simil', 'como', 'Compara la cara roja de vergüenza con un tomate.', 'Le dio mucha vergüenza.', 1],
  ['La luna parecía una moneda de plata.', 'simil', 'parecía', 'Compara la luna con una moneda usando «parecía».', '', 2],
  ['Su risa sonaba igual que una campanilla.', 'simil', 'igual que', 'Compara la risa con una campanilla usando «igual que».', '', 2],
  ['Las nubes eran como bolas de algodón.', 'simil', 'como', 'Compara las nubes con el algodón: blancas y blanditas.', '', 1],
  ['Llegó silenciosa como un gato.', 'simil', 'como', 'Compara a la persona con un gato, que camina sin hacer ruido.', '', 2],
  ['El lago brillaba como un espejo.', 'simil', 'como', 'Compara el lago con un espejo porque refleja la luz.', '', 1],
  ['Saltaba como un canguro.', 'simil', 'como', 'Compara a quien salta con un canguro.', '', 1],
  ['Se movía como una serpiente.', 'simil', 'como', 'Compara su forma de moverse con la de una serpiente.', '', 1],
  ['Tenía las manos frías como el hielo.', 'simil', 'como', 'Compara las manos con el hielo.', '', 1],
  ['Es astuto como un zorro.', 'simil', 'como', 'Compara a una persona con un zorro, que tiene fama de listo.', 'Es muy listo.', 2],
  ['Mi hermano es tan lento como una tortuga.', 'simil', 'como', 'Compara a mi hermano con una tortuga usando «tan… como».', 'Es muy lento.', 1],
  ['¡Cuánta nota dormía en sus cuerdas, como el pájaro duerme en las ramas!', 'simil', 'como', 'Compara las notas dormidas en el arpa con un pájaro que duerme, usando «como».', '', 3, { au: 'Gustavo Adolfo Bécquer', no: ['personificacion', 'metafora'], nodet: 1 }],
  // ---- metáfora
  ['Mi hermano es un águila para los negocios.', 'metafora', 'águila', 'Dice que mi hermano ES un águila: listo y rápido para los negocios.', 'Es muy listo para los negocios.', 1],
  ['Nos hemos metido en la boca del lobo.', 'metafora', 'boca del lobo', 'Llama «boca del lobo» a un sitio peligroso.', 'Nos hemos metido en un sitio peligroso.', 2],
  ['Tus dientes son perlas.', 'metafora', 'perlas', 'Dice que los dientes SON perlas: blancos y brillantes.', '', 1],
  ['La luna es una moneda de plata.', 'metafora', 'moneda', 'Dice que la luna ES una moneda: redonda y brillante.', '', 1],
  ['Ese portero es una muralla.', 'metafora', 'muralla', 'Dice que el portero ES una muralla: no deja pasar nada.', 'No le meten ni un gol.', 1],
  ['Mi abuela es un tesoro.', 'metafora', 'tesoro', 'Dice que la abuela ES un tesoro: vale muchísimo.', '', 1],
  ['El mar era un espejo azul.', 'metafora', 'espejo', 'Dice que el mar en calma ES un espejo.', '', 1],
  ['Mi cuarto es una leonera.', 'metafora', 'leonera', 'Dice que el cuarto ES la jaula de un león: un desastre.', 'Está muy desordenado.', 2, { no: ['hiperbole'] }],
  ['El examen fue un paseo.', 'metafora', 'paseo', 'Dice que el examen FUE un paseo: fácil y tranquilo.', 'Fue muy fácil.', 2],
  ['Tiene las manos de mantequilla.', 'metafora', 'mantequilla', 'Identifica las manos con mantequilla: todo se le resbala.', 'Se le caen las cosas.', 2, { no: ['hiperbole'] }],
  ['Tiene una cintura de avispa.', 'metafora', 'avispa', 'Identifica su cintura con la de una avispa: muy estrecha.', 'Tiene la cintura muy estrecha.', 2, { no: ['hiperbole'] }],
  ['Eres un trozo de pan.', 'metafora', 'trozo de pan', 'Dice que la persona ES un trozo de pan: buena y sencilla.', 'Eres muy buena persona.', 2],
  ['Las perlas de tu boca brillan.', 'metafora', 'perlas', 'Llama «perlas» a los dientes sin nombrarlos.', '', 3],
  ['El oro de su pelo brillaba al sol.', 'metafora', 'oro', 'Llama «oro» al pelo rubio sin nombrarlo.', '', 3],
  ['Esa niña es un terremoto.', 'metafora', 'terremoto', 'Dice que la niña ES un terremoto: no para quieta.', 'Es muy movida.', 1, { no: ['hiperbole'] }],
  ['Ese chico es una tortuga.', 'metafora', 'tortuga', 'Dice que el chico ES una tortuga: muy lento.', 'Es muy lento.', 1],
  ['Juventud, divino tesoro', 'metafora', 'tesoro', 'Dice que la juventud ES un tesoro.', '', 3, { au: 'Rubén Darío' }],
  ['Tú eras el huracán y yo la alta torre', 'metafora', 'huracán', 'Dice que «tú» ERAS un huracán y «yo», una torre.', '', 3, { au: 'Gustavo Adolfo Bécquer', no: ['antitesis'], nodet: 1 }],
  ['Poesía… eres tú.', 'metafora', 'eres tú', 'Dice que la poesía ES la persona a la que habla.', '', 3, { au: 'Gustavo Adolfo Bécquer', notap: 1 }],
  ['El teclado armónico de su risa fina', 'metafora', 'teclado', 'Llama «teclado» a los dientes que se ven al reír.', '', 3, { au: 'Rubén Darío' }],
  ['Su mirada era un cuchillo.', 'metafora', 'cuchillo', 'Dice que la mirada ERA un cuchillo: dura y cortante.', '', 2],
  ['La vida es un camino.', 'metafora', 'camino', 'Dice que la vida ES un camino que recorremos.', '', 1],
  ['Mi casa es mi castillo.', 'metafora', 'castillo', 'Dice que la casa ES un castillo: el lugar donde me siento a salvo.', '', 1],
  // ---- personificación
  ['El viento susurraba mi nombre.', 'personificacion', 'susurraba', 'El viento hace algo de persona: susurrar un nombre.', '', 1],
  ['La luna nos miraba desde el cielo.', 'personificacion', 'miraba', 'La luna hace algo de persona: mirar.', '', 1],
  ['Las olas besaban la arena.', 'personificacion', 'besaban', 'Las olas hacen algo de persona: besar.', '', 1],
  ['El sol se despertó perezoso.', 'personificacion', 'se despertó', 'El sol hace algo de persona: despertarse con pereza.', '', 1, { tg: ['se despertó perezoso'] }],
  ['La ciudad dormía en silencio.', 'personificacion', 'dormía', 'La ciudad hace algo de persona: dormir.', '', 1],
  ['Las hojas bailaban con el viento.', 'personificacion', 'bailaban', 'Las hojas hacen algo de persona: bailar.', '', 1],
  ['El despertador me gritó a las siete.', 'personificacion', 'gritó', 'El despertador hace algo de persona: gritar.', '', 1],
  ['La lluvia cantaba en el tejado.', 'personificacion', 'cantaba', 'La lluvia hace algo de persona: cantar.', '', 1],
  ['Los árboles lloraban sus hojas secas.', 'personificacion', 'lloraban', 'Los árboles hacen algo de persona: llorar.', '', 2, { no: ['metafora'] }],
  ['La puerta se quejó al abrirse.', 'personificacion', 'se quejó', 'La puerta hace algo de persona: quejarse.', '', 1],
  ['Las flores sonreían al sol.', 'personificacion', 'sonreían', 'Las flores hacen algo de persona: sonreír.', '', 1],
  ['El reloj se burlaba de mí.', 'personificacion', 'se burlaba', 'El reloj hace algo de persona: burlarse.', '', 2],
  ['El volcán se despertó enfadado.', 'personificacion', 'enfadado', 'El volcán se despierta enfadado, como una persona.', '', 2, { tg: ['se despertó enfadado'] }],
  ['Era una mañana y abril sonreía', 'personificacion', 'sonreía', 'Abril, un mes, hace algo de persona: sonreír.', '', 3, { au: 'Antonio Machado' }],
  ['Hoy la tierra y los cielos me sonríen', 'personificacion', 'sonríen', 'La tierra y los cielos hacen algo de persona: sonreír.', '', 3, { au: 'Gustavo Adolfo Bécquer' }],
  ['La luna vino a la fragua con su polisón de nardos', 'personificacion', 'polisón', 'La luna llega vestida con un polisón (una falda antigua con volumen), como una señora.', '', 3, { au: 'Federico García Lorca', no: ['metafora'], tg: ['con su polisón de nardos'] }],
  ['El ordenador se cansó y se apagó.', 'personificacion', 'se cansó', 'El ordenador hace algo de persona: cansarse.', '', 1],
  ['Las montañas abrazaban el pueblo.', 'personificacion', 'abrazaban', 'Las montañas hacen algo de persona: abrazar.', '', 2],
  ['Las estrellas nos guiñaban un ojo.', 'personificacion', 'guiñaban', 'Las estrellas hacen algo de persona: guiñar un ojo.', '', 2],
  ['La tormenta se enfadó con el pueblo.', 'personificacion', 'se enfadó', 'La tormenta hace algo de persona: enfadarse.', '', 1],
  ['El mar nos contaba sus secretos.', 'personificacion', 'contaba', 'El mar hace algo de persona: contar secretos.', '', 2],
  // ---- hipérbole
  ['Te lo he dicho mil veces.', 'hiperbole', 'mil veces', 'Exagera: no se lo ha dicho mil veces de verdad.', 'Te lo he dicho muchas veces.', 1],
  ['Los precios de los pisos están por las nubes.', 'hiperbole', 'por las nubes', 'Exagera lo caros que son: los precios no llegan a las nubes.', 'Los pisos son carísimos.', 1, { no: ['metafora'] }],
  ['Se comió el jamón de dos bocados.', 'hiperbole', 'de dos bocados', 'Exagera: es imposible comerse un jamón en dos bocados.', 'Comió muchísimo y muy deprisa.', 1],
  ['Habla por los codos.', 'hiperbole', 'por los codos', 'Exagera: habla tanto que parece que también habla por los codos.', 'Habla muchísimo.', 1, { no: ['metafora'] }],
  ['Me muero de hambre.', 'hiperbole', 'me muero', 'Exagera: tiene mucha hambre, pero no se muere.', 'Tengo muchísima hambre.', 1],
  ['Esta mochila pesa una tonelada.', 'hiperbole', 'una tonelada', 'Exagera: una tonelada son mil kilos.', 'La mochila pesa muchísimo.', 1],
  ['Tardas un siglo en vestirte.', 'hiperbole', 'un siglo', 'Exagera: un siglo son cien años.', 'Tardas muchísimo.', 1],
  ['Había un millón de personas en la cola.', 'hiperbole', 'un millón', 'Exagera el número de personas.', 'Había muchísima gente.', 1],
  ['Estoy tan cansada que dormiría un año entero.', 'hiperbole', 'un año entero', 'Exagera: nadie duerme un año seguido.', 'Estoy agotada.', 1],
  ['Esta película dura una eternidad.', 'hiperbole', 'una eternidad', 'Exagera: ninguna película dura para siempre.', 'La película es larguísima.', 1],
  ['Tengo tanta sed que me bebería el mar.', 'hiperbole', 'me bebería el mar', 'Exagera: es imposible beberse el mar.', 'Tengo muchísima sed.', 1],
  ['Te he llamado cien veces y no contestas.', 'hiperbole', 'cien veces', 'Exagera el número de llamadas.', '', 1],
  ['Lloró ríos de lágrimas.', 'hiperbole', 'ríos de lágrimas', 'Exagera: nadie llora tanto como para llenar un río.', 'Lloró muchísimo.', 2, { no: ['metafora'] }],
  ['Érase un hombre a una nariz pegado', 'hiperbole', 'a una nariz pegado', 'Exagera el tamaño de la nariz: el hombre parece pegado a la nariz, y no al revés.', '', 3, { au: 'Francisco de Quevedo' }],
  ['Por una mirada, un mundo', 'hiperbole', 'un mundo', 'Exagera: daría el mundo entero por una sola mirada.', '', 3, { au: 'Gustavo Adolfo Bécquer' }],
  ['Hace un calor que derrite las piedras.', 'hiperbole', 'derrite las piedras', 'Exagera: el calor no derrite las piedras.', 'Hace muchísimo calor.', 2],
  ['Me he reído tanto que me duele hasta el pelo.', 'hiperbole', 'hasta el pelo', 'Exagera: el pelo no puede doler.', 'Me he reído muchísimo.', 2],
  ['Tengo un millón de deberes.', 'hiperbole', 'un millón', 'Exagera la cantidad de deberes.', 'Tengo muchísimos deberes.', 1],
  // ---- sinestesia
  ['Llevaba una camiseta de un amarillo chillón.', 'sinestesia', 'amarillo chillón', 'Mezcla la vista (amarillo) y el oído (chillón): los colores se ven, no chillan.', '', 1, { tg: ['amarillo', 'chillón'], s: 'vista y oído' }],
  ['Tiene una voz muy dulce.', 'sinestesia', 'voz dulce', 'Mezcla el oído (voz) y el gusto (dulce).', '', 1, { tg: ['voz', 'dulce'], s: 'oído y gusto' }],
  ['Este limón tiene un sabor áspero.', 'sinestesia', 'sabor áspero', 'Mezcla el gusto (sabor) y el tacto (áspero).', '', 1, { tg: ['sabor', 'áspero'], s: 'gusto y tacto' }],
  ['Pintó la habitación de un color cálido.', 'sinestesia', 'color cálido', 'Mezcla la vista (color) y el tacto (cálido, el calor se nota en la piel).', '', 2, { tg: ['color', 'cálido'], s: 'vista y tacto' }],
  ['Del horno salía un olor dulce.', 'sinestesia', 'olor dulce', 'Mezcla el olfato (olor) y el gusto (dulce).', '', 1, { tg: ['olor', 'dulce'], s: 'olfato y gusto' }],
  ['Escuchamos una música suave.', 'sinestesia', 'música suave', 'Mezcla el oído (música) y el tacto (suave).', '', 2, { tg: ['música', 'suave'], s: 'oído y tacto' }],
  ['Era un rojo chillón.', 'sinestesia', 'rojo chillón', 'Mezcla la vista (rojo) y el oído (chillón).', '', 1, { tg: ['rojo', 'chillón'], s: 'vista y oído' }],
  ['Tenía una voz aterciopelada.', 'sinestesia', 'voz aterciopelada', 'Mezcla el oído (voz) y el tacto (aterciopelada, suave como el terciopelo).', '', 2, { tg: ['voz', 'aterciopelada'], s: 'oído y tacto' }],
  ['Una risa fresca llenó la sala.', 'sinestesia', 'risa fresca', 'Mezcla el oído (risa) y el tacto (fresca).', '', 2, { tg: ['risa', 'fresca'], s: 'oído y tacto' }],
  ['Un silencio blanco cubría el campo.', 'sinestesia', 'silencio blanco', 'Mezcla el oído (silencio) y la vista (blanco).', '', 3, { tg: ['silencio', 'blanco'], s: 'oído y vista' }],
  ['Sonaba una melodía azul.', 'sinestesia', 'melodía azul', 'Mezcla el oído (melodía) y la vista (azul).', '', 3, { tg: ['melodía', 'azul'], s: 'oído y vista' }],
  ['Un perfume amargo llenaba la habitación.', 'sinestesia', 'perfume amargo', 'Mezcla el olfato (perfume) y el gusto (amargo).', '', 2, { tg: ['perfume', 'amargo'], s: 'olfato y gusto' }],
  // ---- antítesis
  ['Unos ríen y otros lloran.', 'antitesis', 'ríen / lloran', 'Enfrenta dos ideas contrarias: reír y llorar.', '', 1, { tg: ['ríen', 'lloran'] }],
  ['Cuando tú entras, yo salgo.', 'antitesis', 'entras / salgo', 'Enfrenta dos ideas contrarias: entrar y salir.', '', 1, { tg: ['entras', 'salgo'] }],
  ['Es pequeño por fuera y enorme por dentro.', 'antitesis', 'pequeño / enorme', 'Enfrenta dos ideas contrarias: pequeño y enorme.', '', 1, { notap: 1 }],
  ['Ayer todo era alegría; hoy, todo es tristeza.', 'antitesis', 'alegría / tristeza', 'Enfrenta dos ideas contrarias: alegría y tristeza.', '', 1, { notap: 1 }],
  ['Me voy, pero me quedo.', 'antitesis', 'voy / quedo', 'Enfrenta dos ideas contrarias: irse y quedarse.', '', 2, { tg: ['voy', 'quedo'] }],
  ['De día duerme y de noche trabaja.', 'antitesis', 'día / noche', 'Enfrenta ideas contrarias: el día y la noche, dormir y trabajar.', '', 1, { notap: 1 }],
  ['Mucho ruido y pocas nueces.', 'antitesis', 'mucho / pocas', 'Enfrenta dos ideas contrarias: mucho y poco.', 'Se habla mucho de algo, pero al final hay poco.', 2, { tg: ['mucho', 'pocas'] }],
  ['Unos suben y otros bajan.', 'antitesis', 'suben / bajan', 'Enfrenta dos ideas contrarias: subir y bajar.', '', 1, { tg: ['suben', 'bajan'] }],
  ['Lo que para ti es blanco, para mí es negro.', 'antitesis', 'blanco / negro', 'Enfrenta dos ideas contrarias: blanco y negro.', '', 2, { tg: ['blanco,', 'negro.'] }],
  ['Es hielo abrasador, es fuego helado', 'antitesis', 'hielo / fuego', 'Enfrenta ideas contrarias: el hielo que quema y el fuego que hiela.', '', 3, { au: 'Francisco de Quevedo', no: ['metafora'], notap: 1, nodet: 1 }],
  ['Tan cerca y tan lejos.', 'antitesis', 'cerca / lejos', 'Enfrenta dos ideas contrarias: cerca y lejos.', '', 1, { tg: ['cerca', 'lejos.'] }],
  ['Hablas mucho y dices poco.', 'antitesis', 'mucho / poco', 'Enfrenta dos ideas contrarias: mucho y poco.', '', 1, { tg: ['mucho', 'poco.'] }],
  ['Por fuera ríe; por dentro llora.', 'antitesis', 'ríe / llora', 'Enfrenta ideas contrarias: reír y llorar, fuera y dentro.', '', 2, { notap: 1 }],
  // ---- metonimia
  ['Se bebió tres vasos seguidos.', 'metonimia', 'vasos', 'Nombra el recipiente (el vaso) en lugar de lo que contiene (el agua).', '', 1, { rel: 'el recipiente por lo que contiene' }],
  ['Esta noche he leído a Cervantes.', 'metonimia', 'Cervantes', 'Nombra al autor (Cervantes) en lugar de su obra (su libro).', '', 1, { rel: 'el autor por su obra' }],
  ['En el salón tienen un Picasso.', 'metonimia', 'Picasso', 'Nombra al pintor en lugar de su cuadro.', '', 1, { rel: 'el autor por su obra' }],
  ['Toda la clase se echó a reír.', 'metonimia', 'clase', 'Nombra el lugar (la clase) en lugar de las personas que hay en él (los alumnos).', '', 2, { rel: 'el lugar por las personas que hay en él', nodet: 1, no: ['personificacion'] }],
  ['El estadio entero aplaudió el gol.', 'metonimia', 'estadio', 'Nombra el lugar (el estadio) en lugar de la gente que está dentro.', '', 2, { rel: 'el lugar por las personas que hay en él', nodet: 1, no: ['personificacion'] }],
  ['La granja tiene cien cabezas de ganado.', 'metonimia', 'cabezas', 'Nombra una parte (la cabeza) en lugar del animal entero.', '', 1, { rel: 'una parte por el todo' }],
  ['Me comí dos platos.', 'metonimia', 'platos', 'Nombra el recipiente (el plato) en lugar de la comida que había en él.', '', 1, { rel: 'el recipiente por lo que contiene' }],
  ['Hay que ganarse el pan.', 'metonimia', 'pan', 'Nombra el pan en lugar de todo lo que hace falta para vivir.', 'Hay que trabajar para vivir.', 2, { rel: 'una parte por el todo' }],
  ['Hay que respetar sus canas.', 'metonimia', 'canas', 'Nombra las canas en lugar de la edad de la persona mayor.', '', 3, { rel: 'una señal por lo que indica' }],
  ['Traigo la plaza en el canasto.', 'metonimia', 'plaza', 'Nombra la plaza (el mercado) en lugar de la compra hecha allí.', 'Traigo la compra del mercado.', 3, { rel: 'el lugar por lo que se compra en él' }],
  ['Escuchamos a Mozart en el coche.', 'metonimia', 'Mozart', 'Nombra al compositor en lugar de su música.', '', 1, { rel: 'el autor por su obra' }],
  ['Es la mejor raqueta del colegio.', 'metonimia', 'raqueta', 'Nombra el instrumento (la raqueta) en lugar de la persona que juega.', 'Es quien mejor juega al tenis del colegio.', 2, { rel: 'el instrumento por la persona que lo usa' }],
  ['Manolete, si no sabes torear, ¿para qué te metes?', 'metonimia', 'Manolete', 'Usa el nombre de un torero muy famoso, Manolete, para hablar de cualquiera que torea.', 'Si no sabes hacer algo, no te metas.', 3, { rel: 'un nombre famoso por cualquier persona', nodet: 1 }],
  ['Fuimos al museo a ver un Velázquez.', 'metonimia', 'Velázquez', 'Nombra al pintor en lugar de su cuadro.', '', 2, { rel: 'el autor por su obra' }],
  ['Tiene muy buena pluma.', 'metonimia', 'pluma', 'Nombra el instrumento con el que se escribe en lugar de su forma de escribir.', 'Escribe muy bien.', 3, { rel: 'el instrumento por lo que se hace con él' }]
];
const IT = RAW.map(([t, k, hl, x, m, lv, o]) => Object.assign({ t, k, hl, x, m, lv }, o || {}));
const byK = k => IT.filter(i => i.k === k);
const upTo = lv => IT.filter(i => i.lv <= lv);
const quote = i => `${i.t}${i.au ? `<span class="au">${i.au}</span>` : ''}`;

/* ---------- explicaciones de los fallos típicos (las confusiones de su cuaderno) ---------- */
function whyFig(it, ch) {
  const h = `«${it.hl}»`, k = it.k;
  if (k === 'personificacion' && ch === 'metafora') return `Aquí nadie dice que una cosa «sea» otra. Fíjate en ${h}: es algo que hacen las <b>personas</b>. Cuando una cosa hace algo de persona → <b>personificación</b>.`;
  if (k === 'metafora' && ch === 'personificacion') return `Aquí nada hace algo de persona: se dice que una cosa <b>es</b> otra que se le parece (${h}). Eso es <b>metáfora</b>.`;
  if (k === 'simil' && ch === 'metafora') return `¡Mira bien! Aparece ${h}. Si la palabra que compara está, es un <b>símil</b>.`;
  if (k === 'metafora' && ch === 'simil') return `No hay «como» ni «parece»: dice directamente que una cosa <b>es</b> otra. Eso es <b>metáfora</b>.`;
  if (k === 'metafora' && ch === 'hiperbole') return `No exagera una cantidad ni un tamaño: identifica una cosa con otra que se le parece (${h}). <b>Metáfora</b>.`;
  if (k === 'hiperbole' && ch === 'metafora') return `No dice que una cosa sea otra: <b>exagera</b> muchísimo (${h}), es imposible de verdad. <b>Hipérbole</b>.`;
  if (k === 'hiperbole' && ch === 'personificacion') return `Nada hace algo de persona: lo que hay es una <b>exageración</b> (${h}). <b>Hipérbole</b>.`;
  if (k === 'personificacion' && ch === 'hiperbole') return `No exagera ninguna cantidad: una cosa hace algo de persona (${h}). <b>Personificación</b>.`;
  if (k === 'metonimia' && ch === 'metafora') return `${h} no se <b>parece</b> a lo que quiere decir: está <b>relacionado</b> (${it.rel}). Eso es <b>metonimia</b>.`;
  if (k === 'metonimia' && ch === 'personificacion') return `No es una cosa haciendo algo de persona: ${h} es una forma de nombrar otra cosa relacionada (${it.rel}). <b>Metonimia</b>.`;
  if (k === 'metafora' && ch === 'metonimia') return `Las dos cosas sí se <b>parecen</b> (${h}): eso es <b>metáfora</b>. En la metonimia no se parecen, solo están relacionadas.`;
  if (k === 'sinestesia') return `Fíjate en ${h}: junta dos <b>sentidos</b> distintos (${it.s}). Eso es <b>sinestesia</b>.`;
  if (k === 'antitesis') return `Fíjate en ${h}: son ideas <b>contrarias</b>. Eso es <b>antítesis</b>.`;
  return `No es ${F[ch].n.toLowerCase()}: la ${F[ch].n.toLowerCase()} ${F[ch].key} ¿Pasa eso aquí? Vuelve a leer ${h}.`;
}
const DETECT_HINT = 'Usa el detector: ¿hay «como»? ¿Una cosa hace algo de persona? ¿Exagera hasta lo imposible? ¿Mezcla sentidos? ¿Ideas contrarias? ¿Una cosa ES otra que se le parece? ¿O se nombra por algo relacionado?';

/* =====================================================================================
   Ejercicios
   ===================================================================================== */
function exFigura(lvl) {
  const pool = upTo(lvl).filter(i => lvl > 1 || CORE.includes(i.k)), it = pick(pool);
  const cand = (lvl === 1 ? CORE : FK).filter(k => k !== it.k && !(it.no || []).includes(k));
  const n = lvl === 1 ? 2 : lvl === 2 ? 3 : 4;
  const opts = [it.k, ...shuffle(cand).slice(0, n)];
  return { skill: 'fig-' + it.k, label: `¿Qué recurso es? (${F[it.k].n.toLowerCase()})`, title: '🔍 ¿Qué recurso literario es?',
    steps: [{ type: 'choice', cls: 'figs', q: `<div class="chooseq">${quote(it)}</div>`, opts: opts.map(FN), ans: 0, hints: [DETECT_HINT, `Fíjate en «${it.hl}».`, `Es la figura que ${F[it.k].key}`],
      why: i => whyFig(it, opts[i]), okMsg: it.x + (it.m ? ` <i>(Significa: ${it.m})</i>` : '') }],
    sol: `<b>${FN(it.k)}</b>: ${it.x}${it.m ? `<br>Significa: <i>${it.m}</i>` : ''}` };
}
function exDos(lvl, a, b, title, label) {
  const pool = IT.filter(i => (i.k === a || i.k === b) && i.lv <= Math.max(2, lvl) && !(i.no || []).includes(i.k === a ? b : a)), it = pick(pool);
  const opts = [a, b];
  return { skill: `dos-${a}-${b}`, label, title,
    steps: [{ type: 'choice', keep: true, cls: 'two', q: `<div class="chooseq">${quote(it)}</div>`, opts: opts.map(FN), ans: opts.indexOf(it.k),
      hints: [a === 'simil' ? '¿Aparece «como», «parece» o «igual que»?' : '¿Una cosa hace algo de persona (verbo) o se dice que una cosa ES otra (nombre)?', `Fíjate en «${it.hl}».`],
      why: i => whyFig(it, opts[i]), okMsg: it.x }],
    sol: `<b>${FN(it.k)}</b>: ${it.x}` };
}
const exSimilMeta = lvl => exDos(lvl, 'simil', 'metafora', '🪞 ¿Símil o metáfora?', '¿Símil o metáfora?');
const exPersoMeta = lvl => exDos(lvl, 'metafora', 'personificacion', '🎭 ¿Metáfora o personificación?', '¿Metáfora o personificación? (como la act. 14)');
const TAPQ = {
  simil: 'Toca la palabra que <b>compara</b>.', metafora: 'Toca la palabra que dice <b>qué es</b> en realidad (la cosa parecida).', personificacion: 'Toca lo que hace la cosa <b>como si fuera una persona</b>.',
  hiperbole: 'Toca la <b>exageración</b>.', sinestesia: 'Toca las <b>dos palabras</b> de sentidos distintos.', antitesis: 'Toca las <b>dos palabras contrarias</b>.', metonimia: 'Toca la palabra que nombra algo <b>relacionado</b> en lugar de lo que de verdad quiere decir.'
};
function exTap(lvl, only) {
  const pool = IT.filter(i => !i.notap && i.lv <= Math.max(1, lvl) && (!only || only.includes(i.k)) && (lvl > 1 || CORE.includes(i.k))), it = pick(pool);
  const tg = it.tg || [it.hl];
  return { skill: 'tap-' + it.k, label: `Toca la palabra clave (${F[it.k].n.toLowerCase()})`, title: `${FN(it.k)}: ¿dónde está?`,
    steps: [{ type: 'tapw', text: it.t, au: it.au, targets: tg, q: TAPQ[it.k], more: '¡Esa es! Te falta la otra.', okMsg: it.x,
      hints: [`Recuerda: la ${F[it.k].n.toLowerCase()} ${F[it.k].key}`], why: w => it.k === 'personificacion' ? `«${w}» no es algo que haga solo una persona. Busca la acción humana.` : `«${w}» no es. ${TAPQ[it.k].replace(/<[^>]+>/g, '')}` }],
    sol: `${it.t}<br>→ <b>${tg.join(' y ')}</b>. ${it.x}` };
}
function exSignifica() {
  const it = pick(IT.filter(i => i.m && i.lv <= 2)), others = shuffle(IT.filter(i => i.m && i.m !== it.m && i.k !== it.k)).slice(0, 2).map(i => i.m);
  const ks = [it.k, ...shuffle(CORE.concat(['metonimia']).filter(k => k !== it.k && !(it.no || []).includes(k))).slice(0, 2)];
  return { skill: 'significa', label: '¿Qué significa la expresión?', title: '💬 ¿Qué quiere decir de verdad?',
    steps: [{ type: 'choice', cls: 'long', q: `<div class="chooseq">${it.t}</div>`, opts: [it.m, ...others], ans: 0, hints: ['Piensa cuándo se dice esta frase en la vida real.'], okMsg: `Y es una <b>${F[it.k].n.toLowerCase()}</b>: ${it.x}` },
      { type: 'choice', cls: 'figs', q: '¿Y qué recurso es?', opts: ks.map(FN), ans: 0, why: i => whyFig(it, ks[i]), okMsg: '' }],
    sol: `«${it.t}» significa: <i>${it.m}</i>. Es una <b>${F[it.k].n.toLowerCase()}</b>: ${it.x}` };
}
/* situación → ¿cuál es la figura que se pide? (como «Aplica lo aprendido», pág. 86) */
const SITS = [
  ['Una chica tiene unos ojos preciosos.', { metafora: 'Sus ojos son dos esmeraldas.', simil: 'Sus ojos brillan como esmeraldas.', hiperbole: 'Tiene los ojos más bonitos del universo entero.' }],
  ['Hace muchísimo frío.', { hiperbole: 'Hace tanto frío que se congelan hasta las palabras.', simil: 'Tengo las manos frías como cubitos de hielo.', personificacion: 'El invierno me pellizca las orejas.' }],
  ['Mi perro es muy rápido.', { simil: 'Mi perro corre como un rayo.', metafora: 'Mi perro es un rayo.', hiperbole: 'Mi perro da la vuelta al mundo en un minuto.' }],
  ['Se está haciendo de noche.', { personificacion: 'El sol se va a dormir detrás de las montañas.', metafora: 'El sol es una naranja que se hunde en el mar.', simil: 'El sol cae como una moneda en una hucha.' }],
  ['Mi amiga habla muchísimo.', { hiperbole: 'Habla por los codos.', simil: 'Habla como una cotorra.', metafora: 'Es una cotorra.' }],
  ['El examen fue muy fácil.', { metafora: 'El examen fue un paseo.', hiperbole: 'Lo terminé en medio segundo.', simil: 'Fue fácil como contar hasta tres.' }],
  ['Mi abuelo es muy buena persona.', { metafora: 'Mi abuelo es un trozo de pan.', simil: 'Mi abuelo es bueno como el pan.', hiperbole: 'Mi abuelo es la persona más buena de toda la galaxia.' }],
  ['Está lloviendo muchísimo.', { personificacion: 'La lluvia golpea enfadada la ventana.', hiperbole: 'Ha caído un océano entero sobre la ciudad.', simil: 'Las gotas caen como piedras.' }],
  ['Estoy contenta y triste a la vez.', { antitesis: 'Río por fuera y lloro por dentro.', simil: 'Estoy como un día de sol con lluvia.', metafora: 'Mi corazón es un día de sol con lluvia.' }],
  ['La sopa huele muy bien.', { sinestesia: 'La sopa tiene un olor dulce.', hiperbole: 'El olor de la sopa llega hasta la Luna.', personificacion: 'La sopa me llama desde la cocina.' }],
  ['Me encanta leer los libros de Cervantes.', { metonimia: 'Me encanta leer a Cervantes.', hiperbole: 'Me he leído un millón de libros de Cervantes.', simil: 'Los libros de Cervantes son como un viaje.' }]
];
function exCrea(lvl) {
  const [s, v] = pick(lvl === 1 ? SITS.slice(0, 8) : SITS), ks = Object.keys(v), k = pick(ks);
  return { skill: 'crea-' + k, label: `Elige la frase con ${F[k].n.toLowerCase()}`, title: `✍️ ¿Cuál es una ${F[k].n.toLowerCase()}?`,
    steps: [{ type: 'choice', cls: 'long', q: `Situación: <b>${s}</b><br>¿Qué frase lo dice con una <b>${F[k].n.toLowerCase()}</b> ${F[k].ico}?`, opts: ks.map(x => v[x]), ans: ks.indexOf(k),
      hints: [`La ${F[k].n.toLowerCase()} ${F[k].key}`], why: i => `Esa es una <b>${F[ks[i]].n.toLowerCase()}</b>: ${F[ks[i]].key}`, okMsg: `Las otras: ${ks.filter(x => x !== k).map(x => `«${v[x]}» es ${F[x].n.toLowerCase()}`).join('; ')}.` }],
    sol: `<b>${v[k]}</b> → ${F[k].n.toLowerCase()}.<br>${ks.filter(x => x !== k).map(x => `«${v[x]}» → ${F[x].n.toLowerCase()}`).join('<br>')}` };
}
/* detector de figuras */
const DQ = [
  ['simil', '¿Compara dos cosas usando «como», «parece» o «igual que»?', 'no aparece ninguna palabra que compare.'],
  ['personificacion', '¿Una cosa, un animal o una idea hace algo propio de personas?', 'nada hace algo que solo hacen las personas.'],
  ['hiperbole', '¿Exagera muchísimo, hasta algo imposible?', 'no hay ninguna exageración imposible.'],
  ['sinestesia', '¿Junta dos sentidos distintos (vista, oído, gusto, tacto, olfato)?', 'no se mezclan dos sentidos.'],
  ['antitesis', '¿Enfrenta dos ideas contrarias?', 'no hay una pareja de ideas contrarias.'],
  ['metafora', '¿Dice que una cosa ES otra que se le parece?', 'no se llama a nada con el nombre de algo parecido.'],
  ['metonimia', 'Si todo es «no», nombra algo por otra cosa relacionada: <b>metonimia</b> 🔗.', '']
];
function exDetector(lvl) {
  const it = pick(IT.filter(i => !i.nodet && !(i.no || []).length && i.lv <= Math.max(2, lvl)));
  const ans = DQ.findIndex(d => d[0] === it.k);
  return { skill: 'detector-' + it.k, label: `Detector de figuras (${F[it.k].n.toLowerCase()})`, title: '🔍 El detector de figuras',
    steps: [{ type: 'detector', text: it.t, au: it.au, qs: DQ.map(([k, q, no], i) => i === 6 ? { q, final: true } : { q, no: no.charAt(0).toUpperCase() + no.slice(1) }), ans, yes: it.x,
      res: `${F[it.k].ico} ¡Es una <b>${F[it.k].n.toLowerCase()}</b>!`, okMsg: it.x }],
    sol: `<b>${FN(it.k)}</b>: ${it.x}` };
}
const RELS = ['el recipiente por lo que contiene', 'el autor por su obra', 'el lugar por las personas que hay en él', 'una parte por el todo'];
function exRelacion() {
  const it = pick(byK('metonimia').filter(i => RELS.includes(i.rel)));
  return { skill: 'meto-rel', label: 'Metonimia: ¿qué relación hay?', title: '🔗 Metonimia: ¿qué cambia por qué?',
    steps: [{ type: 'choice', cls: 'long', q: `<div class="chooseq">${it.t}</div>«${it.hl}» se usa para nombrar…`, opts: RELS.slice(), ans: RELS.indexOf(it.rel), keep: true, hints: [`Piensa: ¿qué quiere decir de verdad «${it.hl}» en esta frase?`], okMsg: it.x }],
    sol: `<b>${it.rel}</b>: ${it.x}` };
}
const SENT = ['vista', 'oído', 'gusto', 'tacto', 'olfato'];
function exSentidos() {
  const it = pick(byK('sinestesia')), [a, b] = it.s.split(' y '), wrong = [];
  while (wrong.length < 2) { const x = shuffle(SENT).slice(0, 2); const s = x.join(' y '); if (!(x.includes(a) && x.includes(b)) && !wrong.includes(s)) wrong.push(s) }
  return { skill: 'sentidos', label: 'Sinestesia: ¿qué sentidos se mezclan?', title: '🌈 Sinestesia: ¿qué dos sentidos se mezclan?',
    steps: [{ type: 'choice', cls: 'long', q: `<div class="chooseq">${it.t}</div>`, opts: [it.s, ...wrong], ans: 0, hints: [`Fíjate en «${it.hl}»: ¿con qué sentido notas cada palabra?`], okMsg: it.x }],
    sol: it.x };
}
/* poemas propios para buscar varias figuras (como la actividad 15) */
const POEMS = [
  { v: ['La tarde duerme en el patio,', 'blanca y quieta como un gato;', 'yo río cuando tú lloras,', 'y el sol se marcha despacio.'], ok: ['personificacion', 'simil', 'antitesis'],
    where: { personificacion: '«la tarde duerme» (verso 1)', simil: '«como un gato» (verso 2)', antitesis: '«río» / «lloras» (verso 3)' }, line: { simil: 1, antitesis: 2 } },
  { v: ['Tus ojos son dos luceros,', 'te he esperado mil años,', 'y el mar, que guarda secretos,', 'me cuenta tus desengaños.'], ok: ['metafora', 'hiperbole', 'personificacion'],
    where: { metafora: '«tus ojos son dos luceros» (verso 1)', hiperbole: '«mil años» (verso 2)', personificacion: '«el mar me cuenta» (versos 3 y 4)' }, line: { metafora: 0, hiperbole: 1 } },
  { v: ['Por la ventana entra un rojo chillón,', 'toda la clase canta una canción,', 'la tiza es blanca como el algodón', 'y tú eres el sol de mi corazón.'], ok: ['sinestesia', 'metonimia', 'simil', 'metafora'],
    where: { sinestesia: '«rojo chillón» (verso 1)', metonimia: '«toda la clase canta»: los alumnos (verso 2)', simil: '«blanca como el algodón» (verso 3)', metafora: '«tú eres el sol» (verso 4)' }, line: { sinestesia: 0, simil: 2, metafora: 3 },
    trap: { personificacion: '«La clase canta» no es personificación: «la clase» son los alumnos, que sí cantan de verdad. Es <b>metonimia</b> (el lugar por las personas).' } }
];
const poemHTML = p => `<div class="poem">${p.v.join('\n')}</div>`;
function exPoema() {
  const p = pick(POEMS), opts = FK.slice();
  return { skill: 'poema', label: 'Encuentra todas las figuras de un poema', title: '📜 ¿Qué recursos hay en el poema?',
    steps: [{ type: 'multi', keep: true, q: 'Marca <b>todos</b> los recursos que aparecen:', pre: poemHTML(p), opts: opts.map(FN), ok: p.ok.map(k => opts.indexOf(k)),
      hints: ['Lee verso a verso y pasa el detector a cada uno.', `Hay ${p.ok.length} recursos distintos.`], whyExtra: ex => ex.map(i => (p.trap || {})[opts[i]] || `<b>${F[opts[i]].n}</b>: no aparece en el poema.`).join('<br>'),
      okMsg: Object.entries(p.where).map(([k, w]) => `${F[k].ico} ${F[k].n}: ${w}`).join('<br>') }],
    sol: Object.entries(p.where).map(([k, w]) => `${F[k].ico} <b>${F[k].n}</b>: ${w}`).join('<br>') };
}
function exVerso() {
  const p = pick(POEMS), k = pick(Object.keys(p.line)), i = p.line[k];
  return { skill: 'verso-' + k, label: `¿En qué verso hay ${F[k].n.toLowerCase()}?`, title: `📜 ¿En qué verso hay ${F[k].n.toLowerCase() === 'antítesis' ? 'una antítesis' : 'un' + (k === 'hiperbole' || k === 'metafora' || k === 'sinestesia' || k === 'metonimia' || k === 'personificacion' ? 'a ' : ' ') + F[k].n.toLowerCase()}?`,
    steps: [{ type: 'choice', cls: 'long', keep: true, q: `Toca el verso con <b>${F[k].n.toLowerCase()}</b> ${F[k].ico}:`, opts: p.v, ans: i, hints: [`La ${F[k].n.toLowerCase()} ${F[k].key}`], okMsg: p.where[k] }],
    sol: `${F[k].n}: ${p.where[k]}` };
}
const mix = (lvl, table) => { const ws = table.map(r => r[lvl - 1]), tot = ws.reduce((a, b) => a + b, 0); let x = Math.random() * tot; for (let i = 0; i < table.length; i++) { x -= ws[i]; if (x < 0) return table[i][3](lvl) } return table[0][3](lvl) };
const genFig = lvl => mix(lvl, [
  [28, 26, 26, exFigura], [14, 6, 4, exSimilMeta], [18, 12, 10, exPersoMeta], [14, 12, 8, l => exTap(l)], [10, 6, 4, () => exSignifica()],
  [10, 12, 10, exCrea], [0, 12, 12, exDetector], [6, 6, 4, () => exRelacion()], [0, 6, 4, () => exSentidos()], [0, 6, 10, () => exPoema()], [0, 0, 8, () => exVerso()]
]);

/* =====================================================================================
   Demos de las explicaciones
   ===================================================================================== */
M.addDemo('magic', host => {
  const st = [['s', '🪞 Símil', 'Tus dientes son <mark>como</mark> perlas.'], ['m', '🎭 Metáfora', 'Tus dientes son <s>como</s> perlas.'], ['m', '🎭 Metáfora', 'Tus dientes son perlas.'], ['m', '🎭 Metáfora (más difícil)', 'Las perlas de tu boca.']];
  const btn = ['✨ Quita el «como»', '✨ ¡Fuera!', '✨ Un paso más', '🔁 Otra vez'];
  let k = 0;
  host.innerHTML = `<div class="box magic"><span class="lab"></span><div class="ph"></div><button class="big alt" style="width:auto;padding:8px 16px;margin:4px 0 0">${btn[0]}</button></div>`;
  const draw = () => { const [c, l, t] = st[k]; const lab = host.querySelector('.lab'); lab.className = 'lab ' + c; lab.textContent = l; host.querySelector('.ph').innerHTML = t; host.querySelector('button').textContent = btn[k] };
  host.querySelector('button').onclick = () => { k = (k + 1) % st.length; M.ui.tone(true); draw() }; draw();
});

/* =====================================================================================
   Sala de juegos: Lluvia de figuras
   ===================================================================================== */
const HELP = { simil: 'compara con «como», «parece»…', metafora: 'dice que una cosa ES otra parecida', personificacion: 'una cosa hace algo de persona', hiperbole: 'exagera hasta lo imposible', sinestesia: 'mezcla dos sentidos', antitesis: 'dos ideas contrarias', metonimia: 'nombra algo por otra cosa relacionada' };
const ARC_FIG = {
  id: 'lluvia', name: 'Lluvia de figuras', ico: '🌧️', secs: 60, medals: [60, 110, 170],
  intro: 'Llueven frases. ¡Mándalas a la cesta de su figura antes de que toquen el suelo!',
  bins: Object.fromEntries(FK.map(k => [k, { label: F[k].n === 'Personificación' ? 'Personifi&shy;cación' : F[k].n, ico: F[k].ico, c: F[k].c, sub: F[k].sub, help: HELP[k] }])),
  levels: [
    { name: '¿Símil o metáfora?', desc: 'Dos cestas: ¿hay «como» o no?', bins: ['simil', 'metafora'], base: 6500, pass: 100, maxLv: 2 },
    { name: 'La gran trampa', desc: 'Metáfora, personificación e hipérbole', bins: ['metafora', 'personificacion', 'hiperbole'], base: 7500, pass: 100, maxLv: 2 },
    { name: 'Las 4 más usadas', desc: 'Símil, metáfora, personificación e hipérbole', bins: ['simil', 'metafora', 'personificacion', 'hiperbole'], base: 8000, pass: 110, maxLv: 2 },
    { name: '¡Las 7 figuras!', desc: 'Todas, también con versos de poetas', bins: FK.slice(), base: 9000, pass: 999, maxLv: 3 }
  ],
  items: IT.map(i => ({ t: i.t, k: i.k, why: i.x, lv: i.lv, no: i.no, au: i.au }))
};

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
    ['detective', '🔍', 'Detective de figuras', '25 ejercicios de figuras literarias', S => (S.done.l3 || 0) >= 25],
    ['lluvia4', '🌧️', 'Tormenta de figuras', 'Abre el nivel 4 de Lluvia de figuras', S => ((S.arc || {}).lluvia || {}).b3 >= 110],
    ['poeta', '🎭', 'Poeta', 'Consigue la estrella de las figuras literarias', S => !!S.stars.l3],
    ['cien', '💪', 'Cien', '100 ejercicios en total', S => Object.values(S.done || {}).reduce((a, c) => a + c, 0) >= 100],
    ['tema', '👑', 'Tema completo', 'Supera el Desafío final', S => !!S.stars.final]
  ]
});

/* =====================================================================================
   Tema
   ===================================================================================== */
const X = (t, au) => `<div>${t}${au ? `<small>${au}</small>` : ''}</div>`;
window.TEMA = {
  app: 'len-t3', key: 'laura-len-t3-v1', title: 'Lengua · Tema 3', docTitle: 'Lengua · Tema 3', lang: 'es-ES',
  htitle: 'Lengua · <span>Tema 3</span> ✍️',
  hello: '¡Hola, Laura! Bienvenida a <b>Lengua</b> ✍️ Aquí repasamos el tema 3 con explicaciones cortas, ejercicios y una <b>sala de juegos</b> 🕹️ para batir tus récords. Cada ejercicio te da puntos para subir de rango y, si llegas a la <b>meta de cada día</b>, mantienes tu racha 🔥. ¡Empezamos por las <b>figuras literarias</b>!',
  blockNum: b => b.num,
  modes: { arcade: (host, b, api) => L.arcade(host, b, api, G) },
  onEx: G.onEx, onStar: G.onStar, homeMsg: G.homeMsg, homeExtra: G.homeExtra, homeBind: G.homeBind,
  blocks: [
    { id: 'l3', num: 3, name: 'Las figuras literarias', desc: 'Símil, metáfora, personificación, hipérbole, sinestesia, antítesis y metonimia', ico: '🎭', c: '--c4', gen: genFig, arcade: ARC_FIG,
      hello: 'Las figuras literarias están en los poemas… ¡y en lo que dices cada día! Aquí aprenderás a <b>reconocerlas sin liarte</b>, sobre todo la metáfora, la personificación y la hipérbole. 🔍',
      slides: [
        { t: 'Las figuras literarias 🎭', say: 'Un recurso literario, o figura, es una forma especial de usar las palabras. Les damos un sentido diferente al normal para que lo que decimos sea más bonito, más expresivo o más sorprendente. En este tema hay siete.',
          html: `<p>Un <b>recurso literario</b> (o <b>figura</b>) es una forma especial de usar las palabras: les damos un <b>sentido diferente</b> al normal para que lo que decimos sea más bonito, más expresivo o más sorprendente.</p><p>¡No solo están en los poemas! Las usamos a diario: «me muero de hambre», «es un sol», «habla por los codos»…</p><p>En este tema hay <b>7</b>:</p>
            <div class="fig7">${FK.map(k => `<div><span>${F[k].ico}</span>${F[k].n}</div>`).join('')}</div>`,
          check: ['«Me muero de hambre» ¿tiene una figura literaria?', ['Sí: no te mueres de verdad, es una forma especial de decirlo', 'No: es una frase normal y corriente', 'No: las figuras solo están en los poemas'], 'Exagera: es una hipérbole. ¡Las figuras están por todas partes!', 'Piensa: ¿alguien se muere de verdad por tener hambre?'] },
        { t: '🪞 Símil: comparar con «como»', say: 'En el símil, o comparación, relacionamos dos cosas que se parecen, y la palabra que compara aparece: como, parece, igual que. Por ejemplo: trabaja como un mulo.',
          html: `<p>En el <b>símil</b> (o comparación) relacionamos dos cosas que se parecen, y la palabra que compara <b>aparece</b>: <mark>como</mark>, <mark>parece</mark>, <mark>igual que</mark>, <mark>tan… como</mark>.</p>
            <div class="exs">${X('Trabaja <mark>como</mark> un mulo.')}${X('Sus ojos brillan <mark>como</mark> dos estrellas.')}${X('La luna <mark>parecía</mark> una moneda de plata.')}</div>
            <div class="tip"><span>💡</span><div>Truco: si ves <b>«como»</b> comparando dos cosas, piensa primero en <b>símil</b>.</div></div>`,
          try: () => ({ skill: 'try-simil', title: 'Toca la palabra que compara', steps: [{ type: 'tapw', text: 'Duerme como un tronco.', targets: ['como'], q: '¿Qué palabra compara a la persona con un tronco?', okMsg: 'Compara con «como»: ¡es un símil!' }], sol: '«como»' }) },
        { t: '🎭 Metáfora: una cosa ES otra', say: 'En la metáfora no comparamos: decimos directamente que una cosa es otra que se le parece. Desaparece el como. Tus dientes son como perlas es un símil. Tus dientes son perlas es una metáfora.',
          html: `<p>En la <b>metáfora</b> no comparamos: decimos directamente que una cosa <b>ES</b> otra que se le parece. ¡Desaparece el «como»!</p><p>Pulsa el botón y mira cómo un símil se convierte en metáfora:</p>`, demo: { type: 'magic' },
          check: ['«Ese portero es una muralla» es…', ['una metáfora: dice que el portero ES una muralla', 'un símil: compara al portero con una muralla', 'una hipérbole: exagera'], 'No hay «como»: el portero ES una muralla (no deja pasar nada).', '¿Aparece «como»? ¿Se dice que una cosa ES otra?'] },
        { t: '🧸 Personificación: las cosas cobran vida', say: 'En la personificación damos cualidades o acciones de personas a cosas, animales o ideas. El viento susurraba. Las olas besaban la arena. Era una mañana y abril sonreía.',
          html: `<p>En la <b>personificación</b> damos <b>acciones o cualidades de personas</b> a cosas, animales o ideas.</p>
            <div class="exs">${X('El viento <mark>susurraba</mark> mi nombre.')}${X('Las olas <mark>besaban</mark> la arena.')}${X('Era una mañana y abril <mark>sonreía</mark>', 'Antonio Machado')}</div>
            <div class="tip"><span>💡</span><div>Busca el <b>verbo</b>: ¿puede hacerlo esa cosa de verdad? El viento no susurra, las olas no besan, un mes no sonríe… → <b>personificación</b>.</div></div>`,
          try: () => ({ skill: 'try-perso', title: 'Toca lo que hace la lluvia como una persona', steps: [{ type: 'tapw', text: 'La lluvia cantaba en el tejado.', targets: ['cantaba'], q: '¿Qué hace la lluvia que solo hacen las personas?', okMsg: 'La lluvia no canta de verdad: ¡personificación!' }], sol: '«cantaba»' }) },
        { t: '⚠️ ¿Metáfora o personificación?', say: 'Esta es la gran trampa. En la metáfora, una cosa recibe el nombre de otra: la luna es una moneda. En la personificación, una cosa hace algo de persona: la luna nos miraba.',
          html: `<p>Es la <b>gran trampa</b> (¡la de la actividad 14!). Fíjate en la diferencia:</p>
            <div class="cols"><div><h4>🎭 Metáfora</h4>La luna <b>es</b> una <mark>moneda</mark> de plata.<span class="ask">¿Se dice que una cosa <b>ES</b> otra? → nombre nuevo</span></div><div><h4>🧸 Personificación</h4>La luna nos <mark>miraba</mark>.<span class="ask">¿Una cosa <b>HACE</b> algo de persona? → acción humana</span></div></div>
            <div class="tip"><span>🔑</span><div><b>Metáfora</b> = cambia el <b>nombre</b> (la luna → moneda). <b>Personificación</b> = hace algo de <b>persona</b> (la luna mira).</div></div>
            <div class="warn"><span>👀</span><div>Lee bien el enunciado: si te preguntan «¿metáfora o personificación?», <b>solo hay dos respuestas</b> posibles.</div></div>`,
          try: () => exPersoMeta(1) },
        { t: '🎈 Hipérbole: exagerar a lo grande', say: 'La hipérbole es una exageración: contamos algo de forma desmedida, imposible de verdad. Te lo he dicho mil veces. Esta mochila pesa una tonelada. Habla por los codos.',
          html: `<p>La <b>hipérbole</b> es una <b>exageración</b>: contamos algo de forma desmedida, mucho más grande (o más pequeño) de lo que es. ¡Es <b>imposible de verdad</b>!</p>
            <div class="exs">${X('Te lo he dicho <mark>mil veces</mark>.')}${X('Esta mochila pesa <mark>una tonelada</mark>.')}${X('Habla <mark>por los codos</mark>.')}${X('Érase un hombre <mark>a una nariz pegado</mark>', 'Francisco de Quevedo: ¡una nariz tan enorme que el hombre parece pegado a ella!')}</div>
            <div class="tip"><span>💡</span><div>Pregúntate: <b>¿es posible de verdad?</b> Si no lo es porque <b>exagera una cantidad o un tamaño</b> → hipérbole. Si lo que hace es decir que una cosa ES otra → metáfora.</div></div>`,
          check: ['¿Cuál es una hipérbole?', ['Tardas un siglo en vestirte.', 'Eres una tortuga.', 'El reloj se burlaba de mí.'], 'Un siglo son cien años: ¡exagera! Las otras son una metáfora y una personificación.', 'Busca la que exagera una cantidad imposible.'] },
        { t: '🌈 Sinestesia: mezclar los sentidos', say: 'En la sinestesia unimos en una misma expresión dos sentidos distintos. Un amarillo chillón mezcla la vista y el oído. Una voz dulce mezcla el oído y el gusto.',
          html: `<div class="senses"><span>👁️ vista</span><span>👂 oído</span><span>👅 gusto</span><span>✋ tacto</span><span>👃 olfato</span></div><p>En la <b>sinestesia</b> unimos en una misma expresión <b>dos sentidos distintos</b>.</p>
            <table class="stb"><tr><td>un amarillo <mark>chillón</mark></td><td>👁️ + 👂 <small>los colores se ven; chillar se oye</small></td></tr><tr><td>una voz <mark>dulce</mark></td><td>👂 + 👅 <small>la voz se oye; lo dulce se saborea</small></td></tr><tr><td>un sabor <mark>áspero</mark></td><td>👅 + ✋ <small>lo áspero se toca</small></td></tr><tr><td>un color <mark>cálido</mark></td><td>👁️ + ✋ <small>el calor se nota en la piel</small></td></tr></table>`,
          check: ['¿Qué dos sentidos se mezclan en «un olor dulce»?', ['olfato y gusto', 'vista y oído', 'oído y tacto'], 'El olor se huele (olfato) y lo dulce se saborea (gusto).', '¿Con qué notas un olor? ¿Y lo dulce?'] },
        { t: '☯️ Antítesis: ideas contrarias', say: 'En la antítesis ponemos juntas dos ideas contrarias para que resalten. Unos ríen y otros lloran.',
          html: `<p>En la <b>antítesis</b> ponemos juntas <b>dos ideas contrarias</b> para que resalten.</p>
            <div class="exs">${X('Unos <mark>ríen</mark> y otros <mark>lloran</mark>.')}${X('Es <mark>pequeño</mark> por fuera y <mark>enorme</mark> por dentro.')}${X('Me <mark>voy</mark>, pero me <mark>quedo</mark>.')}</div>
            <div class="tip"><span>💡</span><div>Busca la <b>pareja de contrarios</b>: día/noche, reír/llorar, entrar/salir, mucho/poco…</div></div>`,
          try: () => ({ skill: 'try-anti', title: 'Toca las dos palabras contrarias', steps: [{ type: 'tapw', text: 'Cuando tú entras, yo salgo.', targets: ['entras', 'salgo'], q: 'Toca las <b>dos</b> palabras que son contrarias:', more: '¡Bien! ¿Y su contraria?', okMsg: 'Entrar y salir son ideas contrarias: ¡antítesis!' }], sol: '«entras» / «salgo»' }) },
        { t: '🔗 Metonimia: nombrar por algo cercano', say: 'En la metonimia cambiamos el nombre de una cosa por el de otra que está relacionada o cerca de ella, no que se parezca. Se bebió tres vasos: el agua. Tienen un Picasso: un cuadro de Picasso. Toda la clase se rio: los alumnos. Cien cabezas de ganado: cien animales.',
          html: `<p>En la <b>metonimia</b> cambiamos el nombre de una cosa por el de otra que está <b>relacionada</b> o cerca de ella (¡no que se parezca!).</p>
            <div class="mtn"><div><span>🥛</span><b class="t">Recipiente → contenido</b>«Se bebió tres <mark>vasos</mark>»: el agua.</div><div><span>🖼️</span><b class="t">Autor → obra</b>«Tienen un <mark>Picasso</mark>»: un cuadro suyo.</div><div><span>🏫</span><b class="t">Lugar → personas</b>«Toda la <mark>clase</mark> se rio»: los alumnos.</div><div><span>🐄</span><b class="t">Parte → todo</b>«Cien <mark>cabezas</mark> de ganado»: cien animales.</div></div>
            <div class="tip"><span>🔑</span><div>🎭 vs 🔗: en la <b>metáfora</b> las dos cosas se <b>parecen</b> (dientes y perlas: blancos y brillantes). En la <b>metonimia</b> no se parecen: están <b>relacionadas</b> (el vaso y el agua que lleva dentro).</div></div>`,
          check: ['«Esta noche he leído a Cervantes» quiere decir…', ['que he leído un libro escrito por Cervantes', 'que Cervantes estaba conmigo', 'que he leído muchísimo'], 'Nombra al autor en lugar de su obra: ¡metonimia!', '¿Se puede «leer» a una persona?'] },
        { t: '🔍 El detector de figuras', say: 'Cuando no sepas qué figura es, pasa el detector, en este orden. Uno: hay como. Dos: una cosa hace algo de persona. Tres: exagera hasta lo imposible. Cuatro: mezcla sentidos. Cinco: ideas contrarias. Seis: una cosa es otra que se le parece. Siete: si no, la nombra por algo relacionado.',
          html: `<p>¿No sabes qué figura es? Pasa el <b>detector</b>, en este orden. El primer «sí» te da la respuesta:</p>
            <ol class="dsteps"><li>¿Compara con «como», «parece»…? <i>🪞 símil</i></li><li>¿Una cosa hace algo de persona? <i>🧸 personif.</i></li><li>¿Exagera hasta lo imposible? <i>🎈 hipérbole</i></li><li>¿Mezcla dos sentidos? <i>🌈 sinestesia</i></li><li>¿Hay dos ideas contrarias? <i>☯️ antítesis</i></li><li>¿Dice que una cosa ES otra parecida? <i>🎭 metáfora</i></li><li>¿La nombra por algo relacionado? <i>🔗 metonimia</i></li></ol>`,
          try: () => exDetector(1) },
        { t: '📋 Chuleta para el examen', say: 'Repaso de las siete figuras.',
          html: `<table class="stb">${[['simil', 'Trabaja como un mulo.'], ['metafora', 'Ese portero es una muralla.'], ['personificacion', 'La lluvia cantaba.'], ['hiperbole', 'Te lo he dicho mil veces.'], ['sinestesia', 'Un amarillo chillón.'], ['antitesis', 'Unos ríen y otros lloran.'], ['metonimia', 'Se bebió tres vasos.']].map(([k, e]) => `<tr><td>${F[k].ico} ${F[k].n}</td><td>${F[k].key.charAt(0).toUpperCase() + F[k].key.slice(1)}<br><small>«${e}»</small></td></tr>`).join('')}</table>
            <div class="warn"><span>👀</span><div>En el examen, <b>lee bien qué te piden</b>. Y en las frases de todos los días también hay figuras: «habla por los codos» (hipérbole), «es un águila» (metáfora), «trabaja como un mulo» (símil).</div></div>` }
      ] }
  ]
};
startMates();
window.__lengua = { IT, F, FK, SITS, POEMS, DQ, gens: { exFigura, exSimilMeta, exPersoMeta, exTap, exSignifica, exCrea, exDetector, exRelacion, exSentidos, exPoema, exVerso }, genFig, ARC_FIG };
})();
