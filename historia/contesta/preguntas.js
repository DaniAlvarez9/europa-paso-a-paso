/* Historia 1.º ESO · Tema 2 «Del Neolítico a Mesopotamia» · «Contesta como en el examen» (preguntas de desarrollo).
   Encargo del 8-12-2026 (extender a todas las materias el modo de Lengua). Examen el lunes 14 de diciembre.
   Mismo motor que Biología y Lengua (shared/contesta.js). Todo sale de historia/tema-2 (cuaderno de Laura, págs. 11-16
   y 23-27, y lo que se preparó para el mapa de África y el comentario de texto): no se añade nada que no esté ahí.
   Pesan más (w) las dos preguntas de redactar del examen (ciudades y pirámide) y los pueblos de Mesopotamia.
   Cada idea: t (lo que debe decir), pista (sin dar la respuesta) y re (palabras clave sin tildes para corregir sin conexión). */
function TABLI(mood) {
  const mouth = {
    happy: '<path d="M33 51q7 7 14 0" fill="none" stroke="#4a2810" stroke-width="3" stroke-linecap="round"/>',
    wow: '<ellipse cx="40" cy="52" rx="4.5" ry="5.5" fill="#4a2810"/>',
    oops: '<path d="M33 54q3.5-4 7 0t7 0" fill="none" stroke="#4a2810" stroke-width="3" stroke-linecap="round"/>',
    think: '<path d="M34 53h12" stroke="#4a2810" stroke-width="3" stroke-linecap="round"/>'
  }[mood || 'happy'];
  const brows = mood === 'oops' ? '<path d="M25 31l8 3M55 31l-8 3" stroke="#4a2810" stroke-width="2.5" stroke-linecap="round"/>' : '';
  const star = mood === 'wow' ? '<path d="M68 6l2 5 5 1-4 3 1 5-4-3-5 3 2-5-4-3 5-1z" fill="#ffd34d"/>' : '';
  return `<svg class="tabli" viewBox="0 0 80 80">
  <rect x="13" y="8" width="54" height="64" rx="12" fill="#e9c79a" stroke="#b5652b" stroke-width="3"/>
  <path d="M21 18l4 3-4 3M29 18l4 3-4 3M44 19h10M47 16v6M21 63h8M34 61l3 4 3-4M48 63h10" stroke="#b5652b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".75"/>
  <ellipse cx="29" cy="39" rx="6" ry="7" fill="#fff" stroke="#c98a55" stroke-width="1.5"/><ellipse cx="51" cy="39" rx="6" ry="7" fill="#fff" stroke="#c98a55" stroke-width="1.5"/>
  <circle cx="30.5" cy="40.5" r="3.4" fill="#4a2810"/><circle cx="52.5" cy="40.5" r="3.4" fill="#4a2810"/>
  <circle cx="32" cy="39" r="1.1" fill="#fff"/><circle cx="54" cy="39" r="1.1" fill="#fff"/>
  <ellipse cx="21" cy="49" rx="4" ry="2.6" fill="#f2a88a" opacity=".9"/><ellipse cx="59" cy="49" rx="4" ry="2.6" fill="#f2a88a" opacity=".9"/>
  ${brows}${mouth}${star}</svg>`;
}
window.CONTESTA = {
  app: 'his-des', key: 'laura-his-des-v1',
  materia: 'Geografía e Historia', curso: '1.º ESO', tema: 'Del Neolítico a Mesopotamia',
  color: '#b5652b', dark: '#8a4a1c', soft: '#f8e8d8',
  volver: { href: '../../#historia', txt: '← Historia' },
  examen: new Date(2026, 11, 14),
  mascota: { nombre: 'Tabli', svg: mood => TABLI(mood) },
  bloques: { h1: 'El Neolítico', h2: 'Mapa de la expansión', h3: '¿Por qué aparecen las ciudades?', h4: 'Civilizaciones fluviales', h5: 'Línea del tiempo', h6: '¿Quién habitó Mesopotamia?', h7: 'Pirámide social', h9: 'Comentario de texto' },
  repasar: b => `../tema-2/#bloque=${b}`,
  dudas: q => '../dudas/?q=' + encodeURIComponent('No entiendo bien esta pregunta: «' + q.q.replace(/<[^>]+>/g, '') + '». ¿Me lo explicas?'),
  preguntas: [
    {
      id: 'ciudades', b: 'h3', tipo: 'proceso', w: 3,
      q: '¿Por qué <b>aparecen las ciudades</b>? Explícalo desde las aldeas del Neolítico hasta los primeros reyes.',
      pide: ['De las aldeas a las ciudades (por qué)', 'Las necesidades y los oficios', 'La violencia: murallas y ejércitos', 'Del caudillo militar al rey'],
      empieza: 'Durante el Neolítico la gente vivía en aldeas. Con el paso del tiempo,',
      ideas: [
        { t: 'Durante el Neolítico la gente vivía en aldeas; con el paso del tiempo la población creció y las aldeas se convirtieron en ciudades.', pista: '¿Dónde vivían al principio y qué pasó con la población?', re: ['aldea', '(crec|aument|mas gente|mas poblacion)'] },
        { t: 'Las ciudades tenían muchas necesidades: aparecieron agricultores, ganaderos, mercaderes y guerreros.', pista: '¿Qué oficios aparecieron en las ciudades?', re: ['(agricultor|ganader|mercader|comerciant|guerrer|oficio|necesidad)'] },
        { t: 'Como había mucha violencia, construyeron murallas para protegerse de otras poblaciones.', pista: '¿Qué construyeron para protegerse y por qué?', re: ['muralla'] },
        { t: 'Se organizaron los primeros ejércitos.', pista: '¿Qué se organizó para defender la ciudad?', re: ['(ejercit|soldad)'] },
        { t: 'El jefe de los guerreros, el caudillo militar, fue aumentando su poder y su riqueza hasta convertirse en rey.', pista: '¿Quién acabó siendo rey y cómo lo consiguió?', re: ['(caudillo|jefe)', '\\brey'] }
      ],
      modelo: 'Durante el Neolítico la gente tendía a juntarse en pequeños grupos y vivía en <b>aldeas</b>. Con el paso del tiempo la <b>población creció</b> y las aldeas se convirtieron en <b>ciudades</b>, con muchas <b>necesidades</b>: aparecieron <b>agricultores, ganaderos, mercaderes y guerreros</b>. Como había mucha <b>violencia</b>, construyeron <b>murallas</b> para protegerse de otras poblaciones y se organizaron los primeros <b>ejércitos</b>. El jefe de los guerreros, o <b>caudillo militar</b>, fue aumentando su poder y su riqueza hasta convertirse en <b>rey</b>.'
    },
    {
      id: 'piramide', b: 'h7', tipo: 'clasifica', w: 3,
      q: 'Explica la <b>pirámide social de Mesopotamia</b>. Di qué grupos había y qué poder tenía cada uno.',
      pide: ['Cómo estaba organizada la sociedad', 'Arriba: quiénes y qué poder', 'En medio: quiénes y qué poder', 'Abajo: quiénes y qué derechos'],
      empieza: 'La sociedad de Mesopotamia estaba dividida en',
      ideas: [
        { t: 'La sociedad estaba dividida en grupos muy diferenciados: una pequeña parte privilegiada controlaba las tierras y la mantenía la mayoría de la población, sin privilegios.', pista: '¿Todos eran iguales? ¿Quién mantenía a quién?', re: ['(dividid|grupos|diferenciad)', 'privilegi'] },
        { t: 'Arriba estaban el rey y la nobleza: tenían privilegios y todo el poder.', pista: '¿Quiénes estaban en lo más alto y qué poder tenían?', re: ['(\\brey|noblez|noble)', '(poder|privilegi|mandaba)'] },
        { t: 'En medio estaban los comerciantes y los campesinos: tenían poder económico, pero no político.', pista: '¿Quiénes estaban en medio? ¿Qué tipo de poder tenían y cuál no?', re: ['(comerciant|campesin)', 'economic'] },
        { t: 'Abajo estaban los esclavos, que no tenían derechos.', pista: '¿Quiénes estaban en la base y qué les pasaba?', re: ['esclav', 'derecho'] }
      ],
      modelo: 'La sociedad de Mesopotamia estaba <b>dividida en grupos</b> muy bien diferenciados. Una pequeña parte <b>privilegiada</b> controlaba las tierras y era mantenida por la mayoría de la población, que no tenía privilegios. Arriba estaban el <b>rey y la nobleza</b>, que tenían privilegios y <b>todo el poder</b>. En medio, los <b>comerciantes y campesinos</b>, que tenían poder <b>económico</b>, pero no político. Abajo, los <b>esclavos</b>, que no tenían <b>derechos</b>.'
    },
    {
      id: 'pueblos', b: 'h6', tipo: 'clasifica', w: 3,
      q: '¿Qué <b>pueblos habitaron Mesopotamia</b>? Di qué destacó de cada uno y cuál fue su gran rey.',
      pide: ['Los 5 pueblos, en orden', 'Qué destacó de cada uno', 'El rey de cada uno'],
      empieza: 'Mesopotamia fue habitada por cinco pueblos, uno detrás de otro:',
      ideas: [
        { t: 'Sumerios: vivían en ciudades-estado, desarrollaron la escritura cuneiforme y sus reyes y sacerdotes eran muy poderosos. Rey: Gilgamesh.', pista: 'Empieza por el primero: ¿cómo vivían y qué inventaron? ¿Su rey?', re: ['sumeri', '(ciudades.?estado|cuneiforme|escritura|gilgamesh)'] },
        { t: 'Acadios: crearon el primer imperio y unificaron Mesopotamia. Rey: Sargón.', pista: '¿Qué pueblo creó el primer imperio? ¿Quién era su rey?', re: ['acadi', '(primer imperio|unific|sargon)'] },
        { t: 'Babilonios: elaboraron el primer código de leyes. Rey: Hammurabi.', pista: '¿Qué pueblo escribió el primer código de leyes y con qué rey?', re: ['babiloni', '(ley|codigo|hammurabi)'] },
        { t: 'Asirios: un imperio militar muy poderoso. Rey: Asurbanipal.', pista: '¿Qué pueblo fue un gran imperio militar? ¿Su rey?', re: ['asiri', '(militar|ejercit|asurbanipal|guerr)'] },
        { t: 'Persas: un imperio inmenso, desde la actual Turquía hasta la India. Rey: Ciro.', pista: 'Falta el último: ¿hasta dónde llegó su imperio y quién era su rey?', re: ['persa', '(inmens|enorme|turquia|india|ciro)'] }
      ],
      modelo: 'Mesopotamia fue habitada por cinco pueblos, uno detrás de otro (truco: <i>Sara Alquila Barcos A Pepe</i>). Los <b>sumerios</b> vivían en <b>ciudades-estado</b>, desarrollaron la escritura <b>cuneiforme</b> y sus reyes y sacerdotes eran muy poderosos, como <b>Gilgamesh</b> de Uruk. Los <b>acadios</b> crearon el <b>primer imperio</b> de la humanidad y unificaron Mesopotamia con <b>Sargón</b>. Los <b>babilonios</b> elaboraron el <b>primer código de leyes</b> de la historia con <b>Hammurabi</b>. Los <b>asirios</b> fueron un <b>imperio militar</b> muy poderoso, con <b>Asurbanipal</b>. Por último, los <b>persas</b> crearon un imperio <b>inmenso</b>, desde la actual Turquía hasta la India, con <b>Ciro</b>.'
    },
    {
      id: 'neolitico', b: 'h1', tipo: 'explica', w: 2,
      q: '¿Qué fue el <b>Neolítico</b>? Explica qué cambió en la vida de las personas.',
      pide: ['Qué significa y dónde y cuándo empezó', 'Qué aprendieron a hacer', 'Cómo cambió su forma de vivir', 'Las grandes novedades'],
      empieza: 'El Neolítico fue una gran revolución en la que',
      ideas: [
        { t: '«Neolítico» significa «piedra nueva» (usaban piedra pulida) y empezó en Oriente Próximo hacia el 9500 a. C.', pista: '¿Qué significa la palabra? ¿Dónde y cuándo empezó?', re: ['(piedra|pulid|oriente|9500|9\\.500)'] },
        { t: 'Aprendieron a domesticar plantas y animales: nacen la agricultura y la ganadería.', pista: '¿Qué aprendieron a domesticar? ¿Qué actividades nacen?', re: ['(agricult|cultiv)', '(ganader|animal)'] },
        { t: 'Pasaron de ser nómadas a ser sedentarios y vivir en aldeas.', pista: '¿Seguían moviéndose de un sitio a otro? ¿Dónde vivían ahora?', re: ['(sedentari|nomada)', '(aldea|pueblo|quedar)'] },
        { t: 'Grandes novedades: trabajo especializado y oficios, jerarquías (jefes) y la guerra.', pista: '¿Qué novedades aparecieron en la forma de organizarse?', re: ['(oficio|especializ|jerarqu|jefe|guerra)'] }
      ],
      modelo: 'El <b>Neolítico</b> (que significa «piedra nueva», porque usaban herramientas de <b>piedra pulida</b>) fue una gran revolución que empezó en <b>Oriente Próximo</b> hacia el <b>9500 a. C.</b> Los seres humanos aprendieron a <b>domesticar</b> plantas y animales: así nacieron la <b>agricultura</b> y la <b>ganadería</b>. Como tenían comida sin moverse de sitio, pasaron de ser <b>nómadas</b> a ser <b>sedentarios</b> y empezaron a vivir en <b>aldeas</b>. Además aparecieron grandes novedades: el <b>trabajo especializado</b> y los oficios, las <b>jerarquías</b> (jefes) y la <b>guerra</b>.'
    },
    {
      id: 'rios', b: 'h4', tipo: 'porque', w: 2,
      q: '¿Por qué las primeras civilizaciones nacieron <b>junto a los ríos</b>? Di cuáles fueron y junto a qué río nació cada una.',
      pide: ['Cómo se llaman estas civilizaciones', 'Las 4 civilizaciones y sus ríos', 'Por qué junto a los ríos'],
      empieza: 'Las primeras civilizaciones nacieron junto a los ríos porque',
      ideas: [
        { t: 'Se llaman civilizaciones fluviales porque nacieron en torno a los ríos.', pista: '¿Cómo se llaman las civilizaciones que nacen junto a un río?', re: ['fluvial'] },
        { t: 'Mesopotamia (Tigris y Éufrates), Egipto (Nilo), India (Indo) y China (río Amarillo).', pista: 'Nombra las cuatro y su río. Pista: una está entre dos ríos.', re: ['(tigris|eufrates|mesopotamia)', '(nilo|egipto)', '(indo|india)', '(amarillo|china)'] },
        { t: 'Los ríos daban agua para beber y para regar, tierras fértiles, pesca y transporte en barca.', pista: '¿Qué les daba el río? Piensa en el agua, la tierra, la comida y el transporte.', re: ['(regar|riego|fertil|beber|pesca|transport|barca|agua)'] },
        { t: 'Con mucha comida, la población creció y aparecieron las ciudades.', pista: '¿Qué pasó con la población al tener tanta comida?', re: ['(poblacion|ciudad|crec)'] }
      ],
      modelo: 'Las primeras civilizaciones nacieron en torno a los ríos; por eso se llaman <b>civilizaciones fluviales</b>. Fueron cuatro: <b>Mesopotamia</b>, entre el <b>Tigris y el Éufrates</b>; <b>Egipto</b>, junto al <b>Nilo</b>; la <b>India</b>, junto al <b>Indo</b>; y <b>China</b>, junto al <b>río Amarillo</b>. Nacieron junto a los ríos porque les daban <b>agua para beber y para regar</b>, <b>tierras fértiles</b>, <b>pesca</b> y <b>transporte</b> en barca. Con tanta comida, la <b>población creció</b> y aparecieron las <b>ciudades</b>.'
    },
    {
      id: 'escritura', b: 'h4', tipo: 'porque', w: 2,
      q: '¿Qué significa <b>Mesopotamia</b>? ¿Por qué decimos que allí empieza la <b>Historia</b>?',
      pide: ['Qué significa Mesopotamia y dónde está', 'Qué apareció allí (ciudades y escritura)', 'Por qué con la escritura empieza la Historia'],
      empieza: 'Mesopotamia significa',
      ideas: [
        { t: 'Mesopotamia significa «tierra entre ríos»: está entre el Tigris y el Éufrates.', pista: '¿Qué significa el nombre? ¿Entre qué ríos está?', re: ['(entre rios|tierra entre|tigris|eufrates)'] },
        { t: 'En Sumer aparecieron las primeras ciudades, como Ur y Uruk.', pista: '¿Qué apareció en Sumer? Pon un ejemplo.', re: ['(ciudad|sumer|\\bur\\b|uruk)'] },
        { t: 'Apareció la escritura cuneiforme: escribían con cuñas sobre tablillas de barro.', pista: '¿Qué escritura usaban y cómo escribían?', re: ['(cuneiforme|cuña|tablilla|barro)'] },
        { t: 'Con la escritura empieza la Historia; antes de la escritura es la Prehistoria.', pista: '¿Qué separa la Prehistoria de la Historia?', re: ['(escritura|escrib)', '(historia)'] }
      ],
      modelo: 'Mesopotamia significa «<b>tierra entre ríos</b>», porque está entre el <b>Tigris</b> y el <b>Éufrates</b>. Allí, en <b>Sumer</b>, aparecieron las <b>primeras ciudades</b>, como Ur y Uruk. Además apareció la <b>escritura</b>: los sumerios escribían con cuñas sobre tablillas de barro, la escritura <b>cuneiforme</b>. Con la escritura empieza la <b>Historia</b>; todo lo anterior es la <b>Prehistoria</b>.'
    },
    {
      id: 'tiempo', b: 'h5', tipo: 'explica', w: 2,
      q: 'Explica cómo se cuentan los <b>años antes de Cristo</b> y qué es un <b>milenio</b>. Después ordena en el tiempo los pueblos de Mesopotamia, con sus fechas.',
      pide: ['Qué significa a. C. y cómo se cuenta', 'Qué es un milenio y cómo se escribe', 'El orden de los pueblos con sus fechas'],
      empieza: 'Los años se cuentan desde el nacimiento de Cristo. Antes de Cristo,',
      ideas: [
        { t: 'Antes de Cristo (a. C.) se cuenta hacia atrás: cuanto más grande es el número, más antiguo (3000 a. C. es más antiguo que 1000 a. C.).', pista: 'Antes de Cristo, ¿un número más grande es más antiguo o más moderno?', re: ['(atras|mas antiguo|mas grande|mayor)'] },
        { t: 'Un milenio son 1.000 años y se escribe con números romanos (el I milenio a. C. va del 1000 al 1 a. C.).', pista: '¿Cuántos años tiene un milenio? ¿Cómo se escribe?', re: ['(1\\.?000|mil anos|mil años|romano)'] },
        { t: 'Orden: primeras ciudades de Sumer (hacia 3000 a. C.), acadios (2300 a. C., Sargón), babilonios (1750 a. C., Hammurabi), asirios (900-600 a. C.) y persas (550 a. C., Ciro).', pista: 'Ordénalos con el truco «Sara Alquila Barcos A Pepe» y pon al menos dos fechas.', re: ['sumeri', 'acadi', 'babiloni', 'asiri', 'persa'] }
      ],
      modelo: 'Los años se cuentan desde el nacimiento de Cristo (año 1). <b>Antes de Cristo (a. C.)</b> se cuenta <b>hacia atrás</b>: cuanto <b>más grande</b> es el número, <b>más antiguo</b>; por ejemplo, el 3000 a. C. es más antiguo que el 1000 a. C. Un <b>milenio</b> son <b>1.000 años</b> y se escribe con <b>números romanos</b>: el I milenio a. C. va del 1000 al 1 a. C. El orden de Mesopotamia es: las primeras ciudades de los <b>sumerios</b> (hacia el 3000 a. C.), el imperio <b>acadio</b> (2300 a. C., Sargón), el <b>babilónico</b> (1750 a. C., Hammurabi), el <b>asirio</b> (900-600 a. C.) y el <b>persa</b> (550 a. C., Ciro).'
    },
    {
      id: 'mapa', b: 'h2', tipo: 'proceso', w: 2,
      q: 'Comenta el <b>mapa de la expansión del Neolítico</b> de tu cuaderno, siguiendo los pasos del comentario de mapa.',
      pide: ['Qué tipo de mapa es', 'De qué tema trata', 'Qué significa la leyenda (los colores)', 'Qué muestra el mapa (conclusión)'],
      empieza: 'Nos encontramos ante un mapa',
      ideas: [
        { t: 'Es un mapa histórico de colores.', pista: '¿Qué tipo de mapa es?', re: ['(historic|colores)'] },
        { t: 'Trata de la expansión del Neolítico.', pista: '¿De qué tema histórico trata?', re: ['(expansi|extend)', 'neolitic'] },
        { t: 'En la leyenda cada color es una época: el rojo (9500-7000 a. C.) es Oriente Próximo, donde empezó, y el verde oscuro (4300-3800 a. C.), Gran Bretaña y Escandinavia, adonde llegó al final.', pista: '¿Qué significa cada color? Di dónde empieza y dónde llega al final.', re: ['(leyenda|color|rojo|verde|epoca)'] },
        { t: 'Conclusión: nació en Oriente Próximo y se extendió poco a poco hacia el oeste y el norte de Europa (tardó unos 6.000 años).', pista: '¿Hacia dónde se extendió y cuánto tardó?', re: ['oriente', '(oeste|norte|europa)'] }
      ],
      modelo: 'Nos encontramos ante un <b>mapa histórico de colores</b> que trata de la <b>expansión del Neolítico</b>. En la <b>leyenda</b>, cada color es una época: el <b>rojo</b> (9500 – 7000 a. C.) es <b>Oriente Próximo</b>, donde empezó, y el <b>verde oscuro</b> (4300 – 3800 a. C.), <b>Gran Bretaña y Escandinavia</b>, adonde llegó al final. El mapa muestra que el Neolítico nació en Oriente Próximo y se extendió poco a poco hacia el <b>oeste y el norte</b> de Europa: tardó unos <b>6.000 años</b> en llegar a toda Europa.'
    },
    {
      id: 'comentario', b: 'h9', tipo: 'proceso', w: 2,
      q: `Comenta este texto siguiendo los pasos del comentario.<div style="margin:10px 0;padding:10px 12px;border-radius:12px;background:#f8e8d8;font-family:Nunito,sans-serif;font-weight:700;font-size:15px;line-height:1.45">📜 «Si un hombre libre deja ciego a otro hombre libre, le dejarán ciego a él. Si le rompe un hueso, le romperán un hueso. Pero si deja ciego al esclavo de otro hombre, solo pagará la mitad de lo que vale ese esclavo. Yo, Hammurabi, rey de Babilonia, escribí estas leyes para que el fuerte no abuse del débil.»<br><small>Código de Hammurabi, hacia el 1750 a. C. (adaptado)</small></div>`,
      pide: ['Tipo de texto, autor y época', 'La idea principal', 'Relación con lo que has estudiado', 'Una conclusión'],
      empieza: 'Es un texto jurídico porque',
      ideas: [
        { t: 'Es un texto jurídico (leyes y castigos); su autor es Hammurabi, rey de Babilonia, hacia el 1750 a. C.', pista: '¿Qué tipo de texto es (jurídico, literario o histórico)? ¿Quién lo escribió y cuándo?', re: ['juridic', 'hammurabi'] },
        { t: 'Idea principal: los daños se castigan con un daño igual («ojo por ojo»), pero no igual para todos: si la víctima es un esclavo, el castigo es menor.', pista: '¿Cómo se castiga un daño? ¿Es igual para todas las personas?', re: ['(castig|dano|ojo por ojo|igual|ciego)', '(esclav|menor|mitad|no es igual|distint)'] },
        { t: 'Relación: es el primer código de leyes de la historia, de los babilonios, y muestra la pirámide social (los esclavos no tenían los mismos derechos).', pista: '¿Con qué pueblo y con qué parte del tema lo relacionas?', re: ['(codigo|leyes|babiloni)', '(piramide|esclav|derecho|social)'] },
        { t: 'Conclusión: las leyes escritas servían para ordenar la sociedad, pero no todas las personas valían lo mismo.', pista: 'Termina con una conclusión: ¿para qué servían estas leyes? ¿Eran justas para todos?', re: ['(conclusi|ordenar|servian|no todas|no todos|injust)'] }
      ],
      modelo: 'Es un texto <b>jurídico</b>, porque es una lista de leyes y castigos. Su autor es <b>Hammurabi, rey de Babilonia</b>, y es de hacia el <b>1750 a. C.</b> La <b>idea principal</b> es que los daños se castigan con un daño igual («<b>ojo por ojo</b>»), pero no igual para todos: si la víctima es un <b>esclavo</b>, el castigo es <b>menor</b>. Se relaciona con el tema porque es el <b>primer código de leyes</b> de la historia, de los <b>babilonios</b>, y muestra la <b>pirámide social</b>: los esclavos no tenían los mismos derechos. En <b>conclusión</b>, las leyes escritas servían para ordenar la sociedad, pero no todas las personas valían lo mismo.'
    },
    {
      id: 'pasos-texto', b: 'h9', tipo: 'proceso', w: 1,
      q: '¿Cuáles son los <b>pasos para comentar un texto</b>? Di también qué tipos de texto puede haber.',
      pide: ['Los 5 pasos, en orden', 'Los 3 tipos de texto, con un ejemplo'],
      empieza: 'Para comentar un texto, primero',
      ideas: [
        { t: 'Primero, leer el texto y subrayar las palabras clave; después, clasificarlo: tipo, autor y época.', pista: '¿Qué haces primero con el texto? ¿Y después?', re: ['(leer|subray)', '(clasific|tipo|autor|epoca)'] },
        { t: 'Luego, explicar la idea principal y relacionarlo con lo que has estudiado; por último, una conclusión.', pista: '¿Qué viene después de clasificarlo? ¿Cómo terminas?', re: ['idea principal', '(relacion|conclusi)'] },
        { t: 'Tipos: jurídico (leyes, como el Código de Hammurabi), literario (un poema, como el de Gilgamesh) e histórico (un rey cuenta lo que hizo, como Sargón, Asurbanipal o Ciro).', pista: '¿Qué tres tipos de texto hay? Pon un ejemplo de cada uno.', re: ['juridic', 'literari', 'historic'] }
      ],
      modelo: 'Para comentar un texto, primero hay que <b>leerlo y subrayar las palabras clave</b>. Después, se <b>clasifica</b>: tipo, autor y época. Luego se explica la <b>idea principal</b> y se <b>relaciona con lo estudiado</b>. Por último, se termina con una <b>conclusión</b>. Los textos pueden ser <b>jurídicos</b> (leyes, como el Código de Hammurabi), <b>literarios</b> (un poema, como el de Gilgamesh) o <b>históricos</b> (un rey cuenta lo que hizo, como las inscripciones de Sargón, Asurbanipal o Ciro).'
    }
  ]
};
