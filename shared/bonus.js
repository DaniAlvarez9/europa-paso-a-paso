/* Zona Bonus de «Estudia con Laura»: jefes de repaso con lo que más le cuesta.
   Compartido por todas las materias. Cada motor le pasa sus jefes y una función ask() que hace una pregunta.

   Jefe: {id, name, sub, mon:{c, shape, eyes, top, sym}, intro, taunts:[...], ouch:[...], friend,
          skills:[{k, w, f(nivel)}]}            (f devuelve lo que el motor sepa preguntar)
   Bonus.zone(host, {S, bosses, save, onFight(boss), intro})
   Bonus.fight(host, {S, boss, save, ask(host, entry, nivel, done), onExit(won)})
     ask llama a done({perfect, ok, errs, hints, revealed, label})
   Estado en S.bonus = {ids:[...], w:{jefe:{wins, good, last, next, best}}, sk:{'jefe:k':{n, ok}}, lv:{jefe:nivel}}
   Repaso espaciado: un jefe derrotado vuelve al cabo de 1, 3, 7, 14 y 30 días (si la pelea fue regular, al día siguiente). */
(function () {
'use strict';
const DAY = 86400000;
const pick = a => a[Math.floor(Math.random() * a.length)];
const day0 = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime() };
const dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- textos (la música los cambia a inglés) ---------- */
const TXT = {
  es: {
    zone: 'Zona Bonus', waiting: '¡Te espera!', back: '¡Ha vuelto! 😈', beaten: '✓ Derrotado', returns: d => d <= 1 ? 'vuelve mañana' : `vuelve en ${d} días`,
    trains: 'Entrena', fight: '⚔️ ¡A pelear!', rematch: '🔁 Revancha', album: 'Tu álbum de jefes', albumSub: n => `${n} de`,
    hp: 'Vida', next: '⚔️ ¡Siguiente ataque!', open: '🎁 ¡Abrir el cofre!', crit: '¡CRÍTICO!', hit: '¡Zas!', learn: 'Has pillado el truco',
    combo: n => `🔥 Combo x${n}`, ko: n => `¡Victoria contra ${n}!`, tap: 'Toca el cofre para abrirlo',
    won: (ok, n) => `${ok} de ${n} ataques perfectos.`, again: d => `Volverá ${d <= 1 ? 'mañana' : `dentro de ${d} días`} para ver si te acuerdas. ¡Así no se te olvida!`,
    sticker: 'Pegatina nueva para tu álbum', otherBoss: 'Otro jefe ⚔️', toPath: 'Volver al camino 🗺️', toZone: 'Volver a la Zona Bonus 🎁',
    leave: '¿Salir de la pelea? El jefe recuperará su vida.', laugh: ['¡Ja, ja, ja!', '¡Jo, jo!', '¡Je, je!', '¡Muajaja!'],
    ouch: ['¡Aaay!', '¡Uf, eso ha dolido!', '¡No puede ser!', '¡Grrr, qué buena eres!', '¡Mis puntos de vida!', '¡Ay, ay, ay!'],
    soft: ['Bah, eso casi ni lo he notado…', '¡Cosquillas!', 'Mmm… ¡pero sigo en pie!'], guess: '¡Probando botones no me ganas!',
    pending: n => n === 1 ? '¡1 jefe te espera!' : `¡${n} jefes te esperan!`, allDone: 'Todos derrotados. ¡Volverán pronto!',
    intro: 'Aquí viven los <b>jefes</b> de lo que más te cuesta. Cada acierto les quita vida; si aciertas a la primera, ¡golpe crítico! Al derrotarlos se abre su cofre. Y ojo: <b>vuelven</b> al cabo de unos días para ver si te acuerdas.',
    since: d => d
  },
  en: {
    zone: 'Bonus Zone', waiting: 'Waiting for you!', back: "It's back! 😈", beaten: 'Defeated ✓', returns: d => d <= 1 ? 'back tomorrow' : `back in ${d} days`,
    trains: 'Trains', fight: '⚔️ Fight!', rematch: '🔁 Rematch', album: 'Your boss sticker album', albumSub: n => `${n} of`,
    hp: 'HP', next: '⚔️ Next attack!', open: '🎁 Open the chest!', crit: 'CRITICAL!', hit: 'Bam!', learn: 'You got the trick',
    combo: n => `🔥 Combo x${n}`, ko: n => `You beat ${n}!`, tap: 'Tap the chest to open it',
    won: (ok, n) => `${ok} of ${n} perfect attacks.`, again: d => `It will come back ${d <= 1 ? 'tomorrow' : `in ${d} days`} to see if you remember. That way you won't forget!`,
    sticker: 'New sticker for your album', otherBoss: 'Another boss ⚔️', toPath: 'Back to the path 🗺️', toZone: 'Back to the Bonus Zone 🎁',
    leave: 'Leave the fight? The boss will get its HP back.', laugh: ['Ha, ha, ha!', 'Ho, ho!', 'Hee, hee!', 'Mwahaha!'],
    ouch: ['Ouch!', 'That hurt!', 'No way!', 'Grrr, you are good!', 'My HP!', 'Ow, ow, ow!'],
    soft: ['Pff, I barely felt that…', 'That tickles!', 'Hmm… but I am still standing!'], guess: 'Pressing buttons won’t beat me!',
    pending: n => n === 1 ? '1 boss is waiting!' : `${n} bosses are waiting!`, allDone: 'All defeated. They will be back soon!',
    intro: 'The <b>bosses</b> of what you find hardest live here. Every right answer takes away HP; get it right first time for a critical hit! Defeat them to open their chest. And watch out: they <b>come back</b> after a few days to check you remember.',
    since: d => d
  }
};
let T = TXT.es;

/* ---------- estado y repaso espaciado ---------- */
function st(S, bosses) {
  S.bonus = S.bonus || {}; const B = S.bonus;
  B.w = B.w || {}; B.sk = B.sk || {}; B.lv = B.lv || {}; fixB(B);
  if (bosses) B.ids = bosses.map(b => b.id);
  return B;
}
const ready = (S, b) => { const w = st(S).w[b.id]; return !w || !w.wins || Date.now() >= (w.next || 0) };
const daysLeft = (S, b) => { const w = st(S).w[b.id]; return w && w.next ? Math.max(1, Math.round((w.next - day0(Date.now())) / DAY)) : 0 };
const pending = (S, bosses) => bosses.filter(b => ready(S, b)).length;
/* Vuelta del jefe según cómo fue la pelea (aciertos a la primera):
   menos del 50 % → al día siguiente; 50–80 % → 2, 3, 5, 10, 20 días; 80 % o más → 3, 7, 14, 30, 45 días (según las peleas buenas seguidas). */
const GAP_MID = [2, 3, 5, 10, 20], GAP_TOP = [3, 7, 14, 30, 45];
function gapFor(acc, good) { if (acc < .5) return 1; const i = Math.min(Math.max(good, 1) - 1, 4); return acc >= .8 ? GAP_TOP[i] : GAP_MID[i] }
function fixW(w) { /* datos guardados con la regla anterior (todos volvían al día siguiente la primera vez) */
  if (!w || !w.wins || w.v === 2) return w;
  const acc = w.lastAcc != null ? w.lastAcc : (w.best || 0);
  w.good = acc < .5 ? 0 : Math.max(1, w.good || 1);
  if (w.last) w.next = Math.max(w.next || 0, day0(w.last) + gapFor(acc, w.good) * DAY);
  w.v = 2; return w;
}
function fixB(B) { if (B && B.w) Object.values(B.w).forEach(fixW); return B }

function weightOf(S, boss, e) {
  const s = st(S).sk[boss.id + ':' + e.k]; const w = e.w || 1;
  if (!s || !s.n) return w * 1.5;
  const miss = 1 - s.ok / s.n;
  return w * (0.4 + 2.2 * miss) * (s.n < 3 ? 1.3 : 1);
}
function pickSkill(S, boss, last) {
  let pool = boss.skills.filter(e => e.k !== last); if (!pool.length) pool = boss.skills;
  const ws = pool.map(e => weightOf(S, boss, e)), tot = ws.reduce((a, b) => a + b, 0);
  let r = Math.random() * tot; for (let i = 0; i < pool.length; i++) { r -= ws[i]; if (r <= 0) return pool[i] }
  return pool[pool.length - 1];
}

/* ---------- sonidos ---------- */
let AC;
function beep(seq, type = 'triangle', vol = .12, dur = .14) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    seq.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * dur * .8; o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + .02) });
  } catch (e) { }
}
const SND = {
  crit: () => beep([523, 784, 1047, 1319], 'square', .07, .09),
  hit: () => beep([440, 660], 'triangle', .12, .1),
  soft: () => beep([392], 'triangle', .08, .12),
  laugh: () => beep([330, 294, 262, 220], 'sawtooth', .04, .11),
  ko: () => beep([784, 659, 523, 392, 262], 'square', .06, .12),
  chest: () => beep([523, 659, 784, 1047, 1319, 1568], 'triangle', .1, .1)
};
function confetti(n = 70) {
  const c = document.createElement('div'); c.className = 'bx-conf'; const cols = ['#ffcf33', '#e07a10', '#2f6fd6', '#7a52c7', '#119c8f', '#d9467a', '#2fa866'];
  for (let i = 0; i < n; i++) { const e = document.createElement('i'); e.style.left = Math.random() * 100 + '%'; e.style.background = cols[i % cols.length]; e.style.animationDelay = Math.random() * .5 + 's'; e.style.animationDuration = 1.3 + Math.random() * .9 + 's'; e.style.transform = `rotate(${Math.random() * 360}deg)`; c.appendChild(e) }
  document.body.appendChild(c); setTimeout(() => c.remove(), 2800);
}

/* ---------- monstruos (SVG, simpáticos, no dan miedo) ---------- */
function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; const f = k < 0 ? 0 : 255, a = Math.abs(k); r = Math.round(r + (f - r) * a); g = Math.round(g + (f - g) * a); b = Math.round(b + (f - b) * a); return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1) }
const BODY = {
  blob: 'M70 30c30 0 47 22 47 51 0 29-19 43-47 43S23 110 23 81c0-29 17-51 47-51z',
  egg: 'M70 22c25 0 41 31 41 60 0 28-17 42-41 42S29 110 29 82c0-29 16-60 41-60z',
  box: 'M44 32h52q20 0 20 20v50q0 20-20 20H44q-20 0-20-20V52q0-20 20-20z',
  ghost: 'M26 80c0-29 19-50 44-50s44 21 44 50v42l-11-8-11 8-11-8-11 8-11-8-11 8-11-8-11 8z',
  wide: 'M70 40c34 0 52 18 52 42 0 26-20 40-52 40S18 108 18 82c0-24 18-42 52-42z'
};
const EYES = { 1: [[70, 70, 15]], 2: [[55, 70, 11], [85, 70, 11]], 3: [[50, 72, 8.5], [70, 62, 9], [90, 72, 8.5]] };
function monster(o, mood) {
  mood = mood || 'idle'; o = o || {};
  const c = o.c || '#7a52c7', dk = shade(c, -.35), lt = shade(c, .55), shape = BODY[o.shape] || BODY.blob, ink = '#2a1f33';
  const eyes = (EYES[o.eyes || 2]).map(([x, y, r]) => {
    if (mood === 'hit') return `<path d="M${x - r * .8} ${y - r * .5}l${r * .8} ${r * .5}-${r * .8} ${r * .5}" fill="none" stroke="${ink}" stroke-width="3.5" stroke-linecap="round" transform="${x < 70 ? '' : `rotate(180 ${x} ${y})`}"/>`;
    if (mood === 'ko') return `<path d="M${x - r * .6} ${y - r * .6}l${r * 1.2} ${r * 1.2}M${x + r * .6} ${y - r * .6}l-${r * 1.2} ${r * 1.2}" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/>`;
    if (mood === 'friend') return `<path d="M${x - r * .75} ${y + 2}q${r * .75} -${r * 1.1} ${r * 1.5} 0" fill="none" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/>`;
    const by = y - r * 1.12 - 5;
    const brow = mood !== 'idle' ? '' : x < 70 ? `<path d="M${x - r} ${by - 4}L${x + r * .7} ${by + 2}" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>`
      : x > 70 ? `<path d="M${x + r} ${by - 4}L${x - r * .7} ${by + 2}" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>`
      : `<path d="M${x - r} ${by}q${r} -5 ${2 * r} 0" fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>`;
    return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.12}" fill="#fff" stroke="${dk}" stroke-width="1.5"/><circle class="bx-pupil" cx="${x + r * .18}" cy="${y + r * .15}" r="${r * .52}" fill="${ink}"/><circle cx="${x + r * .38}" cy="${y - r * .12}" r="${r * .18}" fill="#fff"/>${brow}`;
  }).join('');
  const mouth = {
    idle: `<path d="M52 96q18 13 36 0z" fill="${ink}"/><path d="M57 97l4 6 3-5zM83 97l-4 6-3-5z" fill="#fff"/>`,
    hit: `<ellipse cx="70" cy="99" rx="7" ry="8" fill="${ink}"/>`,
    ko: `<path d="M54 100q4-5 8 0t8 0 8 0 8 0" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
    friend: `<path d="M54 94q16 15 32 0z" fill="${ink}"/><path d="M63 101q7 6 14 0q-7-4-14 0z" fill="#ff8fa3"/>`
  }[mood];
  const blush = mood === 'friend' || mood === 'hit' ? `<ellipse cx="42" cy="88" rx="7" ry="4" fill="#ff8fa3" opacity=".7"/><ellipse cx="98" cy="88" rx="7" ry="4" fill="#ff8fa3" opacity=".7"/>` : '';
  const topY = o.shape === 'egg' ? 24 : o.shape === 'wide' ? 42 : 32;
  const top = {
    horns: `<path d="M44 ${topY + 12}q-8-20 2-26 2 12 12 20z" fill="#ffe08a" stroke="${dk}" stroke-width="2"/><path d="M96 ${topY + 12}q8-20-2-26-2 12-12 20z" fill="#ffe08a" stroke="${dk}" stroke-width="2"/>`,
    antenna: `<path d="M70 ${topY + 2}V${topY - 16}" stroke="${dk}" stroke-width="3"/><circle cx="70" cy="${topY - 20}" r="6" fill="#ff5d73" stroke="#fff" stroke-width="2"><animate attributeName="opacity" values="1;.4;1" dur="1.2s" repeatCount="indefinite"/></circle>`,
    ears: `<path d="M38 ${topY + 18}l-4-26 22 14z" fill="${c}" stroke="${dk}" stroke-width="2"/><path d="M102 ${topY + 18}l4-26-22 14z" fill="${c}" stroke="${dk}" stroke-width="2"/>`,
    crown: `<path d="M48 ${topY + 4}l4-20 9 11 9-15 9 15 9-11 4 20z" fill="#ffcf33" stroke="#c98f00" stroke-width="2"/><circle cx="70" cy="${topY - 13}" r="3" fill="#ff5d73"/>`,
    hat: `<path d="M44 ${topY + 8}L74 ${topY - 30}l22 38z" fill="#3b2b7a" stroke="#fff" stroke-width="2"/><path d="M73 ${topY - 12}l2 4 4 .5-3 3 .8 4-3.8-2-3.8 2 .8-4-3-3 4-.5z" fill="#ffcf33"/>`,
    spikes: `<path d="M34 ${topY + 22}l6-16 8 10 8-16 7 14 7-16 7 16 7-14 8 16 8-10 6 16z" fill="${dk}"/>`,
    leaf: `<path d="M70 ${topY + 2}c-2-14 8-22 20-22-2 12-8 20-20 22z" fill="#5cc86c" stroke="#2f8a3f" stroke-width="2"/>`,
    headphones: `<path d="M26 ${topY + 34}C24 ${topY - 26} 116 ${topY - 26} 114 ${topY + 34}" fill="none" stroke="#2a1f33" stroke-width="7" stroke-linecap="round"/><rect x="14" y="${topY + 24}" width="20" height="32" rx="9" fill="#ff5d73" stroke="#2a1f33" stroke-width="3"/><rect x="106" y="${topY + 24}" width="20" height="32" rx="9" fill="#ff5d73" stroke="#2a1f33" stroke-width="3"/>`
  }[o.top] || '';
  const arms = `<g class="bx-arm l"><ellipse cx="22" cy="84" rx="9" ry="14" fill="${c}" stroke="${dk}" stroke-width="2.5" transform="rotate(25 22 84)"/></g><g class="bx-arm r"><ellipse cx="118" cy="84" rx="9" ry="14" fill="${c}" stroke="${dk}" stroke-width="2.5" transform="rotate(-25 118 84)"/></g>`;
  const feet = `<ellipse cx="52" cy="124" rx="13" ry="7" fill="${dk}"/><ellipse cx="88" cy="124" rx="13" ry="7" fill="${dk}"/>`;
  const belly = `<ellipse cx="70" cy="${o.shape === 'box' ? 113 : 112}" rx="23" ry="${o.shape === 'ghost' ? 9 : 11}" fill="${lt}" opacity=".95"/>`;
  const sym = o.sym ? `<text x="70" y="${o.shape === 'box' ? 118 : 117}" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="${o.sym.length > 3 ? 11 : 15}" fill="${dk}">${esc(o.sym)}</text>` : '';
  const stars = mood === 'ko' ? `<g class="bx-dizzy"><text x="40" y="${topY - 2}" font-size="14">⭐</text><text x="86" y="${topY - 6}" font-size="12">💫</text></g>` : '';
  const front = o.top === 'headphones';
  return `<svg viewBox="0 0 140 140" class="bx-svg">${feet}${arms}${front ? '' : top}<path d="${shape}" fill="${c}" stroke="${dk}" stroke-width="3"/><path d="${shape}" fill="url(#bxg)" opacity=".25"/>${front ? top : ''}${belly}${sym}${eyes}${blush}${mouth}${stars}<defs><radialGradient id="bxg" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs></svg>`;
}
function chest(open) {
  return `<svg viewBox="0 0 160 140" class="bx-chest-svg">${open ? `<g class="bx-rays">${Array(10).fill(0).map((_, i) => `<path d="M80 70L${80 + 90 * Math.cos(i * Math.PI / 5)} ${70 + 90 * Math.sin(i * Math.PI / 5)}L${80 + 90 * Math.cos(i * Math.PI / 5 + .22)} ${70 + 90 * Math.sin(i * Math.PI / 5 + .22)}z" fill="#ffe680" opacity=".55"/>`).join('')}</g>` : ''}
    <rect x="28" y="70" width="104" height="56" rx="8" fill="#b8692c" stroke="#6e3a12" stroke-width="4"/><rect x="28" y="88" width="104" height="10" fill="#ffcf33" stroke="#c98f00" stroke-width="2"/>
    <rect x="70" y="80" width="20" height="26" rx="4" fill="#ffcf33" stroke="#c98f00" stroke-width="2.5"/><circle cx="80" cy="92" r="3.5" fill="#6e3a12"/>
    ${open ? `<path d="M30 70l10-40h80l10 40z" fill="#3a1c06" opacity=".9"/><circle cx="62" cy="58" r="6" fill="#ffcf33"/><circle cx="82" cy="52" r="7" fill="#ffe680"/><circle cx="100" cy="60" r="5" fill="#ffcf33"/><path d="M26 30q54-30 108 0v8H26z" fill="#c97a3a" stroke="#6e3a12" stroke-width="4" transform="rotate(-8 80 30)"/>`
      : `<path d="M28 70q0-30 52-30t52 30z" fill="#c97a3a" stroke="#6e3a12" stroke-width="4"/><path d="M28 70h104" stroke="#ffcf33" stroke-width="6"/>`}
  </svg>`;
}

/* ---------- Zona Bonus: lista de jefes y álbum ---------- */
function zone(host, o) {
  const S = o.S, B = st(S, o.bosses); if (o.save) o.save();
  const card = b => {
    const w = B.w[b.id], r = ready(S, b), done = w && w.wins;
    const chip = !done ? `<span class="bx-chip bx-new">${T.waiting}</span>` : r ? `<span class="bx-chip bx-back">${T.back}</span>` : `<span class="bx-chip bx-ok">${T.beaten}</span><span class="bx-chip bx-wait">⏳ ${T.returns(daysLeft(S, b))}</span>`;
    const crowns = done ? `<span class="bx-crowns">${w.wins > 3 ? '👑×' + w.wins : '👑'.repeat(w.wins)}</span>` : '';
    return `<button class="bx-card ${r ? 'bx-ready' : 'bx-rest'}" data-b="${b.id}" style="--mc:${b.mon.c}">
      <div class="bx-cmon ${r ? 'bx-idle' : ''}">${monster(b.mon, r ? 'idle' : 'friend')}</div>
      <div class="bx-cinfo"><h3>${esc(b.name)}</h3><p>${T.trains}: ${b.sub}</p><div class="bx-crow">${chip}${crowns}</div></div>
      <span class="bx-go">${r ? T.fight : T.rematch}</span></button>`;
  };
  const got = o.bosses.filter(b => B.w[b.id] && B.w[b.id].wins);
  host.innerHTML = `<div class="bx-zone">
    <div class="bx-hero"><div class="bx-hchest">${chest(false)}</div><div class="bx-hint">${o.intro || T.intro}</div></div>
    <div class="bx-list">${o.bosses.map(card).join('')}</div>
    <h3 class="bx-alt">📒 ${T.album} <small>${T.albumSub(got.length)} ${o.bosses.length}</small></h3>
    <div class="bx-album">${o.bosses.map(b => { const w = B.w[b.id]; return w && w.wins ? `<div class="bx-stk" style="--mc:${b.mon.c}">${monster(b.mon, 'friend')}<b>${esc(b.name)}</b></div>` : `<div class="bx-stk bx-lock">${monster(b.mon, 'idle')}<b>?</b></div>` }).join('')}</div>
  </div>`;
  host.querySelectorAll('.bx-card').forEach(el => el.onclick = () => o.onFight(o.bosses.find(b => b.id === el.dataset.b)));
}

/* ---------- la pelea ---------- */
function fight(host, o) {
  const S = o.S, boss = o.boss, B = st(S); const MAX = o.hp || 100;
  let hp = MAX, n = 0, perfects = 0, combo = 0, last = null, lvl = B.lv[boss.id] || 2, upRow = 0, downRow = 0, over = false, crits = 0;
  const t0 = Date.now();
  if (window.Cuenta) Cuenta.ev('boss-start', { id: boss.id, l: boss.name });
  host.innerHTML = `<div class="bx-fight" style="--mc:${boss.mon.c}">
    <div class="bx-arena"><div class="bx-mon bx-idle">${monster(boss.mon, 'idle')}</div><div class="bx-pop"></div>
      <div class="bx-info"><div class="bx-hp"><i style="width:100%"></i><span>${T.hp} ${MAX}</span></div><div class="bx-say"></div><div class="bx-combo"></div></div></div>
    <div class="bx-q"></div><div class="bx-after"></div></div>`;
  const $ = s => host.querySelector(s);
  const say = (html, kind) => { const el = $('.bx-say'); el.className = 'bx-say ' + (kind ? 'bx-' + kind : ''); el.innerHTML = html; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '' };
  const top = () => { const f = $('.bx-fight'), sc = f && f.parentElement; if (sc) sc.scrollTop = 0; else f.scrollIntoView({ block: 'start' }) };
  const setMood = (m, cls) => { const el = $('.bx-mon'); el.innerHTML = monster(boss.mon, m); el.className = 'bx-mon ' + (cls || '').split(' ').filter(Boolean).map(c => 'bx-' + c).join(' '); };
  const pop = (txt, big) => { const el = $('.bx-pop'); el.innerHTML = `<span class="${big ? 'bx-big' : ''}">${txt}</span>`; el.firstChild.addEventListener('animationend', () => { if (el.firstChild) el.firstChild.remove() }) };
  const drawHP = () => { const p = Math.max(0, hp) / MAX * 100; $('.bx-hp i').style.width = p + '%'; $('.bx-hp i').style.background = p > 50 ? 'linear-gradient(90deg,#2fa866,#7ed957)' : p > 25 ? 'linear-gradient(90deg,#e0a800,#ffcf33)' : 'linear-gradient(90deg,#e0484d,#ff7a7a)'; $('.bx-hp span').textContent = `${T.hp} ${Math.max(0, hp)}` };
  say(boss.intro);
  o.live && o.live(true);

  function round() {
    if (over) return;
    $('.bx-after').innerHTML = '';
    const e = pickSkill(S, boss, last); last = e.k;
    const qh = $('.bx-q'); qh.innerHTML = '';
    o.ask(qh, e, lvl, r => result(e, r));
    top();
  }
  function result(e, r) {
    n++;
    const key = boss.id + ':' + e.k, sk = B.sk[key] = B.sk[key] || { n: 0, ok: 0 }; sk.n++; if (r.perfect) sk.ok++;
    if (r.perfect) { upRow++; downRow = 0; if (upRow >= 2 && lvl < 3) { lvl++; upRow = 0 } } else { upRow = 0; if (!r.ok || r.errs > 2) { downRow++; if (downRow >= 2 && lvl > 1) { lvl--; downRow = 0 } } }
    B.lv[boss.id] = lvl;
    if (window.Cuenta) Cuenta.ev('q', { b: 'bonus', m: 'bonus', id: 'bonus:' + boss.id + ':' + e.k, l: r.label || e.k, boss: boss.id, ok: !!r.perfect, first: true, errs: r.errs || 0, hints: r.hints || 0, rev: !!r.revealed });
    let dmg;
    if (r.perfect && !r.hints) { combo++; perfects++; crits++; dmg = 25 + Math.min(15, (combo - 1) * 5); setMood('hit', 'hit crit'); pop(`−${dmg} ${T.crit}`, true); SND.crit(); say(pick(boss.ouch || T.ouch), 'hurt') }
    else if (r.ok && !r.errs) { perfects++; combo = 0; dmg = 15; setMood('hit', 'hit'); pop(`−${dmg} ${T.hit}`); SND.hit(); say(pick(boss.ouch || T.ouch), 'hurt') }
    else if (r.ok && r.errs === 1) { combo = 0; dmg = 10; setMood('hit', 'hit'); pop(`−${dmg} ${T.hit}`); SND.hit(); say(`${pick(T.soft)} ${pick(boss.taunts)}`, 'taunt') }
    else if (r.ok) { combo = 0; dmg = 5; setMood('idle', 'laugh'); pop(`−${dmg}`); SND.laugh(); say(`${pick(T.laugh)} ${T.guess} ${pick(boss.taunts)}`, 'taunt') }
    else { combo = 0; dmg = r.revealed ? 5 : 3; setMood('idle', 'laugh'); pop(`−${dmg}${r.revealed ? ' ' + T.learn : ''}`); SND.laugh(); say(`${pick(T.laugh)} ${pick(boss.taunts)}`, 'taunt') }
    $('.bx-combo').textContent = combo >= 2 ? T.combo(combo) : '';
    hp -= dmg; drawHP(); o.save && o.save();
    setTimeout(() => { if (!over && hp > 0) setMood('idle', 'idle') }, 900);
    if (hp <= 0) return ko();
    $('.bx-after').innerHTML = `<button class="bx-btn" id="bxn">${T.next}</button>`;
    $('#bxn').onclick = round; setTimeout(() => $('#bxn') && $('#bxn').scrollIntoView({ block: 'end', behavior: 'smooth' }), 80);
  }
  function ko() {
    over = true; o.live && o.live(false);
    const acc = perfects / n, w = B.w[boss.id] = B.w[boss.id] || { wins: 0, good: 0 };
    w.wins++; w.good = acc >= .5 ? (w.good || 0) + 1 : 0; w.last = Date.now(); w.best = Math.max(w.best || 0, acc); w.lastAcc = acc; w.v = 2;
    const dk = dayKey(Date.now()); B.days = B.days || {}; B.days[dk] = (B.days[dk] || 0) + 1;
    const gap = gapFor(acc, w.good); w.next = day0(Date.now()) + gap * DAY;
    o.save && o.save();
    if (window.Cuenta) Cuenta.ev('boss', { id: boss.id, l: boss.name, won: true, n, perfect: perfects, crit: crits, s: Math.round((Date.now() - t0) / 1000), gap });
    setMood('ko', 'ko'); SND.ko();
    say(boss.friend, 'friend');
    $('.bx-after').innerHTML = `<button class="bx-btn bx-gold" id="bxo">${T.open}</button>`;
    $('#bxo').onclick = () => openChest(gap, w);
    setTimeout(() => $('#bxo') && $('#bxo').scrollIntoView({ block: 'end', behavior: 'smooth' }), 80);
  }
  function openChest(gap, w) {
    const ov = document.createElement('div'); ov.className = 'bx-over';
    ov.innerHTML = `<div class="bx-sheet"><h2>${T.ko(esc(boss.name))}</h2><p>${T.tap}</p><button class="bx-chest" aria-label="Cofre">${chest(false)}</button></div>`;
    document.body.appendChild(ov);
    ov.querySelector('.bx-chest').onclick = function () {
      this.onclick = null; this.classList.add('bx-shake'); SND.chest();
      setTimeout(() => {
        this.innerHTML = chest(true); this.classList.remove('bx-shake'); this.classList.add('bx-open'); confetti();
        const first = w.wins === 1;
        ov.querySelector('.bx-sheet').insertAdjacentHTML('beforeend', `<div class="bx-prize" style="--mc:${boss.mon.c}">
          <div class="bx-stk bx-big">${monster(boss.mon, 'friend')}<b>${esc(boss.name)}</b></div>
          <p class="bx-pt">${first ? '✨ ' + T.sticker : '👑 ×' + w.wins}</p>
          <p>${T.won(perfects, n)} ${T.again(gap)}</p>
          <button class="bx-btn" id="bxz">${T.otherBoss}</button><button class="bx-btn bx-light" id="bxp">${T.toPath}</button></div>`);
        ov.querySelector('p').remove();
        ov.querySelector('#bxz').onclick = () => { ov.remove(); o.onExit && o.onExit('zone') };
        ov.querySelector('#bxp').onclick = () => { ov.remove(); o.onExit && o.onExit('path') };
      }, 700);
    };
  }
  drawHP(); setTimeout(round, 350);
  return { get live() { return !over && n > 0 } };
}

/* ---------- etiqueta para el camino y la portada ---------- */
function summary(S, bosses) { const p = pending(S, bosses); return { pending: p, text: p ? T.pending(p) : T.allDone } }

window.Bonus = { dayKey, fixB, gapFor, zone, fight, monster, chest, pending, ready, summary, state: st, lang: l => { T = TXT[l] || TXT.es }, get T() { return T }, confetti, SND };
})();
