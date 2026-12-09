/* Cuenta de alumno: inicio de sesión con usuario + PIN, progreso en el servidor y registro de actividad.
   Uso:  await Cuenta.gate();  S = await Cuenta.load('bio-t2', S);  Cuenta.save('bio-t2', S);  Cuenta.ev('round', {...}) */
(function () {
  const API = '/api/';
  const TK = 'estudia:token', UK = 'estudia:user', OWN = 'estudia:owner';
  const APP_KEYS = { 'europa': 'laura-europa-v1', 'bio-t2': 'laura-bio-t2-v1', 'mat-nat': 'laura-mat-nat-v1', 'mat-pot': 'laura-mat-pot-v1', 'mat-div': 'laura-mat-div-v1', 'mat-calc': 'laura-mat-calc-v1', 'mat-exam': 'laura-mat-exam-v1', 'bio-exam': 'laura-bio-exam-v1', 'bio-esq': 'laura-bio-esq-v1', 'mus-son': 'laura-mus-son-v1', 'len-t3': 'laura-len-t3-v1', 'his-t2': 'laura-his-t2-v1', 'bio-des': 'laura-bio-des-v1', 'len-des': 'laura-len-des-v1', 'len-dudas': 'laura-len-dudas-v1', 'len-exam': 'laura-len-exam-v1', 'his-des': 'laura-his-des-v1', 'his-dudas': 'laura-his-dudas-v1', 'bio-dudas': 'laura-bio-dudas-v1', 'mat-dudas': 'laura-mat-dudas-v1', 'mus-dudas': 'laura-mus-dudas-v1', 'geo-dudas': 'laura-geo-dudas-v1', 'mus-des': 'laura-mus-des-v1', 'mat-des': 'laura-mat-des-v1', 'mus-exam': 'laura-mus-exam-v1', 'his-exam': 'laura-his-exam-v1' };
  const ls = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } }, del: k => { try { localStorage.removeItem(k) } catch (e) { } } };
  let me = null, offline = false, curApp = null;
  const q = [], saveT = {};

  async function api(path, opt = {}) {
    const h = { 'Content-Type': 'application/json' }; const t = ls.get(TK); if (t) h.Authorization = 'Bearer ' + t;
    const r = await fetch(API + path, { ...opt, headers: h, body: opt.body ? JSON.stringify(opt.body) : undefined, keepalive: !!opt.keepalive });
    let d = {}; try { d = await r.json() } catch (e) { }
    if (!r.ok) { const e = new Error(d.error || ('HTTP ' + r.status)); e.status = r.status; throw e }
    return d;
  }

  /* ---------- pantalla de acceso ---------- */
  const CSS = `#cta{position:fixed;inset:0;z-index:50;background:radial-gradient(circle at 20% 10%,#e5f6f2,transparent 40%),radial-gradient(circle at 90% 80%,#efe8fb,transparent 40%),#fbf7ef;display:flex;align-items:center;justify-content:center;padding:18px;font-family:Nunito,system-ui,sans-serif;color:#1f2a37}
  #cta .box{width:100%;max-width:360px;text-align:center}
  #cta h1{font-family:Fredoka,Nunito,sans-serif;font-size:30px;margin:6px 0 4px}
  #cta p{margin:0 0 14px;color:#6b7280;font-weight:700}
  #cta .wave{font-size:54px;display:inline-block;animation:ctaw 1.6s ease-in-out infinite;transform-origin:70% 70%}
  @keyframes ctaw{20%{transform:rotate(18deg)}40%{transform:rotate(-8deg)}60%{transform:rotate(14deg)}80%{transform:rotate(0)}}
  #cta input{width:100%;font:inherit;font-size:20px;font-weight:800;text-align:center;padding:12px;border-radius:16px;border:2px solid #e7e0d2;background:#fff;outline:none;text-transform:lowercase}
  #cta input:focus{border-color:#119c8f}
  #cta .dots{display:flex;gap:12px;justify-content:center;margin:16px 0 12px}
  #cta .dots i{width:18px;height:18px;border-radius:50%;border:2px solid #119c8f;background:#fff;transition:.15s}
  #cta .dots i.on{background:#119c8f;transform:scale(1.1)}
  #cta .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
  #cta .pad button{font:inherit;font-family:Fredoka,Nunito,sans-serif;font-size:24px;font-weight:600;padding:12px 0;border-radius:16px;border:1px solid #e7e0d2;background:#fff;box-shadow:0 3px 0 #e7e0d2;cursor:pointer;color:#1f2a37}
  #cta .pad button:active{transform:translateY(2px);box-shadow:0 1px 0 #e7e0d2}
  #cta .err{min-height:22px;color:#c0262d;font-weight:800;font-size:14px;margin-top:10px}
  #cta.shake .dots{animation:ctas .4s}
  @keyframes ctas{25%{transform:translateX(-8px)}50%{transform:translateX(8px)}75%{transform:translateX(-4px)}}
  #cta .lbl{font-size:13px;font-weight:800;color:#6b7280;text-align:left;margin:0 0 4px 4px}`;

  function loginScreen() {
    return new Promise(resolve => {
      if (!document.getElementById('ctacss')) { const s = document.createElement('style'); s.id = 'ctacss'; s.textContent = CSS; document.head.appendChild(s) }
      const d = document.createElement('div'); d.id = 'cta';
      d.innerHTML = `<div class="box"><div class="wave">👋</div><h1>¡Hola!</h1><p>Escribe tu usuario y tu PIN secreto</p>
        <div class="lbl">Usuario</div><input id="ctau" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="tu usuario" value="${ls.get('estudia:lastuser') || ''}">
        <div class="dots">${'<i></i>'.repeat(4)}</div>
        <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✓'].map(k => `<button data-k="${k}" aria-label="${k}">${k}</button>`).join('')}</div>
        <div class="err" id="ctae"></div></div>`;
      document.body.appendChild(d);
      let pin = '';
      const dots = () => d.querySelectorAll('.dots i').forEach((x, i) => x.classList.toggle('on', i < pin.length));
      async function go() {
        const user = d.querySelector('#ctau').value.trim();
        if (!user) { d.querySelector('#ctae').textContent = 'Escribe tu usuario'; return }
        if (pin.length < 4) return;
        d.querySelector('#ctae').textContent = 'Comprobando…';
        try {
          const r = await api('login', { method: 'POST', body: { user, pin } });
          ls.set(TK, r.token); ls.set(UK, JSON.stringify({ user: r.user, name: r.name })); ls.set('estudia:lastuser', r.user);
          d.remove(); resolve({ user: r.user, name: r.name });
        } catch (e) {
          pin = ''; dots(); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake');
          d.querySelector('#ctae').textContent = e.status === 401 || e.status === 429 ? e.message : 'No hay conexión. Inténtalo de nuevo.';
        }
      }
      d.querySelectorAll('.pad button').forEach(b => b.onclick = () => {
        const k = b.dataset.k;
        if (k === '⌫') pin = pin.slice(0, -1); else if (k === '✓') return go(); else if (pin.length < 4) pin += k;
        dots(); if (pin.length === 4) go();
      });
      d.querySelector('#ctau').addEventListener('keydown', e => { if (e.key === 'Enter') d.querySelector('.pad button').focus() });
    });
  }

  /* ---------- sesión ---------- */
  async function gate() {
    if (me) return me;
    if (ls.get(TK)) {
      try { const r = await api('me'); me = r; }
      catch (e) { if (e.status === 401) { ls.del(TK); ls.del(UK) } else { offline = true; const c = ls.get(UK); me = c ? JSON.parse(c) : null; if (me) return me; } }
    }
    if (!me) {
      try { await api('me') } catch (e) { if (e.status !== 401) { offline = true; return null } }
      me = await loginScreen();
      try { me = await api('me') } catch (e) { }
    }
    const owner = ls.get(OWN);
    if (owner && owner !== me.user) Object.values(APP_KEYS).forEach(k => ls.del(k));
    ls.set(OWN, me.user);
    startTracking();
    return me;
  }
  function logout() { const t = ls.get(TK); flush(); if (t) api('logout', { method: 'POST' }).catch(() => { }); ls.del(TK); ls.del(UK); me = null; location.reload() }

  /* ---------- progreso ---------- */
  function merge(a, b) {
    if (a === undefined || a === null) return b; if (b === undefined || b === null) return a;
    if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
    if (typeof a === 'boolean' || typeof b === 'boolean') return !!(a || b);
    if (Array.isArray(a) && Array.isArray(b)) return [...new Set([...a, ...b])];
    if (typeof a === 'object' && typeof b === 'object') { const o = { ...a }; for (const k in b) o[k] = merge(a[k], b[k]); return o }
    return b;
  }
  async function load(app, local) {
    curApp = app;
    if (!me || offline) return local;
    try {
      const r = await api('state?app=' + app);
      const ctl = r.ctl || {}, rk = 'estudia:reset:' + me.user + ':' + app;
      let base = local;
      if (ctl.resetAt && Number(ls.get(rk) || 0) < ctl.resetAt) { base = null; ls.set(rk, ctl.resetAt) }
      const fresh = JSON.parse(JSON.stringify(local)); for (const k in fresh) { if (typeof fresh[k] === 'object' && fresh[k] && !Array.isArray(fresh[k])) fresh[k] = {}; else if (typeof fresh[k] === 'number') fresh[k] = 0; else if (typeof fresh[k] === 'boolean') fresh[k] = false }
      let m = merge(base ? JSON.parse(JSON.stringify(base)) : fresh, r.progress || {});
      m.unlockAll = !!ctl.unlockAll;
      save(app, m, true);
      return m;
    } catch (e) { return local }
  }
  function save(app, S, now) {
    if (!me || offline) return;
    clearTimeout(saveT[app]);
    const send = () => { const p = { ...S }; delete p.unlockAll; api('state?app=' + app, { method: 'POST', body: { progress: p }, keepalive: true }).catch(() => { }) };
    if (now) send(); else saveT[app] = setTimeout(send, 1200);
  }

  /* ---------- actividad ---------- */
  function ev(k, data) { if (!me || offline) return; q.push({ t: Date.now(), a: curApp || 'hub', k, ...(data || {}) }); if (q.length >= 30) flush() }
  let active = 0, lastInput = Date.now(), tracking = false;
  function flush() {
    if (active >= 1) { q.push({ t: Date.now(), a: curApp || 'hub', k: 'time', s: active }); active = 0 }
    if (!q.length || !me || offline) return;
    const batch = q.splice(0, q.length);
    api('events', { method: 'POST', body: { events: batch }, keepalive: true }).catch(() => { q.unshift(...batch.slice(-100)) });
  }
  function startTracking() {
    if (tracking) return; tracking = true;
    ['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach(t => addEventListener(t, () => lastInput = Date.now(), { passive: true, capture: true }));
    setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - lastInput < 90000) active += 5 }, 5000);
    setInterval(flush, 20000);
    addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush() });
    addEventListener('pagehide', flush);
    ev('open', { page: location.pathname });
    startAvisos();
  }

  /* ---------- mensajes del tutor: pop-up con lo que escribe Dani desde el panel ---------- */
  const ACSS = `#avs{position:fixed;inset:0;z-index:60;background:rgba(20,28,40,.55);display:flex;align-items:center;justify-content:center;padding:18px;font-family:Nunito,system-ui,sans-serif;animation:avf .25s}
  #avs .c{position:relative;width:100%;max-width:400px;background:linear-gradient(170deg,#fffdf3,#fff3c4);border:3px solid #f0c419;border-radius:26px;padding:22px 20px 18px;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.25);animation:avp .5s cubic-bezier(.3,1.6,.6,1)}
  #avs .e{font-size:58px;line-height:1;display:inline-block;animation:avw 1.4s ease-in-out infinite;transform-origin:50% 80%}
  #avs h2{font-family:Fredoka,Nunito,sans-serif;font-size:24px;margin:8px 0 6px;color:#7a5600}
  #avs p{margin:0 0 16px;font-size:18px;line-height:1.45;font-weight:700;color:#1f2a37;white-space:pre-line}
  #avs a,#avs button{display:block;width:100%;font:inherit;font-family:Fredoka,Nunito,sans-serif;font-size:18px;font-weight:600;padding:13px;border-radius:16px;border:0;cursor:pointer;text-decoration:none;margin-top:8px}
  #avs a{background:#119c8f;color:#fff;box-shadow:0 3px 0 #0e7c72}
  #avs button{background:#fff;color:#1f2a37;border:1px solid #e7e0d2;box-shadow:0 2px 0 #e7e0d2}
  #avs i{position:fixed;top:-12px;width:9px;height:14px;border-radius:2px;animation:avc 1.8s linear forwards;pointer-events:none}
  @keyframes avf{from{opacity:0}}@keyframes avp{from{transform:scale(.7);opacity:0}}
  @keyframes avw{50%{transform:rotate(-12deg) scale(1.1)}}@keyframes avc{to{transform:translateY(105vh) rotate(540deg)}}
  #avs .ph{position:relative;width:132px;height:132px;margin:-74px auto 0;animation:avin .9s cubic-bezier(.3,1.6,.6,1),avbob 2.6s ease-in-out .9s infinite}
  #avs .ph img{width:100%;height:100%;border-radius:50%;object-fit:cover;border:5px solid #fff;box-shadow:0 0 0 4px #f0c419,0 8px 22px rgba(0,0,0,.25);animation:avglow 1.8s ease-in-out infinite}
  #avs .ph .hi{position:absolute;right:-12px;bottom:4px;font-size:40px;transform-origin:70% 80%;animation:avhi 1.2s ease-in-out infinite}
  #avs .ph .st{position:absolute;font-size:20px;animation:avtw 1.6s ease-in-out infinite}
  #avs .c.wp{padding-top:76px;margin-top:56px}
  @keyframes avin{from{transform:translateY(-60px) scale(.3) rotate(-20deg);opacity:0}}
  @keyframes avbob{50%{transform:translateY(-6px) rotate(-3deg)}}
  @keyframes avhi{0%,100%{transform:rotate(0)}20%{transform:rotate(22deg)}40%{transform:rotate(-10deg)}60%{transform:rotate(18deg)}80%{transform:rotate(-4deg)}}
  @keyframes avglow{50%{box-shadow:0 0 0 7px #f0c419,0 8px 26px rgba(240,196,25,.55)}}
  @keyframes avtw{50%{transform:scale(1.4) rotate(20deg);opacity:.6}}`;
  let avBusy = false;
  async function checkAviso() {
    if (!me || offline || avBusy || document.getElementById('avs') || document.visibilityState !== 'visible') return;
    avBusy = true;
    try {
      const r = await api('aviso'); const a = r && r.aviso; if (!a) return;
      if (!document.getElementById('avcss')) { const s = document.createElement('style'); s.id = 'avcss'; s.textContent = ACSS; document.head.appendChild(s) }
      const esc = x => String(x || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      const d = document.createElement('div'); d.id = 'avs';
      const cols = ['#119c8f', '#f0c419', '#e0484d', '#2f6fd6', '#7a52c7', '#2fa866'];
      const top = a.img ? `<div class="ph"><img src="${esc(a.img)}" alt=""><span class="hi">👋</span><span class="st" style="left:-16px;top:6px">✨</span><span class="st" style="right:-6px;top:-10px;animation-delay:.6s">⭐</span></div>` : '<span class="e">💌</span>';
      d.innerHTML = `<div class="c${a.img ? ' wp' : ''}">${top}<h2>¡Mensaje de ${esc(a.from || 'Dani')}!</h2><p>${esc(a.text)}</p>
        ${a.link ? `<a href="${esc(a.link)}" id="avgo">${esc(a.linkTxt || '¡Vamos!')}</a>` : ''}<button id="avok">${a.link ? 'Ahora no' : '¡Gracias! 💪'}</button></div>` +
        Array.from({ length: 36 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % 6]};animation-delay:${(Math.random() * .7).toFixed(2)}s"></i>`).join('');
      document.body.appendChild(d);
      const seen = how => { ev('aviso-visto', { id: a.id, how }); flush(); api('aviso', { method: 'POST', body: { id: a.id }, keepalive: true }).catch(() => { }) };
      d.querySelector('#avok').onclick = () => { seen('ok'); d.remove() };
      if (a.link) d.querySelector('#avgo').onclick = () => seen('link');
    } catch (e) { } finally { avBusy = false }
  }
  function startAvisos() { setTimeout(checkAviso, 1500); setInterval(checkAviso, 45000); addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkAviso() }) }

  async function remote(app) { if (!me || offline) return null; try { return (await api('state?app=' + app)).progress } catch (e) { return null } }
  window.Cuenta = { gate, load, save, ev, flush, logout, remote, get me() { return me }, get offline() { return offline } };
})();
