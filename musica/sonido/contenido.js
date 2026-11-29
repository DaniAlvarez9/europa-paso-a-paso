/* Música 1º ESO (sección bilingüe) · Tema: Sound.
   Fuente: cuaderno de Laura (fotos en LAURA/Música - El sonido): sound, noise and silence; frequency y speed of sound;
   efecto Doppler; the way we hear; 4 properties of sound; note values; dictados y acordes de ukelele.
   Idea pedagógica: el contenido va en inglés (como en clase y en el examen) con ayuda 🇪🇸 en cada explicación y pregunta;
   todo se escucha (Web Audio, ver ../audio.js): Laura oye y ve la onda de cada concepto. */
(function () {
const { pick, shuffle, rnd } = M;
const W = (k, o) => Aud.wave(k, o);

/* ---------- ayuda en español ---------- */
const ES = t => `<button class="esb" onclick="this.classList.toggle('on')">🇪🇸 En español</button><div class="est">${t}</div>`;
const EQ = t => `<button class="esq" onclick="event.stopPropagation();this.classList.toggle('on')" aria-label="En español">🇪🇸</button><span class="esqt">${t}</span>`;
const SAY = w => `<button class="esq" onclick="event.stopPropagation();Aud.sayEN('${w.replace(/'/g, "\\'")}')" aria-label="Escuchar">🔊</button>`;

/* ---------- banco de sonidos ---------- */
const NOTES = [
  { t: 'flute', name: 'a flute', es: 'una flauta' }, { t: 'piano', name: 'a piano', es: 'un piano' },
  { t: 'guitar', name: 'a guitar', es: 'una guitarra' }, { t: 'violin', name: 'a violin', es: 'un violín' },
  { t: 'organ', name: 'an organ', es: 'un órgano' }, { t: 'clarinet', name: 'a clarinet', es: 'un clarinete' },
  { t: 'pure', name: 'a tuning fork', es: 'un diapasón' }];
const NOISES = [
  { n: 'static', name: 'TV static', es: 'una tele sin señal' }, { n: 'rumble', name: 'an engine', es: 'un motor' },
  { n: 'crash', name: 'something falling', es: 'algo que se cae' }, { n: 'rain', name: 'rain on a window', es: 'lluvia en la ventana' },
  { n: 'wind', name: 'the wind', es: 'el viento' }, { n: 'drill', name: 'a drill', es: 'un taladro' }];
const FREQ = [196, 220, 262, 294, 330, 392, 440];

/* ---------- paso: escuchar y elegir ---------- */
M.addType('listen', (w, st, api) => {
  const order = st.keep ? st.opts.map((_, i) => i) : shuffle(st.opts.map((_, i) => i));
  w.innerHTML = `<div class="q">${st.q || ''}</div><div class="lis"><button class="play">▶️ Listen</button>${st.scope ? '<canvas class="scope"></canvas>' : ''}</div>
    <div class="choices">${order.map(i => `<button data-i="${i}" disabled>${st.opts[i]}</button>`).join('')}</div>`;
  const pb = w.querySelector('.play'); let heard = false, playing = false;
  if (st.scope) Aud.scope(w.querySelector('.scope'));
  pb.onclick = async () => {
    if (playing) return; playing = true; pb.classList.add('on'); pb.textContent = '🔊 Listening…';
    await Aud.play(st.snd); playing = false; pb.classList.remove('on'); pb.textContent = '🔁 Listen again';
    if (!heard) { heard = true; w.querySelectorAll('.choices button:not(.bad)').forEach(b => b.disabled = false) }
  };
  api.setHint(i => (st.hints || [])[i]);
  w.querySelectorAll('.choices button').forEach(b => b.onclick = () => {
    if (+b.dataset.i === st.ans) {
      w.querySelectorAll('.choices button').forEach(x => { x.disabled = true; x.classList.add(x === b ? 'ok' : 'dim') });
      if (st.reveal) w.insertAdjacentHTML('afterend', `<div class="box rev">${st.reveal}</div>`);
      api.right(st.okMsg); api.next();
    } else { b.classList.add('bad'); b.disabled = true; api.wrong(st.why ? st.why(+b.dataset.i) : '') }
  });
});

/* ---------- demos de las explicaciones ---------- */
M.addDemo('string', host => {
  host.innerHTML = `<div class="box" style="text-align:center"><svg class="str" viewBox="0 0 320 120"><rect x="6" y="40" width="16" height="40" rx="4" fill="#b08455"/><rect x="298" y="40" width="16" height="40" rx="4" fill="#b08455"/><path class="s1" d="M20 60 Q160 60 300 60" stroke="#6b4a2b" stroke-width="4" fill="none" stroke-linecap="round"/></svg>
    <button class="play">🎸 Pluck the string</button>${ES('Toca la cuerda: <b>vibra</b> (se mueve adelante y atrás muy rápido) y por eso suena.')}</div>`;
  const p = host.querySelector('.s1'), b = host.querySelector('.play');
  b.onclick = () => {
    Aud.play({ k: 'note', t: 'guitar', f: 196, d: 2.2 });
    const t0 = performance.now();
    const fr = now => { const t = (now - t0) / 1000; if (t > 2.2 || !p.isConnected) { p.setAttribute('d', 'M20 60 Q160 60 300 60'); return } const a = 30 * Math.exp(-t * 1.6) * Math.sin(t * 2 * Math.PI * 14); p.setAttribute('d', `M20 60 Q160 ${60 + a} 300 60`); requestAnimationFrame(fr) };
    requestAnimationFrame(fr);
  };
});
M.addDemo('air', host => {
  host.innerHTML = `<div class="box" style="text-align:center"><div class="air"><span class="spk">🔈</span><div class="parts">${Array(56).fill(0).map((_, i) => `<i style="--k:${i % 14}"></i>`).join('')}</div><span class="ear">👂</span></div>
    <button class="play" style="margin-top:10px">▶️ Play a sound</button>${ES('El altavoz vibra y empuja el aire. Las partículas de aire se empujan unas a otras y forman una <b>onda sonora</b> que llega hasta tu oído.')}</div>`;
  const air = host.querySelector('.air'), spk = host.querySelector('.spk'), b = host.querySelector('.play');
  b.onclick = async () => { air.classList.add('on'); spk.classList.add('on'); spk.textContent = '🔊'; await Aud.play({ k: 'note', t: 'flute', f: 330, d: 2.4 }); air.classList.remove('on'); spk.classList.remove('on'); spk.textContent = '🔈' };
});
M.addDemo('compare', host => {
  host.innerHTML = `<div class="box" style="text-align:center"><div class="cmp"><button class="play" data-k="n">🎵 Musical note</button><button class="play alt" data-k="z">💥 Noise</button></div>
    <canvas class="scope"></canvas><div class="lbl" style="font-weight:800;min-height:22px"></div>${ES('Pulsa cada botón y mira la onda en la pantalla: la nota musical dibuja una onda que <b>se repite</b> (regular); el ruido, una onda <b>sin orden</b> (irregular).')}</div>`;
  Aud.scope(host.querySelector('.scope'));
  const lbl = host.querySelector('.lbl');
  host.querySelectorAll('.play').forEach(b => b.onclick = async () => {
    const n = b.dataset.k === 'n';
    lbl.innerHTML = n ? 'Musical note → <span class="tag reg">regular wave</span>' : 'Noise → <span class="tag irr">irregular wave</span>';
    await Aud.play(n ? { k: 'note', t: pick(['flute', 'piano', 'violin', 'organ']), f: pick([220, 262, 330]), d: 2.2 } : { k: 'noise', n: pick(['static', 'rumble', 'drill', 'rain']), d: 2.2 });
  });
});
M.addDemo('silence', host => {
  host.innerHTML = `<div class="box" style="text-align:center"><button class="play">🤫 Play silence</button><canvas class="scope"></canvas><div class="lbl" style="font-weight:800;min-height:22px"></div>${ES('El silencio es la <b>ausencia de sonido</b>: nada vibra, así que no hay ondas. La línea se queda plana.')}</div>`;
  Aud.scope(host.querySelector('.scope'));
  const b = host.querySelector('.play'), lbl = host.querySelector('.lbl');
  b.onclick = async () => { b.classList.add('on'); lbl.textContent = 'Shhh… nothing vibrates: no waves.'; await Aud.play({ k: 'sil', d: 2.5 }); b.classList.remove('on'); lbl.textContent = 'A flat line = silence.' };
});

/* ---------- bloque 1: sound, noise and silence ---------- */
const OPTS1 = ['🎵 Musical sound', '💥 Noise', '🤫 Silence'];
function exListen(lvl) {
  const r = Math.random();
  let snd, ans, reveal;
  if (r < .14) { snd = { k: 'sil', d: 2 }; ans = 2; reveal = `${W('flat', { hpx: 50 })}<p style="margin:6px 0 0"><b>Silence</b>: nothing vibrates, so there is no wave. ${EQ('Silencio: nada vibra, así que no hay onda.')}</p>` }
  else if (r < .57) { const s = pick(NOTES); snd = { k: 'note', t: s.t, f: pick(FREQ), d: 1.6 }; ans = 0; reveal = `${W(s.t === 'pure' ? 'sine' : s.t === 'organ' || s.t === 'clarinet' ? 'square' : 'rich', { hpx: 60, cyc: 4 })}<p style="margin:6px 0 0">It was <b>${s.name}</b>: a musical sound. Its wave is <span class="tag reg">regular</span> (it repeats). ${EQ(`Era ${s.es}: un sonido musical. Su onda es regular (se repite).`)}</p>` }
  else { const s = pick(NOISES); snd = { k: 'noise', n: s.n, d: 1.6 }; ans = 1; reveal = `${W('noise', { hpx: 60, seed: rnd(1, 99) })}<p style="margin:6px 0 0">It was <b>${s.name}</b>: a noise. Its wave is <span class="tag irr">irregular</span>. ${EQ(`Era ${s.es}: un ruido. Su onda es irregular.`)}</p>` }
  return {
    skill: 'listen', label: 'Escuchar: ¿sonido musical, ruido o silencio?', title: `👂 Listen and decide ${EQ('Escucha y decide')}`,
    steps: [{ type: 'listen', keep: true, snd, scope: lvl < 3, ans, reveal, opts: OPTS1,
      q: `Is it a <b>musical sound</b>, a <b>noise</b> or <b>silence</b>? ${EQ('¿Es un sonido musical, un ruido o silencio?')}`,
      hints: [lvl < 3 ? 'Mira la onda mientras suena: ¿<b>se repite</b> siempre igual o es un <b>lío sin orden</b>?' : '¿Suena como una nota que se podría cantar (regular) o como un ruido desordenado (irregular)?', 'Nota que se puede cantar → <b>musical sound</b>. Sonido desordenado o desagradable → <b>noise</b>. Nada → <b>silence</b>.'],
      why: i => ans === 2 ? 'Escucha otra vez: ¿suena algo de verdad?' : i === 2 ? '¡Algo sí suena! Vuelve a escucharlo.' : ans === 0 ? 'Fíjate: tiene una <b>nota clara</b> que podrías cantar, y su onda se repite.' : 'Fíjate: no tiene una nota clara; es un sonido desordenado, como un <b>ruido</b>.' }],
    sol: reveal
  };
}
function exWave(lvl) {
  const wantNoise = Math.random() < .5, n = lvl === 1 ? 2 : 3;
  const per = shuffle(['sine', 'rich', 'square']), opts = [];
  if (wantNoise) { opts.push(W('noise', { hpx: 44, seed: rnd(1, 99) })); for (let i = 1; i < n; i++) opts.push(W(per[i - 1], { hpx: 44, cyc: rnd(2, 4) })) }
  else { opts.push(W(per[0], { hpx: 44, cyc: rnd(2, 4) })); for (let i = 1; i < n; i++) opts.push(W('noise', { hpx: 44, seed: rnd(1, 99) })) }
  return {
    skill: 'wave', label: 'Reconocer la onda de un ruido o de un sonido musical', title: `👀 Look at the waves ${EQ('Mira las ondas')}`,
    steps: [{ type: 'choice', opts, ans: 0,
      q: wantNoise ? `Which wave is a <b>noise</b>? ${EQ('¿Qué onda es un ruido?')}` : `Which wave is a <b>musical sound</b>? ${EQ('¿Qué onda es un sonido musical?')}`,
      hints: ['Un sonido musical tiene una onda <b>regular</b>: el dibujo se repite. El ruido tiene una onda <b>irregular</b>: sin orden.'],
      why: () => wantNoise ? 'Esa onda se repite (es regular): es un sonido musical. Busca la que no tiene orden.' : 'Esa onda no tiene orden (es irregular): es un ruido. Busca la que se repite.',
      okMsg: wantNoise ? 'Noise → <b>irregular</b> wave.' : 'Musical sound → <b>regular</b> wave.' }],
    sol: wantNoise ? 'The noise is the <b>irregular</b> wave (no pattern).' : 'The musical sound is the <b>regular</b> wave (it repeats).'
  };
}
const TF1 = [
  ['Music is sound.', 'La música es sonido.', 1],
  ['Sound is produced when an object vibrates.', 'El sonido se produce cuando un objeto vibra.', 1],
  ['Sound travels through physical media by sound waves.', 'El sonido viaja por medios físicos mediante ondas sonoras.', 1],
  ['Noise is commonly defined as a disagreeable auditory experience.', 'El ruido se define como una experiencia auditiva desagradable.', 1],
  ['A musical sound has a regular wave.', 'Un sonido musical tiene una onda regular.', 1],
  ['In silence there are no sound waves.', 'En el silencio no hay ondas sonoras.', 1],
  ['A noise has a regular wave.', 'Un ruido tiene una onda regular.', 0, 'A noise has an <b>irregular</b> wave.'],
  ['Sound is produced when an object stops moving.', 'El sonido se produce cuando un objeto deja de moverse.', 0, 'Sound is produced when an object <b>vibrates</b>.'],
  ['Noise is a pleasant auditory experience.', 'El ruido es una experiencia auditiva agradable.', 0, 'Noise is a <b>disagreeable</b> auditory experience.'],
  ['A musical note has an irregular wave.', 'Una nota musical tiene una onda irregular.', 0, 'A musical note has a <b>regular</b> wave.'],
  ['Sound travels by light waves.', 'El sonido viaja mediante ondas de luz.', 0, 'Sound travels by <b>sound waves</b>.']];
function exTF() {
  const [en, es, t, fix] = pick(TF1);
  return {
    skill: 'tf', label: 'True or false: sonido, ruido y silencio', title: `✅ True or false? ${EQ('¿Verdadero o falso?')}`,
    steps: [{ type: 'choice', keep: true, opts: ['✅ True', '❌ False'], ans: t ? 0 : 1, q: `«${en}» ${EQ(es)}`,
      hints: ['Recuerda: sonido = vibración; nota musical = onda regular; ruido = onda irregular y desagradable; silencio = sin ondas.'],
      why: () => t ? 'Pues sí, es verdad. Léela otra vez despacio.' : 'Hay una palabra que la hace falsa. Búscala.', okMsg: t ? '' : `Correct version: ${fix}` }],
    sol: t ? `<b>True.</b> «${en}»` : `<b>False.</b> ${fix}`
  };
}
const GAP1 = [
  ['Sound is produced when an object ___.', 'El sonido se produce cuando un objeto ___.', ['vibrates', 'sleeps', 'shines']],
  ['Sound travels through physical media by sound ___.', 'El sonido viaja por medios físicos mediante ondas ___.', ['waves', 'lights', 'colours']],
  ['Noise is commonly defined as a ___ auditory experience.', 'El ruido se define como una experiencia auditiva ___.', ['disagreeable', 'beautiful', 'silent']],
  ['Music is ___.', 'La música es ___.', ['sound', 'light', 'silence']],
  ['In a musical sound the wave is ___.', 'En un sonido musical la onda es ___.', ['regular', 'irregular', 'flat']],
  ['In a noise the wave is ___.', 'En un ruido la onda es ___.', ['irregular', 'regular', 'flat']],
  ['Silence is the ___ of sound.', 'El silencio es la ___ de sonido.', ['absence', 'speed', 'colour']]];
function exGap() {
  const [en, es, o] = pick(GAP1);
  return {
    skill: 'gap', label: 'Completar las frases del cuaderno', title: `✍️ Complete the sentence ${EQ('Completa la frase')}`,
    steps: [{ type: 'choice', opts: o, ans: 0, q: `${en.replace('___', '<span style="border-bottom:3px solid var(--blk);padding:0 22px"></span>')} ${EQ(es)}`,
      hints: ['Pulsa 🇪🇸 si no entiendes la frase. Piensa en lo que significa en español.'], okMsg: `${en.replace('___', '<b>' + o[0] + '</b>')}` }],
    sol: en.replace('___', '<b>' + o[0] + '</b>')
  };
}
const VOC1 = [['sound', 'sonido'], ['noise', 'ruido'], ['silence', 'silencio'], ['to vibrate', 'vibrar'], ['wave', 'onda'], ['disagreeable', 'desagradable'], ['physical media', 'medios físicos'], ['irregular', 'irregular'], ['auditory experience', 'experiencia auditiva'], ['to travel', 'viajar']];
function exVocab() {
  const [en, es] = pick(VOC1), toEs = Math.random() < .6;
  const others = shuffle(VOC1.filter(v => v[0] !== en)).slice(0, 2);
  return {
    skill: 'vocab', label: 'Vocabulario en inglés: sonido, ruido y silencio', title: `📒 Key words ${EQ('Palabras clave')}`,
    steps: [{ type: 'choice', opts: toEs ? [es, ...others.map(v => v[1])] : [en, ...others.map(v => v[0])], ans: 0,
      q: toEs ? `What does <b>${en}</b> mean? ${SAY(en)}` : `How do you say <b>${es}</b> in English?`, okMsg: `${en} = ${es}` }],
    sol: `<b>${en}</b> = ${es}`
  };
}
function gen1(lvl) {
  const r = Math.random();
  if (lvl === 1) return r < .4 ? exListen(1) : r < .65 ? exWave(1) : r < .9 ? exGap() : exVocab();
  if (lvl === 2) return r < .3 ? exListen(2) : r < .5 ? exWave(2) : r < .7 ? exGap() : r < .9 ? exTF() : exVocab();
  return r < .3 ? exListen(3) : r < .45 ? exWave(3) : r < .75 ? exTF() : r < .9 ? exGap() : exVocab();
}

const GLOSS1 = VOC1.map(([en, es]) => `<tr><td><button onclick="Aud.sayEN('${en}')">🔊</button>${en}</td><td>${es}</td></tr>`).join('');

window.TEMA = {
  app: 'mus-son', key: 'laura-mus-son-v1', title: 'Sound', docTitle: 'Music · Sound', lang: 'en-GB',
  htitle: 'Music · <span>Sound</span>',
  hello: '¡Hola, Laura! 🎶 Este tema es de Música <b>en inglés</b>, como en clase. Las explicaciones están en inglés, pero siempre tienes el botón <b>🇪🇸</b> por si algo no se entiende. Y lo mejor: aquí <b>todo suena</b>, ¡sube el volumen! 🔊',
  blocks: [
    { id: 's1', name: 'Sound, noise & silence', desc: 'Qué es el sonido, el ruido y el silencio', ico: '🔊', c: '--c2', gen: gen1,
      hello: 'Empezamos por lo más básico: <b>¿qué es el sonido?</b> Toca, escucha y mira las ondas. 👀👂',
      slides: [
        { t: 'Music is sound 🎵', say: 'Music is sound. Sound is produced when an object vibrates.',
          html: `<p><b>Music is sound.</b></p><p><b>Sound</b> is produced when an object <b>vibrates</b> (it moves back and forth very fast).</p>${ES('La música es sonido. El sonido se produce cuando un objeto <b>vibra</b> (se mueve adelante y atrás muy rápido).')}`,
          demo: { type: 'string' },
          check: ['What produces a sound?', ['An object that vibrates', 'An object that is still', 'A bright light'], 'Sound = vibration.', 'Look at the string: what does it do when it sounds?'] },
        { t: 'Sound travels in waves 〰️', say: 'Sound travels through physical media by sound waves.',
          html: `<p>Sound <b>travels</b> through <b>physical media</b> (air, water, solids…) by <b>sound waves</b>.</p>${ES('El sonido <b>viaja</b> a través de <b>medios físicos</b> (aire, agua, sólidos…) mediante <b>ondas sonoras</b>.')}`,
          demo: { type: 'air' },
          check: ['How does sound travel?', ['By sound waves', 'By light', 'It doesn’t travel'], 'Sound travels by sound waves.', 'Look at the air particles moving.'] },
        { t: 'Sound or noise? 👂', say: 'Noise is commonly defined as a disagreeable auditory experience. A musical sound has a regular wave. A noise has an irregular wave.',
          html: `<p><b>Noise</b> is commonly defined as a <b>disagreeable</b> auditory experience.</p><p>The physical difference:</p><ul><li>🎵 <b>Musical sound</b> → <span class="tag reg">regular</span> wave (it repeats)</li><li>💥 <b>Noise</b> → <span class="tag irr">irregular</span> wave</li></ul>${ES('El <b>ruido</b> se define como una experiencia auditiva <b>desagradable</b>. La diferencia física: el sonido musical tiene una onda <b>regular</b> (se repite) y el ruido, una onda <b>irregular</b>.')}`,
          demo: { type: 'compare' },
          check: ['A noise has…', ['an irregular wave', 'a regular wave', 'no wave'], 'Noise = irregular wave.', 'Press «Noise» and look at the screen.'] },
        { t: 'Look at the waves 👀', say: 'Look at the picture. A music note has a regular wave. A noisy sound has an irregular wave.',
          html: `<p>Like the picture in your notebook:</p><div class="w3"><div><div class="wbox">${W('rich', { hpx: 54, cyc: 2 })}</div><div class="wcap">Music note<br>sound wave</div></div><div><div class="wbox">${W('noise', { hpx: 54, seed: 11 })}</div><div class="wcap">Noisy<br>sound wave</div></div><div><div class="wbox">${W('square', { hpx: 54, cyc: 2 })}</div><div class="wcap">Music note<br>sound wave</div></div></div><p>If the drawing <b>repeats</b> → musical sound. If it has <b>no pattern</b> → noise.</p>${ES('Como el dibujo de tu cuaderno: si el dibujo <b>se repite</b>, es un sonido musical; si <b>no tiene orden</b>, es un ruido.')}`,
          check: ['Which one is irregular?', ['The noisy sound wave', 'The music note sound wave', 'Both of them'], 'The noisy wave has no pattern.', 'Which drawing has no pattern?'] },
        { t: 'Silence 🤫', say: 'Silence is the absence of sound. Nothing vibrates, so there are no sound waves.',
          html: `<p><b>Silence</b> is the <b>absence</b> of sound: nothing vibrates, so there are <b>no sound waves</b>.</p>${ES('El <b>silencio</b> es la <b>ausencia</b> de sonido: nada vibra, así que no hay ondas sonoras.')}`,
          demo: { type: 'silence' },
          check: ['In silence…', ['there are no sound waves', 'the waves are irregular', 'the waves are regular'], 'Silence = no waves.', 'Look at the flat line.'] },
        { t: 'Key words 📒', say: 'Key words. Sound. Noise. Silence. To vibrate. Wave. Disagreeable.',
          html: `<p>Tap 🔊 to hear how to say each word:</p><table class="gl">${GLOSS1}</table>` }
      ] }
  ]
};
startMates();
})();
