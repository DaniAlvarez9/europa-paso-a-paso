/* Matemáticas 1.º ESO · «Explica cómo se hace» (preguntas de desarrollo sobre los métodos), encargo del 8-12-2026.
   En Mates no hay teoría para memorizar, pero sí métodos que hay que saber contar paso a paso: si Laura sabe
   explicar el método, lo aplica mejor. Mismo motor que «Contesta como en el examen» (shared/contesta.js).
   Todo sale de matematicas/* (fichas y apuntes de la profesora: PA-PO-MU-SU, la columna, verde y naranja,
   «m.c.m. → coincidencias; m.c.d. → el más grande, repartir», Datos/Operación/Solución, método fiesta).
   Pesan más (w) lo que más le cuesta según el panel: divisiones de dos cifras, m.c.m./m.c.d. y combinadas. */
window.CONTESTA = {
  app: 'mat-des', key: 'laura-mat-des-v1',
  materia: 'Matemáticas', curso: '1.º ESO', tema: 'Números naturales, potencias y divisibilidad',
  color: '#e0603a', dark: '#b8461f', soft: '#fde9e0',
  volver: { href: '../../#matematicas', txt: '← Matemáticas' },
  examen: null, titulo: 'Explica <span>cómo se hace</span> 🧮',
  mascota: { nombre: 'Numi', svg: mood => NUMI(mood) },
  bloques: { nat: 'Números naturales', pot: 'Potencias y raíces', div: 'Divisibilidad', pro: 'Problemas' },
  repasar: b => ({ nat: '../naturales/', pot: '../potencias/', div: '../divisibilidad/', pro: '../divisibilidad/' })[b],
  dudas: q => '../dudas/?q=' + encodeURIComponent('No entiendo bien esta pregunta: «' + q.q.replace(/<[^>]+>/g, '') + '». ¿Me lo explicas con un ejemplo?'),
  ejemplo: 'Para resolver una operación combinada, primero',
  preguntas: [
    {
      id: 'combinadas', b: 'nat', tipo: 'proceso', w: 3,
      q: '¿En qué <b>orden</b> se hacen las operaciones de una <b>operación combinada</b>? ¿Qué pasa si hay dos del mismo nivel?',
      pide: ['Los 4 niveles, en orden', 'Qué hacer si empatan'],
      empieza: 'Para resolver una operación combinada, primero',
      ideas: [
        { t: 'Primero, los paréntesis y corchetes (empezando por los de dentro).', pista: '¿Qué se hace lo primero de todo? Piensa en PA-PO-MU-SU.', re: ['(parentesis|corchete)'] },
        { t: 'Después, las potencias y raíces.', pista: '¿Qué va después de los paréntesis?', re: ['(potencia|raiz|raices)'] },
        { t: 'Luego, las multiplicaciones y divisiones.', pista: '¿Y en tercer lugar?', re: ['(multiplica|divisi|dividir)'] },
        { t: 'Por último, las sumas y restas.', pista: '¿Qué se hace al final?', re: ['(suma|resta)'] },
        { t: 'Si hay dos del mismo nivel (por ejemplo, una multiplicación y una división), se hacen de izquierda a derecha.', pista: '¿Y si tienes una multiplicación y una división a la vez?', re: ['izquierda'] }
      ],
      modelo: 'Se sigue el orden <b>PA-PO-MU-SU</b>. Primero, los <b>paréntesis y corchetes</b>, empezando por los de dentro. Después, las <b>potencias y raíces</b>. Luego, las <b>multiplicaciones y divisiones</b>. Por último, las <b>sumas y restas</b>. Si hay dos operaciones del mismo nivel, como una multiplicación y una división, se hacen <b>de izquierda a derecha</b>.'
    },
    {
      id: 'division', b: 'nat', tipo: 'proceso', w: 3,
      q: 'Explica, paso a paso, cómo se hace una <b>división entre dos cifras</b> (por ejemplo, 7.392 : 24) y cómo se comprueba.',
      pide: ['Cuántas cifras coger al empezar', 'Los 4 pasos que se repiten', 'La prueba'],
      empieza: 'Primero cojo las cifras del dividendo que necesito:',
      ideas: [
        { t: 'Al empezar, se cogen las cifras necesarias del dividendo: si con dos no cabe el divisor, se cogen tres.', pista: '¿Cuántas cifras del dividendo coges al empezar?', re: ['(cifra|coger|cojo|cojes)'] },
        { t: 'Se mira cuántas veces cabe el divisor (con la tabla del divisor o redondeándolo y probando).', pista: '¿Qué te preguntas primero? Un truco: escribir la tabla del 24 al lado.', re: ['(cabe|cuantas veces|tabla|redonde)'] },
        { t: 'Se multiplica el divisor por la cifra del cociente y se resta para ver cuánto sobra.', pista: '¿Qué haces con la cifra que has puesto en el cociente?', re: ['multiplic', 'rest'] },
        { t: 'Se baja la siguiente cifra y se vuelve a empezar hasta que no queden cifras.', pista: '¿Qué haces después de restar?', re: ['(baja|bajo|bajar)'] },
        { t: 'Prueba: divisor · cociente + resto = dividendo (y el resto siempre menor que el divisor).', pista: '¿Cómo compruebas que está bien?', re: ['(prueba|comprob|comprueb)', '(dividendo|divisor|cociente)'] }
      ],
      modelo: 'Primero cojo las <b>cifras del dividendo</b> que necesito: en 7.392 : 24, con «7» no cabe, así que cojo <b>73</b>. Después repito 4 pasos: 1) miro <b>cuántas veces cabe</b> el divisor (me ayudo de la tabla del 24: 24, 48, 72…); 2) <b>multiplico</b> el divisor por la cifra que he puesto; 3) <b>resto</b> para ver cuánto sobra; 4) <b>bajo</b> la siguiente cifra y vuelvo a empezar. Al final hago la <b>prueba</b>: divisor · cociente + resto tiene que dar el dividendo, y el resto tiene que ser menor que el divisor.'
    },
    {
      id: 'mcm', b: 'div', tipo: 'proceso', w: 3,
      q: 'Explica cómo se calcula el <b>m.c.m.</b> de dos números. Pon un ejemplo.',
      pide: ['Qué es el m.c.m.', 'Paso 1: descomponer', 'Paso 2: qué factores coger y con qué exponente', 'Un ejemplo'],
      empieza: 'El m.c.m. es',
      ideas: [
        { t: 'El m.c.m. es el mínimo común múltiplo: el múltiplo común más pequeño de los dos números.', pista: '¿Qué significa m.c.m.?', re: ['(minimo|menor|mas pequeno)', 'multiplo'] },
        { t: 'Primero se descomponen los números en factores primos.', pista: '¿Qué haces primero con cada número?', re: ['(descompon|factores primos|primos)'] },
        { t: 'Se cogen los factores comunes y no comunes, con el exponente más alto, y se multiplican.', pista: '¿Qué factores coges y con qué exponente?', re: ['no comun', '(mayor|mas alto|grande)'] },
        { t: 'Ejemplo: 12 = 2² · 3 y 18 = 2 · 3² → m.c.m. = 2² · 3² = 36.', pista: 'Pon un ejemplo con dos números pequeños.', re: ['(=|igual)'] }
      ],
      modelo: 'El <b>m.c.m.</b> es el <b>mínimo común múltiplo</b>: el múltiplo común más pequeño. Primero <b>descompongo</b> los números en <b>factores primos</b>. Después cojo los factores <b>comunes y no comunes</b> (los verdes y los naranjas) con el <b>exponente más alto</b> y los multiplico. Por ejemplo: 12 = 2² · 3 y 18 = 2 · 3², así que m.c.m.(12, 18) = 2² · 3² = <b>36</b>.'
    },
    {
      id: 'mcd', b: 'div', tipo: 'proceso', w: 3,
      q: 'Explica cómo se calcula el <b>m.c.d.</b> de dos números. ¿Qué pasa si no tienen factores comunes?',
      pide: ['Qué es el m.c.d.', 'Paso 1: descomponer', 'Paso 2: qué factores coger y con qué exponente', 'Si no hay comunes'],
      empieza: 'El m.c.d. es',
      ideas: [
        { t: 'El m.c.d. es el máximo común divisor: el divisor común más grande de los dos números.', pista: '¿Qué significa m.c.d.?', re: ['(maximo|mayor|mas grande)', 'divisor'] },
        { t: 'Primero se descomponen los números en factores primos.', pista: '¿Qué haces primero con cada número?', re: ['(descompon|factores primos|primos)'] },
        { t: 'Se cogen solo los factores comunes, con el exponente más bajo, y se multiplican.', pista: '¿Qué factores coges y con qué exponente?', re: ['(solo|unicamente).{0,20}comun|comunes', '(menor|mas bajo|pequeno)'] },
        { t: 'Si no tienen factores comunes, el m.c.d. es 1.', pista: '¿Y si no hay ningún factor común?', re: ['(\\b1\\b|uno)'] }
      ],
      modelo: 'El <b>m.c.d.</b> es el <b>máximo común divisor</b>: el divisor común más grande. Primero <b>descompongo</b> los números en <b>factores primos</b>. Después cojo <b>solo los comunes</b> (los verdes) con el <b>exponente más bajo</b> y los multiplico. Por ejemplo: 12 = 2² · 3 y 18 = 2 · 3², así que m.c.d.(12, 18) = 2 · 3 = 6. Si no tienen factores comunes, el m.c.d. es <b>1</b>.'
    },
    {
      id: 'mcm-mcd', b: 'pro', tipo: 'compara', w: 3,
      q: 'En un problema, ¿cómo sabes si tienes que calcular el <b>m.c.m.</b> o el <b>m.c.d.</b>? Pon un ejemplo de cada uno.',
      pide: ['Cuándo el m.c.m. y un ejemplo', 'Cuándo el m.c.d. y un ejemplo', 'Qué hacer si dudas'],
      empieza: 'Uso el m.c.m. cuando',
      ideas: [
        { t: 'El m.c.m. se usa cuando hay coincidencias: cuándo vuelven a coincidir, a la vez o juntos otra vez (por ejemplo, dos autobuses que salen cada 6 y cada 8 minutos).', pista: '¿Qué palabras del problema te llevan al m.c.m.?', re: ['(coincid|a la vez|junt|otra vez|volver)'] },
        { t: 'El m.c.d. se usa cuando hay que repartir o cortar en partes iguales lo más grandes posible sin que sobre (por ejemplo, cortar cintas de 12 y 18 m en trozos iguales).', pista: '¿Qué palabras te llevan al m.c.d.?', re: ['(repart|cortar|mas grande|partes iguales|trozos)'] },
        { t: 'Si dudas, haces los dos y descartas la solución ilógica.', pista: '¿Qué te dice tu profe que hagas si no lo tienes claro?', re: ['(los dos|ambos|descart|ilogic|sentido)'] }
      ],
      modelo: 'Uso el <b>m.c.m.</b> cuando el problema habla de <b>coincidencias</b>: cuándo vuelven a <b>coincidir</b>, a la vez o juntos otra vez; por ejemplo, dos autobuses que salen cada 6 y cada 8 minutos. Uso el <b>m.c.d.</b> cuando hay que <b>repartir</b> o cortar en partes iguales, <b>lo más grandes posible</b> y sin que sobre; por ejemplo, cortar dos cintas de 12 y 18 metros en trozos iguales. Si dudo, hago <b>los dos</b> y <b>descarto la solución ilógica</b>.'
    },
    {
      id: 'factores', b: 'div', tipo: 'proceso', w: 2,
      q: 'Explica cómo se <b>descompone un número en factores primos</b> con la columna. Pon un ejemplo.',
      pide: ['Entre qué se divide', 'Dónde se escribe y hasta cuándo', 'Cómo se escribe el resultado'],
      empieza: 'Para descomponer un número, lo divido',
      ideas: [
        { t: 'Se divide entre el número primo más pequeño posible (2, 3, 5, 7…).', pista: '¿Entre qué números divides?', re: ['primo', '(pequeno|menor|2)'] },
        { t: 'El resultado se escribe debajo y se repite hasta llegar a 1.', pista: '¿Dónde escribes el resultado y cuándo paras?', re: ['(debajo|abajo|columna)', '(\\b1\\b|uno)'] },
        { t: 'Se cuentan las veces que sale cada primo y se escribe con potencias (24 = 2³ · 3).', pista: '¿Cómo escribes el resultado final?', re: ['(potencia|exponente|elevado|³|²|\\^)'] }
      ],
      modelo: 'Para descomponer un número, lo divido entre el <b>número primo más pequeño</b> posible (2, 3, 5, 7…) y escribo el resultado <b>debajo</b>, en la columna. Repito hasta llegar a <b>1</b>. Al final cuento cuántas veces sale cada primo y lo escribo con <b>potencias</b>. Por ejemplo: 24 : 2 = 12, 12 : 2 = 6, 6 : 2 = 3, 3 : 3 = 1, así que 24 = 2³ · 3.'
    },
    {
      id: 'criterios', b: 'div', tipo: 'clasifica', w: 2,
      q: 'Explica los <b>criterios de divisibilidad</b> del 2, del 3 y del 5, con un ejemplo de cada uno.',
      pide: ['Criterio del 2', 'Criterio del 3', 'Criterio del 5'],
      empieza: 'Un número es divisible entre 2 si',
      ideas: [
        { t: 'Entre 2: si acaba en 0 o en cifra par (134).', pista: '¿En qué tiene que acabar para ser divisible entre 2?', re: ['(par|0, 2, 4|cero)'] },
        { t: 'Entre 3: si la suma de sus cifras es múltiplo de 3 (75 → 7 + 5 = 12).', pista: '¿Qué tienes que sumar para saber si es divisible entre 3?', re: ['suma', 'cifra'] },
        { t: 'Entre 5: si acaba en 0 o en 5 (435).', pista: '¿En qué tiene que acabar para ser divisible entre 5?', re: ['(acab|termin)', '5'] }
      ],
      modelo: 'Un número es divisible entre <b>2</b> si acaba en <b>0 o en cifra par</b>, como 134. Es divisible entre <b>3</b> si la <b>suma de sus cifras</b> es múltiplo de 3: por ejemplo, 75, porque 7 + 5 = 12. Y es divisible entre <b>5</b> si <b>acaba en 0 o en 5</b>, como 435.'
    },
    {
      id: 'potencias', b: 'pot', tipo: 'clasifica', w: 2,
      q: 'Explica las <b>propiedades de las potencias</b> de la misma base, con un ejemplo de cada una. ¿Cuánto vale a⁰?',
      pide: ['Multiplicar potencias de la misma base', 'Dividir', 'Potencia de una potencia', 'Exponente 0 y exponente 1'],
      empieza: 'Para multiplicar potencias de la misma base',
      ideas: [
        { t: 'Multiplicar con la misma base: se deja la base y se suman los exponentes (2³ · 2² = 2⁵).', pista: '¿Qué pasa con los exponentes al multiplicar?', re: ['multiplic', 'sum'] },
        { t: 'Dividir con la misma base: se restan los exponentes (2⁵ : 2² = 2³).', pista: '¿Y al dividir?', re: ['divid', 'rest'] },
        { t: 'Potencia de una potencia: se multiplican los exponentes ((2³)² = 2⁶).', pista: '¿Y en una potencia de una potencia?', re: ['potencia de (una )?potencia', 'multiplic'] },
        { t: 'a⁰ = 1 y a¹ = a.', pista: '¿Cuánto vale cualquier número elevado a 0? ¿Y a 1?', re: ['(\\b1\\b|uno)'] }
      ],
      modelo: 'Para <b>multiplicar</b> potencias de la misma base, se deja la base y se <b>suman</b> los exponentes: 2³ · 2² = 2⁵. Para <b>dividir</b>, se <b>restan</b>: 2⁵ : 2² = 2³. En una <b>potencia de una potencia</b>, se <b>multiplican</b> los exponentes: (2³)² = 2⁶. Además, cualquier número elevado a 0 vale <b>1</b> (a⁰ = 1) y elevado a 1 vale lo mismo (a¹ = a).'
    },
    {
      id: 'primos', b: 'div', tipo: 'explica', w: 1,
      q: '¿Qué es un <b>número primo</b>? Pon ejemplos. ¿El 1 es primo?',
      pide: ['La definición', 'Ejemplos', 'Qué pasa con el 1'],
      empieza: 'Un número primo es',
      ideas: [
        { t: 'Un número primo solo tiene dos divisores: el 1 y él mismo.', pista: '¿Cuántos divisores tiene un número primo? ¿Cuáles?', re: ['(dos divisores|1 y el mismo|uno y el mismo|el mismo)'] },
        { t: 'Ejemplos: 2, 3, 5, 7, 11, 13…', pista: 'Di al menos tres números primos.', re: ['(2|3|5|7|11|13)'] },
        { t: 'El 1 no es primo (solo tiene un divisor).', pista: '¿El 1 cumple la definición?', re: ['(el 1 no|1 no es|uno no)'] }
      ],
      modelo: 'Un <b>número primo</b> solo tiene <b>dos divisores</b>: el <b>1 y él mismo</b>. Por ejemplo, el 2, el 3, el 5, el 7, el 11 o el 13. <b>El 1 no es primo</b>, porque solo tiene un divisor.'
    },
    {
      id: 'fiesta', b: 'pot', tipo: 'proceso', w: 1,
      q: 'Explica el <b>método fiesta</b> para sacar factores de una raíz. Pon un ejemplo.',
      pide: ['Qué significa el índice', 'Qué significa el exponente', 'Quién sale y quién se queda dentro'],
      empieza: 'En el método fiesta, el índice de la raíz',
      ideas: [
        { t: 'El índice de la raíz dice cuántas papeletas hay que dar para entrar en la fiesta.', pista: '¿Qué significa el numerito pequeño de la raíz?', re: ['indice', 'papelet'] },
        { t: 'El exponente de cada factor son las papeletas que tiene ese grupo de amigos.', pista: '¿Qué significa el exponente de cada factor?', re: ['exponente', '(papelet|grupo|amigo)'] },
        { t: 'Por cada grupo de papeletas igual al índice, sale un factor fuera de la raíz; las que sobran se quedan dentro (∛2⁷ = 2² · ∛2).', pista: '¿Quién sale fuera de la raíz y quién se queda dentro?', re: ['(fuera|sale)', '(dentro|sobra|queda)'] }
      ],
      modelo: 'En el <b>método fiesta</b>, el <b>índice</b> de la raíz dice cuántas <b>papeletas</b> hay que dar para entrar. El <b>exponente</b> de cada factor son las papeletas que tiene ese <b>grupo de amigos</b>. Por cada grupo de papeletas igual al índice, un amigo <b>sale fuera</b> de la raíz; las papeletas que <b>sobran se quedan dentro</b>. Por ejemplo, en ∛2⁷: con 7 papeletas y un índice de 3, salen dos (2²) y sobra una dentro: ∛2⁷ = 2² · ∛2.'
    },
    {
      id: 'problemas', b: 'pro', tipo: 'proceso', w: 2,
      q: 'Explica cómo se resuelve un <b>problema</b> de matemáticas, paso a paso.',
      pide: ['Leer', 'Datos', 'Operación', 'Solución y comprobar'],
      empieza: 'Primero leo el problema despacio',
      ideas: [
        { t: 'Primero se lee despacio para saber qué te preguntan.', pista: '¿Qué haces antes de nada?', re: ['(le[oe]|lectura|pregunt)'] },
        { t: 'Se escriben los datos: los números que te dan.', pista: '¿Qué apuntas después?', re: ['dato'] },
        { t: 'Se elige la operación (repartir → dividir; varias veces lo mismo → multiplicar…) y se hace.', pista: '¿Cómo eliges la operación?', re: ['operaci'] },
        { t: 'Se escribe la solución con una frase y se comprueba si tiene sentido.', pista: '¿Cómo terminas?', re: ['(soluci|resultado)', '(comprob|comprueb|sentido|logic)'] }
      ],
      modelo: 'Primero <b>leo</b> el problema despacio para saber <b>qué me preguntan</b>. Después escribo los <b>datos</b>, los números que me dan. Luego elijo la <b>operación</b>: si hay que repartir a partes iguales, divido; si es varias veces lo mismo, multiplico; si habla de coincidir, m.c.m.; si hay que repartir lo más grande posible, m.c.d. Por último escribo la <b>solución</b> con una frase y <b>compruebo</b> si tiene sentido.'
    }
  ]
};
