/* «Pregúntale a…»: tutor de dudas con IA, motor común de todas las materias (encargo del 8-12-2026).
   Cada materia define window.DUDAS antes de cargar este archivo (ver lengua/dudas/index.html):
     { app, nombre, mascota: mood => svg, color, dark, soft, examen: Date|null, volver: { href, txt },
       saludo: html, sugerencias: [..], placeholder }
   El temario y las normas del tutor van en el servidor (api/[action].js, DUDAS[app]); aquí solo está la conversación.
   El tío ve las preguntas y respuestas en el panel (pestaña «💬 Dudas»). */
(function () {
'use strict';
const C = window.DUDAS;
const APP = C.app, KEY = 'laura-' + APP + '-v1', HIST = 'laura-' + APP + '-chat', OWNER = 'laura-' + APP + '-owner';
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ls = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } } };
const mas = mood => C.mascota ? C.mascota(mood) : '';
let S = { n: 0, dias: {} };
let H = []; try { H = JSON.parse(ls.get(HIST) || '[]') } catch (e) { H = [] }
let busy = false;

const root = document.documentElement.style;
if (C.color) root.setProperty('--c', C.color);
if (C.dark) root.setProperty('--cd', C.dark);
if (C.soft) root.setProperty('--cs', C.soft);
document.title = `Pregúntale a ${C.nombre} · ${C.materia} · Estudia con Laura`;
document.body.insertAdjacentHTML('afterbegin', `<div class="top"><a href="${esc(C.volver.href)}">${esc(C.volver.txt)}</a><h1>Pregúntale a <span>${esc(C.nombre)}</span> 💬</h1><button id="new" title="Empezar una conversación nueva">🔄 Nueva</button></div>
<div><span class="count" id="count"></span></div>
<div id="log" aria-live="polite"></div>
<div class="bar"><div class="in"><textarea id="ta" rows="1" placeholder="${esc(C.placeholder || 'Escribe tu duda…')}" autocapitalize="sentences" enterkeyhint="send"></textarea><button class="send" id="send" aria-label="Enviar">➤</button></div>
  <p class="note">${esc(C.nombre)} es una inteligencia artificial y puede equivocarse: si algo no te cuadra, míralo en tus apuntes. Tu tío ve tus preguntas para poder ayudarte.</p></div>`);

function md(t) {
  const lines = esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>').split('\n');
  let out = '', ul = false;
  for (const raw of lines) {
    const l = raw.trim();
    const m = l.match(/^(?:[-•·]|\d+[.)])\s+(.*)/);
    if (m) { if (!ul) { out += '<ul>'; ul = true } out += `<li>${m[1]}</li>`; continue }
    if (ul) { out += '</ul>'; ul = false }
    if (l) out += `<p>${l}</p>`;
  }
  if (ul) out += '</ul>';
  return out;
}
function bubble(role, html, cls) {
  const d = document.createElement('div');
  d.className = 'msg ' + (role === 'user' ? 'me' : 'lx') + (cls ? ' ' + cls : '');
  d.innerHTML = role === 'user' ? `<div class="b">${html}</div>` : `<div class="av">${mas(cls === 'err' ? 'oops' : 'happy')}</div><div class="b">${html}</div>`;
  $('#log').appendChild(d);
  return d;
}
function scrollEnd() { requestAnimationFrame(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })) }
function render() {
  $('#log').innerHTML = '';
  bubble('assistant', C.saludo);
  H.forEach(m => bubble(m.role, m.role === 'user' ? esc(m.content) : md(m.content)));
  if (!H.length && (C.sugerencias || []).length) {
    const c = document.createElement('div'); c.className = 'chips';
    c.innerHTML = C.sugerencias.map(s => `<button>${esc(s)}</button>`).join('');
    c.querySelectorAll('button').forEach(b => b.onclick = () => ask(b.textContent));
    $('#log').appendChild(c);
  }
  scrollEnd();
}
function countdown() {
  if (!C.examen) { $('#count').style.display = 'none'; return }
  const d0 = new Date(); d0.setHours(0, 0, 0, 0); const d = Math.round((C.examen - d0) / 864e5);
  $('#count').textContent = d < 0 ? '' : d === 0 ? '📅 Examen hoy: ¡a por ello!' : d === 1 ? '📅 Examen mañana' : `📅 Examen en ${d} días`;
  if (d < 0) $('#count').style.display = 'none';
}
async function ask(text) {
  text = String(text || '').trim();
  if (!text || busy) return;
  busy = true; $('#send').disabled = true;
  const chips = $('#log .chips'); if (chips) chips.remove();
  H.push({ role: 'user', content: text.slice(0, 1500) }); save();
  bubble('user', esc(text));
  $('#ta').value = ''; grow();
  const w = bubble('assistant', '<span class="typing"><i></i><i></i><i></i></span>');
  scrollEnd();
  let res = null;
  try {
    const t = ls.get('estudia:token');
    const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 45000);
    const r = await fetch('/api/dudas', { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (t || '') }, body: JSON.stringify({ app: APP, mensajes: H.slice(-12) }) });
    clearTimeout(tm);
    const d = await r.json().catch(() => ({}));
    if (r.status === 429) res = { err: d.error || 'Espera un poco antes de preguntar otra vez.' };
    else if (r.status === 401) res = { err: 'Tienes que entrar con tu usuario para preguntarme. Recarga la página.' };
    else if (d.ok && d.texto) res = { txt: d.texto };
    else res = { err: d.error || 'Ahora mismo no puedo contestar. Prueba otra vez en un momento.' };
  } catch (e) { res = { err: 'No me llega tu pregunta: revisa la conexión y prueba otra vez.' } }
  w.remove();
  if (res.txt) {
    H.push({ role: 'assistant', content: res.txt }); H = H.slice(-30);
    bubble('assistant', md(res.txt));
    S.n = (S.n || 0) + 1; const dk = new Date().toISOString().slice(0, 10); S.dias = S.dias || {}; S.dias[dk] = (S.dias[dk] || 0) + 1;
    if (window.Cuenta) { Cuenta.save(APP, S); Cuenta.ev('duda', { l: text.slice(0, 90) }) }
  } else {
    H.pop(); // la pregunta no contestada no se guarda, para poder repetirla
    bubble('assistant', esc(res.err), 'err');
    $('#ta').value = text; grow();
  }
  save(); busy = false; $('#send').disabled = false; scrollEnd();
}
function save() { ls.set(HIST, JSON.stringify(H.slice(-30))); ls.set(KEY, JSON.stringify(S)) }
function grow() { const ta = $('#ta'); ta.style.height = 'auto'; ta.style.height = Math.min(150, ta.scrollHeight + 2) + 'px' }

$('#ta').addEventListener('input', grow);
$('#ta').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); ask($('#ta').value) } });
$('#send').onclick = () => ask($('#ta').value);
$('#new').onclick = () => { if (busy) return; if (H.length && !confirm('¿Empezar una conversación nueva? Esta se borrará de la pantalla.')) return; H = []; save(); if (window.Cuenta) Cuenta.ev('duda-nueva'); render() };

(async () => {
  countdown();
  if (window.Cuenta) {
    try {
      const me = await Cuenta.gate();
      try { S = Object.assign({ n: 0, dias: {} }, JSON.parse(ls.get(KEY) || '{}'), await Cuenta.load(APP, S)) } catch (e) { }
      const owner = ls.get(OWNER);
      if (me && owner && owner !== me.user) H = [];
      if (me) ls.set(OWNER, me.user);
    } catch (e) { }
  }
  render();
  const q = new URLSearchParams(location.search).get('q');
  if (q) { $('#ta').value = q.slice(0, 600); grow(); try { history.replaceState(null, '', location.pathname) } catch (e) { } $('#ta').focus() }
})();
})();
