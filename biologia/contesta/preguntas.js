/* Biología 1.º ESO · Tema 2 Microorganismos · «Contesta como en el examen» (preguntas de desarrollo).
   Encargo del 3-12-2026 (Mamen: lo que más le cuesta a Laura es contestar preguntas desarrollándolas).
   Todo sale de biologia/tema-2/contenido.js (pizarra de la profesora y resumen del tema): no se añade nada que no esté ahí.
   Pesa más (w) lo que más falla según el panel: protozoos, procesos ordenados, aerobias, flora intestinal,
   fitoplancton, fermentación, líquenes, mohos y «las bacterias son unicelulares».
   Cada idea: t (lo que debe decir), pista (sin dar la respuesta) y re (palabras clave sin tildes para corregir sin conexión). */
window.CONTESTA = {
  app: 'bio-des', key: 'laura-bio-des-v1',
  materia: 'Biología', curso: '1.º ESO', tema: 'Microorganismos',
  color: '#119c8f', dark: '#0e7c72', soft: '#dff4f1',
  volver: { href: '../../#biologia', txt: '← Biología' },
  examen: new Date(2026, 11, 4),
  mascota: { nombre: 'Micro', svg: mood => MIC(mood) },
  bloques: { b1: 'Mapa del tema', b2: 'Bacterias', b3: 'Protozoos', b4: 'Algas', b5: 'Hongos' },
  repasar: b => `../tema-2/#bloque=${b}`,
  dudas: q => '../dudas/?q=' + encodeURIComponent('No entiendo bien esta pregunta: «' + q.q.replace(/<[^>]+>/g, '') + '». ¿Me lo explicas?'),
  preguntas: [
    {
      id: 'proto-mov', b: 'b3', tipo: 'clasifica', w: 3,
      q: 'Explica cómo se clasifican los <b>protozoos</b> según su forma de moverse. Pon un ejemplo de cada grupo.',
      pide: ['Los 4 grupos', 'Con qué se mueve cada uno', 'Un ejemplo de cada grupo'],
      empieza: 'Los protozoos se clasifican según cómo se desplazan en',
      ideas: [
        { t: 'Ciliados: se mueven con cilios (filamentos cortos y numerosos). Ej.: el paramecio.', pista: '¿Qué grupo se mueve con «pestañas»? ¿Y cuál es su ejemplo?', re: ['cili', 'paramec'] },
        { t: 'Flagelados: se mueven con flagelos (largos, como un látigo). Ej.: el tripanosoma.', pista: 'Falta el grupo del «látigo» y su ejemplo.', re: ['flagel', 'tripano'] },
        { t: 'Rizópodos: se mueven con pseudópodos («falsos pies»). Ej.: la ameba.', pista: '¿Quién se mueve con «falsos pies»?', re: ['(rizopod|pseudopod)', 'ameba'] },
        { t: 'Esporozoos: son inmóviles (no se mueven). Ej.: Plasmodium o Toxoplasma.', pista: 'Hay un grupo que no se mueve. ¿Cuál es y qué ejemplo tiene?', re: ['esporozo', '(plasmod|toxopl)'] }
      ],
      modelo: 'Los protozoos se clasifican según su capacidad para desplazarse en cuatro grupos. Los <b>ciliados</b> se mueven con cilios, que son filamentos cortos y muy numerosos; por ejemplo, el <b>paramecio</b>. Los <b>flagelados</b> se mueven con flagelos, filamentos largos que se mueven como un látigo; por ejemplo, el <b>tripanosoma</b>. Los <b>rizópodos</b> se mueven con pseudópodos o «falsos pies»; por ejemplo, la <b>ameba</b>. Por último, los <b>esporozoos</b> son inmóviles y patógenos; por ejemplo, el <b>Plasmodium</b> y el <b>Toxoplasma</b>.'
    },
    {
      id: 'bact-rep', b: 'b2', tipo: 'proceso', w: 3,
      q: 'Explica cómo se reproducen las <b>bacterias</b>.',
      pide: ['Qué tipo de reproducción es y cómo se llama', 'Los pasos, en orden'],
      empieza: 'Las bacterias se reproducen de forma asexual por',
      ideas: [
        { t: 'Es asexual, por bipartición: basta con un solo progenitor.', pista: '¿Es sexual o asexual? ¿Cómo se llama?', re: ['biparti'] },
        { t: 'Primero, la bacteria crece y duplica su ADN.', pista: '¿Qué le pasa al ADN al principio?', re: ['(duplic|copia|dobl)', 'adn'] },
        { t: 'Después, se estrangula por la parte central.', pista: '¿Por dónde se parte la bacteria?', re: ['(estrangul|centr|mitad)'] },
        { t: 'Por último, se forman dos células hijas iguales.', pista: '¿Cuántas células salen y cómo son?', re: ['(dos|2) ', '(hij|celul|bacteri)'] }
      ],
      modelo: 'Las bacterias se reproducen de forma <b>asexual</b>, por <b>bipartición</b>, así que solo hace falta un progenitor. Primero, la bacteria <b>crece y duplica su ADN</b>. Después, se <b>estrangula por la parte central</b>. Por último, se forman <b>dos células hijas iguales</b>.'
    },
    {
      id: 'hongo-rep', b: 'b5', tipo: 'proceso', w: 3,
      q: 'Explica cómo se reproduce un <b>hongo que forma setas</b>.',
      pide: ['Con qué se reproduce', 'Los pasos, en orden: del micelio a los hongos nuevos'],
      empieza: 'Los hongos se reproducen por esporas. Primero,',
      ideas: [
        { t: 'Se reproducen por esporas.', pista: '¿Con qué se reproducen los hongos?', re: ['espora'] },
        { t: 'Primero, el micelio (el conjunto de las hifas) está enterrado en el suelo.', pista: '¿Qué parte del hongo está escondida bajo tierra?', re: ['micelio'] },
        { t: 'Del micelio se forma el cuerpo reproductor: la seta.', pista: '¿Qué es la seta para el hongo y de dónde sale?', re: ['seta', '(reproduct|sale|forma|crece|brota)'] },
        { t: 'La seta libera las esporas, que darán lugar a hongos nuevos.', pista: '¿Qué pasa con las esporas al final?', re: ['(libera|suelta|caen|expuls|echa)', '(nuev|otros|hongo)'] }
      ],
      modelo: 'Los hongos se reproducen por <b>esporas</b>. Primero, el <b>micelio</b>, que es el conjunto de las hifas, está enterrado en el suelo. Después, del micelio se forma el <b>cuerpo reproductor</b>: la <b>seta</b>. Por último, la seta <b>libera las esporas</b> (que están en las laminillas) y de ellas nacen <b>hongos nuevos</b>.'
    },
    {
      id: 'alga-foto', b: 'b4', tipo: 'explica', w: 3,
      q: '¿Cómo se alimentan las <b>algas</b>? Explica en qué consiste la fotosíntesis.',
      pide: ['Qué tipo de nutrición tienen', 'Qué usan y qué transforman en qué', 'Qué gas liberan'],
      empieza: 'Las algas son autótrofas: se alimentan mediante',
      ideas: [
        { t: 'Son autótrofas: fabrican su propia materia orgánica.', pista: '¿Autótrofas o heterótrofas?', re: ['autotrof'] },
        { t: 'Usan la luz del sol.', pista: '¿Qué energía necesitan?', re: ['(luz|sol)'] },
        { t: 'Transforman la materia inorgánica en materia orgánica.', pista: '¿Qué transforman en qué?', re: ['inorganic', '(^|[^n])organic'] },
        { t: 'Liberan oxígeno (O₂).', pista: '¿Qué gas sueltan?', re: ['(oxigeno|o2)'] }
      ],
      modelo: 'Las algas tienen nutrición <b>autótrofa</b>: fabrican su propio alimento mediante la <b>fotosíntesis</b>. En la fotosíntesis, con la <b>luz del sol</b>, transforman la <b>materia inorgánica en materia orgánica</b> y, además, <b>liberan oxígeno (O₂)</b>.'
    },
    {
      id: 'bact-resp', b: 'b2', tipo: 'clasifica', w: 3,
      q: 'Explica los tipos de <b>bacterias</b> según su respiración.',
      pide: ['Los dos tipos principales', 'Los dos tipos de anaerobias', 'Qué le pasa a cada una con el oxígeno'],
      empieza: 'Según su respiración, las bacterias pueden ser',
      ideas: [
        { t: 'Aerobias: necesitan respirar oxígeno (O₂) para vivir.', pista: '¿Cómo se llaman las que necesitan oxígeno?', re: ['(^|[^n])aerobi'] },
        { t: 'Anaerobias: no utilizan el O₂ para vivir.', pista: '¿Cómo se llaman las que no usan oxígeno?', re: ['anaerobi'] },
        { t: 'Anaerobias facultativas: pueden vivir con O₂ sin morirse.', pista: 'Hay anaerobias que aguantan el oxígeno. ¿Cómo se llaman?', re: ['facultativ'] },
        { t: 'Anaerobias estrictas: si hay O₂, se mueren.', pista: '¿Y las que se mueren si hay oxígeno?', re: ['estrict'] }
      ],
      modelo: 'Según su respiración, las bacterias pueden ser <b>aerobias</b>, que necesitan respirar oxígeno (O₂) para vivir, o <b>anaerobias</b>, que no utilizan el O₂ para vivir. Hay dos tipos de anaerobias: las <b>facultativas</b>, que pueden vivir con O₂ sin morirse, y las <b>estrictas</b>, que se mueren si hay O₂.'
    },
    {
      id: 'bact-proto', b: 'b1', tipo: 'compara', w: 3,
      q: '¿En qué se parecen y en qué se diferencian una <b>bacteria</b> y un <b>protozoo</b>?',
      pide: ['En qué se parecen', 'En qué se diferencian: su célula', 'En qué se diferencian: su reino'],
      empieza: 'Una bacteria y un protozoo se parecen en que los dos',
      ideas: [
        { t: 'Se parecen en que los dos son unicelulares: tienen una sola célula.', pista: '¿Cuántas células tienen los dos?', re: ['(unicelul|una (sola )?celula)'] },
        { t: 'La bacteria es procariota: su célula no tiene núcleo (el ADN está libre en el citoplasma).', pista: '¿Cómo es la célula de la bacteria? Piensa en el núcleo.', re: ['(procariot|sin nucleo|no tienen? nucleo)'] },
        { t: 'El protozoo es eucariota (tiene núcleo) de tipo animal.', pista: '¿Y la célula del protozoo?', re: ['(eucariot|con nucleo)'] },
        { t: 'Son de reinos distintos: la bacteria es del reino Monera, y el protozoo, del Protoctista.', pista: '¿De qué reino es cada uno?', re: ['monera', 'protoctist'] }
      ],
      modelo: 'Una bacteria y un protozoo se parecen en que los dos son <b>unicelulares</b>: tienen una sola célula. Se diferencian en el tipo de célula: la bacteria es <b>procariota</b>, porque no tiene núcleo y su ADN está libre en el citoplasma; en cambio, el protozoo es <b>eucariota</b> (tiene núcleo) <b>de tipo animal</b>. Además, son de reinos distintos: la bacteria es del reino <b>Monera</b>, y el protozoo, del reino <b>Protoctista</b>.'
    },
    {
      id: 'levadura', b: 'b5', tipo: 'explica', w: 3,
      q: 'Explica qué es la <b>fermentación</b> de las levaduras y para qué la usamos.',
      pide: ['Qué son las levaduras y de qué se alimentan', 'Cómo es la fermentación y qué sueltan', 'Para qué la usamos'],
      empieza: 'Las levaduras son hongos unicelulares que',
      ideas: [
        { t: 'Las levaduras son hongos unicelulares que se alimentan de azúcares.', pista: '¿Qué son las levaduras y qué comen?', re: ['(azucar|hongo)'] },
        { t: 'La fermentación se hace sin oxígeno (O₂).', pista: '¿Hace falta oxígeno para fermentar?', re: ['(sin|no)\\b.{0,25}(oxigeno|o2)'] },
        { t: 'Al fermentar liberan dióxido de carbono (CO₂) y etanol.', pista: '¿Qué sueltan las levaduras al fermentar?', re: ['(dioxido|co2|etanol|alcohol)'] },
        { t: 'La usamos para hacer pan, vino y cerveza.', pista: '¿Qué alimentos se hacen con levadura?', re: ['(pan|vino|cerveza)'] }
      ],
      modelo: 'Las <b>levaduras</b> son hongos unicelulares y microscópicos que se alimentan de <b>azúcares</b>. Obtienen su energía por <b>fermentación</b>, que se hace <b>sin oxígeno (O₂)</b>. Al fermentar, liberan <b>dióxido de carbono (CO₂) y etanol</b>. Por eso las usamos para hacer <b>pan, vino y cerveza</b>: las burbujas de CO₂ hacen que el pan sea esponjoso.'
    },
    {
      id: 'bact-nutri', b: 'b2', tipo: 'clasifica', w: 2,
      q: 'Explica cómo se alimentan las <b>bacterias heterótrofas</b>. Pon un ejemplo de cada tipo.',
      pide: ['Qué significa ser heterótrofa', 'Los 3 tipos', 'Un ejemplo de cada tipo'],
      empieza: 'Las bacterias heterótrofas no pueden fabricar su alimento, así que',
      ideas: [
        { t: 'Heterótrofas: no pueden fabricar su alimento y se alimentan de otros seres vivos.', pista: '¿Qué significa ser heterótrofa?', re: ['(no (pueden )?fabric|otros seres|de otros)'] },
        { t: 'Saprófitas o descomponedoras: comen materia orgánica en descomposición. Ej.: las bacterias del suelo.', pista: '¿Cuáles son las «basureras» y dónde viven?', re: ['(saprof|descompon)'] },
        { t: 'Simbióticas: se asocian con otro ser vivo y los dos se benefician. Ej.: la flora intestinal.', pista: '¿Cuáles son las «amigas»? Piensa en tu intestino.', re: ['simbio', '(flora|intestin|benefic)'] },
        { t: 'Patógenas (parásitas): viven a costa de otro ser vivo y le producen enfermedades. Ej.: la de la tuberculosis.', pista: '¿Cuáles son las «malas»? ¿Qué enfermedad pone el tema?', re: ['(patogen|parasit)', '(enferm|tubercul|salmonel)'] }
      ],
      modelo: 'Las bacterias <b>heterótrofas</b> no pueden fabricar su alimento y se alimentan de otros seres vivos. Hay tres tipos. Las <b>saprófitas o descomponedoras</b> comen materia orgánica en descomposición, como las bacterias del suelo. Las <b>simbióticas</b> se asocian con otro ser vivo y los dos se benefician, como la <b>flora intestinal</b>. Y las <b>patógenas</b> viven a costa de otro ser vivo y le producen enfermedades, como la que produce la <b>tuberculosis</b>.'
    },
    {
      id: 'alga-impo', b: 'b4', tipo: 'porque', w: 2,
      q: '¿Por qué son tan importantes las <b>algas</b>? Explica qué es el fitoplancton.',
      pide: ['Qué gas producen', 'Qué es el fitoplancton y qué papel tiene', 'Otros usos'],
      empieza: 'Las algas son importantes porque',
      ideas: [
        { t: 'Producen oxígeno (O₂) con la fotosíntesis.', pista: '¿Qué gas producen?', re: ['(oxigeno|o2)'] },
        { t: 'Algunas forman el fitoplancton, que es la base de la cadena trófica.', pista: 'El fitoplancton está en la base de algo… ¿de qué?', re: ['fitoplancton', '(cadena|base)'] },
        { t: 'Son el hábitat de peces y otros seres vivos marinos.', pista: '¿Quién vive entre las algas?', re: ['(habitat|refugio|pec)'] },
        { t: 'Las usamos para alimentarnos, para hacer pienso y fertilizantes, y de ellas se saca el agar-agar.', pista: '¿Para qué las usamos las personas?', re: ['(comida|aliment|comer|pienso|fertiliz|agar|sushi|nori|wakame)'] }
      ],
      modelo: 'Las algas son muy importantes porque <b>producen oxígeno (O₂)</b> con la fotosíntesis y lo liberan al medio. Además, algunas forman parte del <b>fitoplancton</b>, que es la <b>base de la cadena trófica</b> de los ecosistemas. También son el <b>hábitat de peces</b> y otros seres marinos. Y las personas las usamos para <b>alimentarnos</b>, para hacer pienso y fertilizantes, y de ellas se extrae el <b>agar-agar</b>.'
    },
    {
      id: 'liquen', b: 'b5', tipo: 'explica', w: 2,
      q: '¿Qué es un <b>liquen</b>? ¿Por qué es importante?',
      pide: ['Qué dos seres lo forman', 'Qué relación tienen', 'Para qué nos sirve'],
      empieza: 'Un liquen es',
      ideas: [
        { t: 'Es una simbiosis.', pista: '¿Cómo se llama la relación en la que los dos salen ganando?', re: ['simbio'] },
        { t: 'Está formado por un hongo y un alga.', pista: '¿Qué dos seres vivos forman un liquen?', re: ['hongo', 'alga'] },
        { t: 'Los dos se benefician.', pista: '¿Quién sale ganando en esa relación?', re: ['(benefic|ayuda|ganan)'] },
        { t: 'Los líquenes son indicadores de la contaminación.', pista: '¿De qué nos avisan los líquenes?', re: ['contamin'] }
      ],
      modelo: 'Un <b>liquen</b> es una <b>simbiosis</b> entre un <b>hongo y un alga</b>: viven juntos y <b>los dos se benefician</b>. Está incluido en el reino Fungi. Es importante porque los líquenes son <b>indicadores de la contaminación</b>.'
    },
    {
      id: 'alga-color', b: 'b4', tipo: 'clasifica', w: 2,
      q: 'Explica los tipos de <b>algas</b> según su color y a qué profundidad vive cada uno.',
      pide: ['De qué depende el color', 'Los 3 tipos', 'La profundidad de cada tipo'],
      empieza: 'Las algas se clasifican por su pigmento',
      ideas: [
        { t: 'El color depende del pigmento fotosintético mayoritario.', pista: '¿Qué les da el color?', re: ['pigment'] },
        { t: 'Algas verdes (clorofitas): viven más cerca de la superficie.', pista: '¿Dónde viven las verdes?', re: ['verde', 'superfic'] },
        { t: 'Algas pardas (feofitas): viven a profundidad media.', pista: '¿Y las pardas?', re: ['pard', '(medi|interm)'] },
        { t: 'Algas rojas (rodofitas): viven a más profundidad.', pista: '¿Y las rojas?', re: ['roj', '(profund|fondo|abajo)'] }
      ],
      modelo: 'Las algas se clasifican por su <b>pigmento fotosintético mayoritario</b>, que les da su color. Las <b>algas verdes</b> (clorofitas) tienen mucha clorofila y viven <b>más cerca de la superficie</b>. Las <b>algas pardas</b> (feofitas) viven a <b>profundidad media</b>. Y las <b>algas rojas</b> (rodofitas) viven a <b>más profundidad</b>.'
    },
    {
      id: 'proto-malos', b: 'b3', tipo: 'razona', w: 2,
      q: '¿Todos los <b>protozoos</b> son perjudiciales? Razona tu respuesta con ejemplos.',
      pide: ['Sí o no', 'Ejemplos de protozoos beneficiosos', 'Ejemplos de perjudiciales con su enfermedad'],
      empieza: 'No, no todos los protozoos son perjudiciales, porque',
      ideas: [
        { t: 'No: hay protozoos beneficiosos y otros perjudiciales.', pista: 'Empieza contestando: ¿sí o no?', re: ['(^|[^a-z])no([^a-z]|$)'] },
        { t: 'Los saprófitos depuran las aguas residuales y ayudan a fertilizar los suelos.', pista: '¿Qué hacen los protozoos saprófitos?', re: ['(depur|aguas|fertiliz|suelo|saprof)'] },
        { t: 'Otros forman parte del zooplancton, en la cadena alimentaria.', pista: '¿De qué «plancton» forman parte?', re: ['(zooplancton|cadena)'] },
        { t: 'Otros producen enfermedades: Plasmodium → malaria (por la picadura del mosquito Anopheles); Toxoplasma → toxoplasmosis; ameba → amebiosis.', pista: 'Nombra un protozoo perjudicial y su enfermedad.', re: ['(malaria|paludismo|toxoplasmosis|amebiosis|plasmod|toxopl|ameba)'] }
      ],
      modelo: 'No, no todos los protozoos son perjudiciales. Hay protozoos <b>beneficiosos</b>: los saprófitos <b>depuran las aguas residuales</b> y ayudan a fertilizar los suelos, y otros forman parte del <b>zooplancton</b>, que es parte de la cadena alimentaria de los ecosistemas acuáticos. Pero otros son <b>perjudiciales</b> porque producen enfermedades: el <b>Plasmodium</b> produce la <b>malaria</b> (se transmite por la picadura del mosquito Anopheles), el <b>Toxoplasma</b> produce la toxoplasmosis y la ameba «comecerebros», la amebiosis.'
    },
    {
      id: 'hongo-planta', b: 'b5', tipo: 'porque', w: 2,
      q: '¿Por qué los <b>hongos</b> no son plantas, aunque una seta lo parezca?',
      pide: ['Qué les falta a sus células', 'Qué no pueden hacer', 'Cómo se alimentan entonces'],
      empieza: 'Los hongos no son plantas porque',
      ideas: [
        { t: 'No tienen cloroplastos ni clorofila.', pista: '¿Qué tienen las células de las plantas que los hongos no tienen?', re: ['(cloroplast|clorofila)'] },
        { t: 'No pueden hacer la fotosíntesis.', pista: '¿Qué proceso no pueden hacer?', re: ['fotosint'] },
        { t: 'Son heterótrofos: se alimentan de otros seres vivos o de materia orgánica.', pista: 'Entonces, ¿cómo se alimentan?', re: ['(heterotrof|otros seres|descompon|saprof|parasit)'] }
      ],
      modelo: 'Los hongos no son plantas porque <b>no tienen cloroplastos ni clorofila</b>, así que <b>no pueden hacer la fotosíntesis</b>. Por eso su nutrición es <b>heterótrofa</b>: se alimentan de otros seres vivos o de materia orgánica (pueden ser saprófitos, simbióticos o parásitos).'
    },
    {
      id: 'hongo-tipos', b: 'b5', tipo: 'clasifica', w: 2,
      q: 'Explica los tipos de <b>hongos</b> según su número de células. Pon ejemplos.',
      pide: ['Los 2 tipos', 'Qué hongos hay en cada tipo', 'Ejemplos'],
      empieza: 'Según su número de células, los hongos pueden ser',
      ideas: [
        { t: 'Unicelulares: las levaduras.', pista: '¿Qué hongos tienen una sola célula?', re: ['unicel', 'levadur'] },
        { t: 'Pluricelulares: los mohos y las setas.', pista: '¿Qué hongos tienen muchas células?', re: ['pluricel', '(moho|seta)'] },
        { t: 'Los pluricelulares tienen hifas, que forman el micelio.', pista: '¿Cómo se llaman los filamentos de los hongos pluricelulares?', re: ['(hifa|micelio)'] },
        { t: 'Ejemplos: los mohos crecen en el pan o la fruta; setas como el champiñón o el níscalo.', pista: '¿Dónde crecen los mohos? ¿Conoces alguna seta?', re: ['(pan|fruta|champi|niscalo|cardo)'] }
      ],
      modelo: 'Según su número de células, los hongos pueden ser <b>unicelulares</b>, como las <b>levaduras</b>, o <b>pluricelulares</b>, como los <b>mohos</b> y las <b>setas</b>. Los pluricelulares tienen <b>hifas</b>, que forman el <b>micelio</b>. Los mohos crecen en alimentos como la <b>fruta o el pan</b>, y entre los hongos que forman setas están el <b>champiñón</b>, la seta de cardo o el <b>níscalo</b>.'
    },
    {
      id: 'bact-buenas', b: 'b2', tipo: 'ejemplos', w: 2,
      q: '¿Las <b>bacterias</b> son buenas o malas? Pon ejemplos de bacterias beneficiosas y perjudiciales.',
      pide: ['Ejemplos de lo que hacen las beneficiosas (al menos 3)', 'Ejemplos de lo que hacen las perjudiciales'],
      empieza: 'Hay bacterias beneficiosas y perjudiciales. Las beneficiosas',
      ideas: [
        { t: 'Ayudan a fabricar alimentos (queso, yogur, vinagre) y medicamentos (insulina).', pista: '¿Qué alimentos o medicinas se hacen con bacterias?', re: ['(yogur|queso|vinagre|insulina|medicament)'] },
        { t: 'Las descomponedoras fertilizan los suelos y ayudan a depurar aguas residuales.', pista: '¿Qué hacen las descomponedoras por el suelo o el agua?', re: ['(fertiliz|suelo|depur|aguas|residu|descompon)'] },
        { t: 'La flora intestinal fortalece el sistema inmune y ayuda a absorber nutrientes.', pista: '¿Qué hacen por ti las bacterias de tu intestino?', re: ['(flora|intestin|inmun|simbio)'] },
        { t: 'Las perjudiciales contaminan alimentos y producen intoxicaciones y enfermedades, como la salmonelosis o la tuberculosis.', pista: 'Ahora las malas: ¿qué enfermedades producen?', re: ['(salmonel|tubercul|enferm|intoxic|contamin)'] }
      ],
      modelo: 'Hay bacterias buenas y malas. Las <b>beneficiosas</b> participan en la fabricación de alimentos como el <b>queso, el yogur o el vinagre</b> y de medicamentos como la <b>insulina</b>. Las descomponedoras ayudan a <b>fertilizar los suelos</b> y a depurar las aguas residuales. Y la <b>flora intestinal</b> fortalece el sistema inmune y nos ayuda a absorber nutrientes. En cambio, las <b>perjudiciales</b> contaminan los alimentos y producen intoxicaciones y enfermedades, como la <b>salmonelosis</b> o la <b>tuberculosis</b>.'
    },
    {
      id: 'reinos', b: 'b1', tipo: 'clasifica', w: 1,
      q: '¿En qué <b>reinos</b> se clasifican los microorganismos? Di qué seres hay en cada uno.',
      pide: ['Los 3 reinos', 'Qué seres hay en cada uno', 'Qué pasa con los virus'],
      empieza: 'Los microorganismos se clasifican en tres reinos:',
      ideas: [
        { t: 'Monera: las bacterias (y las arqueas).', pista: '¿En qué reino están las bacterias?', re: ['monera', 'bacteri'] },
        { t: 'Protoctista: los protozoos y las algas.', pista: '¿Qué reino tiene dos grupos? ¿Cuáles?', re: ['protoctist', '(protozo|alga)'] },
        { t: 'Fungi: los hongos (levaduras, mohos, setas y líquenes).', pista: '¿En qué reino están los hongos?', re: ['fungi', '(hongo|levadura|moho|seta|liquen)'] },
        { t: 'Los virus van aparte porque no son seres vivos.', pista: '¿Y los virus? ¿En qué reino están?', re: ['virus'] }
      ],
      modelo: 'Los microorganismos se clasifican en tres reinos. En el reino <b>Monera</b> están las bacterias y las arqueas. En el reino <b>Protoctista</b>, los protozoos y las algas. Y en el reino <b>Fungi</b>, los hongos: levaduras, mohos, setas y líquenes. Además están los <b>virus</b>, que van aparte porque no son seres vivos.'
    },
    {
      id: 'virus', b: 'b1', tipo: 'porque', w: 1,
      q: '¿Por qué los <b>virus</b> no son seres vivos?',
      pide: ['La razón', 'Qué consecuencia tiene para clasificarlos'],
      empieza: 'Los virus no son seres vivos porque',
      ideas: [
        { t: 'Porque no están formados por células.', pista: '¿De qué están hechos todos los seres vivos?', re: ['celul'] },
        { t: 'Por eso no pertenecen a ningún reino de seres vivos: van aparte.', pista: '¿En qué reino están los virus?', re: ['(reino|aparte|fuera)'] }
      ],
      modelo: 'Los virus no son seres vivos porque <b>no están formados por células</b>, y si no tiene células, no está vivo. Por eso <b>no pertenecen a ningún reino</b> de seres vivos: van aparte.'
    }
  ]
};
