/* Dibujos del tema Sound: figuras musicales, ritmos, pentagrama (Do, Mi, Sol), oído y acordes de ukelele.
   Todo en SVG para que se vea nítido en el móvil. Expone window.G. */
(function () {
'use strict';
const INK = '#1f2a37';

/* ---------- figuras ---------- */
function head(x, y, open, k = 1) {
  return `<ellipse cx="${x}" cy="${y}" rx="${7 * k}" ry="${5 * k}" transform="rotate(-20 ${x} ${y})" fill="${open ? '#fff' : INK}" stroke="${INK}" stroke-width="${open ? 2.6 : 1.5}"/>`;
}
function glyph(kind, x, y, o = {}) {        /* y = altura de la cabeza */
  const up = 34, c = o.color || INK;
  if (kind === 'w') return `<ellipse cx="${x}" cy="${y}" rx="8.5" ry="5.6" fill="#fff" stroke="${c}" stroke-width="3.2"/>`;
  const open = kind === 'h', sx = x + 6.4;
  let s = head(x, y, open) + `<line x1="${sx}" y1="${y - 1}" x2="${sx}" y2="${y - up}" stroke="${c}" stroke-width="2.2"/>`;
  if (kind === 'e') s += `<path d="M${sx} ${y - up} q2 9 9 13 q3 3 1 10 q-1-7-10-10" fill="${c}"/>`;
  return s;
}
const NV = { w: { en: 'whole note', es: 'redonda', b: 4 }, h: { en: 'half note', es: 'blanca', b: 2 }, q: { en: 'quarter note', es: 'negra', b: 1 }, e: { en: 'eighth note', es: 'corchea', b: .5 } };
function note(kind, o = {}) {
  const h = o.h || 64;
  return `<svg viewBox="0 0 34 52" style="height:${h}px;width:auto;display:inline-block;vertical-align:middle">${glyph(kind, 14, 42, o)}</svg>`;
}

/* ---------- ritmo en un compás: tokens w, h, q, ee (dos corcheas unidas) ---------- */
const TB = { w: 4, h: 2, q: 1, ee: 1 };
function rhythm(tokens, o = {}) {
  const sw = 38, x0 = o.ts === false ? 10 : 34, W = x0 + tokens.reduce((a, t) => a + (t === 'ee' ? 1.5 : t === 'w' ? 1.3 : 1) * sw, 0) + 14, y = 46;
  let x = x0, s = '';
  tokens.forEach((t, i) => {
    const hl = o.hi === i ? `<rect x="${x - 10}" y="6" width="${(t === 'ee' ? 1.5 : 1) * sw - 6}" height="52" rx="8" fill="#fff07a"/>` : '';
    s += hl;
    if (t === 'ee') { const a = x + 4, b = x + 4 + 24; s += head(a, y, false) + head(b, y, false) + `<line x1="${a + 6.4}" y1="${y - 1}" x2="${a + 6.4}" y2="${y - 34}" stroke="${INK}" stroke-width="2.2"/><line x1="${b + 6.4}" y1="${y - 1}" x2="${b + 6.4}" y2="${y - 34}" stroke="${INK}" stroke-width="2.2"/><rect x="${a + 5.3}" y="${y - 37}" width="${b - a + 2.2}" height="5.5" fill="${INK}"/>`; x += 1.5 * sw }
    else { s += glyph(t, x + 6, y); x += (t === 'w' ? 1.3 : 1) * sw }
  });
  const ts = o.ts === false ? '' : `<text x="9" y="${y - 8}" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="17" fill="${INK}">${(o.ts || '4/4').split('/')[0]}</text><text x="9" y="${y + 10}" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="17" fill="${INK}">${(o.ts || '4/4').split('/')[1]}</text>`;
  return `<svg viewBox="0 0 ${W} 62" style="height:${o.h || 62}px;width:auto;max-width:100%;display:block;margin:0 auto">${ts}<line x1="2" y1="${y}" x2="${W - 4}" y2="${y}" stroke="#9aa3ae" stroke-width="1.4"/><line x1="${W - 5}" y1="${y - 14}" x2="${W - 5}" y2="${y + 14}" stroke="${INK}" stroke-width="2"/>${s}</svg>`;
}

/* ---------- pentagrama con Do, Mi y Sol ---------- */
const PY = { do: 70, re: 65, mi: 60, fa: 55, sol: 50 };
const CLEF = `<path d="M24 86c-6 1-8-6-3-8 4-1 6 3 4 6M25 84 21 14c0-6 4-10 7-8 3 3 0 11-7 18-8 8-11 15-8 22 3 6 13 7 17 1 3-5 0-12-6-12-6 0-9 5-7 9" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
function staff(notes, o = {}) {
  const sp = 40, x0 = 56, W = x0 + notes.length * sp + 10;
  let s = '';
  for (let i = 0; i < 5; i++) s += `<line x1="6" y1="${20 + i * 10}" x2="${W - 4}" y2="${20 + i * 10}" stroke="#9aa3ae" stroke-width="1.3"/>`;
  s += CLEF;
  notes.forEach((n, i) => {
    const x = x0 + i * sp, y = PY[n];
    if (n === 'do') s += `<line x1="${x - (o.whole ? 14 : 18)}" y1="70" x2="${x + (o.whole ? 14 : 10)}" y2="70" stroke="${INK}" stroke-width="1.6"/>`;
    if (o.hi === i) s += `<circle cx="${o.whole ? x : x - 4}" cy="${y}" r="14" fill="#fff07a"/>`;
    s += o.whole ? glyph('w', x, y) : glyph('q', x - 4, y);
    if (o.names) s += `<text x="${x}" y="96" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="14" fill="#6b7280">${n === 'sol' ? 'Sol' : n === 'mi' ? 'Mi' : 'Do'}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${o.names ? 104 : 90}" style="height:${o.h || 90}px;width:auto;max-width:100%;display:block;margin:0 auto">${s}</svg>`;
}

/* ---------- el oído ---------- */
const EAR = [
  { n: 1, en: 'pinna', es: 'pabellón auditivo (oreja)', x: 38, y: 112, z: 'A' },
  { n: 2, en: 'ear canal', es: 'conducto auditivo', x: 100, y: 108, z: 'A' },
  { n: 3, en: 'eardrum', es: 'tímpano', x: 148, y: 108, z: 'B' },
  { n: 4, en: 'hammer', es: 'martillo', x: 164, y: 92, z: 'B' },
  { n: 5, en: 'anvil', es: 'yunque', x: 184, y: 84, z: 'B' },
  { n: 6, en: 'stirrup', es: 'estribo', x: 202, y: 102, z: 'B' },
  { n: 7, en: 'Eustachian tube', es: 'trompa de Eustaquio', x: 200, y: 160, z: 'B' },
  { n: 8, en: 'cochlea', es: 'cóclea (caracol)', x: 252, y: 112, z: 'C' }];
function ear(o = {}) {
  const lab = o.labels !== false, hi = o.hi;
  const zone = (x1, x2, L, name) => `<line x1="${x1 + 3}" y1="22" x2="${x2 - 3}" y2="22" stroke="#9aa3ae" stroke-width="1.5"/><line x1="${x1 + 3}" y1="17" x2="${x1 + 3}" y2="27" stroke="#9aa3ae" stroke-width="1.5"/><line x1="${x2 - 3}" y1="17" x2="${x2 - 3}" y2="27" stroke="#9aa3ae" stroke-width="1.5"/><text x="${(x1 + x2) / 2}" y="14" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="13" fill="${o.zone === L ? '#7a52c7' : INK}">${L}${name ? ' · ' + name : ''}</text>`;
  let s = `<rect x="0" y="0" width="340" height="200" rx="16" fill="#fff"/>`;
  if (o.zone) { const r = { A: [6, 140], B: [140, 222], C: [222, 300] }[o.zone]; s += `<rect x="${r[0]}" y="30" width="${r[1] - r[0]}" height="160" rx="10" fill="#efe6fd"/>` }
  s += zone(6, 140, 'A', o.zn ? 'outer' : '') + zone(140, 222, 'B', o.zn ? 'middle' : '') + zone(222, 300, 'C', o.zn ? 'inner' : '');
  /* cráneo / piel */
  s += `<path d="M6 44 Q60 36 120 70 L140 70 M6 176 Q70 182 120 128 L140 128" fill="none" stroke="#f0c9a8" stroke-width="2"/>`;
  /* oreja */
  s += `<path d="M58 60 C22 48 12 92 22 122 C30 150 46 170 62 158 C70 150 62 140 56 132 C46 118 46 98 58 92 C66 88 74 96 74 104" fill="#f6d2b5" stroke="#c98b63" stroke-width="2.2"/>`;
  /* conducto */
  s += `<path d="M72 98 L146 98 L146 118 L72 118" fill="#fbe3d1" stroke="#c98b63" stroke-width="2"/>`;
  /* tímpano */
  s += `<path d="M148 92 Q154 108 148 124" fill="none" stroke="#d9467a" stroke-width="4" stroke-linecap="round"/>`;
  /* huesecillos */
  s += `<path d="M152 104 L162 88 Q168 82 172 90 Z" fill="#fff4dc" stroke="#b38a3a" stroke-width="1.8"/><path d="M172 86 Q182 74 192 82 L188 96 Z" fill="#fff4dc" stroke="#b38a3a" stroke-width="1.8"/><path d="M190 96 L206 96 M194 92 Q198 108 206 100 M200 92 Q204 108 210 100" fill="none" stroke="#b38a3a" stroke-width="2"/>`;
  /* ventana oval + cóclea + canales */
  s += `<line x1="212" y1="90" x2="212" y2="110" stroke="#7a52c7" stroke-width="3" stroke-linecap="round"/>`;
  s += `<path d="M216 102 C226 84 270 84 272 110 C274 132 236 134 236 112 C236 96 260 96 260 110 C260 120 246 120 248 110" fill="#f3ecff" stroke="#7a52c7" stroke-width="2.4"/>`;
  s += `<path d="M222 92 C214 64 246 58 246 80 M232 88 C232 60 268 62 258 86" fill="none" stroke="#a98be0" stroke-width="2"/>`;
  /* nervio y cerebro */
  s += `<path d="M270 102 C288 92 296 80 304 66" fill="none" stroke="#e8a33a" stroke-width="3" stroke-dasharray="4 4"/><text x="318" y="68" text-anchor="middle" font-size="26">🧠</text>`;
  /* trompa de Eustaquio */
  s += `<path d="M178 112 C186 132 200 150 220 184" fill="none" stroke="#c98b63" stroke-width="7" stroke-linecap="round" opacity=".55"/>`;
  if (lab) EAR.forEach(p => {
    const on = hi === p.n;
    s += `<g class="ept" data-n="${p.n}"><circle cx="${p.x}" cy="${p.y + 22}" r="${on ? 12 : 9.5}" fill="${on ? '#ffd34d' : '#7a52c7'}" stroke="#fff" stroke-width="2"/><text x="${p.x}" y="${p.y + 26.5}" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="${on ? 14 : 12}" fill="${on ? INK : '#fff'}">${o.q && on ? '?' : p.n}</text><line x1="${p.x}" y1="${p.y + 12}" x2="${p.x}" y2="${p.y + 2}" stroke="${on ? '#e0a800' : '#7a52c7'}" stroke-width="1.5"/></g>`;
  });
  if (o.dot) s += `<circle class="edot" cx="0" cy="0" r="7" fill="#ffd34d" stroke="#e07a10" stroke-width="2.5" style="display:none"/>`;
  return `<svg class="earsvg" viewBox="0 0 340 200" style="width:100%;height:auto;display:block;border:2px solid var(--line);border-radius:16px">${s}</svg>`;
}
/* recorrido del sonido para la animación */
const PATH = [
  { p: [8, 108], en: 'Sound waves travel through the <b>air</b>…', es: 'Las ondas sonoras viajan por el aire…' },
  { p: [40, 110], en: '…and enter through the <b>outer ear</b> (pinna).', es: '…y entran por el oído externo (la oreja).' },
  { p: [110, 108], en: 'They move through the <b>ear canal</b>.', es: 'Avanzan por el conducto auditivo.' },
  { p: [148, 108], en: 'They strike the <b>eardrum</b>: it vibrates!', es: 'Chocan con el tímpano y lo hacen vibrar.' },
  { p: [166, 94], en: 'Vibrations go through the <b>hammer</b>…', es: 'Las vibraciones pasan por el martillo…' },
  { p: [184, 84], en: '…the <b>anvil</b>…', es: '…el yunque…' },
  { p: [202, 100], en: '…and the <b>stirrup</b>,', es: '…y el estribo,' },
  { p: [212, 100], en: 'up to a vibrating <b>membrane</b> (the oval window)…', es: 'hasta una membrana que vibra (la ventana oval)…' },
  { p: [252, 112], en: '…into the <b>cochlea</b>: vibrations → <b>electrical impulses</b>.', es: '…hasta la cóclea, que convierte las vibraciones en impulsos eléctricos.' },
  { p: [314, 60], en: 'The <b>brain</b> interprets them as sound! 🎉', es: '¡El cerebro los interpreta como sonido!' }];

/* ---------- ukelele ---------- */
const UKE = {
  C: { name: 'C', es: 'Do mayor', fr: [0, 0, 0, 3], hz: [392, 262, 330, 523] },
  Am: { name: 'Am', es: 'La menor', fr: [2, 0, 0, 0], hz: [440, 262, 330, 440] },
  F: { name: 'F', es: 'Fa mayor', fr: [2, 0, 1, 0], hz: [440, 262, 349, 440] },
  G: { name: 'G', es: 'Sol mayor', fr: [0, 2, 3, 2], hz: [392, 294, 392, 494] }};
function uke(k, o = {}) {
  const c = UKE[k], X = [12, 26, 40, 54];
  let s = `<rect x="12" y="14" width="42" height="5" fill="${INK}"/>`;
  for (let f = 1; f <= 4; f++) s += `<line x1="12" y1="${16 + f * 15}" x2="54" y2="${16 + f * 15}" stroke="#9aa3ae" stroke-width="1.6"/>`;
  X.forEach(x => s += `<line x1="${x}" y1="16" x2="${x}" y2="76" stroke="#6b7280" stroke-width="1.6"/>`);
  c.fr.forEach((f, i) => { if (f) s += `<circle cx="${X[i]}" cy="${16 + (f - .5) * 15}" r="5.5" fill="${o.color || '#7a52c7'}"/>`; else s += `<circle cx="${X[i]}" cy="8" r="3.4" fill="none" stroke="#6b7280" stroke-width="1.5"/>` });
  ['G', 'C', 'E', 'A'].forEach((n, i) => s += `<text x="${X[i]}" y="90" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="9" fill="#9aa3ae">${n}</text>`);
  return `<svg viewBox="0 0 66 94" style="height:${o.h || 96}px;width:auto;display:block;margin:0 auto">${s}</svg>`;
}

function legend(nums) { return `<div class="elg">${EAR.filter(p => nums.includes(p.n)).map(p => `<span><i>${p.n}</i>${p.en}</span>`).join('')}</div>` }
window.G = { legend, note, rhythm, staff, ear, EAR, PATH, uke, UKE, NV, TB, glyph };
})();
