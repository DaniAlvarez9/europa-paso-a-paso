/* Matemáticas 1º ESO · Mini examen (simulacro).
   Petición de Laura (1-12-2026): «un mini examen de lo que le puede entrar para el examen de mates».
   Entra todo desde principio de curso: números naturales (combinadas, divisiones de dos cifras, problemas),
   potencias y raíces (propiedades, raíz entera, método fiesta, combinadas) y divisibilidad (criterios,
   factores primos, m.c.m. y m.c.d., problemas). 10 preguntas, 10 puntos. Como en clase: sin corrección
   hasta entregar; después, nota, corrección paso a paso y repaso de los fallos con ayuda. */
(function () {
'use strict';
const { P, R, fmt, solveAll, mx, MIC, runExercise } = M;
const { slot, val, padOn, padOff, focusSlot, tone, confetti, padInit, guide } = M.ui;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const nota = x => (Math.round(x * 100) / 100).toLocaleString('es-ES', { maximumFractionDigits: 2 });

/* ---------- azar con semilla (los exámenes A, B y C son siempre iguales) ---------- */
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
let RND = Math.random;
const ri = (a, b) => a + Math.floor(RND() * (b - a + 1));
const pk = a => a[Math.floor(RND() * a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(RND() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };

/* ---------- aritmética ---------- */
function factor(n) { const f = []; let m = n; for (let p = 2; p * p <= m; p++) { let e = 0; while (m % p === 0) { m /= p; e++ } if (e) f.push([p, e]) } if (m > 1) f.push([m, 1]); return f }
const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a / gcd(a, b) * b;
const G = a => a.reduce(gcd), L = a => a.reduce(lcm);
const pe = (p, e) => e > 1 ? P(p, e) : `${p}`;
const fs = f => f.map(([p, e]) => pe(p, e)).join(' · ');
const digits = n => String(n).split('').map(Number);
function solText(s) { const r = solveAll(s); return r.steps.map(x => `${x.sub.op === 'r' ? R(x.sub.a) : x.sub.op === '^' ? P(x.sub.a, x.sub.b) : fmt(x.sub.a) + ' ' + x.sub.op + ' ' + fmt(x.sub.b)} = <b>${fmt(x.v)}</b>`).join('<br>') + `<br>Resultado: <b>${fmt(r.result)}</b>` }
function genExpr(T, lo, hi, minSteps, fill) {
  for (let g = 0; g < 4000; g++) {
    const s = fill(pk(T)); const r = solveAll(s);
    if (r && r.result >= lo && r.result <= hi && r.steps.length >= minSteps) return { s, v: r.result };
  }
  return null;
}

/* ---------- las 10 preguntas ---------- */
const TOP = {
  x1: ['Operaciones combinadas', '../naturales/'], x2: ['Combinadas con potencias y raíces', '../potencias/'], x3: ['División de dos cifras', '../calculo/'],
  x4: ['Propiedades de las potencias', '../potencias/'], x5: ['Raíces', '../potencias/'], x6: ['Criterios de divisibilidad', '../divisibilidad/'],
  x7: ['Factores primos', '../divisibilidad/'], x8: ['m.c.m. y m.c.d.', '../divisibilidad/'], x9: ['Problema de m.c.m. o m.c.d.', '../divisibilidad/'], x10: ['Problema', '../naturales/']
};
function q1() {
  const T = ['a+b·(c-d)', '(a+b)·c-d:e', 'a·b-c·d+e', 'a-(b+c):d+e·f', '[a+(b-c)·d]:e', 'a·(b+c)-d·e', '(a-b)·c+d:e-f', 'a+b·c-(d+e):f'];
  const r = genExpr(T, 1, 150, 3, t => t.replace(/[a-f]/g, () => String(ri(2, 12))));
  return { tid: 'x1', title: `Calcula, respetando el orden de las operaciones:${mx(r.s)}`, parts: [{ kind: 'num', label: 'Resultado =', ans: r.v, pts: 1, max: 4 }], sol: solText(r.s), hint: 'Orden: paréntesis → multiplicaciones y divisiones (de izquierda a derecha) → sumas y restas.' };
}
function q2() {
  const T = ['a^2+√A·b-c^3', '(a+b)^2-√A·c', '√A+b^2·(c-d)', 'a^3-b^2·c+√A', '[a^2-(b+c)]·d', 'a·(b^2-c)+√A:d', '(√A+b)^2-c^3', '√A·b+c^2-d^0'];
  const r = genExpr(T, 1, 300, 4, t => t.replace(/A/g, () => String(Math.pow(ri(2, 10), 2))).replace(/[a-d]/g, () => String(ri(1, 9))).replace(/(\d+)\^(\d)/g, (m, b, e) => (+e >= 3 && +b > 5) ? `${ri(2, 4)}^${e}` : m));
  return { tid: 'x2', title: `Calcula paso a paso:${mx(r.s)}`, parts: [{ kind: 'num', label: 'Resultado =', ans: r.v, pts: 1, max: 4 }], sol: solText(r.s), hint: 'PA-PO-MU-SU: paréntesis, potencias y raíces, multiplicaciones y divisiones, sumas y restas.' };
}
function q3() {
  let d; do { d = ri(13, 48) } while (d % 10 === 0);
  const q = ri(21, 99), r = ri(0, d - 1), D = d * q + r;
  return { tid: 'x3', title: `Haz la división en tu cuaderno: <span class="m" style="font-size:24px">${fmt(D)} : ${d}</span>`, parts: [{ kind: 'num', label: 'Cociente =', ans: q, pts: .5, max: 3 }, { kind: 'num', label: 'Resto =', ans: r, pts: .5, max: 2 }], sol: `${fmt(D)} : ${d} = <b>${q}</b>, resto <b>${r}</b>.<br>Prueba: ${d} · ${q} + ${r} = ${fmt(d * q)} + ${r} = ${fmt(D)} ✔️`, hint: `Para «¿cuántas veces cabe?», redondea ${d} a ${Math.round(d / 10) * 10}, prueba y ajusta.` };
}
function powItem(type) {
  const b = ri(2, 9);
  if (type === 'prod') { const m = ri(2, 7), n = ri(2, 7); return { e: `${P(b, m)} · ${P(b, n)}`, b, x: m + n, why: `Misma base multiplicando → se suman los exponentes: ${m} + ${n} = ${m + n}.` } }
  if (type === 'coc') { const m = ri(6, 12), n = ri(2, m - 2); return { e: `${P(b, m)} : ${P(b, n)}`, b, x: m - n, why: `Misma base dividiendo → se restan: ${m} − ${n} = ${m - n}.` } }
  if (type === 'pp') { const m = ri(2, 5), n = ri(2, 4); return { e: `(${P(b, m)})<sup>${n}</sup>`, b, x: m * n, why: `Potencia de potencia → se multiplican: ${m} · ${n} = ${m * n}.` } }
  if (type === 'me') { const [a, c] = pk([[2, 5], [2, 3], [3, 4], [5, 4], [2, 6], [3, 3], [7, 2], [4, 5]]), e = ri(2, 6); return { e: `${P(a, e)} · ${P(c, e)}`, b: a * c, x: e, why: `Mismo exponente → se multiplican las bases: ${a} · ${c} = ${a * c}.` } }
  const a = ri(2, 6), c = ri(2, 6), d = ri(1, a + c - 1); return { e: `${P(b, a)} · ${P(b, c)} : ${P(b, d)}`, b, x: a + c - d, why: `Primero ${a} + ${c} = ${a + c} y luego ${a + c} − ${d} = ${a + c - d}.` };
}
function q4() {
  const [t1, t2] = shuf(['prod', 'coc', 'pp', 'me', 'combo']).slice(0, 2), A = powItem(t1), B = powItem(t2);
  return { tid: 'x4', title: 'Reduce a una sola potencia (escribe la base y el exponente):', parts: [{ kind: 'pow', label: `a) <span class="m">${A.e}</span> =`, ans: { b: A.b, e: A.x }, pts: .5 }, { kind: 'pow', label: `b) <span class="m">${B.e}</span> =`, ans: { b: B.b, e: B.x }, pts: .5 }], sol: `a) ${A.e} = ${P(A.b, A.x)}. ${A.why}<br>b) ${B.e} = ${P(B.b, B.x)}. ${B.why}`, hint: 'Multiplicar → sumar exponentes · dividir → restar · potencia de potencia → multiplicar · mismo exponente → operar las bases.' };
}
function q5() {
  if (RND() < .5) {
    const k = ri(5, 13), n = k * k + ri(1, 2 * k);
    return { tid: 'x5', title: `Calcula la raíz entera de ${R(n)} y su resto:`, parts: [{ kind: 'num', label: 'Raíz entera =', ans: k, pts: .5, max: 2 }, { kind: 'num', label: 'Resto =', ans: n - k * k, pts: .5, max: 2 }], sol: `${k}² = ${k * k} ≤ ${n} < ${(k + 1) * (k + 1)} = ${k + 1}².<br>Raíz entera <b>${k}</b> y resto ${n} − ${k * k} = <b>${n - k * k}</b>.`, hint: 'Busca el cuadrado perfecto que se queda justo por debajo.' };
  }
  let f, out, inn;
  for (let g = 0; g < 500; g++) { const ps = shuf([2, 3, 5, 7]).slice(0, ri(2, 3)).sort((a, b) => a - b); f = ps.map(p => [p, ri(1, 5)]); out = f.reduce((a, [p, e]) => a * Math.pow(p, Math.floor(e / 2)), 1); inn = f.reduce((a, [p, e]) => a * Math.pow(p, e % 2), 1); if (out > 1 && inn > 1 && out <= 200 && inn <= 70) break }
  const rad = R(f.map(([p, e]) => e > 1 ? P(p, e) : p).join('·'));
  return { tid: 'x5', title: `Simplifica con el método fiesta: <span class="m" style="font-size:24px">${rad}</span><br><small style="color:var(--muted)">Queda: (número de fuera) · √(número de dentro)</small>`, parts: [{ kind: 'num', label: 'Fuera de la raíz =', ans: out, pts: .5, max: 3 }, { kind: 'num', label: 'Dentro de la raíz =', ans: inn, pts: .5, max: 3 }], sol: f.map(([p, e]) => `Grupo del ${p}: ${e} papeletas → entran ${Math.floor(e / 2)}, sobran ${e % 2}`).join('<br>') + `<br>Fuera: ${f.filter(([p, e]) => e >= 2).map(([p, e]) => pe(p, Math.floor(e / 2))).join(' · ')} = <b>${out}</b> · Dentro: ${f.filter(([p, e]) => e % 2).map(([p]) => p).join(' · ')} = <b>${inn}</b> → ${out}${R(inn)}`, hint: 'Raíz cuadrada: hacen falta 2 papeletas por persona. Los que entran salen fuera; lo que sobra se queda dentro.' };
}
function q6() {
  const [d1, d2] = shuf([2, 3, 5]).slice(0, 2); let n;
  const want = RND() < .5; do { n = ri(1000, 9999) } while (((n % d1 === 0) === (n % d2 === 0)) && RND() < .8 || (n % d1 === 0) !== want);
  const why = d => d === 2 ? `Termina en ${n % 10}: ${n % 2 ? 'impar → no' : 'par → sí'}.` : d === 5 ? `Termina en ${n % 10}: ${n % 5 ? 'ni 0 ni 5 → no' : 'sí'}.` : `${digits(n).join(' + ')} = ${digits(n).reduce((a, b) => a + b, 0)} → ${n % 3 ? 'no es múltiplo de 3 → no' : 'múltiplo de 3 → sí'}.`;
  return { tid: 'x6', title: `Sin hacer la división, contesta usando los criterios de divisibilidad. ¿Es <b>${fmt(n)}</b> divisible…`, parts: [{ kind: 'choice', label: `…entre ${d1}?`, opts: ['Sí', 'No'], ans: n % d1 ? 1 : 0, pts: .5 }, { kind: 'choice', label: `…entre ${d2}?`, opts: ['Sí', 'No'], ans: n % d2 ? 1 : 0, pts: .5 }], sol: `Entre ${d1}: ${why(d1)}<br>Entre ${d2}: ${why(d2)}`, hint: '2: termina en 0 o par · 3: la suma de cifras es múltiplo de 3 · 5: termina en 0 o 5.' };
}
function q7() {
  const n = pk([72, 84, 90, 108, 120, 126, 140, 144, 150, 168, 180, 200, 210, 252, 300, 360, 270, 196]), f = factor(n);
  return { tid: 'x7', title: `Descompón <b>${n}</b> en factores primos y escribe los exponentes.<br><small style="color:var(--muted)">Si un primo aparece una sola vez, escribe 1.</small>`, parts: [{ kind: 'exps', label: `${n} =`, primes: f.map(x => x[0]), ans: f.map(x => x[1]), pts: 1 }], sol: (() => { const L = []; let m = n; while (m > 1) { const p = factor(m)[0][0]; L.push(`${m} | ${p}`); m /= p } return `<span style="font-family:'Courier New',monospace;font-weight:700">${L.join('<br>')}<br>1</span><br>${n} = <b>${fs(f)}</b>. Comprobación: ${f.map(([p, e]) => Math.pow(p, e)).join(' · ')} = ${n} ✔️` })(), hint: 'Divide entre el primo más pequeño posible hasta llegar a 1. Al final, multiplica para comprobar.' };
}
function q8() {
  const nums = RND() < .3 ? pk([[12, 18, 30], [8, 12, 20], [6, 10, 15], [24, 36, 60], [20, 30, 45]]) : pk([[24, 42], [135, 84], [45, 40], [56, 70], [120, 144], [140, 180], [54, 60], [60, 80], [36, 48], [28, 42], [90, 126], [72, 120], [50, 70], [200, 300]]);
  const F = nums.map(factor), allP = [...new Set(F.flat().map(x => x[0]))].sort((a, b) => a - b), com = allP.filter(p => F.every(f => f.some(x => x[0] === p)));
  const mxp = allP.map(p => [p, Math.max(...F.map(f => (f.find(x => x[0] === p) || [0, 0])[1]))]), mnp = com.map(p => [p, Math.min(...F.map(f => f.find(x => x[0] === p)[1]))]);
  const ns = nums.join(', ');
  return { tid: 'x8', title: `Calcula el m.c.m. y el m.c.d. de <b>${nums.length > 2 ? nums.slice(0, -1).join(', ') + ' y ' + nums[nums.length - 1] : nums.join(' y ')}</b>:`, parts: [{ kind: 'num', label: `m.c.m.(${ns}) =`, ans: L(nums), pts: .5, max: 5 }, { kind: 'num', label: `m.c.d.(${ns}) =`, ans: G(nums), pts: .5, max: 4 }], sol: nums.map((n, i) => `${n} = ${fs(F[i])}`).join('<br>') + `<br>m.c.m. = comunes y no comunes al exponente más alto = ${fs(mxp)} = <b>${fmt(L(nums))}</b><br>m.c.d. = solo comunes al exponente más bajo = ${com.length ? fs(mnp) + ' = ' : '(no hay comunes) '}<b>${G(nums)}</b>`, hint: 'm.c.m.: comunes y no comunes, el exponente más alto. m.c.d.: solo comunes, el más bajo (si no hay comunes, es 1).' };
}
function q9() {
  const T = pk([
    () => { const [a, b] = pk([[6, 8], [8, 12], [10, 15], [12, 18], [9, 12]]), v = lcm(a, b); return { title: `🚚 Una fábrica envía mercancía a Valencia cada <b>${a} días</b> y a Sevilla cada <b>${b} días</b>. Hoy han coincidido los dos envíos. ¿Dentro de cuántos días volverán a coincidir?`, parts: [{ kind: 'num', label: 'Días =', ans: v, pts: 1, max: 3 }], sol: `Coincidencias → <b>m.c.m.</b>(${a}, ${b}): ${a} = ${fs(factor(a))}, ${b} = ${fs(factor(b))} → m.c.m. = <b>${v}</b>.<br>Volverán a coincidir dentro de <b>${v} días</b>.` } },
    () => { const [a, b] = pk([[12, 18], [15, 20], [20, 30], [10, 12]]), v = lcm(a, b); return { title: `🚌 Un autobús sale cada <b>${a} minutos</b> y otro cada <b>${b} minutos</b>. Acaban de salir juntos. ¿Cuántos minutos tardarán en volver a salir a la vez?`, parts: [{ kind: 'num', label: 'Minutos =', ans: v, pts: 1, max: 3 }], sol: `Volver a coincidir → <b>m.c.m.</b>(${a}, ${b}) = <b>${v}</b>.<br>Dentro de <b>${v} minutos</b>.` } },
    () => { const [a, b] = pk([[60, 80], [40, 60], [24, 36], [48, 72]]), v = gcd(a, b); return { title: `🫒 Tenemos <b>${a} litros</b> de aceite de girasol y <b>${b} litros</b> de oliva. Queremos envasarlos en garrafas iguales, <b>lo más grandes posible</b>, sin mezclar y sin que sobre nada. ¿Qué capacidad tendrá cada garrafa? ¿Cuántas garrafas habrá en total?`, parts: [{ kind: 'num', label: 'Litros por garrafa =', ans: v, pts: .5, max: 3 }, { kind: 'num', label: 'Garrafas en total =', ans: (a + b) / v, pts: .5, max: 3 }], sol: `Lo más grande posible / repartir → <b>m.c.d.</b>(${a}, ${b}) = <b>${v}</b> litros.<br>${a} : ${v} = ${a / v} y ${b} : ${v} = ${b / v} → <b>${(a + b) / v} garrafas</b>.` } },
    () => { const [a, b] = pk([[180, 240], [120, 150], [90, 120], [60, 84]]), v = gcd(a, b); return { title: `🪵 Tenemos dos listones de <b>${a} cm</b> y <b>${b} cm</b>. Queremos cortarlos en trozos iguales, <b>lo más largos posible</b>, sin que sobre nada. ¿Cuánto medirá cada trozo? ¿Cuántos trozos saldrán?`, parts: [{ kind: 'num', label: 'Cada trozo (cm) =', ans: v, pts: .5, max: 3 }, { kind: 'num', label: 'Trozos en total =', ans: (a + b) / v, pts: .5, max: 3 }], sol: `Lo más largo posible → <b>m.c.d.</b>(${a}, ${b}) = <b>${v} cm</b>.<br>${a} : ${v} + ${b} : ${v} = ${a / v} + ${b / v} = <b>${(a + b) / v} trozos</b>.` } },
    () => { const [a, b] = pk([[21, 30], [24, 36], [18, 30], [28, 42]]), v = gcd(a, b); return { title: `🟩 Una cartulina mide <b>${a} cm × ${b} cm</b>. La cortamos en cuadrados iguales, <b>lo más grandes posible</b>, sin que sobre nada. ¿Cuánto mide el lado de cada cuadrado? ¿Cuántos cuadrados salen?`, parts: [{ kind: 'num', label: 'Lado (cm) =', ans: v, pts: .5, max: 2 }, { kind: 'num', label: 'Cuadrados =', ans: (a / v) * (b / v), pts: .5, max: 3 }], sol: `<b>m.c.d.</b>(${a}, ${b}) = <b>${v} cm</b>. Salen ${a / v} · ${b / v} = <b>${(a / v) * (b / v)} cuadrados</b>.` } },
    () => { const v = 120; return { title: '👕 Ana quiere gastar <b>lo mismo</b> en camisetas (8 € cada una), en pantalones (12 €) y en sudaderas (15 €), y que sea <b>la menor cantidad posible</b>. ¿Cuánto gastará en cada tipo de prenda? ¿Cuántas camisetas comprará?', parts: [{ kind: 'num', label: 'Euros en cada tipo =', ans: v, pts: .5, max: 3 }, { kind: 'num', label: 'Camisetas =', ans: 15, pts: .5, max: 2 }], sol: 'Múltiplo común más pequeño → <b>m.c.m.</b>(8, 12, 15) = 2³ · 3 · 5 = <b>120 €</b>. Camisetas: 120 : 8 = <b>15</b>.' } }
  ])();
  return Object.assign({ tid: 'x9', hint: 'Truco de tu profe: coincidencias → m.c.m.; el más grande / repartir → m.c.d.' }, T);
}
function q10() {
  return Object.assign({ tid: 'x10', hint: 'Datos, Operación y Solución. Piensa: ¿repartir? → dividir; ¿varias veces lo mismo? → multiplicar.' }, pk([
    () => { const a = ri(12, 25), b = ri(14, 30), c = ri(Math.floor(a * b / 3), a * b - 20); return { title: `🎬 Un cine tiene <b>${a} filas</b> con <b>${b} butacas</b> cada una. Se han vendido <b>${c} entradas</b>. ¿Cuántas butacas quedan libres?`, parts: [{ kind: 'num', label: 'Butacas libres =', ans: a * b - c, pts: 1, max: 3 }], sol: `Butacas en total: ${a} · ${b} = ${a * b}.<br>Libres: ${a * b} − ${c} = <b>${a * b - c}</b>.` } },
    () => { const a = ri(3, 8), b = ri(2, 6), c = a * b < 20 ? 20 : 50; return { title: `📒 Laura compra <b>${a} cuadernos</b> a <b>${b} €</b> cada uno y paga con un billete de <b>${c} €</b>. ¿Cuánto le devuelven?`, parts: [{ kind: 'num', label: 'Le devuelven (€) =', ans: c - a * b, pts: 1, max: 2 }], sol: `Gasta ${a} · ${b} = ${a * b} €. Le devuelven ${c} − ${a * b} = <b>${c - a * b} €</b>.` } },
    () => { const k = ri(12, 28), q = ri(8, 25), r = ri(1, k - 1), n = k * q + r; return { title: `🍬 Se reparten <b>${n} caramelos</b> entre <b>${k} niños</b> a partes iguales. ¿Cuántos le tocan a cada uno? ¿Cuántos sobran?`, parts: [{ kind: 'num', label: 'A cada niño =', ans: q, pts: .5, max: 2 }, { kind: 'num', label: 'Sobran =', ans: r, pts: .5, max: 2 }], sol: `Repartir → dividir: ${n} : ${k} = <b>${q}</b> y sobran <b>${r}</b>.<br>Prueba: ${k} · ${q} + ${r} = ${n} ✔️` } },
    () => { const a = ri(4, 11), t = a * 30, d = Math.floor(t / 12); return { title: `🥚 Una granja tiene <b>${a} cartones</b> de <b>30 huevos</b>. Los vende por docenas. ¿Cuántas docenas completas puede vender? ¿Cuántos huevos le sobran?`, parts: [{ kind: 'num', label: 'Docenas =', ans: d, pts: .5, max: 2 }, { kind: 'num', label: 'Sobran =', ans: t - 12 * d, pts: .5, max: 2 }], sol: `Huevos: ${a} · 30 = ${t}.<br>Docenas: ${t} : 12 = <b>${d}</b> y sobran <b>${t - 12 * d}</b>.` } },
    () => { const b = ri(3, 6); return { title: `📦 Una caja tiene <b>${b} bolsas</b>; cada bolsa, <b>${b} paquetes</b>, y cada paquete, <b>${b} caramelos</b>. ¿Cuántos caramelos hay? (Piensa en una potencia.)`, parts: [{ kind: 'num', label: 'Caramelos =', ans: b * b * b, pts: 1, max: 3 }], sol: `${b} · ${b} · ${b} = ${P(b, 3)} = <b>${b * b * b} caramelos</b>.` } },
    () => { const y = pk([45, 50, 55, 60]), x = ri(2 * y + 5, 5 * y - 3), n = Math.ceil(x / y); if (x % y === 0) return null; return { title: `🚍 Van de excursión <b>${x} alumnos</b> en autobuses de <b>${y} plazas</b>. ¿Cuántos autobuses hacen falta como mínimo?`, parts: [{ kind: 'num', label: 'Autobuses =', ans: n, pts: 1, max: 2 }], sol: `${x} : ${y} = ${Math.floor(x / y)} y sobran ${x % y} alumnos. ¡Esos también tienen que ir! Hace falta uno más: <b>${n} autobuses</b>.` } }
  ].map(f => () => { let r; do { r = f() } while (!r); return r }))());
}
const BUILD = [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10];
function makeExam(seed) { RND = rng(seed); const qs = BUILD.map(b => b()); RND = Math.random; return qs }

/* ---------- estado y cuenta ---------- */
const APP = 'mat-exam', KEY = 'laura-mat-exam-v1';
const EXAMS = [{ id: 'A', name: 'Examen A', seed: 1101, c: '#2f6fd6' }, { id: 'B', name: 'Examen B', seed: 2202, c: '#7a52c7' }, { id: 'C', name: 'Examen C', seed: 3303, c: '#d9467a' }, { id: 'S', name: 'Examen sorpresa', seed: 0, c: '#e07a10', desc: 'Cada vez, preguntas nuevas' }];
let S = { stars: {}, best: {}, tries: {} };
try { const r = localStorage.getItem(KEY); if (r) S = Object.assign(S, JSON.parse(r)) } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { } if (window.Cuenta) Cuenta.save(APP, S) };
const show = id => { $$('.scr').forEach(s => s.classList.toggle('on', s.id === id)); padOff() };
const sheet = h => { $('#sheet').innerHTML = h; $('#over').classList.add('on') }, closeSheet = () => $('#over').classList.remove('on');
$('#over').onclick = e => { if (e.target.id === 'over') closeSheet() };
const grade = n => n >= 9 ? ['Sobresaliente', '🏅', '#2fa866'] : n >= 7 ? ['Notable', '🌟', '#2f6fd6'] : n >= 6 ? ['Bien', '👍', '#7a52c7'] : n >= 5 ? ['Aprobado', '✅', '#e07a10'] : ['¡A repasar!', '💪', '#d9467a'];

function home() {
  show('home');
  const tried = Object.keys(S.best).length, best = Math.max(0, ...Object.values(S.best));
  $('#hguide').innerHTML = guide(tried ? 'wow' : 'happy', tried ? `Tu mejor nota hasta ahora: <b>${nota(best)}</b>. ${best >= 9 ? '¡Estás lista para el examen! 🏆' : 'Cada examen que haces te prepara mejor. ¡A por el siguiente! 💪'}` : '¡Hola, Laura! Aquí tienes <b>exámenes de prueba</b> con todo lo que te puede entrar: operaciones, potencias y raíces, divisiones y divisibilidad. Son <b>10 preguntas</b> y se puntúan <b>sobre 10</b>, como en clase. ¿Te atreves? 📝');
  $('#exams').innerHTML = EXAMS.map(x => { const b = S.best[x.id]; return `<button class="exc" data-id="${x.id}" style="--c:${x.c}"><span class="ei">${x.id === 'S' ? '🎲' : x.id}</span><span><h3>${x.name}</h3><p>${x.desc || '10 preguntas · todo el temario'}${S.tries[x.id] ? ` · ${S.tries[x.id]} intento${S.tries[x.id] > 1 ? 's' : ''}` : ''}</p></span><span class="best">${b != null ? `${nota(b)}<small>${grade(b)[1]} mejor nota</small>` : '<small>sin hacer</small>'}</span></button>` }).join('');
  $$('.exc').forEach(b => b.onclick = () => start(EXAMS.find(x => x.id === b.dataset.id)));
}

/* ---------- el examen ---------- */
let EX = null, clockIv = null;
function start(x) {
  const seed = x.seed || Math.floor(Math.random() * 1e9);
  EX = { x, seed, qs: makeExam(seed), ans: Array(10).fill(0).map(() => []), cur: 0, t0: Date.now() };
  $('#etitle').textContent = '📝 ' + x.name; show('exam');
  clearInterval(clockIv); clockIv = setInterval(() => $('#clock').textContent = '⏱️ ' + Math.floor((Date.now() - EX.t0) / 60000) + ' min', 15000); $('#clock').textContent = '⏱️ 0 min';
  if (window.Cuenta) Cuenta.ev('exam-start', { id: x.id });
  renderQ();
}
$('#eback').onclick = () => { if (confirm('¿Salir del examen? Se perderán tus respuestas.')) { clearInterval(clockIv); home() } };
function answered(i) { const q = EX.qs[i]; return q.parts.every((p, k) => { const a = EX.ans[i][k]; return a != null && (p.kind === 'pow' ? a.b != null && a.e != null : p.kind === 'exps' ? a.every(v => v != null) : true) }) }
function renderQ() {
  const i = EX.cur, q = EX.qs[i], A = EX.ans[i], pts = q.parts.reduce((a, p) => a + p.pts, 0);
  $('#qdots').innerHTML = EX.qs.map((_, k) => `<button class="${k === i ? 'cur' : answered(k) ? 'done' : ''}" data-k="${k}">${k + 1}</button>`).join('');
  $$('#qdots button').forEach(b => b.onclick = () => { store(); EX.cur = +b.dataset.k; renderQ() });
  const partHTML = (p, k) => {
    if (p.kind === 'num') return `<div class="part"><span class="lbl">${p.label}</span>${slot('', p.max || 5)}</div>`;
    if (p.kind === 'pow') return `<div class="part"><span class="lbl">${p.label}</span><span class="supbox">${slot('', 3)}${slot('small', 2)}</span></div>`;
    if (p.kind === 'exps') return `<div class="part"><span class="lbl">${p.label}</span>${p.primes.map(pr => `<span class="supbox">${pr}${slot('small', 1)}</span>`).join('<span style="margin:0 3px">·</span>')}</div>`;
    return `<div class="part"><span class="lbl">${p.label}</span><div class="choices" data-k="${k}">${p.opts.map((o, j) => `<button data-j="${j}" class="${A[k] === j ? 'on' : ''}">${o}</button>`).join('')}</div></div>`;
  };
  $('#body').innerHTML = `<div class="qcard"><span class="qtag">Pregunta ${i + 1} de 10 · ${TOP[q.tid][0]}</span><span class="qpts">${nota(pts)} punto${pts === 1 ? '' : 's'}</span><div class="qtitle">${q.title}</div>${q.parts.map(partHTML).join('')}<div class="paper">✏️ Hazlo en tu cuaderno y escribe aquí el resultado</div></div>
    <div class="enav">${i ? '<button class="big alt" id="prev" style="flex:1">← Anterior</button>' : ''}${i < 9 ? '<button class="big" id="nextq" style="flex:2">Siguiente →</button>' : '<button class="big" id="deliver" style="flex:2;background:#2fa866">✅ Entregar el examen</button>'}</div>${i < 9 ? '<button class="big alt" id="deliver2" style="font-size:15px;padding:10px">Entregar ya</button>' : ''}`;
  const slots = [...$('#body').querySelectorAll('.slot')]; let si = 0;
  q.parts.forEach((p, k) => {
    const a = A[k];
    const fill = (s, v) => { if (v == null) return; s.dataset.v = String(v); s.innerHTML = fmt(v) };
    if (p.kind === 'num') fill(slots[si++], a);
    else if (p.kind === 'pow') { fill(slots[si++], a && a.b); fill(slots[si++], a && a.e) }
    else if (p.kind === 'exps') p.primes.forEach((_, j) => fill(slots[si++], a && a[j]));
  });
  $$('#body .choices').forEach(c => c.querySelectorAll('button').forEach(b => b.onclick = () => { c.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); A[+c.dataset.k] = +b.dataset.j; tone(true); markDots() }));
  if (slots.length) padOn(slots, () => { store(); const empty = slots.findIndex(s => val(s) === null); if (empty >= 0) return focusSlot(empty); if (i < 9) { EX.cur++; renderQ() } else deliverAsk() });
  slots.forEach(s => s.addEventListener('click', () => setTimeout(store, 0)));
  const nx = $('#nextq'); if (nx) nx.onclick = () => { store(); EX.cur++; renderQ() };
  const pv = $('#prev'); if (pv) pv.onclick = () => { store(); EX.cur--; renderQ() };
  [$('#deliver'), $('#deliver2')].forEach(b => b && (b.onclick = () => { store(); deliverAsk() }));
  $('#body').scrollTop = 0;
}
function store() {
  if (!EX) return; const q = EX.qs[EX.cur], A = EX.ans[EX.cur], slots = [...$('#body').querySelectorAll('.slot')]; let si = 0;
  q.parts.forEach((p, k) => {
    if (p.kind === 'num') A[k] = val(slots[si++]);
    else if (p.kind === 'pow') A[k] = { b: val(slots[si++]), e: val(slots[si++]) };
    else if (p.kind === 'exps') A[k] = p.primes.map(() => val(slots[si++]));
  });
  markDots();
}
function markDots() { $$('#qdots button').forEach((b, k) => b.classList.toggle('done', k !== EX.cur && answered(k))) }
function deliverAsk() {
  const left = EX.qs.map((_, k) => k).filter(k => !answered(k));
  if (!left.length) return deliver();
  sheet(`${MIC('think')}<h2>¿Entregar ya?</h2><p>Te faltan por contestar ${left.length === 1 ? 'la pregunta' : 'las preguntas'} <b>${left.map(k => k + 1).join(', ')}</b>. En el examen de verdad, ¡intenta no dejar nada en blanco!</p><button class="big" id="dk">Volver y completar</button><button class="big alt" id="dy">Entregar así</button>`);
  $('#dk').onclick = () => { closeSheet(); EX.cur = left[0]; renderQ() }; $('#dy').onclick = () => { closeSheet(); deliver() };
}

/* ---------- corrección ---------- */
function correctPart(p, a) {
  if (a == null) return false;
  if (p.kind === 'pow') return a.b === p.ans.b && a.e === p.ans.e;
  if (p.kind === 'exps') return p.ans.every((e, j) => a[j] === e);
  return a === p.ans;
}
const showAns = (p, a) => a == null || (p.kind === 'pow' && (a.b == null || a.e == null)) || (p.kind === 'exps' && a.some(v => v == null)) ? '<i>sin contestar</i>' : p.kind === 'pow' ? P(a.b, a.e) : p.kind === 'exps' ? p.primes.map((pr, j) => pe(pr, a[j])).join(' · ') : p.kind === 'choice' ? p.opts[a] : fmt(a);
const showRight = p => p.kind === 'pow' ? P(p.ans.b, p.ans.e) : p.kind === 'exps' ? p.primes.map((pr, j) => pe(pr, p.ans[j])).join(' · ') : p.kind === 'choice' ? p.opts[p.ans] : fmt(p.ans);
function deliver() {
  clearInterval(clockIv); padOff();
  const mins = Math.max(1, Math.round((Date.now() - EX.t0) / 60000));
  const res = EX.qs.map((q, i) => { const ok = q.parts.map((p, k) => correctPart(p, EX.ans[i][k])); const got = q.parts.reduce((a, p, k) => a + (ok[k] ? p.pts : 0), 0), tot = q.parts.reduce((a, p) => a + p.pts, 0); return { q, ok, got, tot } });
  const n = Math.round(res.reduce((a, r) => a + r.got, 0) * 100) / 100, x = EX.x;
  S.tries[x.id] = (S.tries[x.id] || 0) + 1; if (S.best[x.id] == null || n > S.best[x.id]) S.best[x.id] = n; if (n >= 5 && x.id !== 'S') S.stars[x.id] = 1; save();
  if (window.Cuenta) { res.forEach((r, i) => Cuenta.ev('q', { b: r.q.tid, m: 'examen', id: r.q.tid + ':examen', l: 'Mini examen · ' + TOP[r.q.tid][0], ok: r.got === r.tot, first: true })); Cuenta.ev('exam', { id: x.id, nota: n, min: mins, mal: res.filter(r => r.got < r.tot).map(r => TOP[r.q.tid][0]) }) }
  EX.res = res; EX.nota = n; EX.mins = mins; results();
  if (n >= 5) { confetti(); tone(true, true) }
}
function results() {
  const { res, nota: n, mins, x } = EX, [lab, ic, col] = grade(n), wrong = res.filter(r => r.got < r.tot);
  const weak = [...new Set(wrong.map(r => r.q.tid))];
  show('result');
  $('#result').innerHTML = `<h1>${x.name}: corrección</h1>
    <div class="stamp" style="--c:${col}"><div class="nota">${nota(n)}<small>/10</small></div><span class="lab">${ic} ${lab}</span><p>${res.filter(r => r.got === r.tot).length} de 10 preguntas perfectas · ${mins} min${S.best[x.id] === n && S.tries[x.id] > 1 ? ' · 🏆 ¡tu mejor nota en este examen!' : ''}</p></div>
    ${guide(n >= 7 ? 'wow' : n >= 5 ? 'happy' : 'calm', n >= 9 ? '¡Impresionante! Así se llega al examen. 🏆' : n >= 5 ? `¡Aprobado! ${wrong.length ? 'Mira abajo las que fallaste: aprenderás muchísimo de ellas.' : ''}` : 'Tranquila: para eso están los exámenes de prueba. Repasa los fallos con ayuda y vuelve a intentarlo. 💪')}
    ${wrong.length ? `<button class="big" id="redo">🔁 Repetir los fallos con ayuda (${wrong.length})</button>` : ''}
    <div class="rlist">${res.map((r, i) => `<details class="ritem ${r.got === r.tot ? 'r-ok' : r.got > 0 ? 'r-half' : 'r-no'}"><summary><span class="rk">${r.got === r.tot ? '✅' : r.got > 0 ? '🟡' : '❌'}</span><span>${i + 1}. ${TOP[r.q.tid][0]}</span><span class="rp">${nota(r.got)} / ${nota(r.tot)}</span></summary>
      <div class="rb"><div>${r.q.title}</div>${r.q.parts.map((p, k) => `<div><b>${p.label.replace(/\s*=\s*$/, '')}</b> → tu respuesta: <span class="${r.ok[k] ? 'right' : 'yours'}">${showAns(p, EX.ans[i][k])}</span>${r.ok[k] ? ' ✅' : ` · correcta: <span class="right">${showRight(p)}</span>`}</div>`).join('')}<div class="box"><b>👀 Así se hace:</b><br>${r.q.sol}</div>${r.got < r.tot ? `<a class="tohub" style="display:inline-block" href="${TOP[r.q.tid][1]}">📚 Repasar «${TOP[r.q.tid][0]}» →</a>` : ''}</div></details>`).join('')}</div>
    ${weak.length ? `<div class="tips" style="margin-bottom:12px"><h3>📚 Para repasar</h3><div class="topics">${weak.map(t => `<a href="${TOP[t][1]}">${TOP[t][0]}</a>`).join('')}</div></div>` : ''}
    <button class="big" id="again">📝 Hacer otro examen</button><button class="big alt" id="same">🔁 Repetir este examen</button>`;
  $('#result').scrollTop = 0;
  if ($('#redo')) $('#redo').onclick = () => redo(wrong);
  $('#again').onclick = home; $('#same').onclick = () => start(x.id === 'S' ? x : x);
}

/* ---------- repetir los fallos con ayuda (corrección al momento y pistas) ---------- */
function toExercise(q) {
  const steps = q.parts.map(p => {
    if (p.kind === 'num') return { pre: `${p.label} `, ans: p.ans, max: Math.max(p.max || 5, String(p.ans).length), hints: [q.hint, 'Mira cómo se hace: pulsa «Ver la solución».'] };
    if (p.kind === 'pow') return { type: 'pow', q: p.label, b: p.ans.b, e: p.ans.e, hints: [q.hint] };
    if (p.kind === 'exps') return { type: 'pair', q: `${p.label}`, fields: p.primes.map((pr, j) => ({ label: `${pr}<sup>?</sup>`, v: p.ans[j], max: 1 })), hints: [q.hint] };
    return { type: 'choice', q: p.label, opts: p.opts, keep: true, ans: p.ans, hints: [q.hint] };
  });
  return { skill: 'examen-' + q.tid, label: 'Repaso del examen · ' + TOP[q.tid][0], title: q.title, steps, sol: q.sol };
}
function redo(list) {
  show('exam'); $('#etitle').textContent = '🔁 Repaso de los fallos'; $('#clock').textContent = 'Con pistas y corrección al momento'; $('#qdots').innerHTML = '';
  let k = 0;
  const one = () => {
    if (k >= list.length) { padOff(); $('#body').innerHTML = `<div class="qcard" style="text-align:center">${MIC('wow')}<h2>¡Repaso terminado!</h2><p style="font-weight:700;color:var(--muted)">Ahora que los has entendido, prueba otro examen y verás cómo sube la nota. 💪</p></div><button class="big" id="again2">📝 Hacer otro examen</button><button class="big alt" id="back2">Volver a la corrección</button>`; $('#again2').onclick = home; $('#back2').onclick = results; confetti(); return }
    const q = list[k].q; $('#body').innerHTML = `<div class="h"></div><div class="after"></div>`;
    runExercise($('#body .h'), toExercise(q), r => { if (window.Cuenta) Cuenta.ev('q', { b: q.tid, m: 'repaso', id: q.tid + ':repaso', l: 'Repaso del examen · ' + TOP[q.tid][0], ok: r.perfect, first: false }); k++; $('#body .after').innerHTML = `<button class="big" id="nx">${k < list.length ? 'Siguiente fallo →' : 'Terminar'}</button>`; $('#nx').onclick = one; $('#nx').scrollIntoView({ block: 'end', behavior: 'smooth' }) }, { head: `<span class="lvl">Fallo ${k + 1} de ${list.length}</span><span class="sp"></span><span>${TOP[q.tid][0]}</span>` });
  };
  $('#eback').onclick = () => { padOff(); $('#eback').onclick = () => { if (confirm('¿Salir del examen? Se perderán tus respuestas.')) { clearInterval(clockIv); home() } }; results() };
  one();
}

/* ---------- arranque ---------- */
padInit();
home();
(async () => { if (!window.Cuenta) return; const me = await Cuenta.gate(); if (me) { S = Object.assign({ stars: {}, best: {}, tries: {} }, await Cuenta.load(APP, S)); try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { } if ($('#home').classList.contains('on')) home() } })();
window.__exam = { makeExam, BUILD, get EX() { return EX }, start, EXAMS, correctPart };
})();
