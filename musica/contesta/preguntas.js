/* Música 1.º ESO (sección bilingüe) · Tema «Sound» · «Contesta como en el examen» (preguntas de desarrollo en inglés).
   Encargo del 8-12-2026 (extender a todas las materias el modo de Lengua). Mismo motor que Biología, Lengua e Historia.
   Las preguntas van en inglés, como en clase y en el examen, con la traducción al español debajo. La corrección con IA
   acepta las ideas aunque las escriba en español, pero le recuerda que en el examen tiene que contestar en inglés.
   Todo sale de musica/sonido (cuaderno de Laura; se respetan los datos de la profesora, p. ej., agua: 1400 m/s).
   Pesan más (w) lo que más falla según el panel: el camino del sonido por el oído, la velocidad en cada medio,
   las equivalencias entre figuras y las cualidades del sonido. */
const ES = t => `<small style="display:block;margin-top:6px;font-family:Nunito,sans-serif;font-size:14px;font-weight:700;color:#6b7280">🇪🇸 ${t}</small>`;
window.CONTESTA = {
  app: 'mus-des', key: 'laura-mus-des-v1', idioma: 'en',
  materia: 'Música (sección bilingüe, en inglés)', curso: '1.º ESO', tema: 'Sound',
  color: '#7a52c7', dark: '#5b3a9e', soft: '#efe8fb',
  volver: { href: '../../#musica', txt: '← Música' },
  examen: null,
  mascota: { nombre: 'Corchi', svg: mood => CORCHI(mood) },
  bloques: { b1: 'Sound, noise and silence', b2: 'Frequency and speed', b3: 'The way we hear', b4: 'The 4 properties', b5: 'Note values and bars', b6: 'Ear training' },
  repasar: () => '../sonido/',
  dudas: q => '../dudas/?q=' + encodeURIComponent('No entiendo bien esta pregunta: «' + q.q.replace(/<small[\s\S]*<\/small>/, '').replace(/<[^>]+>/g, '') + '». ¿Me la explicas?'),
  ejemplo: 'Sound is produced when',
  preguntas: [
    {
      id: 'hear', b: 'b3', tipo: 'proceso', w: 3,
      q: 'Explain <b>the way we hear</b>: follow the sound from the air to the brain.' + ES('Explica cómo oímos: sigue el sonido desde el aire hasta el cerebro.'),
      pide: ['Outer ear (oído externo)', 'Middle ear (oído medio)', 'Inner ear (oído interno)', 'The brain (el cerebro)'],
      empieza: 'First, sound waves enter through',
      ideas: [
        { t: 'Outer ear: sound waves enter through the pinna and move through the ear canal.', pista: 'Where does the sound go in first? (¿Por dónde entra?)', re: ['(pinna|outer ear|ear canal|oreja|conducto)'] },
        { t: 'Middle ear: the waves strike the eardrum and make it vibrate; the vibrations go through the hammer, anvil and stirrup.', pista: 'What vibrates in the middle ear? Name the three little bones. (¿Qué vibra? ¿Cuáles son los tres huesecillos?)', re: ['(eardrum|timpano)', '(hammer|anvil|stirrup|martillo|yunque|estribo)'] },
        { t: 'Inner ear: the vibrations reach the cochlea, which converts them into electrical impulses.', pista: 'What does the cochlea do with the vibrations? (¿Qué hace la cóclea?)', re: ['(cochlea|coclea|caracol)', '(electric|impuls)'] },
        { t: 'The brain receives the impulses and interprets them as sound.', pista: 'Where do the impulses go at the end? (¿Adónde van al final?)', re: ['(brain|cerebro)'] }
      ],
      modelo: 'First, sound waves enter through the <b>outer ear</b>: the <b>pinna</b> and the <b>ear canal</b>. Then, in the <b>middle ear</b>, they strike the <b>eardrum</b> and make it vibrate, and the vibrations go through the <b>hammer</b>, the <b>anvil</b> and the <b>stirrup</b>. Next, in the <b>inner ear</b>, the vibrations reach the <b>cochlea</b>, which converts them into <b>electrical impulses</b>. Finally, the <b>brain</b> receives the impulses and interprets them as sound.'
    },
    {
      id: 'properties', b: 'b4', tipo: 'clasifica', w: 3,
      q: 'What are the <b>four properties of sound</b>? Explain each one.' + ES('¿Cuáles son las cuatro cualidades del sonido? Explica cada una.'),
      pide: ['Pitch', 'Duration', 'Intensity', 'Timbre'],
      empieza: 'There are four basic properties of sound:',
      ideas: [
        { t: 'Pitch: the difference between a high and a low sound; it depends on the frequency.', pista: 'Which property tells high from low, and what determines it? (¿Agudo o grave?)', re: ['(pitch|altura)', '(high|low|frequen|agud|grave)'] },
        { t: 'Duration: the difference between a short and a long sound; in music it is written with note values.', pista: 'Which property tells short from long? (¿Corto o largo?)', re: ['(duration|duracion)', '(short|long|note value|corto|largo|figura)'] },
        { t: 'Intensity: how loud or soft a sound is; it depends on the amplitude of the wave and is measured in decibels.', pista: 'Which property tells loud from soft? What is it measured in? (¿Fuerte o suave?)', re: ['(intensit)', '(loud|soft|amplitud|decibel|fuerte|suave)'] },
        { t: 'Timbre (tone colour): it tells us what source produced the sound.', pista: 'Which property tells you which instrument is playing? (¿Qué instrumento suena?)', re: ['timbre', '(source|instrument|tone colou?r|voice|fuente)'] }
      ],
      modelo: 'There are four basic properties of sound. <b>Pitch</b> tells us the difference between a <b>high</b> and a <b>low</b> sound, and it depends on the <b>frequency</b>. <b>Duration</b> tells us the difference between a <b>short</b> and a <b>long</b> sound; in music it is written with <b>note values</b>. <b>Intensity</b> is how <b>loud</b> or <b>soft</b> a sound is; it depends on the <b>amplitude</b> of the wave and is measured in <b>decibels</b>. Finally, <b>timbre</b>, or tone colour, tells us what <b>source</b> produced the sound.'
    },
    {
      id: 'speed', b: 'b2', tipo: 'explica', w: 3,
      q: 'Does sound travel at the same <b>speed</b> everywhere? Give the speed in each medium.' + ES('¿El sonido viaja siempre a la misma velocidad? Di la velocidad en cada medio.'),
      pide: ['What the speed depends on', 'Air, water and steel', 'What happens in a vacuum (space)'],
      empieza: 'No. The speed of sound depends on',
      ideas: [
        { t: 'No: the speed of sound depends on the physical medium.', pista: 'What does the speed depend on? (¿De qué depende?)', re: ['(medium|medio|material)'] },
        { t: 'Air: 340 m/s.', pista: 'How fast does sound travel in the air? (¿En el aire?)', re: ['340'] },
        { t: 'Water: 1400 m/s.', pista: 'And in water? (¿En el agua?)', re: ['1\\.?400'] },
        { t: 'Steel: 5000 m/s.', pista: 'And in steel? (¿En el acero?)', re: ['5\\.?000'] },
        { t: 'Vacuum (space): 0, there is no sound because there is nothing to vibrate.', pista: 'What happens in space? (¿Y en el espacio?)', re: ['(vacuum|space|vacio|espacio)', '(0|zero|cero|no sound|nothing)'] }
      ],
      modelo: 'No. The speed of sound depends on the <b>physical medium</b>. In the <b>air</b> it travels at <b>340 m/s</b>, in <b>water</b> at <b>1400 m/s</b> and in <b>steel</b> at <b>5000 m/s</b>. In a <b>vacuum</b>, like space, the speed is <b>0</b>: there is no sound because there is nothing to vibrate.'
    },
    {
      id: 'notes', b: 'b5', tipo: 'clasifica', w: 3,
      q: 'Explain the <b>note values</b>: how many beats does each one last, and what are their equivalences?' + ES('Explica las figuras: cuántos pulsos dura cada una y sus equivalencias.'),
      pide: ['Whole note', 'Half note', 'Quarter note', 'Eighth note', 'The note tree (equivalences)'],
      empieza: 'A whole note lasts',
      ideas: [
        { t: 'Whole note (redonda): 4 beats.', pista: 'How long is a whole note? (¿La redonda?)', re: ['(whole|redonda)', '(4|four|cuatro)'] },
        { t: 'Half note (blanca): 2 beats.', pista: 'And a half note? (¿La blanca?)', re: ['(half|blanca)', '(2|two|dos)'] },
        { t: 'Quarter note (negra): 1 beat.', pista: 'And a quarter note? (¿La negra?)', re: ['(quarter|negra)', '(1|one|uno|un )'] },
        { t: 'Eighth note (corchea): half a beat.', pista: 'And an eighth note? (¿La corchea?)', re: ['(eighth|corchea)', '(half|1/2|0[.,]5|medio)'] },
        { t: 'Note tree: 1 whole note = 2 half notes = 4 quarter notes = 8 eighth notes.', pista: 'How many half notes, quarter notes and eighth notes fit in a whole note? (¿Cuántas caben en una redonda?)', re: ['(2|two)', '(4|four)', '(8|eight)'] }
      ],
      modelo: 'A <b>whole note</b> lasts <b>4 beats</b>, a <b>half note</b> lasts <b>2 beats</b>, a <b>quarter note</b> lasts <b>1 beat</b> and an <b>eighth note</b> lasts <b>half a beat</b>. So, in the note tree, <b>1 whole note = 2 half notes = 4 quarter notes = 8 eighth notes</b>.'
    },
    {
      id: 'sound', b: 'b1', tipo: 'explica', w: 2,
      q: 'What is <b>sound</b>? What is the difference between <b>sound</b>, <b>noise</b> and <b>silence</b>?' + ES('¿Qué es el sonido? ¿Qué diferencia hay entre sonido, ruido y silencio?'),
      pide: ['How sound is produced and how it travels', 'Noise', 'Silence'],
      empieza: 'Sound is produced when',
      ideas: [
        { t: 'Sound is produced when an object vibrates, and it travels through physical media in sound waves.', pista: 'What has to happen to an object to make sound? How does it travel? (¿Qué tiene que hacer un objeto? ¿Cómo viaja?)', re: ['(vibrat|vibra)', '(wave|onda)'] },
        { t: 'A musical sound has a regular wave; noise is a disagreeable sound with an irregular wave.', pista: 'How is the wave of a noise? (¿Cómo es la onda de un ruido?)', re: ['(noise|ruido)', '(irregular|disagreeable|desagradable)'] },
        { t: 'Silence is the absence of sound: nothing vibrates, so there are no sound waves.', pista: 'What is silence? (¿Qué es el silencio?)', re: ['(silence|silencio)', '(absence|nothing|no sound|no wave|ausencia|nada)'] }
      ],
      modelo: 'Sound is produced when an object <b>vibrates</b>, and it travels through physical media in <b>sound waves</b>. A musical sound has a <b>regular wave</b>, but <b>noise</b> is a <b>disagreeable</b> sound with an <b>irregular wave</b>. <b>Silence</b> is the <b>absence of sound</b>: nothing vibrates, so there are no sound waves.'
    },
    {
      id: 'frequency', b: 'b2', tipo: 'explica', w: 2,
      q: 'What is <b>frequency</b>? What can humans hear, and what are infrasound and ultrasound?' + ES('¿Qué es la frecuencia? ¿Qué oímos los humanos? ¿Qué son los infrasonidos y los ultrasonidos?'),
      pide: ['Definition and unit', 'What humans hear', 'Infrasound and ultrasound'],
      empieza: 'Frequency is',
      ideas: [
        { t: 'Frequency is the number of vibrations per second; it is measured in hertz (Hz).', pista: 'What does frequency count, and what unit do we use? (¿Qué cuenta y en qué se mide?)', re: ['(vibration|vibracion)', '(hertz|hz)'] },
        { t: 'Humans hear from 20 to 20,000 Hz.', pista: 'What frequencies can humans hear? (¿Qué oímos?)', re: ['20', '20\\.?,?000'] },
        { t: 'Below 20 Hz is infrasound; above 20,000 Hz is ultrasound.', pista: 'What do we call the sounds we cannot hear? (¿Cómo se llaman los que no oímos?)', re: ['infrasound|infrasonido', 'ultrasound|ultrasonido'] }
      ],
      modelo: '<b>Frequency</b> is the number of <b>vibrations per second</b>, and it is measured in <b>hertz (Hz)</b>. Low frequencies make low sounds and high frequencies make high sounds. Humans hear from <b>20 to 20,000 Hz</b>: below 20 Hz is <b>infrasound</b> and above 20,000 Hz is <b>ultrasound</b>.'
    },
    {
      id: 'doppler', b: 'b2', tipo: 'explica', w: 1,
      q: 'What is the <b>Doppler effect</b>? Give an example.' + ES('¿Qué es el efecto Doppler? Pon un ejemplo.'),
      pide: ['Definition', 'An example'],
      empieza: 'The Doppler effect is',
      ideas: [
        { t: 'It is the change in frequency of a wave for an observer moving relative to its source.', pista: 'What changes when the source moves? (¿Qué cambia?)', re: ['(frequen|pitch|frecuencia)', '(chang|moving|move|cambi)'] },
        { t: 'Example: a siren sounds higher when it approaches and lower when it goes away.', pista: 'Think of an ambulance passing by. (Piensa en una ambulancia que pasa)', re: ['(siren|ambulance|sirena|ambulancia|car|coche|train|tren)'] }
      ],
      modelo: 'The <b>Doppler effect</b> is the <b>change in frequency</b> of a wave for an observer moving relative to its source. For example, a <b>siren</b> sounds higher when it <b>approaches</b>, and lower when it <b>passes and goes away</b>.'
    },
    {
      id: 'bars', b: 'b5', tipo: 'compara', w: 2,
      q: 'What is the difference between a bar in <b>4/4</b> and a bar in <b>3/4</b>? How do you complete a bar?' + ES('¿Qué diferencia hay entre un compás de 4/4 y uno de 3/4? ¿Cómo se completa un compás?'),
      pide: ['4/4', '3/4', 'How to complete a bar'],
      empieza: 'In four four, each bar has',
      ideas: [
        { t: 'In 4/4 each bar has 4 beats.', pista: 'How many beats in each bar of 4/4? (¿Cuántos pulsos?)', re: ['4/4|four four|cuatro por cuatro', '(4|four|cuatro) (beat|pulso|tiempo)'] },
        { t: 'In 3/4 each bar has 3 beats.', pista: 'And in 3/4? (¿Y en 3/4?)', re: ['3/4|three four|tres por cuatro', '(3|three|tres) (beat|pulso|tiempo)'] },
        { t: 'To complete a bar, you add note values until the beats are complete (for example, in 3/4: a half note and a quarter note).', pista: 'How do you know a bar is complete? Use the beats of each note. (Suma los pulsos de las figuras)', re: ['(add|complete|sum|suma|complet)'] }
      ],
      modelo: 'In <b>4/4</b> each bar has <b>4 beats</b>, and in <b>3/4</b> each bar has <b>3 beats</b>. To complete a bar, you <b>add note values</b> until the beats are complete: for example, in 3/4 a <b>half note</b> (2 beats) and a <b>quarter note</b> (1 beat).'
    },
    {
      id: 'dictation', b: 'b6', tipo: 'compara', w: 1,
      q: 'What is the difference between a <b>rhythmic dictation</b> and a <b>melodic dictation</b>? Give a tip for each.' + ES('¿Qué diferencia hay entre un dictado rítmico y uno melódico? Da un truco para cada uno.'),
      pide: ['Rhythmic dictation and a tip', 'Melodic dictation and a tip'],
      empieza: 'In a rhythmic dictation you write',
      ideas: [
        { t: 'Rhythmic dictation: you write the rhythm you hear; tip: count 1, 2, 3, 4 with the clicks.', pista: 'What do you write in a rhythmic dictation? (¿Qué escribes?)', re: ['(rhythm|ritm)'] },
        { t: 'Melodic dictation: you write the notes you hear; tip: for each note, ask if it goes up or down.', pista: 'What do you write in a melodic dictation? (¿Y en el melódico?)', re: ['(melod)', '(note|nota|up|down|sube|baja)'] }
      ],
      modelo: 'In a <b>rhythmic dictation</b> you write the <b>rhythm</b> you hear; a tip is to <b>count 1, 2, 3, 4</b> with the clicks and follow the rhythm. In a <b>melodic dictation</b> you write the <b>notes</b> you hear; a tip is to ask yourself, for each note, if it goes <b>up or down</b>.'
    }
  ]
};
