/* Historia 1º ESO · Tema 2 · Gráficos: mapas, línea del tiempo, pirámide social, reyes y «Tu civilización».
   Los contornos salen de mapas.js (Natural Earth, dominio público). */
(function () {
const MP = window.MAPAS;
const G = {};

/* ---------- utilidades ---------- */
const tri = (x, y, s, fill, snow) => `<path d="M${x - s} ${y + s * .75}L${x} ${y - s}L${x + s} ${y + s * .75}Z" fill="${fill || '#a0703f'}" stroke="#6b4423" stroke-width=".8" />${snow ? `<path d="M${x - s * .38} ${y - s * .3}L${x} ${y - s}L${x + s * .38} ${y - s * .3}Z" fill="#fff" />` : ''}`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#fff" stroke="#3b4652" stroke-width="1.6" />`;
const lab = (x, y, t, o = {}) => `<text x="${x}" y="${y}" class="mlab" text-anchor="${o.a || 'middle'}" font-size="${o.s || 10}"${o.c ? ` fill="${o.c}"` : ''}>${t}</text>`;
const DEFS = `<defs>
  <pattern id="sand" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#f1d9a2" /><circle cx="2" cy="2" r=".9" fill="#d4a75a" /><circle cx="5.5" cy="5" r=".7" fill="#d4a75a" /></pattern>
  <pattern id="mnt" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="8" height="8" fill="#c79a66" /><line x1="0" y1="0" x2="0" y2="8" stroke="#a87a48" stroke-width="3" /></pattern>
</defs>`;

/* =====================================================================================
   ÁFRICA FÍSICA
   ===================================================================================== */
G.AF = {
  mediterraneo: ['el mar Mediterráneo', 'agua', 'Separa África de Europa. Por el norte baña Marruecos, Argelia, Túnez, Libia y Egipto.'],
  rojo: ['el mar Rojo', 'agua', 'Está entre África y la península arábiga. El canal de Suez lo une con el Mediterráneo.'],
  atlantico: ['el océano Atlántico', 'agua', 'Baña toda la costa oeste de África.'],
  indico: ['el océano Índico', 'agua', 'Baña la costa este de África, donde está Madagascar.'],
  guinea: ['el golfo de Guinea', 'agua', 'La gran entrada del Atlántico en la costa oeste, justo debajo del «bulto» de África.'],
  aden: ['el golfo de Adén', 'agua', 'Entre el Cuerno de África y la península arábiga; comunica el mar Rojo con el Índico.'],
  mozambique: ['el canal de Mozambique', 'agua', 'El brazo de mar que separa Madagascar del continente.'],
  gibraltar: ['el estrecho de Gibraltar', 'agua', 'Solo 14 km de mar separan aquí África de España.'],
  suez: ['el canal de Suez', 'agua', 'Un canal construido por personas en Egipto: une el Mediterráneo con el mar Rojo.'],
  canarias: ['las islas Canarias', 'costa', 'Son españolas, pero están en el Atlántico, frente a la costa de Marruecos.'],
  caboverde: ['las islas de Cabo Verde', 'costa', 'Un archipiélago en el Atlántico, frente a Senegal.'],
  madagascar: ['la isla de Madagascar', 'costa', 'La isla más grande de África, en el océano Índico.'],
  buenaesperanza: ['el cabo de Buena Esperanza', 'costa', 'En el extremo sur de África, cerca de Ciudad del Cabo.'],
  somalia: ['la península de Somalia (el Cuerno de África)', 'costa', 'La punta del este de África, con forma de cuerno.'],
  atlas: ['la cordillera del Atlas', 'relieve', 'Montañas del noroeste: Marruecos, Argelia y Túnez.'],
  ahaggar: ['el macizo de Ahaggar', 'relieve', 'Montañas en pleno desierto del Sáhara, en Argelia.'],
  tibesti: ['el macizo del Tibesti', 'relieve', 'Montañas volcánicas en el centro del Sáhara, en Chad.'],
  etiopia: ['el macizo de Etiopía', 'relieve', 'Un gran conjunto de mesetas y montañas altas en el este. Allí nace el Nilo Azul.'],
  kilimanjaro: ['el monte Kilimanjaro', 'relieve', 'El pico más alto de África (5.895 m). Es un volcán con nieve en la cima, ¡casi en el ecuador!'],
  drakensberg: ['los montes Drakensberg', 'relieve', 'Montañas del sureste, en Sudáfrica y Lesoto.'],
  rift: ['el Gran Valle del Rift', 'relieve', 'Una enorme grieta en el este de África. A lo largo de ella hay muchos lagos.'],
  sahara: ['el desierto del Sáhara', 'desierto', 'El desierto cálido más grande del mundo: ocupa casi todo el norte de África.'],
  kalahari: ['el desierto del Kalahari', 'desierto', 'Un desierto del sur de África, en Botsuana.'],
  namib: ['el desierto del Namib', 'desierto', 'Un desierto estrecho junto a la costa atlántica del sur, en Namibia.'],
  nilo: ['el río Nilo', 'rio', 'El río más largo de África. Va de sur a norte y desemboca en el Mediterráneo, en Egipto.'],
  congo: ['el río Congo', 'rio', 'El río más caudaloso de África: lleva muchísima agua por la selva del centro del continente.'],
  niger: ['el río Níger', 'rio', 'Un gran río del oeste que hace una curva enorme y desemboca en el golfo de Guinea.'],
  zambeze: ['el río Zambeze', 'rio', 'Río del sur que desemboca en el Índico. En él están las cataratas Victoria.'],
  orange: ['el río Orange', 'rio', 'Río del sur de África que desemboca en el Atlántico.'],
  victoria: ['el lago Victoria', 'lago', 'El lago más grande de África. De él sale el Nilo Blanco.'],
  tanganica: ['el lago Tanganica', 'lago', 'Un lago largo y estrecho en el Rift, de los más profundos del mundo.'],
  malaui: ['el lago Malaui', 'lago', 'Otro lago largo del Rift, al sur del Tanganica.'],
  chad: ['el lago Chad', 'lago', 'Un lago poco profundo al sur del Sáhara.']
};
G.AFT = { agua: '🌊 Mares, golfos y estrechos', costa: '🏝️ Islas, cabos y penínsulas', relieve: '⛰️ Relieve', desierto: '🏜️ Desiertos', rio: '〰️ Ríos', lago: '💧 Lagos' };
G.afName = k => G.AF[k][0];
G.afCap = k => { const n = G.AF[k][0].replace(/^(el|la|los|las) /, ''); return n[0].toUpperCase() + n.slice(1) };

function afFeature(k, o) {
  const A = MP.africa, [x, y] = A.pts[k] || [0, 0], t = G.AF[k][1];
  let vis = '', hit = '';
  if (t === 'rio') { vis = `<path d="${A.rivers[k]}" fill="none" stroke="#2f7fd6" stroke-width="1.7" stroke-linejoin="round" />`; hit = `<path d="${A.rivers[k]}" fill="none" stroke="transparent" stroke-width="13" />` }
  else if (t === 'lago') { vis = `<path d="${A.lakes[k]}" fill="#2f7fd6" />`; hit = `<circle cx="${x}" cy="${y}" r="11" fill="transparent" />` }
  else if (t === 'desierto') { vis = `<path d="${A.poly[k]}" fill="url(#sand)" stroke="#c99a4b" stroke-width=".8" stroke-dasharray="3 2" />`; hit = '' }
  else if (k === 'atlas' || k === 'drakensberg') { vis = `<path d="${A.poly[k]}" fill="url(#mnt)" stroke="#8a5c2e" stroke-width=".7" />` + tri(x, y, 6); hit = `<path d="${A.poly[k]}" fill="transparent" stroke="transparent" stroke-width="10" />` }
  else if (k === 'rift') { vis = `<path d="${A.poly.rift}" fill="none" stroke="#8a5c2e" stroke-width="1.6" stroke-dasharray="5 3" />`; hit = `<path d="${A.poly.rift}" fill="none" stroke="transparent" stroke-width="12" />` }
  else if (t === 'relieve') { vis = tri(x, y, 7, '#a0703f', k === 'kilimanjaro'); hit = `<circle cx="${x}" cy="${y}" r="13" fill="transparent" />` }
  else if (k === 'madagascar') { vis = `<path d="${A.mad}" fill="#d9e8b8" stroke="#6f8550" stroke-width=".7" />`; hit = `<circle cx="${x}" cy="${y}" r="15" fill="transparent" />` }
  else { vis = o.dots === false ? '' : dot(x, y); hit = `<circle cx="${x}" cy="${y}" r="14" fill="transparent" />` }
  return `<g class="f" data-k="${k}">${vis}${hit}</g>`;
}
function afHalo(k) {
  const A = MP.africa, [x, y] = A.pts[k] || [0, 0], t = G.AF[k][1];
  if (t === 'rio') return `<path class="halo" d="${A.rivers[k]}" fill="none" stroke="#ffc928" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />`;
  if (t === 'desierto' || k === 'atlas' || k === 'drakensberg') return `<path class="halo" d="${A.poly[k]}" fill="#ffc928" fill-opacity=".55" stroke="#e0a800" stroke-width="2.5" />`;
  if (k === 'rift') return `<path class="halo" d="${A.poly.rift}" fill="none" stroke="#ffc928" stroke-width="7" stroke-linecap="round" />`;
  return `<circle class="halo" cx="${x}" cy="${y}" r="${t === 'lago' ? 13 : 12}" fill="#ffc928" fill-opacity=".45" stroke="#e0a800" stroke-width="2.5" />`;
}
/* o: {only:[k] (qué elementos se dibujan), hi:k (resaltar), labels:[k] (mostrar nombre), tap:true} */
G.africa = (o = {}) => {
  const A = MP.africa, keys = o.only || Object.keys(G.AF);
  const order = ['desierto', 'relieve', 'rio', 'lago', 'costa', 'agua'];
  const feats = order.map(t => keys.filter(k => G.AF[k][1] === t && !(o.hide || []).includes(k)).map(k => afFeature(k, o)).join('')).join('');
  const labels = (o.labels || []).map(k => { const [x, y] = A.pts[k]; return lab(x, y - 13, G.afCap(k), { s: 14 }) }).join('');
  return `<svg class="map ${o.tap ? 'tap' : ''}" viewBox="0 0 ${A.w} ${A.h}" role="img" aria-label="Mapa físico de África">${DEFS}
    <rect width="${A.w}" height="${A.h}" fill="#bfe3f6" /><path d="${A.other}" fill="#e7e2d6" stroke="#b9b1a0" stroke-width=".5" />
    <path d="${A.land}" fill="#d9e8b8" stroke="#6f8550" stroke-width=".7" />${o.hi ? afHalo(o.hi) : ''}${feats}${labels}</svg>`;
};

/* =====================================================================================
   EXPANSIÓN DEL NEOLÍTICO
   ===================================================================================== */
G.EXP = [
  ['#e53935', 'rojo', '9500 – 7000 a. C.', 9500],
  ['#e8710a', 'naranja oscuro', '7000 – 6500 a. C.', 7000],
  ['#ffb74d', 'naranja claro', '6500 – 5800 a. C.', 6500],
  ['#ffe24d', 'amarillo', '5800 – 5300 a. C.', 5800],
  ['#c5e1a5', 'verde clarito', '5300 – 4800 a. C.', 5300],
  ['#7cc47f', 'verde claro', '4800 – 4300 a. C.', 4800],
  ['#2e7d32', 'verde oscuro', '4300 – 3800 a. C.', 4300]
];
/* sitios con su banda (índice de G.EXP) */
G.EXPS = { origen: ['Oriente Próximo', 0], anatolia: ['Anatolia (la actual Turquía)', 1], grecia: ['Grecia', 2], hungria: ['Hungría', 3], alemania: ['Alemania', 4], francia: ['Francia', 4], polonia: ['Polonia', 5], gb: ['Gran Bretaña', 6], escandinavia: ['Escandinavia', 6] };
/* o: {upto: índice de banda máximo visible, hi: índice de banda a resaltar, pts:[k], tapPts:true, tapBands:true, legend:true} */
G.expansion = (o = {}) => {
  const E = MP.exp, upto = o.upto == null ? 6 : o.upto;
  const bands = E.bands.map((b, i) => 6 - i).map((bi, j) => bi <= upto ? `<g class="${o.tapBands ? 'f ' : ''}band" data-k="b${bi}">${E.bands[j].map(d => `<path d="${d}" fill="${G.EXP[bi][0]}" ${o.hi != null && o.hi !== bi ? 'fill-opacity=".35"' : ''} />`).join('')}</g>` : '').join('');
  const pts = (o.pts || []).map(k => { const [x, y] = E.pts[k]; return `<g class="f" data-k="${k}">${dot(x, y)}<circle cx="${x}" cy="${y}" r="15" fill="transparent" />${o.names ? lab(x, y - 9, G.EXPS[k][0].replace(/ \(.*\)/, ''), { s: 13 }) : ''}</g>` }).join('');
  return `<svg class="map ${o.tapBands || o.pts ? 'tap' : ''}" viewBox="0 0 ${E.w} ${E.h}" role="img" aria-label="Mapa de la expansión del Neolítico"><defs><clipPath id="expc${o.id || ''}"><path d="${E.land}" /></clipPath></defs>
    <rect width="${E.w}" height="${E.h}" fill="#bfe3f6" /><path d="${E.land}" fill="#ece7db" />
    <g clip-path="url(#expc${o.id || ''})">${bands}</g><path d="${E.land}" fill="none" stroke="#56606b" stroke-width=".55" />${pts}
    ${o.title !== false ? `<rect x="6" y="${E.h - 26}" width="170" height="20" rx="6" fill="#fff" opacity=".92" />${lab(12, E.h - 11.5, 'La expansión del Neolítico', { a: 'start', s: 12 })}` : ''}</svg>`;
};
G.expLegend = (upto = 6, hi) => `<div class="leg">${G.EXP.map((e, i) => i <= upto ? `<span class="${hi === i ? 'on' : ''}"><i style="background:${e[0]}"></i>${e[2]}</span>` : '').join('')}</div>`;

/* =====================================================================================
   CIVILIZACIONES FLUVIALES
   ===================================================================================== */
G.CIV = {
  meso: ['Mesopotamia', 'los ríos Tigris y Éufrates', '#e8710a'],
  egipto: ['Egipto', 'el río Nilo', '#d4a017'],
  india: ['India', 'el río Indo', '#9b59b6'],
  china: ['China', 'el río Amarillo', '#3c9a3c']
};
/* o: {show:[k] zonas coloreadas, names:true, tap:true, persia:true, hi:k} */
G.fluviales = (o = {}) => {
  const F = MP.fluv, show = o.show || Object.keys(G.CIV);
  const zones = Object.keys(G.CIV).map(k => {
    const on = show.includes(k), c = G.CIV[k][2];
    return `<g class="f" data-k="${k}"><path d="${F.zones[k]}" fill="none" stroke="${on ? c : '#a99a7c'}" stroke-opacity="${on ? .75 : .55}" stroke-width="${o.hi === k ? 16 : 13}" stroke-linecap="round" stroke-linejoin="round" /><path d="${F.zones[k]}" fill="none" stroke="transparent" stroke-width="34" stroke-linecap="round" /></g>`;
  }).join('');
  const rivers = Object.values(F.rivers).map(d => `<path d="${d}" fill="none" stroke="#2f7fd6" stroke-width="1.1" pointer-events="none" />`).join('');
  const names = o.names ? Object.keys(G.CIV).filter(k => show.includes(k)).map(k => { const [x, y] = F.pts[k]; return lab(x, y - 10, G.CIV[k][0], { s: 11, c: '#2a2a2a' }) }).join('') : '';
  const persia = o.persia ? `<path d="${F.persia}" fill="#7a52c7" fill-opacity=".28" stroke="#7a52c7" stroke-width="1.2" stroke-dasharray="4 2" />${lab(70, 30, 'Imperio persa', { s: 12, c: '#4b2a91' })}` : '';
  return `<svg class="map wide ${o.tap ? 'tap' : ''}" viewBox="0 0 ${F.w} ${F.h}" role="img" aria-label="Mapa de las civilizaciones fluviales"><rect width="${F.w}" height="${F.h}" fill="#bfe3f6" /><path d="${F.land}" fill="#ece7db" stroke="#7d8790" stroke-width=".45" />${persia}${zones}${rivers}${names}</svg>`;
};

/* =====================================================================================
   MESOPOTAMIA DE CERCA
   ===================================================================================== */
G.PUEBLOZ = { sumer: ['Sumer', '#2f6fd6'], acad: ['Acad', '#d9467a'], asiria: ['Asiria', '#3c9a3c'] };
G.CITY = { ur: 'Ur', uruk: 'Uruk', babilonia: 'Babilonia', ninive: 'Nínive' };
const CL = { uruk: ['end', -7, -2], ur: ['start', 7, 8] };
/* o: {zones:[k], cities:[k], tap:'zones'|'cities', hi:k, rivers:true} */
G.meso = (o = {}) => {
  const M = MP.meso, P = M.pts;
  const zones = (o.zones || []).map(k => `<g class="${o.tap === 'zones' ? 'f' : ''}" data-k="${k}"><path d="${M.zones[k]}" fill="${G.PUEBLOZ[k][1]}" fill-opacity="${o.hi === k ? .6 : .32}" stroke="${G.PUEBLOZ[k][1]}" stroke-width="1.2" /></g>`).join('');
  const zl = (o.zoneNames ? o.zones || [] : []).map(k => { const c = { sumer: [P.uruk[0] + 30, P.uruk[1] + 34], acad: [P.acad[0] - 34, P.acad[1] - 10], asiria: [P.assur[0] + 44, P.assur[1] - 4] }[k]; return lab(c[0], c[1], G.PUEBLOZ[k][0].toUpperCase(), { s: 14, c: G.PUEBLOZ[k][1] }) }).join('');
  const cities = (o.cities || []).map(k => { const [x, y] = P[k]; return `<g class="${o.tap === 'cities' ? 'f' : ''}" data-k="${k}"><rect x="${x - 4}" y="${y - 4}" width="8" height="8" rx="1.5" fill="#fff" stroke="#3b4652" stroke-width="1.5" /><circle cx="${x}" cy="${y}" r="13" fill="transparent" />${o.cityNames !== false ? lab(x + (CL[k] ? CL[k][1] : 7), y + (CL[k] ? CL[k][2] : 3.5), G.CITY[k], { a: CL[k] ? CL[k][0] : 'start', s: 12.5 }) : ''}</g>` }).join('');
  return `<svg class="map ${o.tap ? 'tap' : ''}" viewBox="0 0 ${M.w} ${M.h}" role="img" aria-label="Mapa de Mesopotamia"><rect width="${M.w}" height="${M.h}" fill="#bfe3f6" /><path d="${M.land}" fill="#ece7db" stroke="#7d8790" stroke-width=".5" />
    ${zones}<path d="${M.rivers.tigris}" fill="none" stroke="#2f7fd6" stroke-width="2" /><path d="${M.rivers.eufrates}" fill="none" stroke="#2f7fd6" stroke-width="2" />
    ${lab(P.tigrisL[0] + 4, P.tigrisL[1], 'Tigris', { s: 12.5, c: '#1d5fae' })}${lab(P.eufratesL[0] + 6, P.eufratesL[1] + 14, 'Éufrates', { s: 12.5, c: '#1d5fae' })}${lab(P.golfo[0], P.golfo[1], 'Golfo Pérsico', { s: 12, c: '#1d5fae' })}${lab(P.persia[0], P.persia[1], '→ Persia', { s: 12.5, c: '#6b4a9b' })}
    ${zl}${cities}</svg>`;
};

/* =====================================================================================
   LÍNEA DEL TIEMPO
   ===================================================================================== */
G.MIL = [ // [romano, desde, hasta, color]
  ['IV', -4000, -3000, '#d9c3f0'], ['III', -3000, -2000, '#c9e3f7'], ['II', -2000, -1000, '#fde3a7'], ['I', -1000, 0, '#d6efd0']
];
G.EV = {
  ciudades: ['Primeras ciudades (Sumer)', -3000, 'hacia el 3000 a. C.', '#f6c1d0', '🏙️'],
  acadio: ['Imperio acadio', -2300, 'hacia el 2300 a. C. (Sargón)', '#bfe5c6', '⚔️'],
  babilonico: ['Imperio babilónico', -1750, 'hacia el 1750 a. C. (Hammurabi)', '#d7c4f2', '⚖️'],
  asirio: ['Imperio asirio', -900, 'su gran época: del 900 al 600 a. C.', '#f7c9a8', '🛡️'],
  persa: ['Imperio persa', -550, 'hacia el 550 a. C. (Ciro)', '#ffe9a6', '👑'],
  cristo: ['Nacimiento de Cristo', 0, 'año 1: separa a. C. y d. C.', '#ffffff', '⭐']
};
const tx = y => 14 + (y + 4000) / 4120 * 366;
/* o: {events:[k], tap:true (los milenios se pueden tocar), hi:romano} */
G.timeline = (o = {}) => {
  const ev = o.events || [], Y = 30, SH = 40, AX = Y + SH;
  const segs = G.MIL.map(([r, a, b, c]) => `<g class="${o.tap ? 'f' : ''} seg" data-k="${r}"><rect x="${tx(a)}" y="${Y}" width="${tx(b) - tx(a)}" height="${SH}" rx="4" fill="${c}" stroke="${o.hi === r ? '#e0a800' : '#fff'}" stroke-width="${o.hi === r ? 4 : 2}" />${lab((tx(a) + tx(b)) / 2, Y + 20, r, { s: 19 })}${lab((tx(a) + tx(b)) / 2, Y + 34, 'milenio', { s: 10.5, c: '#555' })}<rect x="${tx(a)}" y="0" width="${tx(b) - tx(a)}" height="${AX + 30}" fill="transparent" /></g>`).join('');
  const marks = [-4000, -3000, -2000, -1000].map(y => `<line x1="${tx(y)}" y1="${AX}" x2="${tx(y)}" y2="${AX + 8}" stroke="#3b4652" stroke-width="2" />${lab(Math.max(24, tx(y)), AX + 22, yr(-y), { s: 12.5 })}`).join('')
    + `<line x1="${tx(0)}" y1="${Y - 8}" x2="${tx(0)}" y2="${AX + 8}" stroke="#c0392b" stroke-width="3" />${lab(tx(0) - 2, Y - 13, '⭐ Cristo', { s: 11.5, c: '#c0392b', a: 'end' })}${lab(392, AX + 22, 'a. C.', { s: 11, a: 'end', c: '#555' })}`;
  let rows = [];
  const W = 92, boxes = ev.filter(k => k !== 'cristo').map(k => {
    const [n, y, , c, e] = G.EV[k], x = tx(y); let row = 0; while (rows[row] != null && x - rows[row] < W + 2) row++; rows[row] = x;
    const by = AX + 36 + row * 40, bx = Math.max(2, Math.min(398 - W, x - W / 2));
    return `<line x1="${x}" y1="${AX}" x2="${x}" y2="${by}" stroke="#7d8790" stroke-dasharray="3 2" /><circle cx="${x}" cy="${AX}" r="4" fill="#3b4652" /><g class="evb"><rect x="${bx}" y="${by}" width="${W}" height="34" rx="8" fill="${c}" stroke="#7d8790" stroke-width="1" />${lab(bx + W / 2, by + 14, e + ' ' + n.split(' (')[0].replace('Imperio ', 'Imp. ').replace('Primeras ciudades', '1.ª ciudades'), { s: 11 })}${lab(bx + W / 2, by + 28, yr(-y) + ' a. C.', { s: 10, c: '#555' })}</g>`;
  }).join('');
  const H = ev.length > (ev.includes('cristo') ? 1 : 0) ? AX + 44 + rows.length * 40 : AX + 30;
  return `<svg class="tl ${o.tap ? 'tap' : ''}" viewBox="0 0 400 ${H}" role="img" aria-label="Línea del tiempo"><line x1="8" y1="${AX}" x2="394" y2="${AX}" stroke="#3b4652" stroke-width="3" /><path d="M398 ${AX}l-9-6v12z" fill="#3b4652" />${segs}${marks}${boxes}</svg>`;
};
const yr = n => String(n).replace(/(\d)(\d{3})$/, '$1.$2');

/* =====================================================================================
   PIRÁMIDE SOCIAL
   ===================================================================================== */
G.PYR = [
  ['Rey y nobleza', 'Tienen privilegios y todo el poder.', '#f4c542', '👑 🧔🏻 🙏'],
  ['Comerciantes y campesinos', 'Tenían poder económico, pero no político.', '#7fd1c4', '⚖️ 🧑🏽‍🌾 🐂'],
  ['Esclavos', 'No tenían derechos.', '#c8b6e2', '⛓️ 🧱']
];
/* o: {tap:true, labels:true, hi:i, fill:[i] (niveles llenos), emojis:true} */
G.pyramid = (o = {}) => {
  const L = [[200, 14, 128, 70], [128, 70, 64, 126], [64, 126, 6, 182]];
  return `<svg class="pyr ${o.tap ? 'tap' : ''}" viewBox="0 0 400 190" role="img" aria-label="Pirámide social de Mesopotamia">${L.map(([a, y0, b, y1], i) => {
    const pts = i === 0 ? `${a},${y0} ${400 - b},${y1} ${b},${y1}` : `${a},${y0} ${400 - a},${y0} ${400 - b},${y1} ${b},${y1}`;
    const on = !o.fill || o.fill.includes(i), cy = (y0 + y1) / 2 + (i === 0 ? 14 : 0);
    return `<g class="${o.tap ? 'f' : ''} tier" data-k="t${i}"><polygon points="${pts}" fill="${on ? G.PYR[i][2] : '#eee7d9'}" stroke="${o.hi === i ? '#e0a800' : '#fff'}" stroke-width="${o.hi === i ? 4 : 3}" />
      ${o.labels !== false && on ? lab(200, cy + (o.emojis !== false ? -4 : 6), G.PYR[i][0], { s: i ? 21 : 15 }) : ''}${o.emojis !== false && on ? lab(200, cy + 19, G.PYR[i][3], { s: 18 }) : ''}${!on && o.q ? lab(200, cy + 7, '?', { s: 22, c: '#b5aa94' }) : ''}</g>`;
  }).join('')}</svg>`;
};

/* =====================================================================================
   REYES (cromos)
   ===================================================================================== */
G.KINGS = {
  gilgamesh: { n: 'Gilgamesh', p: 'sumerios', c: '#2f6fd6', crown: 'band', d: 'Rey de la ciudad de Uruk. Los sumerios vivían en ciudades-estado y sus reyes y sacerdotes eran muy poderosos.' },
  sargon: { n: 'Sargón', p: 'acadios', c: '#d9467a', crown: 'tall', d: 'El gran rey de los acadios: unificó Mesopotamia y creó el primer imperio de la humanidad.' },
  hammurabi: { n: 'Hammurabi', p: 'babilonios', c: '#7a52c7', crown: 'round', d: 'El rey más importante de los babilonios. Su pueblo elaboró el primer código de leyes de la historia.' },
  asurbanipal: { n: 'Asurbanipal', p: 'asirios', c: '#3c9a3c', crown: 'fez', d: 'El gran rey de los asirios, un imperio militar muy poderoso.' },
  ciro: { n: 'Ciro', p: 'persas', c: '#e0a800', crown: 'turret', d: 'El gran rey de los persas, que crearon un imperio inmenso: desde la actual Turquía hasta la India.' }
};
G.king = (k, locked) => {
  const K = G.KINGS[k], c = locked ? '#cfc6b3' : K.c, skin = locked ? '#e3dccd' : '#e8b98d', beard = locked ? '#bdb39f' : '#3a2516';
  const crown = {
    band: `<path d="M26 31h48v7H26z" fill="${c}" /><circle cx="50" cy="34.5" r="3" fill="#ffd34d" />`,
    tall: `<path d="M30 33l3-22h34l3 22z" fill="${c}" /><path d="M30 33h40" stroke="#ffd34d" stroke-width="3" />`,
    round: `<path d="M28 34c0-14 44-14 44 0z" fill="${c}" /><path d="M28 34h44" stroke="#ffd34d" stroke-width="3" />`,
    fez: `<path d="M31 34l2-18 17-8 17 8 2 18z" fill="${c}" /><path d="M50 8v-5" stroke="${c}" stroke-width="3" /><path d="M31 31h38" stroke="#ffd34d" stroke-width="2.5" />`,
    turret: `<path d="M29 34V17h6v5h6v-5h6v5h6v-5h6v5h6v-5h6v17z" fill="${c}" /><path d="M29 31h42" stroke="#fff" stroke-width="2" />`
  }[K.crown];
  const curls = [0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(i => `<circle cx="${33 + i * 8.5}" cy="${62 + r * 8}" r="4.2" fill="${beard}" />`).join('')).join('');
  return `<svg viewBox="0 0 100 100" class="king"><circle cx="50" cy="50" r="48" fill="${locked ? '#f3efe6' : K.c + '22'}" />
    <ellipse cx="50" cy="46" rx="20" ry="19" fill="${skin}" />${curls}<path d="M34 58h32v8H34z" fill="${beard}" />
    ${locked ? lab(50, 56, '?', { s: 26, c: '#b5aa94' }) : `<circle cx="43" cy="45" r="2.6" fill="#2a1f33" /><circle cx="57" cy="45" r="2.6" fill="#2a1f33" /><path d="M39 39q4-3 8 0M53 39q4-3 8 0" stroke="${beard}" stroke-width="2.5" fill="none" stroke-linecap="round" /><path d="M45 55q5 3 10 0" stroke="#7a2a1a" stroke-width="2.4" fill="none" stroke-linecap="round" />`}${crown}</svg>`;
};

/* =====================================================================================
   TU CIVILIZACIÓN (escena que crece con las estrellas)
   ===================================================================================== */
const E = (x, y, e, s = 16, cls = '') => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" class="${cls}">${e}</text>`;
const hut = (x, y, s = 1, c = '#c98d58') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-11" y="-10" width="22" height="14" fill="${c}" stroke="#7b4f2a" stroke-width="1" /><path d="M-14 -9L0 -22L14 -9Z" fill="#b5652b" stroke="#7b4f2a" stroke-width="1" /><rect x="-3" y="-4" width="6" height="8" fill="#5a3a1e" /></g>`;
const palm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q2-14-1-26" stroke="#7b5a2a" stroke-width="3" fill="none" /><path d="M-1-26q-12-4-17 4M-1-26q-10-10-18-6M-1-26q4-10 15-8M-1-26q12-2 15 6M-1-26q0-9-3-13" stroke="#2f8a3a" stroke-width="4" fill="none" stroke-linecap="round" /></g>`;
/* parts: conjunto de piezas construidas (ids de bloque) */
G.SCENE_PARTS = [
  ['h1', '🌾 campos, cabras y la primera casa'], ['h2', '🏘️ una aldea de casas'], ['h3', '🧱 la muralla de la ciudad'], ['h4', '⛵ barcas y palmeras junto al río'],
  ['h5', '🚪 la puerta azul de la ciudad'], ['h6', '🛕 un gran zigurat'], ['h7', '🏛️ el palacio del rey y el mercado'], ['h8', '🐪 una caravana que llega de África'],
  ['h9', '📜 una biblioteca de tablillas'], ['h10', '🚩 los estandartes del imperio'], ['final', '🎆 la gran fiesta del imperio']
];
let SCN = 0;
G.scene = (parts, opts = {}) => {
  const u = 's' + (++SCN);
  const has = k => parts.has ? parts.has(k) : parts.includes(k), nw = opts.fresh || '';
  const pop = k => k === nw ? ' class="pop"' : '';
  let s = `<svg class="scene" viewBox="0 0 400 210" role="img" aria-label="Tu civilización">
  <defs><linearGradient id="sky${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${has('final') ? '#2b2d6e' : '#8fd0f5'}" /><stop offset="1" stop-color="${has('final') ? '#7a5aa8' : '#e6f6ff'}" /></linearGradient>
  <linearGradient id="gr${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d39a" /><stop offset="1" stop-color="#d8b66d" /></linearGradient></defs>
  <rect width="400" height="210" fill="url(#sky${u})" />${has('final') ? '' : '<circle cx="352" cy="36" r="17" fill="#ffd34d" /><circle cx="352" cy="36" r="24" fill="#ffd34d" opacity=".25" />'}
  <path d="M0 112q60-14 120-6t140 0 140-8V210H0z" fill="url(#gr${u})" />
  <path d="M0 186q80-18 170-6t230-14v44H0z" fill="#4aa3df" /><path d="M20 192q40-6 70-2M210 190q50-6 90-4" stroke="#bfe6ff" stroke-width="2" fill="none" opacity=".8" />`;
  if (!has('h2')) s += `<g${pop('base')}><path d="M48 138L64 108L80 138Z" fill="#a0703f" stroke="#6b4423" /><path d="M64 108L64 138" stroke="#6b4423" />${E(94, 140, '🔥', 14)}${E(112, 142, '🧍', 16)}</g>`;
  if (has('h1')) s += `<g${pop('h1')}><path d="M250 132h96l8 20H242z" fill="#e8c34a" stroke="#c49a2a" />${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${254 + i * 12} 150v-14" stroke="#b88a1a" stroke-width="2" /><ellipse cx="${254 + i * 12}" cy="135" rx="2" ry="4" fill="#d9a520" />`).join('')}${E(228, 150, '🐐', 15)}${E(362, 150, '🐑', 14)}${hut(200, 132)}</g>`;
  if (has('h2')) s += `<g${pop('h2')}>${hut(70, 134, .9)}${hut(98, 140, 1)}${hut(130, 132, .85)}${hut(160, 142, 1)}${E(116, 160, '🧑‍🌾', 13)}</g>`;
  if (has('h3')) s += `<g${pop('h3')}><path d="M44 160V118h178v42" fill="none" stroke="#b38b5d" stroke-width="5" />${Array(15).fill(0).map((_, i) => `<rect x="${44 + i * 12}" y="112" width="6" height="7" fill="#b38b5d" />`).join('')}<rect x="122" y="96" width="22" height="30" fill="#c79a66" stroke="#8a6a3e" /><rect x="122" y="91" width="5" height="6" fill="#c79a66" /><rect x="130" y="91" width="5" height="6" fill="#c79a66" /><rect x="139" y="91" width="5" height="6" fill="#c79a66" />${E(36, 160, '💂', 14)}</g>`;
  if (has('h4')) s += `<g${pop('h4')}>${E(120, 196, '⛵', 16, 'boat')}${E(300, 194, '🛶', 15, 'boat b2')}${palm(18, 170, .9)}${palm(382, 160, 1)}${palm(236, 176, .8)}<path d="M250 156q20 10 40 26" stroke="#4aa3df" stroke-width="3" fill="none" /></g>`;
  if (has('h5')) s += `<g${pop('h5')}><rect x="80" y="128" width="30" height="32" fill="#2f5fb8" stroke="#1d3f80" /><path d="M86 160v-16a9 9 0 0 1 18 0v16z" fill="#1a2a55" /><rect x="76" y="122" width="38" height="7" fill="#2f5fb8" /><circle cx="88" cy="136" r="1.8" fill="#ffd34d" /><circle cx="102" cy="136" r="1.8" fill="#ffd34d" /></g>`;
  if (has('h6')) s += `<g${pop('h6')}><path d="M150 112h88v-12h-12v-12h-12v-12h-40v12h-12v12h-12z" fill="#d9a066" stroke="#9a6a3a" stroke-width="1.2" /><path d="M188 112v-36h12v36" fill="#c58a52" /><rect x="186" y="68" width="16" height="9" fill="#2f5fb8" />${has('final') ? E(194, 64, '👑', 14) : ''}</g>`;
  if (has('h7')) s += `<g${pop('h7')}><rect x="250" y="88" width="60" height="30" fill="#efe0c0" stroke="#a88a5a" /><path d="M246 88h68l-6-10h-56z" fill="#b5652b" />${[0, 1, 2, 3].map(i => `<rect x="${256 + i * 14}" y="96" width="5" height="22" fill="#d9c39a" />`).join('')}<path d="M280 78v-16" stroke="#7b4f2a" stroke-width="2" /><path d="M280 62h14l-4 4 4 4h-14" fill="#d9467a" />${E(330, 128, '🧕', 13)}<rect x="318" y="128" width="26" height="10" fill="#e07a10" opacity=".8" />${E(252, 130, '🤴', 14)}</g>`;
  if (has('h8')) s += `<g${pop('h8')} class="caravan">${E(340, 112, '🐪', 18)}${E(366, 112, '🐪', 16)}${E(318, 112, '🧳', 11)}</g>`;
  if (has('h9')) s += `<g${pop('h9')}><rect x="16" y="94" width="40" height="24" fill="#e8d2a8" stroke="#a88a5a" /><path d="M12 94h48l-24-12z" fill="#b5652b" />${E(36, 114, '📜', 13)}</g>`;
  if (has('h10')) s += `<g${pop('h10')}>${[60, 120, 222].map(x => `<path d="M${x} 112v-26" stroke="#5a3a1e" stroke-width="2" /><path d="M${x} 86h16l-4 5 4 5h-16" fill="#ffd34d" stroke="#c49a2a" stroke-width=".8" />`).join('')}</g>`;
  if (has('final')) s += `<g class="fw">${[[70, 40, '#ff5d8f'], [200, 26, '#ffd34d'], [300, 48, '#7ee0ff']].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${Array(10).fill(0).map((_, i) => `<path d="M0 0L${(Math.cos(i * .628) * 16).toFixed(1)} ${(Math.sin(i * .628) * 16).toFixed(1)}" stroke="${c}" stroke-width="2.2" stroke-linecap="round" />`).join('')}</g>`).join('')}</g>`;
  return s + '</svg>';
};
G.sceneTitle = n => n >= 11 ? 'Imperio legendario' : n >= 10 ? 'Imperio' : n >= 8 ? 'Gran reino' : n >= 6 ? 'Reino' : n >= 4 ? 'Ciudad-estado junto al río' : n >= 3 ? 'Ciudad amurallada' : n >= 1 ? 'Aldea neolítica' : 'Campamento de nómadas';

/* ---------- cuneiforme de juguete ---------- */
G.wedges = (txt) => {
  const letters = (txt || '').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Z]/g, '').slice(0, 10).split('');
  const W = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0l9-4v8z" fill="#7a5230" /><path d="M9 -0.5h12v1H9z" fill="#7a5230" /></g>`;
  const glyph = (ch, gx) => { const c = ch.charCodeAt(0) - 64; let g = ''; const n = 2 + c % 4; for (let i = 0; i < n; i++) { const t = (c * 7 + i * 13) % 4; g += W(gx + (i % 2) * 14, 12 + Math.floor(i / 2) * 16 + (t === 1 ? 4 : 0), [0, 90, 45, 0][t], t === 3 ? .75 : 1) } return g };
  const w = Math.max(1, letters.length) * 36 + 16;
  return `<svg viewBox="0 0 ${w} 64" class="tab" style="max-width:${Math.min(100, w / 4)}%"><rect x="2" y="2" width="${w - 4}" height="60" rx="14" fill="#d9b48a" stroke="#a8814f" stroke-width="2" />${letters.map((ch, i) => glyph(ch, 12 + i * 36)).join('')}</svg>`;
};

window.GH = G;
})();
