/* Mascotas de los tutores (8-12-2026): Numi (Matemáticas), Corchi (Música) y Globi (Geografía).
   Mismo formato que Micro (Biología), Lexi (Lengua) y Tabli (Historia): una función mood => SVG,
   con los estados happy, wow, oops y think. */
(function () {
const face = (ink, mood, cy) => {
  const y = cy || 40;
  const mouth = {
    happy: `<path d="M33 ${y + 11}q7 7 14 0" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
    wow: `<ellipse cx="40" cy="${y + 12}" rx="4.5" ry="5.5" fill="${ink}"/>`,
    oops: `<path d="M33 ${y + 14}q3.5-4 7 0t7 0" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
    think: `<path d="M34 ${y + 13}h12" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`
  }[mood || 'happy'];
  const brows = mood === 'oops' ? `<path d="M24 ${y - 9}l8 3M56 ${y - 9}l-8 3" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>` : '';
  const star = mood === 'wow' ? '<path d="M68 6l2 5 5 1-4 3 1 5-4-3-5 3 2-5-4-3 5-1z" fill="#ffd34d"/>' : '';
  return `<ellipse cx="29" cy="${y}" rx="6" ry="7" fill="#fff"/><ellipse cx="51" cy="${y}" rx="6" ry="7" fill="#fff"/>
  <circle cx="30.5" cy="${y + 1.5}" r="3.4" fill="${ink}"/><circle cx="52.5" cy="${y + 1.5}" r="3.4" fill="${ink}"/>
  <circle cx="32" cy="${y}" r="1.1" fill="#fff"/><circle cx="54" cy="${y}" r="1.1" fill="#fff"/>
  <ellipse cx="20" cy="${y + 10}" rx="4" ry="2.6" fill="#f7a6b8" opacity=".85"/><ellipse cx="60" cy="${y + 10}" rx="4" ry="2.6" fill="#f7a6b8" opacity=".85"/>
  ${brows}${mouth}${star}`;
};
/* Numi: una bola naranja con los signos de las operaciones */
window.NUMI = mood => `<svg class="numi" viewBox="0 0 80 80">
  <circle cx="40" cy="42" r="31" fill="#fde9e0" stroke="#e0603a" stroke-width="3"/>
  <text x="14" y="25" font-family="Fredoka,sans-serif" font-size="12" font-weight="700" fill="#e0603a">+</text>
  <text x="58" y="25" font-family="Fredoka,sans-serif" font-size="12" font-weight="700" fill="#e0603a">×</text>
  <text x="12" y="70" font-family="Fredoka,sans-serif" font-size="12" font-weight="700" fill="#e0603a">÷</text>
  <text x="60" y="70" font-family="Fredoka,sans-serif" font-size="12" font-weight="700" fill="#e0603a">−</text>
  ${face('#6b2511', mood, 40)}</svg>`;
/* Corchi: una corchea morada */
window.CORCHI = mood => `<svg class="corchi" viewBox="0 0 80 80">
  <path d="M55 8v46" stroke="#7a52c7" stroke-width="5" stroke-linecap="round"/>
  <path d="M55 8q16 6 14 24q-4-10-14-12" fill="#7a52c7"/>
  <ellipse cx="38" cy="54" rx="24" ry="19" fill="#efe8fb" stroke="#7a52c7" stroke-width="3" transform="rotate(-18 38 54)"/>
  <g transform="translate(-2 14)">${face('#3a2366', mood, 36)}</g></svg>`;
/* Globi: una bola del mundo azul */
window.GLOBI = mood => `<svg class="globi" viewBox="0 0 80 80">
  <circle cx="40" cy="40" r="31" fill="#e4eefc" stroke="#2f6fd6" stroke-width="3"/>
  <path d="M18 24q8 2 10 8t8 6q-2 6 4 10M52 14q-4 8 2 12t12 4M60 52q-8 0-10 6t-6 8" fill="none" stroke="#7cc47f" stroke-width="4" stroke-linecap="round"/>
  ${face('#163a73', mood, 40)}</svg>`;
})();
