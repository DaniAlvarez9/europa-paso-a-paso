/* Motor de sonido de Música para «Estudia con Laura».
   Todo se sintetiza en el navegador con Web Audio (no hay archivos de audio):
   notas con distintos timbres, ruidos, silencio, un osciloscopio en directo y dibujos de ondas en SVG.
   Uso: Aud.play({k:'note', f:262, t:'flute', d:1.5}) · Aud.play({k:'noise', n:'rumble', d:1.5}) · Aud.play({k:'sil', d:2})
        Aud.scope(canvas) · Aud.wave('sine'|'rich'|'square'|'noise'|'flat', {...}) · Aud.sayEN('vibrate') */
(function () {
'use strict';
let AC = null, OUT = null, AN = null, live = [], unlocked = false;

/* En iPhone/iPad: modo «reproducción» para que suene aunque el interruptor de silencio esté activado
   (navigator.audioSession en Safari 16.4+ y, como respaldo, un <audio> silencioso en bucle). */
const SILENT = 'data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
function unlock() {
  try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback' } catch (e) { }
  if (unlocked) return; unlocked = true;
  try { const a = new Audio(SILENT); a.loop = true; a.setAttribute('playsinline', ''); a.volume = .01; const pr = a.play(); if (pr && pr.catch) pr.catch(() => { unlocked = false }) } catch (e) { unlocked = false }
}
function ctx() {
  unlock();
  if (!AC) {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    OUT = AC.createGain(); OUT.gain.value = 1;
    const comp = AC.createDynamicsCompressor();          /* sube lo flojo y evita saturar */
    comp.threshold.value = -10; comp.knee.value = 6; comp.ratio.value = 6; comp.attack.value = .003; comp.release.value = .25;
    const mk = AC.createGain(); mk.gain.value = 1.5;
    const lim = AC.createDynamicsCompressor();           /* limitador final: nada pasa de ~0 dB */
    lim.threshold.value = -4; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .0005; lim.release.value = .08;
    const trim = AC.createGain(); trim.gain.value = .9;
    AN = AC.createAnalyser(); AN.fftSize = 2048;
    OUT.connect(comp); comp.connect(mk); mk.connect(lim); lim.connect(trim); trim.connect(AN); AN.connect(AC.destination);
  }
  if (AC.state !== 'running') { try { AC.resume() } catch (e) { } }      /* «suspended» o «interrupted» (iOS tras bloquear) */
  return AC;
}
['pointerdown', 'touchend', 'keydown'].forEach(t => addEventListener(t, () => { unlock(); if (AC && AC.state !== 'running') { try { AC.resume() } catch (e) { } } }, { capture: true, passive: true }));
function stop() { live.forEach(n => { try { n.stop() } catch (e) { } }); live = [] }
const keep = n => { live.push(n); n.onended = () => { live = live.filter(x => x !== n) }; return n };

/* ---------- notas ---------- */
const HARM = {
  pure: [0, 1],
  flute: [0, 1, .22, .06, .02],
  /* versiones con armónicos para notas graves: el altavoz del móvil casi no reproduce por debajo de ~300 Hz,
     pero el oído sigue oyendo la misma altura gracias a los armónicos */
  pureLow: [0, 1, .55, .3, .12],
  fluteLow: [0, 1, .6, .3, .12, .05],
  piano: [0, 1, .55, .3, .18, .1, .06, .03],
  organ: [0, 1, .9, .5, .45, .3, .2, .15, .1],
  violin: [0, 1, .62, .45, .35, .28, .22, .18, .14, .1, .08],
  clarinet: [0, 1, 0, .55, 0, .35, 0, .2, 0, .1]
};
function note(f, d, t, v, at) {
  const c = ctx(), t0 = c.currentTime + .02 + (at || 0), g = c.createGain(), vol = v == null ? 1 : v;
  g.connect(OUT);
  if (t === 'guitar' || t === 'uke') return pluck(f, d, g, t0, vol, t === 'uke' ? .993 : .996);
  if (t === 'click') { const o = keep(c.createOscillator()); o.frequency.value = f || 1500; o.type = 'square'; g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.18 * vol, t0 + .002); g.gain.exponentialRampToValueAtTime(.0001, t0 + .05); o.connect(g); o.start(t0); o.stop(t0 + .06); return t0 + .06 }
  if (t === 'wood') { const o = keep(c.createOscillator()); o.frequency.value = f || 800; o.type = 'sine'; g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.5 * vol, t0 + .003); g.gain.setValueAtTime(.5 * vol, t0 + Math.max(.02, d - .06)); g.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(g); o.start(t0); o.stop(t0 + d + .02); return t0 + d }
  const o = keep(c.createOscillator());
  const h = (f < 330 && (t === 'pure' || t === 'flute') ? HARM[t + 'Low'] : HARM[t]) || HARM.pure, real = new Float32Array(h.length), imag = Float32Array.from(h);
  o.setPeriodicWave(c.createPeriodicWave(real, imag));
  o.frequency.value = f;
  if (t === 'flute' || t === 'violin') { const l = keep(c.createOscillator()), lg = c.createGain(); l.frequency.value = t === 'flute' ? 5 : 6; lg.gain.value = f * .006; l.connect(lg).connect(o.frequency); l.start(t0); l.stop(t0 + d + .3) }
  const peak = (t === 'pure' ? .32 : t === 'piano' ? .34 : .26) * vol, att = t === 'violin' ? .12 : t === 'flute' ? .08 : .03;
  g.gain.setValueAtTime(.0001, t0);
  if (t === 'piano') { g.gain.exponentialRampToValueAtTime(peak, t0 + .01); g.gain.exponentialRampToValueAtTime(peak * .35, t0 + Math.min(d * .5, .5)); g.gain.exponentialRampToValueAtTime(.0001, t0 + d) }
  else { const att2 = Math.min(att, d * .3); g.gain.exponentialRampToValueAtTime(peak, t0 + att2); g.gain.setValueAtTime(peak, Math.max(t0 + att2 + .005, t0 + d - .15)); g.gain.exponentialRampToValueAtTime(.0001, t0 + d) }
  o.connect(g); o.start(t0); o.stop(t0 + d + .05);
  return t0 + d;
}
function pluck(f, d, g, t0, vol, dec) { /* cuerda pulsada (Karplus-Strong) */
  const c = ctx(), sr = c.sampleRate, n = Math.round(sr * d), N = Math.round(sr / f), b = c.createBuffer(1, n, sr), x = b.getChannelData(0);
  for (let i = 0; i < N; i++) x[i] = Math.random() * 2 - 1;
  for (let i = N; i < n; i++) x[i] = (dec || .996) * .5 * (x[i - N] + x[i - N + 1]);
  const s = keep(c.createBufferSource()); s.buffer = b; g.gain.value = .45 * (vol == null ? 1 : vol); s.connect(g); s.start(t0);
  return t0 + d;
}

/* ---------- ruidos ---------- */
function noiseBuf(kind, d) {
  const c = ctx(), sr = c.sampleRate, n = Math.round(sr * d), b = c.createBuffer(1, n, sr), x = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < n; i++) {
    const w = Math.random() * 2 - 1;
    if (kind === 'rumble') { last = (last + .02 * w) / 1.02; x[i] = last * 3.5 }
    else if (kind === 'rain') { if (Math.random() < .0016) last = .6 + Math.random() * .4; else last *= .996; x[i] = w * last }
    else x[i] = w;
  }
  if (kind === 'crash') for (let i = 0; i < n; i++) x[i] *= Math.exp(-i / (sr * .35)) * (1 + .6 * Math.sin(i / 37));
  return b;
}
function noise(kind, d) {
  const c = ctx(), t0 = c.currentTime + .02, g = c.createGain(), s = keep(c.createBufferSource());
  s.buffer = noiseBuf(kind, d);
  let node = s;
  if (kind === 'rumble') { const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; node.connect(lp); node = lp }
  if (kind === 'wind') { const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = .9; bp.frequency.setValueAtTime(300, t0); bp.frequency.linearRampToValueAtTime(1400, t0 + d / 2); bp.frequency.linearRampToValueAtTime(400, t0 + d); node.connect(bp); node = bp }
  if (kind === 'drill') { const o = keep(c.createOscillator()); o.type = 'sawtooth'; for (let k = 0; k * .04 < d; k++) o.frequency.setValueAtTime(90 + Math.random() * 260, t0 + k * .04); const og = c.createGain(); og.gain.value = .5; o.connect(og).connect(g); o.start(t0); o.stop(t0 + d) }
  const vol = { static: .2, rumble: .6, crash: .32, rain: .5, wind: .8, drill: .18 }[kind] || .3;
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .02); g.gain.setValueAtTime(vol, t0 + d - .12); g.gain.exponentialRampToValueAtTime(.0001, t0 + d);
  node.connect(g); g.connect(OUT); s.start(t0); s.stop(t0 + d);
  return t0 + d;
}

/* ---------- reproducir (devuelve una promesa que termina al acabar el sonido) ---------- */
function play(snd) {
  ctx(); stop();
  const d = snd.d || 1.5;
  if (snd.k === 'note') note(snd.f || 262, d, snd.t || 'pure');
  else if (snd.k === 'noise') noise(snd.n || 'static', d);
  else if (snd.k === 'seq') { /* notas seguidas: [{f, d, t?, v?, gap?}] · f:0 = silencio */ let t = 0; snd.notes.forEach(n => { if (n.f) note(n.f, n.len || n.d, n.t || snd.t || 'piano', n.v, t); t += n.d + (n.gap || 0) }); return new Promise(r => setTimeout(r, t * 1000 + 150)) }
  else if (snd.k === 'doppler') return doppler(snd);
  else if (snd.k === 'strum') { snd.f.forEach((f, i) => note(f, 2.2, 'uke', .8, i * .035)); return new Promise(r => setTimeout(r, 900)) }
  return new Promise(r => setTimeout(r, d * 1000 + 80));
}

/* ---------- tono continuo (para los controles deslizantes) ---------- */
function hold(f, t, v) {
  const c = ctx(); stop();
  const o = c.createOscillator(), g = c.createGain(), h = HARM[(t || 'pure') + 'Low'] || HARM[t] || HARM.pure;
  o.setPeriodicWave(c.createPeriodicWave(new Float32Array(h.length), Float32Array.from(h)));
  o.frequency.value = f; g.gain.setValueAtTime(.0001, c.currentTime); g.gain.exponentialRampToValueAtTime(.3 * (v == null ? 1 : v), c.currentTime + .05);
  o.connect(g).connect(OUT); o.start();
  return {
    freq: x => o.frequency.setTargetAtTime(x, c.currentTime, .03),
    vol: x => g.gain.setTargetAtTime(Math.max(.0001, .3 * x), c.currentTime, .03),
    stop: () => { try { g.gain.setTargetAtTime(.0001, c.currentTime, .04); o.stop(c.currentTime + .25) } catch (e) { } }
  };
}

/* ---------- sirena que pasa (efecto Doppler) ---------- */
function doppler(o) {
  const c = ctx(), d = o.d || 4, t0 = c.currentTime + .03, dir = o.dir || 'pass', osc = keep(c.createOscillator()), g = c.createGain();
  osc.type = 'triangle';
  const N = Math.round(d / .05);
  for (let i = 0; i <= N; i++) {
    const x = i / N, tt = t0 + x * d;
    const pos = dir === 'approach' ? x - 1 : dir === 'recede' ? x : 2 * x - 1;      /* -1 lejos (viene) · 0 delante · 1 lejos (se va) */
    const k = 1 - .1 * Math.tanh(pos * 4), base = (Math.floor(x * d / .45) % 2) ? 600 : 760;
    osc.frequency.setValueAtTime(base * k, tt);
    g.gain.setValueAtTime(.05 + .3 / (1 + 7 * pos * pos), tt);
  }
  osc.connect(g).connect(OUT); osc.start(t0); osc.stop(t0 + d);
  if (o.onPos) { const s0 = performance.now(); const fr = n => { const x = (n - s0) / (d * 1000); if (x > 1) return o.onPos(1); o.onPos(x); requestAnimationFrame(fr) }; requestAnimationFrame(fr) }
  return new Promise(r => setTimeout(r, d * 1000 + 100));
}

/* ---------- osciloscopio en directo ---------- */
function scope(cv, opt = {}) {
  const color = opt.color || '#7a52c7', dpr = Math.min(2, devicePixelRatio || 1), buf = new Float32Array(2048);
  function size() { cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr }
  size();
  function frame() {
    if (!cv.isConnected) return;
    if (cv.width !== Math.round(cv.clientWidth * dpr)) size();
    const g = cv.getContext('2d'), W = cv.width, H = cv.height;
    g.clearRect(0, 0, W, H);
    g.strokeStyle = 'rgba(0,0,0,.08)'; g.lineWidth = dpr; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
    let n = 0, peak = 0;
    if (AN) { AN.getFloatTimeDomainData(buf); for (let i = 0; i < buf.length; i++) peak = Math.max(peak, Math.abs(buf[i])) }
    const len = opt.len || 900;
    if (AN && peak > .003) { for (let i = 1; i < buf.length - len; i++) if (buf[i - 1] < 0 && buf[i] >= 0) { n = i; break } }
    const sc = (H * .42) / Math.max(.18, peak);
    g.strokeStyle = color; g.lineWidth = 3 * dpr; g.lineJoin = 'round'; g.beginPath();
    for (let i = 0; i < len; i++) { const v = AN && peak > .003 ? buf[n + i] : 0, x = i / (len - 1) * W, y = H / 2 - v * sc; i ? g.lineTo(x, y) : g.moveTo(x, y) }
    g.stroke();
    requestAnimationFrame(frame);
  }
  frame();
}

/* ---------- dibujos de ondas (SVG) ---------- */
function rng(seed) { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280 }
function wave(kind, o = {}) {
  const W = o.w || 280, H = o.h || 90, cyc = o.cyc || 3, amp = (o.amp || 1) * H * .4, col = o.color || 'currentColor', N = 240, r = rng(o.seed || 7);
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const x = i / N, a = 2 * Math.PI * cyc * x;
    let y = 0;
    if (kind === 'sine') y = Math.sin(a);
    else if (kind === 'rich') y = (Math.sin(a) + .45 * Math.sin(2 * a + .6) + .25 * Math.sin(3 * a + 1.2)) / 1.45;
    else if (kind === 'square') y = Math.tanh(4 * Math.sin(a));
    else if (kind === 'noise') y = (r() * 2 - 1) * (.35 + .65 * r());
    pts.push([x * W, H / 2 - y * amp]);
  }
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  return `<svg class="wv" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:${o.hpx || H}px"><line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}" stroke="rgba(0,0,0,.1)" stroke-width="1"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${o.sw || 3}" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
}

/* ---------- pronunciación en inglés ---------- */
function sayEN(t) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = .9; const vs = speechSynthesis.getVoices(); const v = vs.find(v => v.lang && v.lang.replace('_', '-') === 'en-GB') || vs.find(v => v.lang && v.lang.startsWith('en')); if (v) u.voice = v; speechSynthesis.speak(u) } catch (e) { } }

window.Aud = { ctx, play, stop, scope, wave, sayEN, note, noise, hold };
})();
