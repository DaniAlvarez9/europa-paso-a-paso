/* Música 1º ESO (sección bilingüe) · Tema: Sound.
   Fuente: cuaderno de Laura (fotos en LAURA/Música - El sonido): sound, noise and silence; frequency y speed of sound;
   efecto Doppler; the way we hear; 4 properties of sound; note values; dictados rítmicos y melódicos (Do, Mi, Sol);
   acordes de ukelele (C, Am, F, G).
   Idea pedagógica: el contenido va en inglés (como en clase y en el examen) con ayuda 🇪🇸 en cada explicación y pregunta;
   todo se escucha (Web Audio, ver ../audio.js): Laura oye y ve la onda de cada concepto.
   Nota: se respetan los datos tal como los dio la profesora (p. ej., agua: 1400 m/s). */
(function () {
const { pick, shuffle, rnd } = M;
const W = (k, o) => Aud.wave(k, o);

/* ---------- ayuda en español y pronunciación ---------- */
const ES = t => `<button class="esb" onclick="this.classList.toggle('on')">🇪🇸 En español</button><div class="est">${t}</div>`;
const EQ = t => `<button class="esq" onclick="event.stopPropagation();this.classList.toggle('on')" aria-label="En español">🇪🇸</button><span class="esqt">${t}</span>`;
const SAY = w => `<button class="esq" onclick="event.stopPropagation();Aud.sayEN('${w.replace(/'/g, "\\'")}')" aria-label="Escuchar">🔊</button>`;
const gloss = list => `<p>Tap 🔊 to hear how to say each word:</p><table class="gl">${list.map(([en, es]) => `<tr><td><button onclick="Aud.sayEN('${en.replace(/'/g, "\\'")}')">🔊</button>${en}</td><td>${es}</td></tr>`).join('')}</table>`;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const alive = (el, fn) => { const iv = setInterval(() => { if (!el.isConnected) { clearInterval(iv); fn() } }, 400) };

/* ---------- pasos propios ---------- */
/* escuchar y elegir (st.snd o st.play) */
M.addType('listen', (w, st, api) => {
  const order = st.keep ? st.opts.map((_, i) => i) : shuffle(st.opts.map((_, i) => i));
  w.innerHTML = `<div class="q">${st.q || ''}</div><div class="lis"><button class="play">${st.btn || '▶️ Listen'}</button>${st.scope ? '<canvas class="scope"></canvas>' : ''}${st.extra || ''}</div>
    <div class="choices ${st.cls || ''}">${order.map(i => `<button data-i="${i}" disabled>${st.opts[i]}</button>`).join('')}</div>`;
  const pb = w.querySelector('.play'); let heard = false, playing = false;
  if (st.scope) Aud.scope(w.querySelector('.scope'));
  pb.onclick = async () => {
    if (playing) return; playing = true; pb.classList.add('on'); pb.innerHTML = '<span class="eqz"><i></i><i></i><i></i><i></i></span> Listening…';
    try { await (st.play ? st.play(w) : Aud.play(st.snd)) } catch (e) { }
    playing = false; pb.classList.remove('on'); pb.textContent = '🔁 Listen again';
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
/* ordenar tocando en orden */
M.addType('order', (w, st, api) => {
  const it = st.items, order = shuffle(it.map((_, i) => i)); let k = 0;
  w.innerHTML = `<div class="q">${st.q || ''}</div><ol class="ord"></ol><div class="choices">${order.map(i => `<button data-i="${i}">${it[i]}</button>`).join('')}</div>`;
  const ol = w.querySelector('.ord');
  api.setHint(i => i === 0 ? `Empieza por <b>${it[0]}</b>.` : `Después de <b>${it[Math.max(0, k - 1)]}</b> viene <b>${it[k]}</b>.`);
  w.querySelectorAll('.choices button').forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (i === k) { b.remove(); ol.insertAdjacentHTML('beforeend', `<li>${it[i]}</li>`); k++; if (k === it.length) { api.right(st.okMsg); api.next() } else M.ui.tone(true) }
    else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 600); api.wrong(k ? `Piensa: ¿qué viene justo después de <b>${it[k - 1]}</b>?` : '¿Por dónde empieza todo?') }
  });
});

/* ---------- fábricas de ejercicios ---------- */
function tfEx(bank, skill, label, hint) {
  const [en, es, t, fix] = pick(bank);
  return {
    skill, label, title: `✅ True or false? ${EQ('¿Verdadero o falso?')}`,
    steps: [{ type: 'choice', keep: true, opts: ['✅ True', '❌ False'], ans: t ? 0 : 1, q: `«${en}» ${EQ(es)}`, hints: [hint],
      why: () => t ? 'Pues sí, es verdad. Léela otra vez despacio.' : 'Hay una palabra o un dato que la hace falsa. Búscalo.', okMsg: t ? '' : `Correct version: ${fix}` }],
    sol: t ? `<b>True.</b> «${en}»` : `<b>False.</b> ${fix}`
  };
}
function gapEx(bank, skill, label) {
  const [en, es, o] = pick(bank);
  return {
    skill, label, title: `✍️ Complete the sentence ${EQ('Completa la frase')}`,
    steps: [{ type: 'choice', opts: o, ans: 0, q: `${en.replace('___', '<span class="gapl"></span>')} ${EQ(es)}`,
      hints: ['Pulsa 🇪🇸 si no entiendes la frase y piensa qué significa en español.'], okMsg: en.replace('___', '<b>' + o[0] + '</b>') }],
    sol: en.replace('___', '<b>' + o[0] + '</b>')
  };
}
function vocabEx(bank, skill, label) {
  const [en, es] = pick(bank), toEs = Math.random() < .6, others = shuffle(bank.filter(v => v[0] !== en && v[1] !== es)).slice(0, 2);
  return {
    skill, label, title: `📒 Key words ${EQ('Palabras clave')}`,
    steps: [{ type: 'choice', opts: toEs ? [es, ...others.map(v => v[1])] : [en, ...others.map(v => v[0])], ans: 0,
      q: toEs ? `What does <b>${en}</b> mean? ${SAY(en)}` : `How do you say <b>${es}</b> in English?`, okMsg: `${en} = ${es}` }],
    sol: `<b>${en}</b> = ${es}`
  };
}
function qEx(bank, skill, label, title) {        /* preguntas de concepto: [en, es, [correcta, ...], explicación] */
  const [en, es, o, ex] = pick(bank);
  return { skill, label, title: title || `🤔 Think! ${EQ('¡Piensa!')}`,
    steps: [{ type: 'choice', opts: o, ans: 0, q: `${en} ${EQ(es)}`, hints: [ex || ''], okMsg: ex || '' }], sol: `<b>${o[0]}</b>. ${ex || ''}` };
}
const mix = (lvl, table) => { /* table: [[peso nivel1, nivel2, nivel3, fn], ...] */
  const ws = table.map(r => r[lvl - 1]), tot = ws.reduce((a, b) => a + b, 0); let x = Math.random() * tot;
  for (let i = 0; i < table.length; i++) { x -= ws[i]; if (x < 0) return table[i][3](lvl) }
  return table[0][3](lvl);
};

/* =====================================================================================
   BLOQUE 1 · Sound, noise & silence
   ===================================================================================== */
const NOTES = [
  { t: 'flute', name: 'a flute', es: 'una flauta' }, { t: 'piano', name: 'a piano', es: 'un piano' },
  { t: 'guitar', name: 'a guitar', es: 'una guitarra' }, { t: 'violin', name: 'a violin', es: 'un violín' },
  { t: 'organ', name: 'an organ', es: 'un órgano' }, { t: 'clarinet', name: 'a clarinet', es: 'un clarinete' },
  { t: 'pure', name: 'a tuning fork', es: 'un diapasón' }];
const NOISES = [
  { n: 'static', name: 'TV static', es: 'una tele sin señal' }, { n: 'rumble', name: 'an engine', es: 'un motor' },
  { n: 'crash', name: 'something falling', es: 'algo que se cae' }, { n: 'rain', name: 'rain on a window', es: 'lluvia en la ventana' },
  { n: 'wind', name: 'the wind', es: 'el viento' }, { n: 'drill', name: 'a drill', es: 'un taladro' }];
const FREQ = [262, 294, 330, 392, 440, 523];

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

const OPTS1 = ['🎵 Musical sound', '💥 Noise', '🤫 Silence'];
function exListen(lvl) {
  const r = Math.random();
  let snd, ans, reveal;
  if (r < .14) { snd = { k: 'sil', d: 2 }; ans = 2; reveal = `${W('flat', { hpx: 50 })}<p style="margin:6px 0 0"><b>Silence</b>: nothing vibrates, so there is no wave. ${EQ('Silencio: nada vibra, así que no hay onda.')}</p>` }
  else if (r < .57) { const s = pick(NOTES); snd = { k: 'note', t: s.t, f: s.t === 'pure' ? pick([392, 440, 523]) : pick(FREQ), d: 1.6 }; ans = 0; reveal = `${W(s.t === 'pure' ? 'sine' : s.t === 'organ' || s.t === 'clarinet' ? 'square' : 'rich', { hpx: 60, cyc: 4 })}<p style="margin:6px 0 0">It was <b>${s.name}</b>: a musical sound. Its wave is <span class="tag reg">regular</span> (it repeats). ${EQ(`Era ${s.es}: un sonido musical. Su onda es regular (se repite).`)}</p>` }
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
  else { opts.push(W(per[0], { hpx: 44, cyc: rnd(2, 4) })); for (let i = 1; i < n; i++) opts.push(W('noise', { hpx: 44, seed: rnd(1, 99) + i * 100 })) }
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
const GAP1 = [
  ['Sound is produced when an object ___.', 'El sonido se produce cuando un objeto ___.', ['vibrates', 'sleeps', 'shines']],
  ['Sound travels through physical media by sound ___.', 'El sonido viaja por medios físicos mediante ondas ___.', ['waves', 'lights', 'colours']],
  ['Noise is commonly defined as a ___ auditory experience.', 'El ruido se define como una experiencia auditiva ___.', ['disagreeable', 'beautiful', 'silent']],
  ['Music is ___.', 'La música es ___.', ['sound', 'light', 'silence']],
  ['In a musical sound the wave is ___.', 'En un sonido musical la onda es ___.', ['regular', 'irregular', 'flat']],
  ['In a noise the wave is ___.', 'En un ruido la onda es ___.', ['irregular', 'regular', 'flat']],
  ['Silence is the ___ of sound.', 'El silencio es la ___ de sonido.', ['absence', 'speed', 'colour']]];
const VOC1 = [['sound', 'sonido'], ['noise', 'ruido'], ['silence', 'silencio'], ['to vibrate', 'vibrar'], ['wave', 'onda'], ['disagreeable', 'desagradable'], ['physical media', 'medios físicos'], ['irregular', 'irregular'], ['auditory experience', 'experiencia auditiva'], ['to travel', 'viajar']];
const H1 = 'Recuerda: sonido = vibración; nota musical = onda regular; ruido = onda irregular y desagradable; silencio = sin ondas.';
const gen1 = lvl => mix(lvl, [
  [40, 30, 30, exListen], [25, 20, 15, exWave],
  [25, 20, 15, () => gapEx(GAP1, 'gap', 'Completar las frases: sonido, ruido y silencio')],
  [0, 20, 30, () => tfEx(TF1, 'tf', 'True or false: sonido, ruido y silencio', H1)],
  [10, 10, 10, () => vocabEx(VOC1, 'vocab', 'Vocabulario: sonido, ruido y silencio')]]);

/* =====================================================================================
   BLOQUE 2 · Waves & speed (frecuencia, velocidad del sonido y efecto Doppler)
   ===================================================================================== */
const fband = f => f < 250 ? ['low', 'grave', '#2f6fd6'] : f <= 550 ? ['medium', 'medio', '#3c9a3c'] : ['high', 'agudo', '#d9467a'];
M.addDemo('freq', host => {
  host.innerHTML = `<div class="box" style="text-align:center"><div class="fqv"><b class="hz">262 Hz</b> <span class="tag fb"></span></div><div class="fwv"></div>
    <input class="rng" type="range" min="150" max="1000" step="1" value="262" aria-label="Frequency"><div class="rlab"><span>low</span><span>high</span></div>
    <button class="play">▶️ Play</button>${ES('Mueve el control: con <b>más vibraciones por segundo</b> (más hercios) la onda se aprieta y el sonido es más <b>agudo</b>; con menos, más <b>grave</b>.')}</div>`;
  const r = host.querySelector('.rng'), b = host.querySelector('.play'); let h = null;
  const draw = () => { const f = +r.value, [en, , c] = fband(f); host.querySelector('.hz').textContent = f + ' Hz'; const t = host.querySelector('.fb'); t.textContent = en + ' frequency'; t.style.background = c + '22'; t.style.color = c; host.querySelector('.fwv').innerHTML = W('sine', { hpx: 70, cyc: f / 70, color: c }); if (h) h.freq(f) };
  r.oninput = draw; draw();
  b.onclick = () => { if (h) { h.stop(); h = null; b.textContent = '▶️ Play'; b.classList.remove('on') } else { h = Aud.hold(+r.value, 'flute', .9); b.textContent = '⏹️ Stop'; b.classList.add('on') } };
  alive(host, () => { if (h) h.stop() });
});
M.addDemo('three', host => {
  const rows = [[220, 2, 'Low frequency', 'baja frecuencia → sonido grave', '#2f6fd6'], [440, 5, 'Medium frequency', 'frecuencia media', '#3c9a3c'], [880, 11, 'High frequency', 'alta frecuencia → sonido agudo', '#d9467a']];
  host.innerHTML = `<div class="box">${rows.map(([f, c, en, es, col]) => `<div class="frow"><div class="wbox" style="flex:1">${W('sine', { hpx: 40, cyc: c, color: col })}</div><button class="play alt" data-f="${f}" style="padding:8px 12px;font-size:15px">▶️ ${en}</button></div>`).join('')}${ES('Baja frecuencia (pocas ondas) → sonido <b>grave</b>. Alta frecuencia (muchas ondas) → sonido <b>agudo</b>.')}</div>`;
  host.querySelectorAll('.play').forEach(b => b.onclick = () => Aud.play({ k: 'note', t: 'pure', f: +b.dataset.f, d: 1.2 }));
});
const MEDIA = [['air', 'aire', 340, '💨'], ['water', 'agua', 1400, '💧'], ['steel', 'acero', 5000, '🔩'], ['vacuum', 'vacío', 0, '🚀']];
M.addDemo('race', host => {
  host.innerHTML = `<div class="box"><div class="race">${MEDIA.map(([en, es, v, ic]) => `<div class="lane"><span class="ln">${ic} <b>${en}</b></span><div class="trk"><span class="run">🔊</span></div><span class="sp">${v.toLocaleString('en-GB')} m/s</span></div>`).join('')}</div>
    <div style="text-align:center"><button class="play">🏁 Start the race!</button></div><div class="lbl" style="text-align:center;font-weight:800;min-height:22px;margin-top:6px"></div>${ES('El sonido va más rápido en los sólidos (acero) que en el agua, y más rápido en el agua que en el aire. En el <b>vacío</b> no hay nada que vibre: el sonido <b>no puede viajar</b> (0 m/s).')}</div>`;
  const runs = [...host.querySelectorAll('.run')], b = host.querySelector('.play'), lbl = host.querySelector('.lbl');
  b.onclick = () => {
    b.disabled = true; lbl.textContent = ''; const t0 = performance.now(); Aud.play({ k: 'note', t: 'click', f: 1800, d: .1 });
    const fr = n => { const t = (n - t0) / 1000; MEDIA.forEach((m, i) => { const x = Math.min(1, m[2] * t / 6000); runs[i].style.left = `calc(${x * 100}% - ${x * 26}px)` }); if (t < 2.6 && host.isConnected) requestAnimationFrame(fr); else { b.disabled = false; b.textContent = '🔁 Again'; lbl.innerHTML = '🥇 steel · 🥈 water · 🥉 air · ❌ vacuum: no sound!' } };
    requestAnimationFrame(fr);
  };
});
M.addDemo('doppler', host => {
  host.innerHTML = `<div class="box" style="text-align:center"><div class="road"><span class="amb">🚑</span><span class="me">🧍</span></div><div class="lbl" style="font-weight:800;min-height:44px;margin:6px 0"></div>
    <button class="play">🚑 Here it comes!</button>${ES('Cuando la ambulancia <b>se acerca</b>, oímos la sirena más <b>aguda</b>; cuando pasa y <b>se aleja</b>, la oímos más <b>grave</b>. La sirena no cambia: cambia la frecuencia que nos llega porque se mueve respecto a nosotros. Eso es el <b>efecto Doppler</b>.')}</div>`;
  const a = host.querySelector('.amb'), lbl = host.querySelector('.lbl'), b = host.querySelector('.play');
  b.onclick = async () => {
    b.disabled = true;
    await Aud.play({ k: 'doppler', dir: 'pass', d: 4.2, onPos: x => { a.style.left = `calc(${(1 - x) * 100}% - ${(1 - x) * 40}px)`; lbl.innerHTML = x < .44 ? 'Approaching → <b style="color:#d9467a">higher pitch ⬆️</b>' : x < .56 ? 'Passing you!' : 'Moving away (receding) → <b style="color:#2f6fd6">lower pitch ⬇️</b>' } });
    b.disabled = false; b.textContent = '🔁 Again';
  };
});

function exHigher(lvl) {
  const askLow = lvl > 1 && Math.random() < .5, r = lvl === 1 ? 2 + Math.random() : lvl === 2 ? 1.4 + Math.random() * .3 : 1.15 + Math.random() * .12;
  const lo = rnd(240, 360), hi = Math.round(lo * r), firstHigh = Math.random() < .5, f1 = firstHigh ? hi : lo, f2 = firstHigh ? lo : hi;
  const t = pick(['piano', 'flute', 'violin']), ans = (askLow ? !firstHigh : firstHigh) ? 0 : 1;
  const reveal = `<div class="frow"><div class="wbox" style="flex:1">${W('sine', { hpx: 36, cyc: f1 / 60, color: fband(f1)[2] })}<div class="wcap">1️⃣ ${f1} Hz · ${f1 === hi ? 'higher' : 'lower'}</div></div><div class="wbox" style="flex:1">${W('sine', { hpx: 36, cyc: f2 / 60, color: fband(f2)[2] })}<div class="wcap">2️⃣ ${f2} Hz · ${f2 === hi ? 'higher' : 'lower'}</div></div></div><p style="margin:6px 0 0">More vibrations per second (Hz) → <b>higher</b> sound. ${EQ('Más vibraciones por segundo (Hz) → sonido más agudo.')}</p>`;
  return {
    skill: 'higher', label: 'Escuchar: ¿qué sonido es más agudo / más grave?', title: `👂 Listen to two sounds ${EQ('Escucha dos sonidos')}`,
    steps: [{ type: 'listen', keep: true, snd: { k: 'seq', t, notes: [{ f: f1, d: .9, gap: .35 }, { f: f2, d: .9 }] }, ans, reveal, opts: ['1️⃣ The first one', '2️⃣ The second one'],
      q: askLow ? `Which sound is <b>lower</b> (lower frequency)? ${EQ('¿Qué sonido es más grave (frecuencia más baja)?')}` : `Which sound is <b>higher</b> (higher frequency)? ${EQ('¿Qué sonido es más agudo (frecuencia más alta)?')}`,
      hints: ['Cántalos bajito: el <b>agudo</b> es como un pajarito 🐦; el <b>grave</b>, como un oso 🐻.'], why: () => 'Escúchalos otra vez y fíjate cuál suena más «fino» (agudo) y cuál más «gordo» (grave).' }],
    sol: reveal
  };
}
function exFreqWave(lvl) {
  const cs = shuffle([2, 5, 10]).slice(0, lvl === 1 ? 2 : 3), wantHigh = Math.random() < .5, best = wantHigh ? Math.max(...cs) : Math.min(...cs);
  const opts = [best, ...cs.filter(c => c !== best)].map(c => W('sine', { hpx: 40, cyc: c }));
  return {
    skill: 'freqwave', label: 'Reconocer ondas de baja y alta frecuencia', title: `👀 Look at the waves ${EQ('Mira las ondas')}`,
    steps: [{ type: 'choice', opts, ans: 0, q: wantHigh ? `Which wave has the <b>highest frequency</b>? ${EQ('¿Qué onda tiene la frecuencia más alta?')}` : `Which wave has the <b>lowest frequency</b>? ${EQ('¿Qué onda tiene la frecuencia más baja?')}`,
      hints: ['Cuenta las ondas: <b>muchas ondas</b> en el mismo espacio = alta frecuencia; <b>pocas</b> = baja frecuencia.'], okMsg: wantHigh ? 'Many waves → high frequency → <b>high</b> sound.' : 'Few waves → low frequency → <b>low</b> sound.' }],
    sol: wantHigh ? 'The one with <b>more waves</b>.' : 'The one with <b>fewer waves</b>.'
  };
}
const SPQ = [
  ['What is the speed of sound in <b>air</b>?', '¿Cuál es la velocidad del sonido en el aire?', ['340 m/s', '1,400 m/s', '5,000 m/s', '0 m/s'], 'Air: 340 m/s.'],
  ['What is the speed of sound in <b>water</b>?', '¿Cuál es la velocidad del sonido en el agua?', ['1,400 m/s', '340 m/s', '5,000 m/s', '0 m/s'], 'Water: 1,400 m/s.'],
  ['What is the speed of sound in <b>steel</b>?', '¿Cuál es la velocidad del sonido en el acero?', ['5,000 m/s', '340 m/s', '1,400 m/s', '0 m/s'], 'Steel: 5,000 m/s.'],
  ['What is the speed of sound in a <b>vacuum</b>?', '¿Cuál es la velocidad del sonido en el vacío?', ['0 m/s', '340 m/s', '1,400 m/s', '5,000 m/s'], 'Vacuum: 0 m/s — sound can’t travel.'],
  ['Where does sound travel <b>fastest</b>?', '¿Dónde viaja más rápido el sonido?', ['steel', 'water', 'air', 'vacuum'], 'Steel (5,000 m/s) is the fastest.'],
  ['Where does sound travel <b>slowest</b> (but it still travels)?', '¿Dónde viaja más lento el sonido (aunque viaja)?', ['air', 'water', 'steel'], 'Air (340 m/s).'],
  ['Where <b>can’t</b> sound travel?', '¿Dónde NO puede viajar el sonido?', ['in a vacuum', 'in water', 'in steel', 'in air'], 'In a vacuum there is nothing to vibrate.'],
  ['The speed of propagation of sound depends on…', 'La velocidad de propagación del sonido depende de…', ['the physical medium', 'the colour of the object', 'the time of day'], 'It depends on the physical medium.']];
function exSpeed(lvl) {
  const [en, es, o, ex] = pick(SPQ), opts = lvl === 1 ? o.slice(0, 3) : o;
  return { skill: 'speed', label: 'Velocidad del sonido en aire, agua, acero y vacío', title: `🏎️ Speed of sound ${EQ('Velocidad del sonido')}`,
    steps: [{ type: 'choice', opts, ans: 0, q: `${en} ${EQ(es)}`, hints: ['Air 340 · water 1,400 · steel 5,000 · vacuum 0 (m/s). Cuanto más «apretado» está el medio, más rápido va.'], okMsg: ex }], sol: ex };
}
function exDoppler(lvl) {
  if (lvl === 1 || Math.random() < .35) return qEx([
    ['When an ambulance <b>approaches</b>, its siren sounds…', 'Cuando una ambulancia se acerca, su sirena suena…', ['higher', 'lower', 'silent'], 'Approaching → higher pitch.'],
    ['When an ambulance <b>moves away</b>, its siren sounds…', 'Cuando una ambulancia se aleja, su sirena suena…', ['lower', 'higher', 'louder'], 'Receding → lower pitch.'],
    ['The Doppler effect is a change in the ___ of a wave.', 'El efecto Doppler es un cambio en la ___ de una onda.', ['frequency', 'colour', 'speed of light'], 'It is a change in frequency.'],
    ['The Doppler effect happens when the observer and the source are…', 'El efecto Doppler ocurre cuando el observador y la fuente están…', ['moving relative to each other', 'both still', 'under water'], 'One moves relative to the other.']], 'doppler', 'Efecto Doppler', `🚑 Doppler effect ${EQ('Efecto Doppler')}`);
  const dir = Math.random() < .5 ? 'approach' : 'recede', ans = dir === 'approach' ? 0 : 1;
  return {
    skill: 'doppler-l', label: 'Escuchar el efecto Doppler: ¿se acerca o se aleja?', title: `🚑 Listen to the siren ${EQ('Escucha la sirena')}`,
    steps: [{ type: 'listen', keep: true, snd: { k: 'doppler', dir, d: 3 }, ans, opts: ['⬅️ It’s approaching', '➡️ It’s moving away'],
      q: `Is the ambulance <b>approaching</b> or <b>moving away</b>? ${EQ('¿La ambulancia se acerca o se aleja?')}`,
      hints: ['Si se acerca, suena cada vez <b>más fuerte</b> y más <b>agudo</b>. Si se aleja, cada vez <b>más flojo</b> y más <b>grave</b>.'],
      reveal: dir === 'approach' ? 'It was <b>approaching</b>: louder and <b>higher pitch</b>. ⬆️' : 'It was <b>moving away</b>: quieter and <b>lower pitch</b>. ⬇️' }],
    sol: dir === 'approach' ? 'Approaching.' : 'Moving away.'
  };
}
const Q2 = [
  ['Frequency is the number of ___ per second.', 'La frecuencia es el número de ___ por segundo.', ['vibrations', 'metres', 'notes'], 'Vibrations per second.'],
  ['Frequency is measured in…', 'La frecuencia se mide en…', ['hertz (Hz)', 'decibels (dB)', 'metres per second (m/s)'], 'Hertz (Hz).'],
  ['A high frequency wave produces a ___ sound.', 'Una onda de alta frecuencia produce un sonido ___.', ['high', 'low', 'loud'], 'High frequency → high sound.'],
  ['A low frequency wave produces a ___ sound.', 'Una onda de baja frecuencia produce un sonido ___.', ['low', 'high', 'soft'], 'Low frequency → low sound.']];
const TF2 = [
  ['The speed of sound depends on the physical medium.', 'La velocidad del sonido depende del medio físico.', 1],
  ['Sound travels faster in steel than in air.', 'El sonido viaja más rápido en el acero que en el aire.', 1],
  ['Sound can travel through a vacuum.', 'El sonido puede viajar por el vacío.', 0, 'Speed in a vacuum = <b>0 m/s</b>: sound can’t travel.'],
  ['The speed of sound in air is 340 m/s.', 'La velocidad del sonido en el aire es 340 m/s.', 1],
  ['The speed of sound in water is 5,000 m/s.', 'La velocidad del sonido en el agua es 5.000 m/s.', 0, 'Water: <b>1,400 m/s</b>. 5,000 m/s is steel.'],
  ['A high frequency wave has more vibrations per second.', 'Una onda de alta frecuencia tiene más vibraciones por segundo.', 1],
  ['When an ambulance moves away, the siren sounds higher.', 'Cuando una ambulancia se aleja, la sirena suena más aguda.', 0, 'When it moves away, it sounds <b>lower</b>.'],
  ['The Doppler effect is a change in frequency for an observer moving relative to the source.', 'El efecto Doppler es un cambio de frecuencia para un observador que se mueve respecto a la fuente.', 1]];
const VOC2 = [['frequency', 'frecuencia'], ['high', 'agudo / alto'], ['low', 'grave / bajo'], ['speed', 'velocidad'], ['medium', 'medio'], ['vacuum', 'vacío'], ['steel', 'acero'], ['water', 'agua'], ['siren', 'sirena'], ['to approach', 'acercarse'], ['to recede', 'alejarse'], ['observer', 'observador']];
const H2 = 'Air 340 · water 1,400 · steel 5,000 · vacuum 0 m/s. Alta frecuencia = agudo. Doppler: se acerca → más agudo; se aleja → más grave.';
const gen2 = lvl => mix(lvl, [
  [30, 25, 25, exHigher], [20, 15, 10, exFreqWave], [20, 20, 20, exSpeed], [10, 15, 15, exDoppler],
  [15, 10, 5, () => qEx(Q2, 'freq', 'Frecuencia: hercios y agudo/grave', `〰️ Frequency ${EQ('Frecuencia')}`)],
  [0, 10, 20, () => tfEx(TF2, 'tf2', 'True or false: frecuencia, velocidad y Doppler', H2)],
  [5, 5, 5, () => vocabEx(VOC2, 'vocab2', 'Vocabulario: frecuencia, velocidad y Doppler')]]);

/* =====================================================================================
   BLOQUE 3 · The way we hear
   ===================================================================================== */
M.addDemo('journey', host => {
  host.innerHTML = `<div class="box" style="text-align:center">${G.ear({ zn: true, labels: false, dot: true })}<div class="cap"><div class="cen">Press the button and follow the sound!</div><div class="ces"></div></div>
    <button class="play">▶️ Follow the sound</button></div>`;
  const svg = host.querySelector('svg'), dot = svg.querySelector('.edot'), cen = host.querySelector('.cen'), ces = host.querySelector('.ces'), b = host.querySelector('.play');
  b.onclick = async () => {
    b.disabled = true; dot.style.display = '';
    for (let i = 0; i < G.PATH.length && host.isConnected; i++) {
      const a = G.PATH[Math.max(0, i - 1)].p, z = G.PATH[i].p, t0 = performance.now();
      cen.innerHTML = G.PATH[i].en; ces.textContent = '🇪🇸 ' + G.PATH[i].es;
      if (i === 0) Aud.play({ k: 'note', t: 'flute', f: 392, d: 1.4 }); if (i === 3) Aud.note(523, .5, 'pure', .6); if (i === G.PATH.length - 1) Aud.play({ k: 'seq', t: 'piano', notes: [{ f: 262, d: .15 }, { f: 330, d: .15 }, { f: 392, d: .5 }] });
      await new Promise(r => { const fr = n => { const x = Math.min(1, (n - t0) / 700); dot.setAttribute('cx', a[0] + (z[0] - a[0]) * x); dot.setAttribute('cy', a[1] + (z[1] - a[1]) * x); x < 1 ? requestAnimationFrame(fr) : r() }; requestAnimationFrame(fr) });
      await sleep(1500);
    }
    b.disabled = false; b.textContent = '🔁 Again';
  };
});
const ROUTE = ['air', 'outer ear (pinna)', 'ear canal', 'eardrum', 'hammer', 'anvil', 'stirrup', 'membrane (oval window)', 'cochlea', 'brain'];
function exEarLabel(lvl) {
  const p = pick(G.EAR), others = shuffle(G.EAR.filter(x => x.n !== p.n)).slice(0, lvl === 1 ? 2 : 3);
  return {
    skill: 'earlabel', label: 'Partes del oído en el dibujo', title: `👂 Parts of the ear ${EQ('Partes del oído')}`,
    steps: [{ type: 'info', q: G.ear({ hi: p.n, q: true, zn: lvl < 3 }) }, { type: 'choice', opts: [p.en, ...others.map(x => x.en)], ans: 0,
      q: `What is the part with the <b>?</b> ${EQ('¿Cómo se llama la parte marcada con «?»?')}`, hints: [`Está en la zona <b>${p.z}</b> (${p.z === 'A' ? 'outer ear, oído externo' : p.z === 'B' ? 'middle ear, oído medio' : 'inner ear, oído interno'}).`], okMsg: `${p.en} = ${p.es} ${SAY(p.en)}` }],
    sol: `It's the <b>${p.en}</b> (${p.es}).`
  };
}
const ZONES = [['pinna', 'A'], ['ear canal', 'A'], ['hammer', 'B'], ['anvil', 'B'], ['stirrup', 'B'], ['Eustachian tube', 'B'], ['cochlea', 'C']];
function exEarZone() {
  const [p, z] = pick(ZONES), o = [['outer ear (A)', 'A'], ['middle ear (B)', 'B'], ['inner ear (C)', 'C']], ans = o.findIndex(x => x[1] === z);
  return { skill: 'earzone', label: 'Zonas del oído: externo, medio e interno', title: `👂 Outer, middle or inner? ${EQ('¿Externo, medio o interno?')}`,
    steps: [{ type: 'choice', keep: true, opts: o.map(x => x[0]), ans, q: `Where is the <b>${p}</b>? ${EQ(`¿Dónde está el/la ${G.EAR.find(e => e.en === p).es}?`)}`, hints: ['A (outer): pinna y ear canal · B (middle): los tres huesecillos y la trompa de Eustaquio · C (inner): cochlea.'] }],
    sol: `The ${p} is in the <b>${o[ans][0]}</b>.` };
}
function exEarOrder(lvl) {
  const n = lvl === 1 ? 4 : lvl === 2 ? 5 : 6, s = rnd(0, ROUTE.length - n), items = ROUTE.slice(s, s + n);
  return { skill: 'earorder', label: 'Ordenar el camino del sonido por el oído', title: `🧭 The way we hear ${EQ('Cómo oímos')}`,
    steps: [{ type: 'order', items, q: `Tap the parts <b>in order</b>, following the sound. ${EQ('Toca las partes en orden, siguiendo el sonido.')}`, okMsg: 'Perfect journey! 🎉' }],
    sol: items.join(' → ') };
}
function exEarNext(lvl) {
  const i = rnd(0, ROUTE.length - 2), nx = ROUTE[i + 1], others = shuffle(ROUTE.filter((x, k) => k !== i + 1 && k !== i)).slice(0, lvl === 1 ? 2 : 3);
  return { skill: 'earnext', label: 'Qué parte viene después en el camino del sonido', title: `🧭 What comes next? ${EQ('¿Qué viene después?')}`,
    steps: [{ type: 'choice', opts: [nx, ...others], ans: 0, q: `After the <b>${ROUTE[i]}</b>, the sound goes to the… ${EQ(`Después de «${ROUTE[i]}», el sonido va a…`)}`, hints: ['Camino: air → pinna → ear canal → eardrum → hammer → anvil → stirrup → membrane → cochlea → brain.'] }],
    sol: `${ROUTE[i]} → <b>${nx}</b>` };
}
const Q3 = [
  ['Which part converts vibrations into <b>electrical impulses</b>?', '¿Qué parte convierte las vibraciones en impulsos eléctricos?', ['the cochlea', 'the pinna', 'the eardrum'], 'The cochlea.'],
  ['Which part <b>vibrates</b> when sound waves strike it?', '¿Qué parte vibra cuando la golpean las ondas sonoras?', ['the eardrum', 'the brain', 'the pinna'], 'The eardrum.'],
  ['What interprets the electrical impulses as sound?', '¿Qué interpreta los impulsos eléctricos como sonido?', ['the brain', 'the stirrup', 'the ear canal'], 'The brain.'],
  ['Sound waves enter through the…', 'Las ondas sonoras entran por el…', ['outer ear', 'inner ear', 'cochlea'], 'The outer ear.'],
  ['The three small bones of the middle ear are…', 'Los tres huesecillos del oído medio son…', ['hammer, anvil and stirrup', 'pinna, canal and drum', 'cochlea, nerve and brain'], 'Hammer, anvil and stirrup.'],
  ['The brain represents the image of…', 'El cerebro representa la imagen de…', ['the object that produced the sound', 'the colour of the wave', 'the ear'], 'The object that produced the sound.']];
const TF3 = [
  ['Sound waves enter through the outer ear from the air.', 'Las ondas sonoras entran por el oído externo desde el aire.', 1],
  ['The eardrum vibrates when sound waves strike it.', 'El tímpano vibra cuando lo golpean las ondas sonoras.', 1],
  ['The hammer, anvil and stirrup are in the inner ear.', 'El martillo, el yunque y el estribo están en el oído interno.', 0, 'They are in the <b>middle ear</b>.'],
  ['The cochlea converts vibrations into electrical impulses.', 'La cóclea convierte las vibraciones en impulsos eléctricos.', 1],
  ['The pinna sends electrical impulses to the brain.', 'La oreja envía impulsos eléctricos al cerebro.', 0, 'The <b>cochlea</b> converts vibrations into impulses that go to the brain.'],
  ['The brain interprets the electrical impulses as sound.', 'El cerebro interpreta los impulsos eléctricos como sonido.', 1],
  ['The ear canal is in the middle ear.', 'El conducto auditivo está en el oído medio.', 0, 'The ear canal is in the <b>outer ear</b>.']];
const VOC3 = [['ear', 'oído / oreja'], ['pinna', 'pabellón auditivo'], ['ear canal', 'conducto auditivo'], ['eardrum', 'tímpano'], ['hammer', 'martillo'], ['anvil', 'yunque'], ['stirrup', 'estribo'], ['cochlea', 'cóclea / caracol'], ['brain', 'cerebro'], ['electrical impulse', 'impulso eléctrico'], ['Eustachian tube', 'trompa de Eustaquio'], ['to strike', 'golpear']];
const gen3 = lvl => mix(lvl, [
  [30, 25, 20, exEarLabel], [15, 15, 15, exEarZone], [20, 20, 20, exEarOrder], [10, 10, 10, exEarNext],
  [15, 15, 10, () => qEx(Q3, 'earfn', 'Qué hace cada parte del oído', `🧠 How we hear ${EQ('Cómo oímos')}`)],
  [0, 10, 20, () => tfEx(TF3, 'tf3', 'True or false: cómo oímos', 'Camino: air → outer ear → ear canal → eardrum → hammer, anvil, stirrup → membrane → cochlea → brain.')],
  [10, 5, 5, () => vocabEx(VOC3, 'vocab3', 'Vocabulario: el oído')]]);

/* =====================================================================================
   BLOQUE 4 · The 4 properties of sound
   ===================================================================================== */
const PROPS = [['pitch', 'altura', 'Hz', 'low sound / high sound', 'grave / agudo'], ['duration', 'duración', 'seconds', 'short sound / long sound', 'corto / largo'], ['intensity', 'intensidad', 'dB', 'soft sound / loud sound', 'suave / fuerte'], ['timbre', 'timbre', 'tone colour', 'what source?', '¿qué lo produce?']];
const PAIRS = { pitch: [{ f: 262 }, { f: 523 }], duration: [{ d: .35 }, { d: 1.6 }], intensity: [{ v: .3 }, { v: 1 }], timbre: [{ t: 'flute' }, { t: 'violin' }] };
function pnote(o) { Aud.ctx(); Aud.stop(); Aud.note(o.f || 330, o.d || .9, o.t || 'piano', o.v == null ? 1 : o.v); return sleep((o.d || .9) * 1000 + 100) }
M.addDemo('props', host => {
  host.innerHTML = `<div class="box">${PROPS.map(([en, es, u, a]) => `<div class="prow"><div><b>${en}</b> <span class="muted">(${u})</span><br><small>${a}</small></div><div class="pbtn"><button class="play alt" data-k="${en}" data-w="0">1</button><button class="play alt" data-k="${en}" data-w="1">2</button></div></div>`).join('')}${ES('Pulsa 1 y 2 en cada fila: solo cambia una cualidad. <b>Altura</b>: grave/agudo (Hz). <b>Duración</b>: corto/largo (segundos). <b>Intensidad</b>: suave/fuerte (dB). <b>Timbre</b>: el «color» del sonido, que nos dice qué lo produce.')}</div>`;
  host.querySelectorAll('.play').forEach(b => b.onclick = () => pnote(PAIRS[b.dataset.k][+b.dataset.w]));
});
M.addDemo('pitch2', host => {
  host.innerHTML = `<div class="box" style="text-align:center"><div class="cmp"><button class="play" data-f="220">🐻 Low sound</button><button class="play" data-f="880">🐦 High sound</button></div><canvas class="scope"></canvas>${ES('Grave = pocas vibraciones por segundo. Agudo = muchas. Mira cómo cambia la onda.')}</div>`;
  Aud.scope(host.querySelector('.scope'));
  host.querySelectorAll('.play').forEach(b => b.onclick = () => pnote({ f: +b.dataset.f, t: 'flute', d: 1.4 }));
});
M.addDemo('loud', host => {
  host.innerHTML = `<div class="box" style="text-align:center"><div class="fqv"><b class="db">60 dB</b></div><div class="fwv"></div><input class="rng" type="range" min="20" max="100" value="60" aria-label="Intensity"><div class="rlab"><span>soft</span><span>loud</span></div><button class="play">▶️ Play</button>
    ${ES('Mueve el control: cuanto más <b>alta</b> es la onda (amplitud), más <b>fuerte</b> suena. Se mide en <b>decibelios (dB)</b>.')}</div>`;
  const r = host.querySelector('.rng'), b = host.querySelector('.play'); let h = null;
  const draw = () => { const v = (+r.value - 20) / 80; host.querySelector('.db').textContent = r.value + ' dB'; host.querySelector('.fwv').innerHTML = W('sine', { hpx: 80, cyc: 4, amp: .1 + v * .9, color: '#d9467a' }); if (h) h.vol(.12 + v * .88) };
  r.oninput = draw; draw();
  b.onclick = () => { if (h) { h.stop(); h = null; b.textContent = '▶️ Play'; b.classList.remove('on') } else { h = Aud.hold(392, 'flute', .12 + (+r.value - 20) / 80 * .88); b.textContent = '⏹️ Stop'; b.classList.add('on') } };
  alive(host, () => { if (h) h.stop() });
});
M.addDemo('timbre', host => {
  const ins = [['flute', '🪈 Flute'], ['piano', '🎹 Piano'], ['guitar', '🎸 Guitar'], ['violin', '🎻 Violin']];
  host.innerHTML = `<div class="box" style="text-align:center"><p style="margin:0 0 6px;font-weight:800">Same note, same length, same intensity:</p><div class="cmp">${ins.map(([t, n]) => `<button class="play alt" data-t="${t}" style="padding:8px 12px;font-size:15px">${n}</button>`).join('')}</div><canvas class="scope"></canvas>${ES('Es la misma nota, igual de larga e igual de fuerte, pero cada instrumento tiene su <b>timbre</b>: su forma de onda. Por eso sabes qué instrumento suena.')}</div>`;
  Aud.scope(host.querySelector('.scope'));
  host.querySelectorAll('.play').forEach(b => b.onclick = () => pnote({ f: 392, t: b.dataset.t, d: 1.5 }));
});
function exChanged(lvl) {
  const keys = ['pitch', 'duration', 'intensity', 'timbre'], k = pick(keys);
  const base = { f: pick([330, 392, 440]), d: .9, t: pick(['piano', 'flute', 'organ']), v: .9 }, b2 = { ...base };
  if (k === 'pitch') b2.f = Math.round(base.f * (lvl === 3 ? pick([1.26, .8]) : pick([1.5, .67])));
  if (k === 'duration') { base.d = lvl === 3 ? .5 : .35; b2.d = 1.5; if (Math.random() < .5) [base.d, b2.d] = [b2.d, base.d] }
  if (k === 'intensity') { b2.v = lvl === 3 ? .45 : .3; if (Math.random() < .5) [base.v, b2.v] = [b2.v, base.v] }
  if (k === 'timbre') b2.t = pick(['guitar', 'violin', 'flute', 'piano', 'organ'].filter(t => t !== base.t));
  const opts = keys.map(x => x[0].toUpperCase() + x.slice(1)), ans = keys.indexOf(k);
  const play = async () => { await pnote(base); await sleep(350); await pnote(b2) };
  const P = PROPS[ans];
  return {
    skill: 'changed', label: 'Escuchar: ¿qué cualidad del sonido ha cambiado?', title: `👂 What has changed? ${EQ('¿Qué ha cambiado?')}`,
    steps: [{ type: 'listen', keep: true, play, ans, opts, q: `Listen to two sounds. Only <b>one property</b> changes. Which one? ${EQ('Escucha dos sonidos. Solo cambia una cualidad. ¿Cuál?')}`,
      hints: ['¿Uno es más agudo (<b>pitch</b>), más largo (<b>duration</b>), más fuerte (<b>intensity</b>) o suena a otro instrumento (<b>timbre</b>)?'],
      reveal: `It was <b>${P[0]}</b> (${P[1]}): ${P[3]}. ${EQ(`Era la ${P[1]}: ${P[4]}.`)}` }],
    sol: `<b>${P[0]}</b>`
  };
}
const Q4 = [
  ['Which property is measured in <b>hertz (Hz)</b>?', '¿Qué cualidad se mide en hercios (Hz)?', ['pitch', 'intensity', 'duration'], 'Pitch → Hz.'],
  ['Which property is measured in <b>decibels (dB)</b>?', '¿Qué cualidad se mide en decibelios (dB)?', ['intensity', 'pitch', 'timbre'], 'Intensity → dB.'],
  ['Which property tells us <b>what source</b> produced the sound?', '¿Qué cualidad nos dice qué produjo el sonido?', ['timbre', 'duration', 'pitch'], 'Timbre (tone colour).'],
  ['<b>Short</b> sound / <b>long</b> sound: which property?', 'Sonido corto / largo: ¿qué cualidad?', ['duration', 'intensity', 'pitch'], 'Duration.'],
  ['<b>Soft</b> sound / <b>loud</b> sound: which property?', 'Sonido suave / fuerte: ¿qué cualidad?', ['intensity', 'duration', 'timbre'], 'Intensity.'],
  ['<b>Low</b> sound / <b>high</b> sound: which property?', 'Sonido grave / agudo: ¿qué cualidad?', ['pitch', 'intensity', 'timbre'], 'Pitch.'],
  ['How loud a sound seems is determined by the wave’s…', 'Lo fuerte que suena un sonido depende de la ___ de la onda.', ['amplitude', 'colour', 'speed'], 'Amplitude.'],
  ['For an increase of <b>10 dB</b>, the energy is…', 'Si aumentan 10 dB, la energía es…', ['ten times greater', 'two times greater', 'the same'], '+10 dB → 10 times more energy.'],
  ['Pitch is determined by the ___ of the sound.', 'La altura depende de la ___ del sonido.', ['frequency', 'amplitude', 'duration'], 'Frequency.'],
  ['Hertz (Hz) is the number of…', 'Un hercio (Hz) es el número de…', ['vibrations per second', 'notes per bar', 'metres per second'], 'Vibrations per second.'],
  ['In music, duration is shown with…', 'En música, la duración se escribe con…', ['note values', 'decibels', 'colours'], 'Note values (figuras).']];
function exHz() {
  const f = pick([5, 10, 15, 50, 440, 1000, 8000, 15000, 25000, 40000, 100000]), ans = f < 20 ? 0 : f > 20000 ? 2 : 1;
  return { skill: 'hz', label: 'Infrasonidos, sonidos audibles y ultrasonidos', title: `🦇 Frequency limits ${EQ('Límites de frecuencia')}`,
    steps: [{ type: 'choice', keep: true, opts: ['🐘 infrasound', '👂 we can hear it', '🦇 ultrasound'], ans, q: `A sound of <b>${f.toLocaleString('en-GB')} Hz</b> is… ${EQ(`Un sonido de ${f.toLocaleString('es-ES')} Hz es…`)}`,
      hints: ['Humans hear from <b>20</b> to <b>20,000 Hz</b>. Below 20 → infrasound. Above 20,000 → ultrasound.'] }],
    sol: ['Below 20 Hz → <b>infrasound</b>.', 'Between 20 and 20,000 Hz → humans <b>can hear it</b>.', 'Above 20,000 Hz → <b>ultrasound</b>.'][ans] };
}
function exTimbre(lvl) {
  const ins = [['guitar', '🎸 guitar'], ['flute', '🪈 flute'], ['violin', '🎻 violin'], ['piano', '🎹 piano']], set = shuffle(ins).slice(0, lvl === 3 ? 4 : 3), x = set[0];
  return { skill: 'timbre', label: 'Reconocer el instrumento por su timbre', title: `🎻 Timbre ${EQ('Timbre')}`,
    steps: [{ type: 'listen', play: () => pnote({ f: pick([330, 392, 440]), t: x[0], d: 1.4 }), opts: set.map(s => s[1]), ans: 0,
      q: `Which instrument is it? ${EQ('¿Qué instrumento es?')}`, hints: ['Guitarra: pulsada, se apaga poco a poco. Piano: golpe y se apaga. Flauta: suave y limpia. Violín: brillante, con vibrato.'],
      reveal: `It was a <b>${x[0]}</b>. Its <b>timbre</b> tells us the source. ${EQ('El timbre nos dice qué produce el sonido.')}` }],
    sol: `A <b>${x[0]}</b>.` };
}
const TF4 = [
  ['There are 4 basic properties of sound: pitch, duration, intensity and timbre.', 'Hay 4 cualidades básicas: altura, duración, intensidad y timbre.', 1],
  ['Pitch is measured in decibels.', 'La altura se mide en decibelios.', 0, 'Pitch is measured in <b>hertz (Hz)</b>; intensity in dB.'],
  ['Humans hear from 20 to 20,000 Hz.', 'Los humanos oímos de 20 a 20.000 Hz.', 1],
  ['A sound below 20 Hz is called ultrasound.', 'Un sonido por debajo de 20 Hz se llama ultrasonido.', 0, 'Below 20 Hz → <b>infrasound</b>. Above 20,000 Hz → ultrasound.'],
  ['Timbre is also called tone colour.', 'Al timbre también se le llama «color» del sonido.', 1],
  ['Intensity is the loudness of a sound.', 'La intensidad es lo fuerte que suena un sonido.', 1],
  ['For an increase of 10 dB, the energy is two times greater.', 'Si aumentan 10 dB, la energía es el doble.', 0, '+10 dB → energy <b>ten times</b> greater.'],
  ['Duration tells us the difference between a short sound and a long sound.', 'La duración nos dice la diferencia entre un sonido corto y uno largo.', 1],
  ['Pitch tells us the difference between a soft sound and a loud sound.', 'La altura nos dice la diferencia entre un sonido suave y uno fuerte.', 0, 'That is <b>intensity</b>. Pitch: high sound / low sound.']];
const VOC4 = [['pitch', 'altura'], ['duration', 'duración'], ['intensity', 'intensidad'], ['timbre', 'timbre'], ['tone colour', 'color del sonido'], ['loud', 'fuerte'], ['soft', 'suave'], ['short', 'corto'], ['long', 'largo'], ['amplitude', 'amplitud'], ['infrasound', 'infrasonido'], ['ultrasound', 'ultrasonido'], ['energy', 'energía']];
const gen4 = lvl => mix(lvl, [
  [30, 30, 30, exChanged], [25, 20, 15, () => qEx(Q4, 'props', 'Las 4 cualidades: unidades y definiciones', `🎚️ Properties of sound ${EQ('Cualidades del sonido')}`)],
  [15, 15, 15, exHz], [0, 10, 15, exTimbre],
  [0, 15, 20, () => tfEx(TF4, 'tf4', 'True or false: cualidades del sonido', 'Pitch (Hz) · duration (sec.) · intensity (dB) · timbre (tone colour). Oímos de 20 a 20.000 Hz.')],
  [15, 10, 5, () => vocabEx(VOC4, 'vocab4', 'Vocabulario: cualidades del sonido')]]);

/* =====================================================================================
   BLOQUE 5 · Note values (figuras)
   ===================================================================================== */
const BEAT = .7;
function playRhythm(tokens, o = {}) {   /* claqueta de 4 pulsos + ritmo, con un clic suave en cada pulso */
  Aud.ctx(); Aud.stop();
  const beat = o.beat || BEAT, ci = o.countIn == null ? 4 : o.countIn, total = tokens.reduce((a, t) => a + G.TB[t], 0);
  for (let i = 0; i < ci; i++) Aud.note(i ? 1500 : 2000, .05, 'click', .9, i * beat);
  for (let i = 0; i < total; i++) Aud.note(1500, .05, 'click', .35, (ci + i) * beat);
  let t = ci * beat;
  tokens.forEach((k, i) => {
    if (o.onTok) setTimeout(() => o.onTok(i), t * 1000);
    if (k === 'ee') { Aud.note(523, beat * .42, 'organ', .9, t); Aud.note(523, beat * .42, 'organ', .9, t + beat / 2) }
    else Aud.note(523, G.TB[k] * beat * .9, 'organ', .9, t);
    t += G.TB[k] * beat;
  });
  return sleep(t * 1000 + 250).then(() => o.onTok && o.onTok(-1));
}
M.addDemo('nvtable', host => {
  host.innerHTML = `<div class="box"><table class="nvt"><tr><th></th><th>English</th><th>Español</th><th>Beats</th><th></th></tr>${['w', 'h', 'q', 'e'].map(k => `<tr><td>${G.note(k, { h: 46 })}</td><td><b>${G.NV[k].en}</b></td><td>${G.NV[k].es}</td><td class="bt">${G.NV[k].b === .5 ? '½' : G.NV[k].b}</td><td><button class="play alt" data-k="${k}" style="padding:6px 10px;font-size:14px">▶️</button></td></tr>`).join('')}</table>
    ${ES('Pulsa ▶️: primero suenan 4 clics para marcar el pulso y luego la figura. La <b>redonda</b> dura 4 pulsos, la <b>blanca</b> 2, la <b>negra</b> 1 y la <b>corchea</b> medio.')}</div>`;
  host.querySelectorAll('.play').forEach(b => b.onclick = () => { const k = b.dataset.k; playRhythm(k === 'e' ? ['ee'] : [k], { countIn: 4 }) });
});
M.addDemo('nvtree', host => {
  const row = (k, n) => `<div class="tree">${Array(n).fill(0).map(() => G.note(k, { h: n > 4 ? 34 : 42 })).join('')}</div>`;
  host.innerHTML = `<div class="box" style="text-align:center">${row('w', 1)}${row('h', 2)}${row('q', 4)}${row('e', 8)}<p style="margin:6px 0 0;font-weight:800">1 whole = 2 halves = 4 quarters = 8 eighths</p>${ES('1 redonda = 2 blancas = 4 negras = 8 corcheas.')}</div>`;
});
M.addDemo('bars', host => {
  const ex = [['h', 'q', 'q'], ['q', 'ee', 'h'], ['q', 'q', 'q', 'q']];
  host.innerHTML = `<div class="box" style="text-align:center">${ex.map((r, i) => `<div class="bar1">${G.rhythm(r)}<button class="play alt" data-i="${i}" style="padding:6px 10px;font-size:14px">▶️</button></div>`).join('')}<div class="bar1">${G.rhythm(['h', 'q'], { ts: '3/4' })}<button class="play alt" data-i="3" style="padding:6px 10px;font-size:14px">▶️</button></div>
    ${ES('En <b>4/4</b> cada compás tiene 4 pulsos de negra; en <b>3/4</b>, 3. Las figuras de cada compás tienen que sumar justo eso.')}</div>`;
  host.querySelectorAll('.play').forEach(b => b.onclick = () => { const i = +b.dataset.i; playRhythm(i === 3 ? ['h', 'q'] : ex[i], { countIn: i === 3 ? 3 : 4 }) });
});
const nvName = k => G.NV[k].en, bstr = b => b === .5 ? '½' : String(b);
function exNvName(lvl) {
  const k = pick(['w', 'h', 'q', 'e']), toEs = lvl > 1 && Math.random() < .35, others = shuffle(['w', 'h', 'q', 'e'].filter(x => x !== k)).slice(0, lvl === 1 ? 2 : 3);
  return { skill: toEs ? 'nves' : 'nvname', label: toEs ? 'Figuras: nombre en español' : 'Figuras: nombre en inglés', title: `🎼 Note values ${EQ('Figuras musicales')}`,
    steps: [{ type: 'info', q: `<div style="text-align:center">${G.note(k, { h: 80 })}</div>` }, { type: 'choice', opts: [k, ...others].map(x => toEs ? G.NV[x].es : nvName(x)), ans: 0,
      q: toEs ? `What is this note called <b>in Spanish</b>? ${EQ('¿Cómo se llama en español?')}` : `What is this note called? ${EQ('¿Cómo se llama esta figura en inglés?')}`,
      hints: ['Hueca sin palito → whole (redonda). Hueca con palito → half (blanca). Rellena con palito → quarter (negra). Con banderita → eighth (corchea).'], okMsg: `${nvName(k)} = ${G.NV[k].es} · ${bstr(G.NV[k].b)} ${G.NV[k].b === 1 ? 'beat' : 'beats'}` }],
    sol: `<b>${nvName(k)}</b> (${G.NV[k].es})` };
}
function exNvBeats(lvl) {
  const k = pick(['w', 'h', 'q', 'e']), o = ['4', '2', '1', '½'];
  return { skill: 'nvbeats', label: 'Cuántos pulsos dura cada figura', title: `⏱️ How long? ${EQ('¿Cuánto dura?')}`,
    steps: [{ type: 'choice', keep: true, opts: o, ans: o.indexOf(bstr(G.NV[k].b)), q: `How many beats is a <b>${nvName(k)}</b>? ${lvl === 1 ? G.note(k, { h: 40 }) : ''} ${EQ(`¿Cuántos pulsos dura una ${G.NV[k].es}?`)}`,
      hints: ['Whole 4 · half 2 · quarter 1 · eighth ½.'] }],
    sol: `A ${nvName(k)} = <b>${bstr(G.NV[k].b)}</b> beat(s).` };
}
function exNvMath(lvl) {
  if (Math.random() < .5) {
    const P = [['h', 'w', 2], ['q', 'w', 4], ['e', 'w', 8], ['q', 'h', 2], ['e', 'h', 4], ['e', 'q', 2]][rnd(0, lvl === 1 ? 3 : 5)];
    const o = shuffle(['2', '3', '4', '8'].filter(x => x !== String(P[2]))).slice(0, 2);
    return { skill: 'nvmath', label: 'Equivalencias entre figuras', title: `➗ Note math ${EQ('Matemáticas de figuras')}`,
      steps: [{ type: 'choice', opts: [String(P[2]), ...o], ans: 0, q: `How many <b>${nvName(P[0])}s</b> fit in a <b>${nvName(P[1])}</b>? ${EQ(`¿Cuántas ${G.NV[P[0]].es}s caben en una ${G.NV[P[1]].es}?`)}`, hints: ['1 whole = 2 halves = 4 quarters = 8 eighths.'] }],
      sol: `<b>${P[2]}</b>` };
  }
  const n = lvl === 1 ? 2 : 3, toks = Array(n).fill(0).map(() => pick(['w', 'h', 'q', 'ee'])), tot = toks.reduce((a, t) => a + G.TB[t], 0);
  const o = [tot, tot + 1, Math.max(1, tot - 1), tot + 2].filter((x, i, a) => a.indexOf(x) === i).slice(0, 3);
  return { skill: 'nvsum', label: 'Sumar los pulsos de varias figuras', title: `➕ Count the beats ${EQ('Cuenta los pulsos')}`,
    steps: [{ type: 'info', q: G.rhythm(toks, { ts: false }) }, { type: 'choice', opts: o.map(String), ans: 0, q: `How many beats in total? ${EQ('¿Cuántos pulsos suman en total?')}`, hints: ['Whole 4 · half 2 · quarter 1 · two eighths 1.'] }],
    sol: `${toks.map(t => G.TB[t]).join(' + ')} = <b>${tot}</b>` };
}
function exNvBar(lvl) {
  const ts = lvl === 3 && Math.random() < .5 ? 3 : 4, miss = pick([1, 2]);
  let rem = ts - miss; const toks = [];
  while (rem > 0) { const c = ['h', 'q', 'ee'].filter(t => G.TB[t] <= rem), t = pick(c); toks.push(t); rem -= G.TB[t] }
  const ansK = miss === 2 ? 'h' : 'q', opts = ['q', 'h', 'w'];
  return { skill: 'nvbar', label: 'Completar un compás de 4/4 o 3/4', title: `🧩 Complete the bar ${EQ('Completa el compás')}`,
    steps: [{ type: 'info', q: G.rhythm(toks, { ts: ts + '/4' }) + `<p style="text-align:center;margin:4px 0 0;font-weight:800;color:var(--muted)">… + ❓</p>` },
      { type: 'choice', keep: true, opts: opts.map(k => `${G.note(k, { h: 36 })} ${nvName(k)}`), ans: opts.indexOf(ansK), q: `Which note completes the <b>${ts}/4</b> bar? ${EQ(`¿Qué figura completa el compás de ${ts}/4?`)}`,
        hints: [`En ${ts}/4 caben <b>${ts}</b> pulsos. Suma lo que ya hay y mira cuánto falta.`] }],
    sol: `Missing ${miss} beat(s) → <b>${nvName(ansK)}</b>.` };
}
function exNvListen() {
  const k = pick(['w', 'h', 'q']), opts = ['w', 'h', 'q'];
  return { skill: 'nvlisten', label: 'Escuchar cuánto dura una nota (redonda, blanca, negra)', title: `👂 How long is it? ${EQ('¿Cuánto dura?')}`,
    steps: [{ type: 'listen', keep: true, play: () => playRhythm([k]), opts: opts.map(x => `${G.note(x, { h: 34 })} ${nvName(x)}`), ans: opts.indexOf(k),
      q: `After 4 clicks you hear one note. Which note value is it? ${EQ('Tras 4 clics suena una nota. ¿Qué figura es?')}`, hints: ['Cuenta los clics que dura la nota: 4 → whole, 2 → half, 1 → quarter.'],
      reveal: `It was a <b>${nvName(k)}</b>: ${G.NV[k].b} ${G.NV[k].b === 1 ? 'beat' : 'beats'}.` }], sol: nvName(k) };
}
const TF5 = [
  ['A whole note lasts 4 beats.', 'Una redonda dura 4 pulsos.', 1],
  ['A half note lasts 1 beat.', 'Una blanca dura 1 pulso.', 0, 'A half note lasts <b>2 beats</b>.'],
  ['A quarter note is a «negra» in Spanish.', 'Una quarter note es una «negra».', 1],
  ['Two eighth notes last the same as one quarter note.', 'Dos corcheas duran lo mismo que una negra.', 1],
  ['A bar in 4/4 has 3 beats.', 'Un compás de 4/4 tiene 3 pulsos.', 0, 'A 4/4 bar has <b>4 beats</b>; 3/4 has 3.'],
  ['A single musical sound written down is a note value.', 'Un sonido musical escrito es una figura.', 1],
  ['An eighth note is a «blanca» in Spanish.', 'Una eighth note es una «blanca».', 0, 'An eighth note is a <b>corchea</b>. A half note is a blanca.']];
const VOC5 = [['note value', 'figura'], ['whole note', 'redonda'], ['half note', 'blanca'], ['quarter note', 'negra'], ['eighth note', 'corchea'], ['beat', 'pulso'], ['bar', 'compás'], ['time signature', 'indicación de compás'], ['rhythm', 'ritmo']];
const gen5 = lvl => mix(lvl, [
  [30, 25, 15, exNvName], [25, 15, 10, exNvBeats], [10, 20, 20, exNvMath], [10, 15, 20, exNvBar], [0, 5, 15, exNvListen],
  [0, 10, 15, () => tfEx(TF5, 'tf5', 'True or false: figuras', 'Whole (redonda) 4 · half (blanca) 2 · quarter (negra) 1 · eighth (corchea) ½.')],
  [25, 10, 5, () => vocabEx(VOC5, 'vocab5', 'Vocabulario: figuras y compás')]]);

/* =====================================================================================
   BLOQUE 6 · Ear training (dictados rítmicos y melódicos)
   ===================================================================================== */
const HZ = { do: 262, mi: 330, sol: 392 }, NM = { do: 'Do', mi: 'Mi', sol: 'Sol' };
function playMelody(ns, o = {}) {
  Aud.ctx(); Aud.stop();
  ns.forEach((n, i) => { Aud.note(HZ[n], .62, 'piano', 1, i * .7); if (o.onNote) setTimeout(() => o.onNote(i), i * 700) });
  return sleep(ns.length * 700 + 300).then(() => o.onNote && o.onNote(-1));
}
function randRhythm(lvl) {
  for (;;) {
    let rem = 4; const t = [];
    while (rem > 0) { const c = ['h', 'q', 'ee', ...(lvl > 1 ? ['q', 'ee'] : [])].filter(k => G.TB[k] <= rem); const k = pick(c); t.push(k); rem -= G.TB[k] }
    if (t.length > 1) return t;
  }
}
M.addDemo('dms', host => {
  host.innerHTML = `<div class="box" style="text-align:center"><div class="stf">${G.staff(['do', 'mi', 'sol'], { names: true, whole: true, h: 104 })}</div><div class="cmp">${['do', 'mi', 'sol'].map(n => `<button class="play alt" data-n="${n}">${NM[n]}</button>`).join('')}<button class="play" data-n="all">▶️ Do – Mi – Sol</button></div>
    ${ES('<b>Do</b> va en una rayita por debajo del pentagrama, <b>Mi</b> en la primera línea y <b>Sol</b> en la segunda. Do es la más grave y Sol la más aguda.')}</div>`;
  const stf = host.querySelector('.stf');
  host.querySelectorAll('.play').forEach(b => b.onclick = () => { const n = b.dataset.n, ns = n === 'all' ? ['do', 'mi', 'sol'] : [n]; playMelody(ns, { onNote: i => { stf.innerHTML = G.staff(['do', 'mi', 'sol'], { names: true, whole: true, h: 104, hi: i < 0 ? undefined : n === 'all' ? i : ['do', 'mi', 'sol'].indexOf(n) }) } }) });
});
M.addDemo('rdtips', host => {
  const r = ['q', 'ee', 'h'];
  host.innerHTML = `<div class="box" style="text-align:center"><div class="rr">${G.rhythm(r)}</div><button class="play">▶️ Listen and follow</button>${ES('Primero suenan 4 clics: cuenta «1, 2, 3, 4». Luego sigue el ritmo con el dedo. Un sonido de 1 pulso es una <b>negra</b>; dos sonidos rápidos en un pulso, <b>dos corcheas</b>; un sonido de 2 pulsos, una <b>blanca</b>.')}</div>`;
  const rr = host.querySelector('.rr'), b = host.querySelector('.play');
  b.onclick = async () => { b.disabled = true; await playRhythm(r, { onTok: i => rr.innerHTML = G.rhythm(r, { hi: i < 0 ? undefined : i }) }); b.disabled = false };
});
M.addDemo('mdtips', host => {
  const m = ['do', 'mi', 'sol', 'mi'];
  host.innerHTML = `<div class="box" style="text-align:center"><div class="stf">${G.staff(m, { names: true })}</div><button class="play">▶️ Listen and follow</button>${ES('Pregúntate en cada nota: ¿<b>sube</b> o <b>baja</b>? ¿Se repite? Do es la más grave y Sol la más aguda.')}</div>`;
  const stf = host.querySelector('.stf'), b = host.querySelector('.play');
  b.onclick = async () => { b.disabled = true; await playMelody(m, { onNote: i => stf.innerHTML = G.staff(m, { names: true, hi: i < 0 ? undefined : i }) }); b.disabled = false };
});
function exRD(lvl) {
  const n = lvl === 1 ? 2 : 3, set = [randRhythm(lvl)];
  let guard = 0;
  while (set.length < n && guard++ < 200) { const c = randRhythm(lvl); if (!set.some(s => s.join() === c.join())) set.push(c) }
  return { skill: 'rd', label: 'Dictado rítmico: elegir el ritmo que suena', title: `🥁 Rhythmic dictation ${EQ('Dictado rítmico')}`,
    steps: [{ type: 'listen', play: () => playRhythm(set[0]), opts: set.map(r => G.rhythm(r, { h: 54 })), ans: 0, cls: 'rdc',
      q: `Which rhythm do you hear? (4 clicks first) ${EQ('¿Qué ritmo suena? (primero 4 clics)')}`, hints: ['Cuenta 1-2-3-4 con los clics. ¿Hay algún sonido largo (blanca)? ¿Dos rápidos en un pulso (corcheas)?', 'Fíjate en el <b>primer</b> pulso: ¿es una nota larga, una negra o dos corcheas?'] }],
    sol: G.rhythm(set[0]) };
}
function randMel(n) { const m = []; for (let i = 0; i < n; i++) { let x; do x = pick(['do', 'mi', 'sol']); while (i && x === m[i - 1] && Math.random() < .7); m.push(x) } return m }
function exMD(lvl) {
  const n = lvl === 1 ? 3 : 4, set = [randMel(n)];
  let guard = 0;
  while (set.length < 3 && guard++ < 200) { const c = randMel(n); if (!set.some(s => s.join() === c.join())) set.push(c) }
  return { skill: 'md', label: 'Dictado melódico con Do, Mi y Sol', title: `🎹 Melodic dictation ${EQ('Dictado melódico')}`,
    steps: [{ type: 'listen', play: () => playMelody(set[0]), opts: set.map(m => G.staff(m, { names: lvl < 3, h: lvl < 3 ? 86 : 74 })), ans: 0, cls: 'mdc',
      q: `Which melody do you hear? ${EQ('¿Qué melodía suena?')}`, hints: ['¿La primera nota es la más grave (Do)? ¿Sube o baja después?', 'Do = grave · Mi = medio · Sol = agudo.'] }],
    sol: set[0].map(x => NM[x]).join(' – ') };
}
function exNoteId() {
  const x = pick(['mi', 'sol', 'do']), opts = ['do', 'mi', 'sol'];
  return { skill: 'noteid', label: 'Reconocer Do, Mi o Sol tras escuchar Do', title: `🎯 Which note? ${EQ('¿Qué nota es?')}`,
    steps: [{ type: 'listen', keep: true, play: () => playMelody(['do', x]), opts: opts.map(n => NM[n]), ans: opts.indexOf(x),
      q: `First you hear <b>Do</b>. Which note is the <b>second</b> one? ${EQ('Primero suena Do. ¿Qué nota es la segunda?')}`, hints: ['Si suena igual que la primera → Do. Si sube un poco → Mi. Si sube más → Sol.'], reveal: `Do → <b>${NM[x]}</b>` }],
    sol: NM[x] };
}
function exUpDown() {
  const a = pick(['do', 'mi', 'sol']), b = pick(['do', 'mi', 'sol'].filter(n => n !== a)), up = HZ[b] > HZ[a];
  return { skill: 'updown', label: 'Melodía: ¿sube o baja?', title: `↕️ Up or down? ${EQ('¿Sube o baja?')}`,
    steps: [{ type: 'listen', keep: true, play: () => playMelody([a, b]), opts: ['⬆️ It goes up', '⬇️ It goes down'], ans: up ? 0 : 1,
      q: `Listen to two notes. Does the melody go <b>up</b> or <b>down</b>? ${EQ('Escucha dos notas. ¿La melodía sube o baja?')}`, hints: ['Sube = la segunda es más aguda. Baja = la segunda es más grave.'], reveal: `${NM[a]} → ${NM[b]}: it goes <b>${up ? 'up' : 'down'}</b>.` }],
    sol: `${NM[a]} → ${NM[b]}` };
}
const gen6 = lvl => mix(lvl, [[30, 30, 30, exRD], [25, 30, 35, exMD], [15, 20, 25, exNoteId], [30, 20, 10, exUpDown]]);

/* =====================================================================================
   Ukulele corner (en la portada; no da estrellas)
   ===================================================================================== */
function homeExtra() {
  return `<details class="ukec"><summary><span>🎸</span><div><b>Ukulele corner</b><small>C · Am · F · G — toca un acorde para oírlo</small></div><i>›</i></summary>
    <div class="ukg">${['C', 'Am', 'F', 'G'].map(k => `<button class="ukb" data-k="${k}">${G.uke(k, { h: 92 })}<b>${k}</b><small>${G.UKE[k].es}</small></button>`).join('')}</div>
    <button class="play" id="ukplay" style="width:100%;justify-content:center;margin-top:8px">▶️ Play along: C – G – Am – F</button>
    <p class="muted" style="margin:8px 2px 0;font-size:13px;font-weight:700">Los puntos son los dedos; los círculos de arriba, cuerdas al aire. Cuerdas: G C E A.</p></details>`;
}
function homeBind(el) {
  const strum = k => { el.querySelectorAll('.ukb').forEach(b => b.classList.toggle('on', b.dataset.k === k)); Aud.play({ k: 'strum', f: G.UKE[k].hz }) };
  el.querySelectorAll('.ukb').forEach(b => b.onclick = () => { strum(b.dataset.k); Cuenta.ev('uke', { c: b.dataset.k }) });
  const pb = el.querySelector('#ukplay'); let run = false;
  pb.onclick = async () => {
    if (run) { run = false; return } run = true; pb.textContent = '⏹️ Stop'; Cuenta.ev('uke', { c: 'play-along' });
    for (let r = 0; r < 2 && run; r++) for (const k of ['C', 'G', 'Am', 'F']) for (let s = 0; s < 4 && run; s++) { strum(k); await sleep(560) }
    run = false; pb.textContent = '▶️ Play along: C – G – Am – F'; el.querySelectorAll('.ukb').forEach(b => b.classList.remove('on'));
  };
}

/* =====================================================================================
   Tema
   ===================================================================================== */
/* =====================================================================================
   Zona Bonus: jefes con lo que más le cuesta (resultados del 30 de noviembre)
   ===================================================================================== */
const BONUS = {
  lang: 'en', trains: 'Trains', call: `Tap here to enter the <b>Bonus Zone</b>. ${EQ('Toca aquí para entrar en la Zona Bonus.')}`,
  desc: 'Boss battles: speed of sound, the ear, properties and note values',
  intro: `The <b>bosses</b> of what you find hardest live here. Every right answer takes away HP; right first time = <b>critical hit</b>! Defeat them to open their chest. They <b>come back</b> after a few days to check you remember. ${EQ('Aquí viven los jefes de lo que más te cuesta. Cada acierto les quita vida; si aciertas a la primera, ¡golpe crítico! Al derrotarlos se abre su cofre. Vuelven al cabo de unos días para ver si te acuerdas.')}`,
  bosses: [
    { id: 'mus-echo', name: 'Speedy Echo', sub: 'speed of sound, frequency and sound/noise/silence',
      mon: { c: '#2f6fd6', shape: 'egg', eyes: 2, top: 'antenna', sym: '340' },
      intro: `I am Speedy Echo! I travel through air, water and steel… but never through a vacuum. Catch me! ${EQ('¡Soy Speedy Echo! Viajo por el aire, el agua y el acero… pero nunca por el vacío. ¡Atrápame!')}`,
      taunts: [`Air 340, water 1,400, steel 5,000… and vacuum? Zero! ${EQ('Aire 340, agua 1.400, acero 5.000… ¿y el vacío? ¡Cero!')}`, `I go fastest in <b>steel</b>! ${EQ('¡Voy más rápido por el acero!')}`, `High frequency = high sound. Low frequency = low sound. ${EQ('Alta frecuencia = sonido agudo. Baja frecuencia = grave.')}`, `Noise has an irregular wave; a musical sound, a regular one. ${EQ('El ruido tiene una onda irregular; el sonido musical, regular.')}`],
      ouch: ['Ouch!', 'Too fast for me!', 'No way!', 'You caught me!'],
      friend: `Okay, okay… you are faster than sound! Now I am your echo. ${EQ('Vale, vale… ¡eres más rápida que el sonido! Ahora soy tu eco.')}`,
      skills: [{ k: 'speed', w: 3, f: exSpeed }, { k: 'hz', w: 1.5, f: exHz }, { k: 'gap1', w: 1.5, f: () => gapEx(GAP1, 'gap', 'Completar las frases: sonido, ruido y silencio') }, { k: 'tf1', w: 1.5, f: () => tfEx(TF1, 'tf', 'True or false: sonido, ruido y silencio', H1) }, { k: 'higher', w: 1, f: exHigher }] },
    { id: 'mus-earwig', name: 'Earwig', sub: 'the way we hear: the parts of the ear in order',
      mon: { c: '#e07a10', shape: 'blob', eyes: 1, top: 'ears', sym: '👂' },
      intro: `I am Earwig and I live inside your ear! Do you know the way the sound travels to your brain? ${EQ('¡Soy Earwig y vivo dentro de tu oído! ¿Sabes el camino que hace el sonido hasta el cerebro?')}`,
      taunts: [`Air → pinna → ear canal → eardrum → hammer, anvil, stirrup → membrane → cochlea → brain! ${EQ('Aire → pabellón → conducto → tímpano → martillo, yunque, estribo → membrana → cóclea → cerebro.')}`, `The eardrum vibrates first, then the three little bones. ${EQ('Primero vibra el tímpano y luego los tres huesecillos.')}`, `The cochlea turns vibrations into electrical impulses. ${EQ('La cóclea convierte las vibraciones en impulsos eléctricos.')}`, `Hammer, anvil, stirrup: in that order! ${EQ('Martillo, yunque y estribo: ¡en ese orden!')}`],
      ouch: ['Ouch, my eardrum!', 'Too loud!', 'You know my secrets!', 'Ow!'],
      friend: `You know every corner of the ear! I will move out… to a nice cosy cochlea. ${EQ('¡Conoces cada rincón del oído! Me mudo… a una cóclea muy cómoda.')}`,
      skills: [{ k: 'earorder', w: 3, f: exEarOrder }, { k: 'earfn', w: 2.5, f: () => qEx(Q3, 'earfn', 'Qué hace cada parte del oído', `🧠 How we hear ${EQ('Cómo oímos')}`) }, { k: 'earlabel', w: 2, f: exEarLabel }, { k: 'earnext', w: 1.5, f: exEarNext }, { k: 'tf3', w: 1, f: () => tfEx(TF3, 'tf3', 'True or false: cómo oímos', 'Camino: air → outer ear → ear canal → eardrum → hammer, anvil, stirrup → membrane → cochlea → brain.') }] },
    { id: 'mus-captain', name: 'Captain Timbre', sub: 'the 4 properties of sound: units and meaning',
      mon: { c: '#119c8f', shape: 'ghost', eyes: 2, top: 'horns', sym: 'Hz·dB' },
      intro: `I am Captain Timbre, master of pitch, duration, intensity and timbre. Do you know their units? ${EQ('Soy el Capitán Timbre, señor de la altura, la duración, la intensidad y el timbre. ¿Sabes sus unidades?')}`,
      taunts: [`Pitch → hertz (Hz). Intensity → decibels (dB). ${EQ('Altura → hercios (Hz). Intensidad → decibelios (dB).')}`, `Duration is measured in seconds, and in music we write it with note values. ${EQ('La duración se mide en segundos y en música se escribe con figuras.')}`, `Timbre tells you <b>who</b> is playing: a flute or a violin? ${EQ('El timbre te dice quién suena: ¿flauta o violín?')}`, `We hear from 20 to 20,000 Hz. Below: infrasound. Above: ultrasound. ${EQ('Oímos de 20 a 20.000 Hz. Por debajo: infrasonidos. Por encima: ultrasonidos.')}`],
      ouch: ['Ouch!', 'That was loud!', 'My eardrums!', 'Good ear!'],
      friend: `You have a captain's ear! Now you are the captain of the four properties. ${EQ('¡Tienes oído de capitana! Ahora mandas tú en las cuatro cualidades.')}`,
      skills: [{ k: 'props', w: 2.5, f: () => qEx(Q4, 'props', 'Las 4 cualidades: unidades y definiciones', `🎚️ Properties of sound ${EQ('Cualidades del sonido')}`) }, { k: 'changed', w: 1.5, f: exChanged }, { k: 'timbre', w: 1.5, f: exTimbre }, { k: 'tf4', w: 1.5, f: () => tfEx(TF4, 'tf4', 'True or false: cualidades del sonido', 'Pitch (Hz) · duration (sec.) · intensity (dB) · timbre (tone colour). Oímos de 20 a 20.000 Hz.') }] },
    { id: 'mus-dj', name: 'DJ Crotchet', sub: 'note values, bars and listening to Do, Mi and Sol',
      mon: { c: '#7a52c7', shape: 'wide', eyes: 2, top: 'headphones', sym: '♩ ♪' },
      intro: `Yo! I am DJ Crotchet. Whole, half, quarter, eighth… can you follow my beat? ${EQ('¡Hola! Soy DJ Crotchet. Redonda, blanca, negra, corchea… ¿sigues mi ritmo?')}`,
      taunts: [`Whole 4 · half 2 · quarter 1 · eighth ½. ${EQ('Redonda 4 · blanca 2 · negra 1 · corchea ½.')}`, `Two quarters make a half. Two eighths make a quarter. ${EQ('Dos negras son una blanca. Dos corcheas son una negra.')}`, `A 4/4 bar has 4 beats. A 3/4 bar has 3. Count them! ${EQ('Un compás de 4/4 tiene 4 pulsos; uno de 3/4, 3. ¡Cuéntalos!')}`, `Do is the lowest, Sol the highest, Mi in the middle. ${EQ('Do es la más grave, Sol la más aguda y Mi está en medio.')}`],
      ouch: ['Scratch!', 'You broke my record!', 'Nice beat!', 'Ouch, off the beat!'],
      friend: `Drop the mic… you win! You can be the DJ now. 🎧 ${EQ('¡Me rindo! Ahora la DJ eres tú.')}`,
      skills: [{ k: 'nvmath', w: 2.5, f: exNvMath }, { k: 'nvbar', w: 2.5, f: exNvBar }, { k: 'nvname', w: 2, f: exNvName }, { k: 'nvbeats', w: 1.5, f: exNvBeats }, { k: 'noteid', w: 2, f: () => exNoteId() }, { k: 'updown', w: 1, f: () => exUpDown() }, { k: 'md', w: 1.5, f: exMD }] }
  ]
};

window.TEMA = {
  bonus: BONUS,
  app: 'mus-son', key: 'laura-mus-son-v1', title: 'Sound', docTitle: 'Music · Sound', lang: 'en-GB',
  htitle: 'Music · <span>Sound</span>', homeExtra, homeBind,
  hello: '¡Hola, Laura! 🎶 Este tema es de Música <b>en inglés</b>, como en clase. Las explicaciones están en inglés, pero siempre tienes el botón <b>🇪🇸</b> por si algo no se entiende. Y lo mejor: aquí <b>todo suena</b>, ¡sube el volumen! 🔊',
  blocks: [
    { id: 's1', name: 'Sound, noise & silence', desc: 'Qué es el sonido, el ruido y el silencio', ico: '🔊', c: '--c2', gen: gen1,
      hello: 'Empezamos por lo más básico: <b>¿qué es el sonido?</b> Toca, escucha y mira las ondas. 👀👂',
      slides: [
        { t: 'Music is sound 🎵', say: 'Music is sound. Sound is produced when an object vibrates.',
          html: `<p><b>Music is sound.</b></p><p><b>Sound</b> is produced when an object <b>vibrates</b> (it moves back and forth very fast).</p>${ES('La música es sonido. El sonido se produce cuando un objeto <b>vibra</b> (se mueve adelante y atrás muy rápido).')}`,
          demo: { type: 'string' }, check: ['What produces a sound?', ['An object that vibrates', 'An object that is still', 'A bright light'], 'Sound = vibration.', 'Look at the string: what does it do when it sounds?'] },
        { t: 'Sound travels in waves 〰️', say: 'Sound travels through physical media by sound waves.',
          html: `<p>Sound <b>travels</b> through <b>physical media</b> (air, water, solids…) by <b>sound waves</b>.</p>${ES('El sonido <b>viaja</b> a través de <b>medios físicos</b> (aire, agua, sólidos…) mediante <b>ondas sonoras</b>.')}`,
          demo: { type: 'air' }, check: ['How does sound travel?', ['By sound waves', 'By light', 'It doesn’t travel'], 'Sound travels by sound waves.', 'Look at the air particles moving.'] },
        { t: 'Sound or noise? 👂', say: 'Noise is commonly defined as a disagreeable auditory experience. A musical sound has a regular wave. A noise has an irregular wave.',
          html: `<p><b>Noise</b> is commonly defined as a <b>disagreeable</b> auditory experience.</p><p>The physical difference:</p><ul><li>🎵 <b>Musical sound</b> → <span class="tag reg">regular</span> wave (it repeats)</li><li>💥 <b>Noise</b> → <span class="tag irr">irregular</span> wave</li></ul>${ES('El <b>ruido</b> se define como una experiencia auditiva <b>desagradable</b>. La diferencia física: el sonido musical tiene una onda <b>regular</b> (se repite) y el ruido, una onda <b>irregular</b>.')}`,
          demo: { type: 'compare' }, check: ['A noise has…', ['an irregular wave', 'a regular wave', 'no wave'], 'Noise = irregular wave.', 'Press «Noise» and look at the screen.'] },
        { t: 'Look at the waves 👀', say: 'Look at the picture. A music note has a regular wave. A noisy sound has an irregular wave.',
          html: `<p>Like the picture in your notebook:</p><div class="w3"><div><div class="wbox">${W('rich', { hpx: 54, cyc: 2 })}</div><div class="wcap">Music note<br>sound wave</div></div><div><div class="wbox">${W('noise', { hpx: 54, seed: 11 })}</div><div class="wcap">Noisy<br>sound wave</div></div><div><div class="wbox">${W('square', { hpx: 54, cyc: 2 })}</div><div class="wcap">Music note<br>sound wave</div></div></div><p>If the drawing <b>repeats</b> → musical sound. If it has <b>no pattern</b> → noise.</p>${ES('Como el dibujo de tu cuaderno: si el dibujo <b>se repite</b>, es un sonido musical; si <b>no tiene orden</b>, es un ruido.')}`,
          check: ['Which one is irregular?', ['The noisy sound wave', 'The music note sound wave', 'Both of them'], 'The noisy wave has no pattern.', 'Which drawing has no pattern?'] },
        { t: 'Silence 🤫', say: 'Silence is the absence of sound. Nothing vibrates, so there are no sound waves.',
          html: `<p><b>Silence</b> is the <b>absence</b> of sound: nothing vibrates, so there are <b>no sound waves</b>.</p>${ES('El <b>silencio</b> es la <b>ausencia</b> de sonido: nada vibra, así que no hay ondas sonoras.')}`,
          demo: { type: 'silence' }, check: ['In silence…', ['there are no sound waves', 'the waves are irregular', 'the waves are regular'], 'Silence = no waves.', 'Look at the flat line.'] },
        { t: 'Key words 📒', say: 'Key words. Sound. Noise. Silence. To vibrate. Wave. Disagreeable.', html: gloss(VOC1) }
      ] },
    { id: 's2', name: 'Waves & speed', desc: 'Frecuencia, velocidad del sonido y efecto Doppler', ico: '〰️', c: '--c1', gen: gen2,
      hello: 'Ahora vamos a jugar con las ondas: <b>agudo y grave</b>, una <b>carrera</b> del sonido y una <b>ambulancia</b> que pasa. 🚑',
      slides: [
        { t: 'Frequency 〰️', say: 'Frequency is the number of vibrations per second. It is measured in hertz.',
          html: `<p><b>Frequency</b> is the number of <b>vibrations per second</b>. It is measured in <b>hertz (Hz)</b>.</p><p>More vibrations → <b>higher</b> sound. Fewer vibrations → <b>lower</b> sound.</p>${ES('La <b>frecuencia</b> es el número de vibraciones por segundo y se mide en <b>hercios (Hz)</b>. Más vibraciones → sonido más <b>agudo</b>; menos → más <b>grave</b>.')}`,
          demo: { type: 'freq' }, check: ['More vibrations per second make the sound…', ['higher', 'lower', 'louder'], 'High frequency → high sound.', 'Move the slider to the right and listen.'] },
        { t: 'Low, medium, high 🎚️', say: 'Low frequency, medium frequency and high frequency.',
          html: `<p>Like the drawing in your notebook:</p>`, demo: { type: 'three' },
          check: ['A wave with many waves in the same space has…', ['high frequency', 'low frequency', 'no frequency'], 'Many waves = high frequency.', 'Count the waves in each drawing.'] },
        { t: 'Speed of sound 🏎️', say: 'The speed of propagation of sound depends on the physical medium. Air, 340 metres per second. Water, 1400. Steel, 5000. Vacuum, zero.',
          html: `<p>The <b>speed of propagation</b> of sound depends on the <b>physical medium</b>:</p><table class="spt"><tr><td>💨 air</td><td><b>340 m/s</b></td></tr><tr><td>💧 water</td><td><b>1,400 m/s</b></td></tr><tr><td>🔩 steel</td><td><b>5,000 m/s</b></td></tr><tr><td>🚀 vacuum</td><td><b>0 m/s</b></td></tr></table>${ES('La velocidad de propagación del sonido depende del <b>medio físico</b>: aire 340 m/s, agua 1.400 m/s, acero 5.000 m/s y vacío 0 m/s.')}`,
          demo: { type: 'race' }, check: ['Where is sound fastest?', ['steel', 'water', 'air'], 'Steel: 5,000 m/s.', 'Look at the race again.'] },
        { t: 'No sound in space 🚀', say: 'In a vacuum, like space, the speed of sound is zero. Sound cannot travel because there is nothing to vibrate.',
          html: `<p>In a <b>vacuum</b> (like space) the speed of sound is <b>0 m/s</b>: sound <b>can’t travel</b>, because there is nothing to vibrate.</p><div class="box" style="text-align:center;font-size:40px">🧑‍🚀 💬 ❌ 🧑‍🚀</div>${ES('En el <b>vacío</b> (como en el espacio) la velocidad del sonido es 0 m/s: el sonido no puede viajar porque no hay nada que vibre.')}`,
          check: ['Can sound travel in space (a vacuum)?', ['No, 0 m/s', 'Yes, 340 m/s', 'Yes, 5,000 m/s'], 'There is nothing to vibrate.', 'Remember: vacuum = 0 m/s.'] },
        { t: 'The Doppler effect 🚑', say: 'The Doppler effect is the change in frequency of a wave for an observer moving relative to its source. It is commonly heard when a vehicle sounding a siren approaches, passes and recedes.',
          html: `<p>The <b>Doppler effect</b> is the <b>change in frequency</b> of a wave for an observer moving relative to its source.</p><p>It is commonly heard when a vehicle sounding a <b>siren</b> approaches, passes and recedes.</p>${ES('El <b>efecto Doppler</b> es el cambio de frecuencia de una onda para un observador que se mueve respecto a la fuente. Se oye, por ejemplo, cuando una ambulancia con la sirena se acerca, pasa y se aleja.')}`,
          demo: { type: 'doppler' }, check: ['When the ambulance moves away, the siren sounds…', ['lower', 'higher', 'the same'], 'Receding → lower pitch.', 'Press the button and listen to the end.'] },
        { t: 'Key words 📒', say: 'Key words. Frequency. High. Low. Speed. Vacuum. Steel. Siren.', html: gloss(VOC2) }
      ] },
    { id: 's3', name: 'The way we hear', desc: 'El camino del sonido por el oído', ico: '👂', c: '--c3', gen: gen3,
      hello: 'Vamos a seguir al sonido en su <b>viaje por dentro del oído</b>, desde la oreja hasta el cerebro. 🧠',
      slides: [
        { t: 'The journey of sound 👂', say: 'Follow the sound from the air to the brain.', html: `<p>The ear has <b>3 parts</b>: <b>A</b> outer ear, <b>B</b> middle ear, <b>C</b> inner ear. Follow the sound!</p>`, demo: { type: 'journey' } },
        { t: 'A · The outer ear', say: 'Sound waves enter through the outer ear from the air, and move through the ear canal.',
          html: `${G.ear({ zone: 'A', zn: true })}${G.legend([1, 2])}<p>Sound waves <b>enter through the outer ear</b> (the <b>pinna</b>) from the air and move through the <b>ear canal</b>.</p>${ES('Las ondas sonoras entran por el <b>oído externo</b> (la oreja o pabellón) desde el aire y avanzan por el <b>conducto auditivo</b>.')}`,
          check: ['What is in the outer ear?', ['pinna and ear canal', 'cochlea and brain', 'hammer and anvil'], 'Outer ear: pinna + ear canal.', 'Look at zone A.'] },
        { t: 'B · The middle ear', say: 'Sound waves strike the eardrum, causing it to vibrate. Then the vibrations go through the hammer, anvil and stirrup.',
          html: `${G.ear({ zone: 'B', zn: true })}${G.legend([3, 4, 5, 6, 7])}<p>Sound waves strike the <b>eardrum</b>, causing it to <b>vibrate</b>. The vibrations go through the <b>hammer</b>, <b>anvil</b> and <b>stirrup</b> (three tiny bones).</p><div class="tip"><span>⭐</span><div>Fun fact: the stirrup is the <b>smallest bone</b> in the human body!</div></div>${ES('Las ondas chocan con el <b>tímpano</b> y lo hacen vibrar. Las vibraciones pasan por el <b>martillo</b>, el <b>yunque</b> y el <b>estribo</b>, tres huesecillos. El estribo es el hueso más pequeño del cuerpo. La <b>trompa de Eustaquio</b> (7) también está en esta zona.')}`,
          check: ['The three tiny bones are…', ['hammer, anvil and stirrup', 'pinna, canal and drum', 'cochlea and brain'], 'Hammer, anvil, stirrup.', 'Look at numbers 4, 5 and 6.'] },
        { t: 'C · The inner ear', say: 'The stirrup moves a vibrating membrane, which transmits the vibrations to the inner ear and into the cochlea. The cochlea converts them into electrical impulses.',
          html: `${G.ear({ zone: 'C', zn: true })}${G.legend([8])}<p>The stirrup moves a vibrating <b>membrane</b> (the oval window), which transmits the vibrations to the <b>inner ear</b> and into the <b>cochlea</b>.</p><p>The cochlea <b>converts</b> the vibrations into <b>electrical impulses</b>.</p>${ES('El estribo mueve una <b>membrana</b> (la ventana oval) que transmite las vibraciones al <b>oído interno</b> y a la <b>cóclea</b> (el caracol), que las convierte en <b>impulsos eléctricos</b>.')}`,
          check: ['What does the cochlea do?', ['It converts vibrations into electrical impulses', 'It collects sound from the air', 'It is a bone'], 'Cochlea → electrical impulses.', 'Read the last sentence again.'] },
        { t: 'The brain 🧠', say: 'The electrical impulses are transmitted to the brain. Then the brain interprets them as sound, and represents the image of the object that produced the sound.',
          html: `<p>The electrical impulses are transmitted to the <b>brain</b>.</p><p>The brain <b>interprets</b> them as sound and represents the <b>image of the object</b> that produced the sound.</p><div class="box" style="text-align:center;font-size:30px">🎻 → 👂 → ⚡ → 🧠 → 💭🎻</div>${ES('Los impulsos eléctricos llegan al <b>cerebro</b>, que los interpreta como sonido y «dibuja» la imagen del objeto que lo produjo: ¡por eso sabes que es un violín sin verlo!')}`,
          check: ['Who interprets the impulses as sound?', ['the brain', 'the eardrum', 'the pinna'], 'The brain!', 'Look at the end of the journey.'] },
        { t: 'Key words 📒', say: 'Key words. Pinna. Ear canal. Eardrum. Hammer. Anvil. Stirrup. Cochlea. Brain.', html: gloss(VOC3) }
      ] },
    { id: 's4', name: '4 properties of sound', desc: 'Altura, duración, intensidad y timbre', ico: '🎚️', c: '--c4', gen: gen4,
      hello: 'Todo sonido tiene <b>4 cualidades</b>. Aprenderás a reconocerlas <b>solo escuchando</b>. 👂',
      slides: [
        { t: 'There are 4 basic properties', say: 'There are four basic properties of sound: pitch, duration, intensity and timbre.',
          html: `<p>Every sound has <b>4 basic properties</b>: <b>pitch</b>, <b>duration</b>, <b>intensity</b> and <b>timbre</b>. Press <b>1</b> and <b>2</b> in each row: only that property changes.</p>`,
          demo: { type: 'props' }, check: ['Which property is measured in dB?', ['intensity', 'pitch', 'duration'], 'Intensity → decibels.', 'Look at the table.'] },
        { t: 'Pitch 🎚️', say: 'Pitch is the property that tells us the difference between a high sound and a low sound. The pitch is determined by the frequency of the sound.',
          html: `<p><b>Pitch</b> is the property that tells us the difference between a <b>high</b> sound and a <b>low</b> sound.</p><p>It is determined by the <b>frequency</b>. The unit is <b>hertz (Hz)</b>: the number of vibrations per second.</p>${ES('La <b>altura</b> nos dice si un sonido es <b>agudo</b> o <b>grave</b>. Depende de la <b>frecuencia</b>, que se mide en hercios (Hz): vibraciones por segundo.')}`,
          demo: { type: 'pitch2' }, check: ['Pitch tells us if a sound is…', ['high or low', 'loud or soft', 'long or short'], 'Pitch = high / low.', 'Press the two buttons.'] },
        { t: 'Frequency limits 🦇', say: 'Humans hear from 20 to 20000 hertz. Any sound below 20 hertz is called infrasound, and above 20000 hertz is called ultrasound.',
          html: `<p>Humans hear from <b>20</b> to <b>20,000 Hz</b>.</p><div class="lim"><div class="li inf">🐘<b>infrasound</b><small>below 20 Hz</small></div><div class="li aud">👂<b>we hear it</b><small>20 – 20,000 Hz</small></div><div class="li ult">🦇<b>ultrasound</b><small>above 20,000 Hz</small></div></div><p style="font-size:14px;color:var(--muted)">Elephants can hear infrasound; bats and dolphins use ultrasound.</p>${ES('Los humanos oímos de 20 a 20.000 Hz. Por debajo de 20 Hz son <b>infrasonidos</b> y por encima de 20.000 Hz, <b>ultrasonidos</b>. Los elefantes oyen infrasonidos; murciélagos y delfines usan ultrasonidos.')}`,
          check: ['A sound of 50,000 Hz is…', ['ultrasound', 'infrasound', 'a normal sound'], 'Above 20,000 Hz → ultrasound.', 'Look at the bat 🦇.'] },
        { t: 'Duration ⏱️', say: 'Duration is the property that tells us the difference between a short sound and a long sound. In music, the duration is written with note values.',
          html: `<p><b>Duration</b> tells us the difference between a <b>short</b> sound and a <b>long</b> sound.</p><p>It can be measured in seconds, minutes, hours… but in music we use <b>relative musical values</b>: the <b>note values</b>.</p>${ES('La <b>duración</b> nos dice si un sonido es <b>corto</b> o <b>largo</b>. Se puede medir en segundos, pero en música usamos valores relativos: las <b>figuras</b> (lo verás en el bloque 5).')}`,
          check: ['Short sound / long sound is…', ['duration', 'pitch', 'timbre'], 'Duration!', 'Read the first sentence.'] },
        { t: 'Intensity 🔊', say: 'Intensity is the loudness of a sound. It is determined by the wave amplitude, which is proportional to its energy. For an increase of 10 decibels, the energy is ten times greater.',
          html: `<p><b>Intensity</b> is the <b>loudness</b> of sound. How loud a sound seems is determined by the wave’s <b>amplitude</b>, which is proportional to its <b>energy</b>.</p><div class="rule">+10 dB → energy × 10</div>${ES('La <b>intensidad</b> es lo fuerte que suena. Depende de la <b>amplitud</b> de la onda (su altura), que es proporcional a la energía. Si aumentan 10 dB, la energía es <b>10 veces</b> mayor.')}`,
          demo: { type: 'loud' }, check: ['A taller wave (more amplitude) sounds…', ['louder', 'higher', 'longer'], 'More amplitude = louder.', 'Move the slider and look at the wave.'] },
        { t: 'Timbre 🎻', say: 'Timbre, or tone colour, tells us what source produced the sound.',
          html: `<p><b>Timbre</b> (<b>tone colour</b>) tells us <b>what source</b> produced the sound.</p>`, demo: { type: 'timbre' },
          check: ['Timbre tells us…', ['what source produced the sound', 'how long the sound is', 'how loud the sound is'], 'Timbre = tone colour = source.', 'Listen to the four instruments.'] },
        { t: 'Key words 📒', say: 'Key words. Pitch. Duration. Intensity. Timbre. Tone colour. Loud. Soft.', html: gloss(VOC4) }
      ] },
    { id: 's5', name: 'Note values', desc: 'Redonda, blanca, negra y corchea', ico: '♩', c: '--c5', gen: gen5,
      hello: 'La duración se escribe con <b>figuras</b>. Las vas a ver, oír y contar. 🎼',
      slides: [
        { t: 'Note values 🎼', say: 'A single musical sound written down is a note value. Whole note, half note, quarter note and eighth note.',
          html: `<p>A single musical sound written down is a <b>note value</b>. Each one lasts a number of <b>beats</b>:</p>`, demo: { type: 'nvtable' } },
        { t: 'The note tree 🌳', say: 'One whole note equals two half notes, four quarter notes or eight eighth notes.', html: `<p>Each note value is <b>half</b> of the one above it:</p>`, demo: { type: 'nvtree' },
          check: ['How many quarter notes are in a whole note?', ['4', '2', '8'], '1 whole = 4 quarters.', 'Look at the third row.'] },
        { t: 'Bars: 4/4 and 3/4 📏', say: 'In four four, each bar has four beats. In three four, each bar has three beats.',
          html: `<p>Music is divided into <b>bars</b>. The <b>time signature</b> tells us how many beats each bar has:</p><ul><li><b>4/4</b> → 4 beats in each bar</li><li><b>3/4</b> → 3 beats in each bar</li></ul>`, demo: { type: 'bars' },
          check: ['Which fills a 4/4 bar?', ['half + quarter + quarter', 'half + quarter', 'whole + half'], '2 + 1 + 1 = 4 beats.', 'Add the beats: they must make 4.'] },
        { t: 'Key words 📒', say: 'Key words. Note value. Whole note. Half note. Quarter note. Eighth note. Beat. Bar.', html: gloss(VOC5) }
      ] },
    { id: 's6', name: 'Ear training', desc: 'Dictados rítmicos y melódicos (Do, Mi, Sol)', ico: '🎧', c: '--c0', gen: gen6,
      hello: 'Como en clase: <b>dictados</b>. Escucha con atención… ¡y entrena el oído! 🎧',
      slides: [
        { t: 'Ear training 🎧', say: 'In a rhythmic dictation you write the rhythm you hear. In a melodic dictation you write the notes you hear.',
          html: `<p>In class you do two kinds of dictation:</p><ul><li>🥁 <b>Rhythmic dictation</b>: you write the <b>rhythm</b> you hear (note values).</li><li>🎹 <b>Melodic dictation</b>: you write the <b>notes</b> you hear (Do, Mi, Sol).</li></ul>${ES('En el <b>dictado rítmico</b> escribes el ritmo que oyes (las figuras). En el <b>dictado melódico</b> escribes las notas que oyes (Do, Mi, Sol).')}` },
        { t: 'Do, Mi, Sol 🎼', say: 'Do, Mi and Sol on the staff.', html: `<p>The notes of your melodic dictations:</p>`, demo: { type: 'dms' },
          check: ['Which is the highest note?', ['Sol', 'Mi', 'Do'], 'Sol is the highest of the three.', 'Play Do, Mi and Sol again.'] },
        { t: 'Rhythmic dictation: tips 🥁', say: 'Count one, two, three, four with the clicks, and follow the rhythm.', html: `<p>Count <b>1-2-3-4</b> with the clicks and follow the rhythm:</p>`, demo: { type: 'rdtips' } },
        { t: 'Melodic dictation: tips 🎹', say: 'For each note, ask yourself: does it go up or down?', html: `<p>For each note, ask yourself: does it go <b>up</b> ⬆️ or <b>down</b> ⬇️?</p>`, demo: { type: 'mdtips' } }
      ] }
  ]
};
startMates();
})();
