/* Motor de Lengua para «Estudia con Laura». Va encima de /matematicas/motor.js (usa M).
   - LG.game(cfg): puntos, rangos, meta diaria, racha de días, medallas y avisos; panel de la portada con la sala de juegos.
   - LG.arcade(host, bloque, api, G): minijuego arcade del bloque (cartas que caen y cestas), con niveles, récords,
     medallas de bronce, plata y oro, y repaso de los fallos al terminar.
   - Pasos nuevos para los ejercicios: tapw (tocar palabras), multi (marcar varias), detector (preguntas sí/no), order (ordenar).
   Estado propio en S: xp, days{fecha:n}, med{id:fecha}, row, arc{juego:{b1,b2…(récords por nivel), p(partidas)}}. */
(function () {
'use strict';
const { pick, shuffle } = M;
const { tone, confetti } = M.ui;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = h => String(h).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => dayKey(new Date());

/* =====================================================================================
   Pasos nuevos
   ===================================================================================== */
function tokens(text) { return String(text).split(/\s+/).filter(Boolean).map(w => ({ w, n: norm(w) })) }
function groups(T, targets) {
  return targets.map(ph => {
    const pw = String(ph).split(/\s+/).map(norm).filter(Boolean);
    for (let i = 0; i + pw.length <= T.length; i++) if (pw.every((p, j) => T[i + j].n === p)) return pw.map((_, j) => i + j);
    return null;
  });
}
/* tocar la palabra (o palabras) que se piden: st = {q, text, targets:[frase...], au?, why(palabra)?, more?, hints?} */
M.addType('tapw', (w, st, api) => {
  const T = tokens(st.text), G = groups(T, st.targets), own = {}, found = new Set();
  G.forEach((g, gi) => (g || []).forEach(i => own[i] = gi));
  w.innerHTML = `<div class="q">${st.q}</div><div class="twrap">${T.map((t, i) => `<span class="tw" data-i="${i}">${esc(t.w)}</span>`).join(' ')}</div>${st.au ? `<div class="au" style="text-align:center;margin-top:-2px">${st.au}</div>` : ''}`;
  const el = i => w.querySelector(`.tw[data-i="${i}"]`);
  api.setHint(k => {
    if (st.hints && k < st.hints.length) return st.hints[k];
    const gi = G.findIndex((g, j) => g && !found.has(j)); if (gi >= 0) G[gi].forEach(i => el(i).classList.add('hint'));
    return 'Mira la palabra que parpadea.';
  });
  w.querySelectorAll('.tw').forEach(t => t.onclick = () => {
    const i = +t.dataset.i, gi = own[i];
    if (gi != null) {
      if (found.has(gi)) return; found.add(gi);
      G[gi].forEach(j => { el(j).classList.remove('hint'); el(j).classList.add('ok') });
      if (found.size === G.length) { w.querySelectorAll('.tw').forEach(x => x.onclick = null); api.right(st.okMsg); api.next() }
      else { tone(true); api.say('okk', st.more || '¡Esa es! Te falta otra.', 'happy') }
    } else { t.classList.add('no'); setTimeout(() => t.classList.remove('no'), 650); api.wrong(st.why ? st.why(T[i].w) : 'Esa no es. Lee la frase otra vez despacio.') }
  });
});
/* marcar todas las correctas: st = {q, pre?, opts, ok:[índices], keep?, whyExtra(índices)?, hints?} */
M.addType('multi', (w, st, api) => {
  const order = st.keep ? st.opts.map((_, i) => i) : shuffle(st.opts.map((_, i) => i)), sel = new Set(), good = new Set(st.ok);
  w.innerHTML = `<div class="q">${st.q}</div>${st.pre || ''}<div class="mopts">${order.map(i => `<button data-i="${i}"><i></i><span>${st.opts[i]}</span></button>`).join('')}</div><button class="big" style="margin-top:10px">Comprobar</button>`;
  api.setHint(k => (st.hints || [])[k]);
  w.querySelectorAll('.mopts button').forEach(b => b.onclick = () => { const i = +b.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle('on'); b.querySelector('i').textContent = sel.has(i) ? '✓' : '' });
  const go = w.querySelector('.big');
  go.onclick = () => {
    const extra = [...sel].filter(i => !good.has(i)), miss = [...good].filter(i => !sel.has(i));
    if (!extra.length && !miss.length) {
      w.querySelectorAll('.mopts button').forEach(b => { b.onclick = null; if (sel.has(+b.dataset.i)) { b.classList.remove('on'); b.classList.add('ok') } else b.classList.add('dim') });
      go.remove(); api.right(st.okMsg); api.next();
    } else {
      extra.forEach(i => { const b = w.querySelector(`.mopts button[data-i="${i}"]`); b.classList.add('no'); setTimeout(() => { b.classList.remove('no', 'on'); b.querySelector('i').textContent = ''; sel.delete(i) }, 1100) });
      api.wrong(extra.length ? (st.whyExtra ? st.whyExtra(extra) : 'Lo que se ha puesto en rojo no está.') : `¡Casi! Te falta${miss.length > 1 ? 'n' : ''} <b>${miss.length}</b> por marcar.`);
    }
  };
});
/* detector: preguntas de sí o no en orden hasta dar con la respuesta.
   st = {text, au?, qs:[{q, no}], ans (índice de la pregunta que es «sí»), yes (por qué es sí), res (html del resultado)}
   Si la última pregunta es {q, final:true}, es una conclusión: se llega a ella diciendo «no» a todas las anteriores. */
M.addType('detector', (w, st, api) => {
  let k = 0;
  w.innerHTML = `<div class="chooseq">${st.text}${st.au ? `<span class="au">${st.au}</span>` : ''}</div><div class="q">🔍 Contesta las preguntas del detector:</div><div class="det"></div>`;
  const det = w.querySelector('.det');
  const done = () => { det.insertAdjacentHTML('beforeend', `<div class="dres">${st.res}</div>`); api.right(st.okMsg); api.next() };
  function ask() {
    const Q = st.qs[k];
    if (Q.final) { det.insertAdjacentHTML('beforeend', `<div class="dq"><span class="n">${k + 1}</span><span class="t">${Q.q}</span></div>`); return done() }
    const row = document.createElement('div'); row.className = 'dq';
    row.innerHTML = `<span class="n">${k + 1}</span><span class="t">${Q.q}</span><span class="yn"><button data-v="1">Sí</button><button data-v="0">No</button></span>`;
    det.appendChild(row);
    api.setHint(() => k === st.ans ? `Sí: ${st.yes}` : `No: ${Q.no}`);
    row.querySelectorAll('button').forEach(b => b.onclick = () => {
      const yes = b.dataset.v === '1', good = (k === st.ans) === yes;
      if (good) {
        b.classList.add('ok'); row.querySelectorAll('button').forEach(x => x.disabled = true); row.classList.add('done');
        if (yes) return done();
        tone(true); k++; ask();
      } else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 700); api.wrong(yes ? `Aquí no: ${Q.no}` : `¡Sí que pasa! ${st.yes}`) }
    });
  }
  ask();
});
/* ordenar tocando en orden: st = {q, items:[...en orden], okMsg} */
M.addType('order', (w, st, api) => {
  const it = st.items, order = shuffle(it.map((_, i) => i)); let k = 0;
  w.innerHTML = `<div class="q">${st.q || ''}</div><ol class="ord"></ol><div class="choices long">${order.map(i => `<button data-i="${i}">${it[i]}</button>`).join('')}</div>`;
  const ol = w.querySelector('.ord');
  api.setHint(i => k === 0 ? `Empieza por: «${plain(it[0]).slice(0, 40)}…»` : `Después va: «${plain(it[k]).slice(0, 40)}…»`);
  w.querySelectorAll('.choices button').forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (i === k) { b.remove(); ol.insertAdjacentHTML('beforeend', `<li>${it[i]}</li>`); k++; if (k === it.length) { api.right(st.okMsg); api.next() } else tone(true) }
    else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 600); api.wrong(k ? 'Esa no va ahí. ¿Qué tiene sentido justo después?' : '¿Cuál es la que empieza el texto?') }
  });
});

/* =====================================================================================
   Gamificación: puntos, rangos, meta diaria, racha y medallas
   ===================================================================================== */
/* los niveles del juego se abren jugando; «abrir todo» solo los abre para la cuenta de tutor (para revisar) */
const allLv = S => !!S.unlockAll && !!(window.Cuenta && Cuenta.me && Cuenta.me.tutor);
function game(cfg) {
  const GOAL = cfg.goal || 10, RANKS = cfg.ranks, MEDALS = cfg.medals;
  const streak = S => { const D = S.days || {}; let n = 0; const d = new Date(); if (!(D[dayKey(d)] >= 1)) d.setDate(d.getDate() - 1); while (D[dayKey(d)] >= 1) { n++; d.setDate(d.getDate() - 1) } return n };
  const rankOf = xp => { let i = 0; RANKS.forEach((r, k) => { if (xp >= r[0]) i = k }); return i };
  let toastQ = Promise.resolve();
  function toast(html) { const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html; document.body.appendChild(t); requestAnimationFrame(() => t.classList.add('on')); setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 500) }, 3600) }
  const queueToast = html => { toastQ = toastQ.then(() => new Promise(r => { toast(html); setTimeout(r, 1700) })) };
  function award(S, id) {
    S.med = S.med || {}; if (S.med[id]) return; const md = MEDALS.find(x => x[0] === id); if (!md) return;
    S.med[id] = Date.now();
    queueToast(`<span class="tbig">${md[1]}</span><div><small>¡Medalla nueva!</small><b>${md[2]}</b></div>`); confetti(); tone(true, true);
    if (window.Cuenta) Cuenta.ev('medalla', { id, l: md[2] });
  }
  function gainXP(S, n) {
    const before = rankOf(S.xp || 0); S.xp = (S.xp || 0) + n; const after = rankOf(S.xp);
    if (after > before) { const r = RANKS[after]; queueToast(`<span class="tbig">${r[1]}</span><div><small>¡Subes de rango!</small><b>Ahora eres ${r[2]}</b></div>`); confetti(); if (window.Cuenta) Cuenta.ev('rango', { l: r[2], xp: S.xp }) }
  }
  function bump(S, n) {
    S.days = S.days || {}; const k = today(), was = S.days[k] || 0; S.days[k] = was + n;
    if (was < GOAL && was + n >= GOAL) { award(S, 'meta'); queueToast(`<span class="tbig">🎯</span><div><small>¡Meta de hoy cumplida!</small><b>Racha de ${streak(S)} día${streak(S) > 1 ? 's' : ''} 🔥</b></div>`); confetti() }
    const st = streak(S); if (st >= 3) award(S, 'racha3'); if (st >= 5) award(S, 'racha5'); if (st >= 7) award(S, 'racha7');
  }
  const check = S => MEDALS.forEach(m => { if (m[4] && !(S.med || {})[m[0]]) { try { if (m[4](S)) award(S, m[0]) } catch (e) { } } });
  function onEx(S, b, ex, r) { bump(S, 1); gainXP(S, r.ok ? 10 + (r.perfect ? 5 : 0) : 3); S.row = r.perfect ? (S.row || 0) + 1 : 0; award(S, 'primer'); if (S.row >= 10) award(S, 'diez'); check(S) }
  function onStar(S, id) { gainXP(S, id === 'final' ? 100 : 40); check(S) }
  function onArcade(S, g) { bump(S, 2); gainXP(S, 10 + Math.round(g.sc / 10)); award(S, 'arcade'); if (g.rec && g.prev > 0) award(S, 'record'); if (g.combo >= 10) award(S, 'combo10'); if (g.medal === 3) award(S, 'oro'); check(S) }
  function homeMsg(S, msg) {
    const st = streak(S), hoy = (S.days || {})[today()] || 0;
    if (!S.xp) return msg;
    if (hoy >= GOAL) return `¡Meta de hoy cumplida! 🎉 Llevas <b>${st} día${st > 1 ? 's' : ''} seguido${st > 1 ? 's' : ''}</b>. ¿Una partida más en la sala de juegos? 🕹️`;
    if (hoy > 0) return `¡Vas genial! Te quedan <b>${GOAL - hoy} puntos de meta</b> para hoy (cada ejercicio cuenta 1 y cada partida, 2). 💪`;
    if (st > 0) return `¡Tienes una racha de <b>${st} día${st > 1 ? 's' : ''}</b>! 🔥 Haz un poco hoy para no perderla.`;
    return '¡Hola de nuevo! ¿Empezamos una racha nueva hoy? 🔥 Con 10 ejercicios (o 5 partidas) llegas a la meta.';
  }
  /* qué le toca ahora: el primer bloque abierto sin estrella → Entiende, Practica, Juego o Reto */
  function nextStep(S, api) {
    const BL = window.TEMA.blocks, pr = window.TEMA.priority || BL.map(b => b.id);
    const idx = pr.map(id => BL.findIndex(b => b.id === id)).filter(i => i >= 0).concat(BL.map((_, i) => i)).filter((v, k, a) => a.indexOf(v) === k);
    const started = i => { const b = BL[i]; return b.slides.some((_, k) => (S.seen || {})[b.id + '-' + k]) || ((S.done || {})[b.id] || 0) > 0 };
    const order = idx.filter(started).concat(idx.filter(i => !started(i)));   /* primero lo que ya ha empezado */
    for (const i of order) {
      const b = BL[i]; if (!api.unlocked(i) || api.has(b.id)) continue;
      const seen = b.slides.filter((_, k) => (S.seen || {})[b.id + '-' + k]).length, d = (S.done || {})[b.id] || 0;
      if (seen < b.slides.length) return { ico: '💡', t: `Aprende: ${b.name}`, s: seen ? `Llevas ${seen} de ${b.slides.length} explicaciones` : 'Empieza por las explicaciones (son cortas)', go: () => api.openBlock(i, 'learn') };
      if (d < 6) return { ico: '✏️', t: `Practica: ${b.name}`, s: `${d} de 6 ejercicios para estar lista`, go: () => api.openBlock(i, 'prac') };
      if (b.arcade && !(((S.arc || {})[b.arcade.id] || {}).p)) return { ico: '🕹️', t: `Juega: ${b.arcade.name}`, s: '¡Una partida y te vas al Reto!', go: () => api.openBlock(i, 'arcade') };
      return { ico: '⭐', t: `Reto: ${b.name}`, s: 'Consigue la estrella del bloque', go: () => api.openBlock(i, 'reto') };
    }
    if (BL.every(b => api.has(b.id)) && !(S.stars || {}).final) return { ico: '🏁', t: 'Desafío del tema', s: '10 preguntas de todo, como en el examen', go: () => { const st = document.querySelector(`.stop[data-i="${BL.length}"]`); if (st) st.click() } };
    const g = BL.findIndex(b => b.arcade);
    return { ico: '🕹️', t: 'Sala de juegos', s: '¡Bate tus récords y repasa jugando!', go: () => api.openBlock(Math.max(0, g), 'arcade') };
  }
  function intro() {
    const ov = document.getElementById('over'), sh = document.getElementById('sheet'); if (!ov || !sh) return;
    sh.innerHTML = `${M.MIC('wow')}<h2>¿Cómo funciona? 👋</h2>
      <div class="howto">
        <div><span>🗺️</span><p><b>Sigue el camino.</b> Cada parada es una parte del tema.</p></div>
        <div><span>💡✏️🕹️⭐</span><p>En cada parada: <b>Entiende</b> (explicaciones cortas), <b>Practica</b>, <b>Juego</b> y <b>Reto</b> para ganar la estrella.</p></div>
        <div><span>▶️</span><p>¿No sabes qué hacer? Pulsa el botón grande <b>«Tu siguiente paso»</b> y te lleva.</p></div>
        <div><span>🎯🔥</span><p>Haz <b>10 puntos de meta al día</b> (cada ejercicio cuenta 1 y cada partida, 2) y mantendrás tu racha.</p></div>
        <div><span>💡</span><p>¿Te atascas? Pulsa <b>Pista</b>. ¡Equivocarse está permitido: así se aprende!</p></div>
      </div><button class="big" onclick="closeSheet()">¡Vamos! 🚀</button>`;
    ov.classList.add('on');
  }
  function homeExtra(S) {
    const xp = S.xp || 0, ri = rankOf(xp), r = RANKS[ri], nx = RANKS[ri + 1], st = streak(S), hoy = Math.min(GOAL, (S.days || {})[today()] || 0), med = S.med || {};
    const pr = nx ? (xp - r[0]) / (nx[0] - r[0]) : 1;
    const week = Array(7).fill(0).map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return [d, (S.days || {})[dayKey(d)] || 0] });
    const L = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
    const games = (window.TEMA.blocks || []).map((b, i) => [b, i]).filter(([b]) => b.arcade);
    return `<button class="nextb" id="nextb"><span class="ni2"></span><div><small>▶️ Tu siguiente paso</small><b></b><em></em></div><span class="go">›</span></button>
    <div class="gym">
      <div class="gtop">
        <div class="ring" style="--p:${100 * hoy / GOAL}"><div><b>${hoy}/${GOAL}</b><small>meta de hoy</small></div></div>
        <div class="gmid"><div class="fire ${st ? 'on' : ''}">🔥 <b>${st}</b> <span>día${st === 1 ? '' : 's'} seguido${st === 1 ? '' : 's'}</span></div>
          <div class="week">${week.map(([d, n]) => `<i class="${n >= GOAL ? 'full' : n ? 'some' : ''} ${dayKey(d) === today() ? 'td' : ''}"><span>${L[d.getDay()]}</span></i>`).join('')}</div></div>
      </div>
      <div class="rank"><span class="ri">${r[1]}</span><div style="flex:1"><div class="rl"><b>${r[2]}</b><span>${xp} puntos${nx ? ` · ${nx[0] - xp} para ${nx[2]}` : ''}</span></div><div class="rbar"><i style="width:${Math.round(100 * pr)}%"></i></div></div></div>
      ${games.length ? `<div class="hall"><h3>🕹️ Sala de juegos <small>¡bate tus récords!</small></h3>${games.map(([b, i]) => { const R = (S.arc || {})[b.arcade.id] || {}, bests = b.arcade.levels.map((_, k) => R['b' + (k + 1)] || 0), top = Math.max(0, ...bests), lvs = bests.filter((x, k) => k === 0 || bests[k - 1] >= b.arcade.levels[k - 1].pass || allLv(S)).length;
        return `<button class="mach ${R.p ? '' : 'new'}" data-i="${i}"><span class="mi">${b.arcade.ico}</span><div><b>${b.arcade.name}</b><small>${R.p ? `Récord: ${top} puntos · ${lvs} de ${b.arcade.levels.length} niveles abiertos` : `${b.name} · ¡sin estrenar!`}</small></div><span class="pl">▶ Jugar</span></button>` }).join('')}</div>` : ''}
      <button class="howb" id="howb">❓ ¿Cómo funciona?</button>
      <details class="meds"><summary>🏅 Medallas: <b>${Object.keys(med).filter(k => MEDALS.some(m => m[0] === k)).length}/${MEDALS.length}</b> <span>ver todas</span></summary><div class="mgrid">${MEDALS.map(([id, ic, n, d]) => `<div class="${med[id] ? 'got' : ''}"><span>${med[id] ? ic : '🔒'}</span><b>${n}</b><small>${d}</small></div>`).join('')}</div></details>
    </div>`;
  }
  function homeBind(el, S, api) {
    const n = nextStep(S, api), nb = el.querySelector('#nextb');
    nb.querySelector('.ni2').textContent = n.ico; nb.querySelector('b').textContent = n.t; nb.querySelector('em').textContent = n.s; nb.onclick = n.go;
    el.querySelector('#howb').onclick = intro;
    if (!S.intro && window.Cuenta && (Cuenta.me || Cuenta.offline)) { S.intro = 1; try { localStorage.setItem(window.TEMA.key, JSON.stringify(S)) } catch (e) { } Cuenta.save(window.TEMA.app, S); setTimeout(intro, 300) }
    el.querySelectorAll('.mach').forEach(m => m.onclick = () => { const i = +m.dataset.i; if (!api.unlocked(i)) { tone(false); return alert('Este juego se abre cuando llegues a su bloque. ¡Ya queda menos!') } api.openBlock(i, 'arcade') });
  }
  return { onEx, onStar, onArcade, homeMsg, homeExtra, homeBind, streak, GOAL };
}

/* =====================================================================================
   Arcade: cartas que caen y cestas
   A = bloque.arcade = {id, name, ico, intro, secs, medals:[bronce, plata, oro], bins:{clave:{label, ico, c, sub}},
        levels:[{name, desc, bins:[claves], base:ms, pass:puntos, maxLv}], items:[{t, k, why, lv, no:[claves], au}]}
   ===================================================================================== */
function arcade(host, b, api, G) {
  const A = b.arcade, S = api.S; S.arc = S.arc || {}; const R = S.arc[A.id] = S.arc[A.id] || {};
  const MED = ['', '🥉', '🥈', '🥇'], NL = A.levels.length, SECS = (A.secs || 60) * 1000;
  const best = L => R['b' + L] || 0;
  const lab = k => A.bins[k].label.replace(/&shy;/g, '');
  const open = L => L === 1 || best(L - 1) >= A.levels[L - 2].pass || allLv(S);
  const medalOf = sc => sc >= A.medals[2] ? 3 : sc >= A.medals[1] ? 2 : sc >= A.medals[0] ? 1 : 0;
  const binBtn = k => { const f = A.bins[k]; return `<button class="bin" data-k="${k}" style="--bc:${f.c}"><span>${f.ico}</span>${f.label}<small>${f.sub}</small></button>` };
  let raf = 0;
  const stop = () => { cancelAnimationFrame(raf); api.live(false) };
  const homeBtn = '<button class="abtn alt" data-home="1">🗺️ Volver al camino</button>';
  const bindHome = () => host.querySelectorAll('[data-home]').forEach(b => b.onclick = () => { stop(); api.home() });
  levels();

  function levels() {
    stop();
    const cur = A.levels.map((_, i) => i + 1).filter(open).filter(L => medalOf(best(L)) < 3)[0] || 1;
    host.innerHTML = `<div class="arc"><div class="astart"><div class="logo">${A.ico}</div><h2>${A.name}</h2><p>${A.intro}</p>
      <div class="lvls">${A.levels.map((l, i) => { const L = i + 1, u = open(L), m = medalOf(best(L));
        return `<button class="lvb ${u ? '' : 'lock'} ${u && L === cur ? 'cur' : ''}" data-l="${L}"><span class="ln">${u ? L : '🔒'}</span><div><b>${l.name}</b><small>${u ? (best(L) ? `Récord: <b>${best(L)}</b> puntos${m < 3 ? ` · oro con ${A.medals[2]}` : ''}` : l.desc) : `Consigue ${A.levels[i - 1].pass} puntos en el nivel ${L - 1} para abrirlo`}</small></div><span class="md">${[1, 2, 3].map(k => m >= k ? MED[k] : '').join('')}</span></button>` }).join('')}</div>
      <p style="font-size:13px;margin:8px 0 0">🥉 ${A.medals[0]} · 🥈 ${A.medals[1]} · 🥇 ${A.medals[2]} puntos</p>${homeBtn}</div></div>`;
    bindHome();
    host.querySelectorAll('.lvb').forEach(el => el.onclick = () => { const L = +el.dataset.l; if (!open(L)) { tone(false); el.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 300); return } howto(L) });
  }

  function howto(L) {
    const lv = A.levels[L - 1];
    host.innerHTML = `<div class="arc"><div class="astart"><div class="logo" style="font-size:44px">${A.ico}</div><h2 style="font-size:23px">Nivel ${L}: ${lv.name}</h2>
      <p>Van cayendo frases. Antes de que lleguen abajo, toca la cesta de su figura. Tienes <b>3 vidas</b> y <b>${SECS / 1000} segundos</b>.</p>
      <div class="ahelp">${lv.bins.map(k => `<div style="--bc:${A.bins[k].c}"><i></i><span><b>${A.bins[k].ico} ${A.bins[k].label}:</b> ${A.bins[k].help}</span></div>`).join('')}</div>
      <p style="font-size:13.5px">⚡ Rápida = +5 · 🔥 5 seguidas = puntos ×2 · 10 seguidas = ×3 y ❤️ extra</p>
      <button class="abtn" id="go">▶️ ¡Empezar!</button><button class="abtn alt" id="lv">← Elegir otro nivel</button>${homeBtn}</div></div>`;
    bindHome();
    host.querySelector('#go').onclick = () => play(L);
    host.querySelector('#lv').onclick = levels;
    Cuenta.ev('arcade-open', { b: b.id, g: A.id, lv: L });
  }

  function play(L) {
    const lv = A.levels[L - 1], keys = lv.bins;
    const pool = A.items.filter(it => keys.includes(it.k) && (it.lv || 1) <= (lv.maxLv || 3) && !(it.no || []).some(x => keys.includes(x)));
    host.innerHTML = `<div class="arc"><div class="ahud"><button class="pz" id="pz" aria-label="Pausa"><i></i><i></i></button><span class="lv" id="hp"></span><span class="cb" id="cb"></span><span class="sc" id="sc">0</span></div><div class="atime"><i id="tb"></i></div>
      <div class="sky" id="sky"></div><div class="bins n${keys.length}">${keys.map(binBtn).join('')}</div></div>`;
    const arc = host.querySelector('.arc'), sky = host.querySelector('#sky'), hp = host.querySelector('#hp'), sc = host.querySelector('#sc'), cb = host.querySelector('#cb'), tb = host.querySelector('#tb');
    let lives = 3, score = 0, combo = 0, maxCombo = 0, ok = 0, bad = 0, gameT = 0, state = 'count', it = null, el = null, cardT = 0, dur = 1, last = 0, queue = shuffle(pool), qi = 0, recent = [];
    const miss = [];
    const prev = best(L);
    const hud = () => { hp.textContent = '❤️'.repeat(lives) + '🖤'.repeat(Math.max(0, 3 - lives)); sc.textContent = score; const m = combo >= 10 ? 3 : combo >= 5 ? 2 : 1; cb.textContent = `🔥 ${combo}${m > 1 ? ' · ×' + m : ''}`; cb.classList.toggle('on', combo >= 3) };
    hud(); api.live(false);
    const alive = () => arc.isConnected;
    let paused = null;
    host.querySelector('#pz').onclick = () => {
      if (state !== 'fall' && state !== 'count') return;
      paused = state; state = 'paused';
      const pb = document.createElement('div'); pb.className = 'banner pausa';
      pb.innerHTML = `<big>⏸️ Pausa</big><button class="abtn" id="pgo">▶️ Seguir jugando</button><button class="abtn alt2" id="plv">Elegir otro nivel</button><button class="abtn alt2" id="phm">🗺️ Volver al camino</button>`;
      sky.appendChild(pb);
      pb.querySelector('#pgo').onclick = () => { pb.remove(); state = paused; paused = null; last = performance.now() };
      pb.querySelector('#plv').onclick = levels;
      pb.querySelector('#phm').onclick = () => { stop(); api.home() };
    };
    const popAt = (txt, x, y, col) => { const p = document.createElement('div'); p.className = 'pop'; p.textContent = txt; p.style.left = x + 'px'; p.style.top = y + 'px'; if (col) p.style.color = col; sky.appendChild(p); setTimeout(() => p.remove(), 900) };
    const nextItem = () => { for (let g = 0; g < 20; g++) { if (qi >= queue.length) { queue = shuffle(pool); qi = 0 } const c = queue[qi++]; if (!recent.includes(c.t) || pool.length < 6) { recent.push(c.t); if (recent.length > 5) recent.shift(); return c } } return pick(pool) };
    // cuenta atrás
    let n = 3; const cnt = document.createElement('div'); cnt.className = 'cnt'; arc.appendChild(cnt);
    const tick = () => { if (!alive()) return stop(); if (state === 'paused') return setTimeout(tick, 200); if (n > 0) { cnt.textContent = n; cnt.style.animation = 'none'; void cnt.offsetWidth; cnt.style.animation = ''; tone(true); n--; setTimeout(tick, 650) } else { cnt.textContent = '¡Ya!'; tone(true, true); setTimeout(() => { cnt.remove(); next(); last = performance.now(); raf = requestAnimationFrame(frame) }, 450) } };
    tick();

    function next() {
      it = nextItem(); cardT = 0;
      dur = Math.max(lv.base * .6, lv.base * Math.pow(.965, ok)) * (1 + Math.max(0, plain(it.t).length - 28) / 80);
      el = document.createElement('div'); el.className = 'card'; el.innerHTML = `${it.t}${it.au ? `<span class="au">${it.au}</span>` : ''}`; sky.appendChild(el);
      state = 'fall';
    }
    function frame(now) {
      if (!alive()) return stop();
      const dt = Math.min(100, now - last); last = now;
      if (state === 'fall') {
        gameT += dt; cardT += dt;
        const y = Math.max(0, sky.clientHeight - el.offsetHeight) * Math.min(1, cardT / dur); el.style.top = y + 'px';
        if (cardT >= dur) miss1(null);
        else if (gameT >= SECS) return end();
      }
      tb.style.transform = `scaleX(${Math.max(0, 1 - gameT / SECS)})`;
      raf = requestAnimationFrame(frame);
    }
    host.querySelectorAll('.bin').forEach(bt => bt.addEventListener('pointerdown', e => {
      e.preventDefault(); if (state !== 'fall') return;
      const k = bt.dataset.k;
      if (k === it.k) {
        combo++; ok++; maxCombo = Math.max(maxCombo, combo);
        const mult = combo >= 10 ? 3 : combo >= 5 ? 2 : 1, fast = cardT < dur * .45, pts = 10 * mult + (fast ? 5 : 0);
        score += pts; bt.classList.remove('hit'); void bt.offsetWidth; bt.classList.add('hit');
        const r = el.getBoundingClientRect(), r0 = sky.getBoundingClientRect();
        popAt('+' + pts + (fast ? ' ⚡' : ''), r.left - r0.left + r.width / 2 - 20, r.top - r0.top);
        if ((combo === 10 || combo === 20) && lives < 3) { lives++; setTimeout(() => popAt('❤️ +1', r0.width / 2 - 30, r.top - r0.top + 30, '#ff7aa8'), 250) }
        tone(true, combo % 5 === 0);
        el.classList.add('gone'); el.style.transform = 'translate(-50%,40px) scale(.6)'; const old = el; setTimeout(() => old.remove(), 360);
        state = 'gap'; hud(); setTimeout(() => { if (state === 'gap' && alive()) next() }, 260);
      } else miss1(k, bt);
    }));
    function miss1(k, bt) {
      lives--; combo = 0; bad++; miss.push({ it, k }); state = 'pause'; hud(); tone(false);
      if (bt) bt.classList.add('miss'); el.classList.add('boom');
      const right = host.querySelector(`.bin[data-k="${it.k}"]`); right.classList.add('right');
      const f = A.bins[it.k];
      const bn = document.createElement('div'); bn.className = 'banner wrong';
      bn.innerHTML = `<big>${k ? '❌ ¡Era ' : '⏰ ¡Se te escapó! Era '}${f.ico} ${f.label}!</big>«${plain(it.t)}»<br><span style="font-weight:700;color:#4b5563">${it.why}</span><div style="font-size:12px;color:#9b9384;margin-top:6px">${lives ? 'Toca para seguir' : 'Toca para ver tu resultado'}</div>`;
      sky.appendChild(bn);
      let gone = false; const go = () => { if (gone || !alive()) return; gone = true; bn.remove(); el.remove(); if (bt) bt.classList.remove('miss'); right.classList.remove('right'); if (!lives || gameT >= SECS) end(); else next() };
      setTimeout(() => { bn.onclick = go; arc.addEventListener('pointerdown', go, { once: true }) }, 900);
      setTimeout(go, 5200);
    }
    function end() {
      if (state === 'end' || !alive()) return; state = 'end'; stop();
      const rec = score > prev, medal = medalOf(score), unlockNext = L < NL && prev < lv.pass && score >= lv.pass;
      if (rec) R['b' + L] = score; R.p = (R.p || 0) + 1;
      G.onArcade(S, { sc: score, rec, prev, combo: maxCombo, medal }); api.save();
      Cuenta.ev('arcade', { b: b.id, g: A.id, l: A.name, lv: L, sc: score, ok, bad, rec, best: Math.max(prev, score), combo: maxCombo, miss: miss.slice(0, 8).map(m => plain(m.it.t) + ' → ' + lab(m.it.k) + (m.k ? ' (puso ' + lab(m.k) + ')' : ' (se le escapó)')) });
      if (rec || medal === 3) { confetti(); tone(true, true) }
      const seen = new Set(), rv = miss.filter(m => !seen.has(m.it.t) && seen.add(m.it.t)).slice(0, 6);
      host.innerHTML = `<div class="arc"><div class="aend">
        <div style="font-weight:800;color:#e9d9ff">Nivel ${L} · ${lv.name}</div>
        <div class="meda">${medal ? MED[medal] : '🎮'}</div><div class="big-sc">${score}</div><div style="font-weight:800">puntos</div>
        ${rec ? `<div class="rec">🏆 ¡Nuevo récord!${prev ? ` (antes ${prev})` : ''}</div>` : `<p>Tu récord: <b>${prev}</b></p>`}
        <p>✅ ${ok} aciertos · ❌ ${bad} fallos · 🔥 mejor combo ${maxCombo}</p>
        ${unlockNext ? `<div class="rec" style="background:#7ef0b0;color:#0c4a2a">🔓 ¡Has abierto el nivel ${L + 1}!</div>` : L < NL && !open(L + 1) ? `<p>Consigue <b>${lv.pass}</b> puntos para abrir el nivel ${L + 1}.</p>` : ''}
        ${rv.length ? `<div class="rev"><h4>📚 Repasa las que fallaste</h4>${rv.map(m => `<div>«${plain(m.it.t)}» → <b>${A.bins[m.it.k].ico} ${A.bins[m.it.k].label}</b>. ${m.it.why}</div>`).join('')}</div>` : `<p>¡Sin ningún fallo! 🌟</p>`}
        ${unlockNext ? `<button class="abtn" id="nx">⬆️ Jugar el nivel ${L + 1}</button>` : ''}<button class="abtn ${unlockNext ? 'alt' : ''}" id="again">🔁 Otra partida</button><button class="abtn alt" id="lvs">Elegir nivel</button>
        ${bad >= 3 ? `<button class="abtn alt" id="th">💡 Repasar la explicación</button>` : ''}${homeBtn}</div></div>`;
      bindHome();
      host.querySelector('#again').onclick = () => howto(L);
      host.querySelector('#lvs').onclick = levels;
      if (host.querySelector('#nx')) host.querySelector('#nx').onclick = () => howto(L + 1);
      if (host.querySelector('#th')) host.querySelector('#th').onclick = () => api.setMode('learn');
      host.scrollTop = 0; const bd = document.getElementById('body'); if (bd) bd.scrollTop = 0;
    }
  }
}

window.LG = { game, arcade, tokens, groups, norm, plain, esc };
})();
