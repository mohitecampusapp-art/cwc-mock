/* Builds 10 fixed (seeded) mock tests. Same test number always gives the same paper. */
(function (G) {
'use strict';
let rnd = Math.random;
function seed(s) {
  let a = s >>> 0;
  rnd = () => { a = a + 0x6D2B79F5 >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = a => a[int(0, a.length - 1)];
const shuffle = a => { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = int(0, i);[x[i], x[j]] = [x[j], x[i]]; } return x; };
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const fmt = n => String(Math.round(n * 100) / 100);

/* question factory: correct answer + 3 wrong, shuffled */
function mk(topic, q, correct, wrong, e, extra) {
  const seen = new Set([String(correct)]), w = [];
  for (const x of wrong) if (!seen.has(String(x)) && w.length < 3) { seen.add(String(x)); w.push(String(x)); }
  if (w.length < 3) throw new Error('Too few options: ' + q);
  const o = shuffle([String(correct), ...w]);
  return Object.assign({ topic, q, o, a: o.indexOf(String(correct)), e }, extra || {});
}
/* numeric question with plausible distractors */
function num(topic, q, ans, e, pre = '', suf = '', extra) {
  const step = Number.isInteger(ans) ? Math.max(1, Math.round(Math.abs(ans) * 0.05)) : 0.5;
  const c = shuffle([1, -1, 2, -2, 3, -3, 4]).map(k => ans + k * step).filter(v => v > 0 || ans <= 0);
  const f = v => pre + fmt(v) + suf;
  return mk(topic, q, f(ans), c.map(f), e, extra);
}

/* ---------- Reasoning ---------- */
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const L = i => A[((i % 26) + 26) % 26];
const shift = (w, k) => [...w].map(c => L(A.indexOf(c) + k)).join('');
const WORDS = 'GRAIN STORE WHEAT PADDY CARGO STOCK CRATE DEPOT TRUCK SEEDS CROPS FARMS PLANT LOADS SILOS BALES SACKS MARKET GODOWN RECORD PACKET BARLEY MILLET COTTON'.split(' ');
const NAMES = 'Aman Bina Chetan Divya Esha Farhan Gauri Harsh Isha Jatin Kavya Lokesh Meena Nitin Omi Priya Ravi Sana Tarun Usha'.split(' ');

function series(k) {
  const t = 'Number series', s = [], a = int(2, 12), d = int(3, 9); let e;
  if (k === 0) { let v = a; for (let i = 0; i < 6; i++) { s.push(v); v += d + i * 2; } e = `Differences rise by 2: ${s.slice(1).map((x, i) => x - s[i]).join(', ')}.`; }
  else if (k === 1) { let v = a; for (let i = 0; i < 6; i++) { s.push(v); v = v * 2 + (d % 4 + 1); } e = `Each term = previous × 2 + ${d % 4 + 1}.`; }
  else if (k === 2) { for (let i = 0; i < 6; i++) s.push((a + i) ** 2 + d); e = `Terms are n² + ${d}, starting at n = ${a}.`; }
  else { for (let i = 0; i < 6; i++) s.push(i % 2 ? 100 - (i >> 1) * d : a + (i >> 1) * d); e = `Two alternating series: one rises by ${d}, the other falls by ${d}.`; }
  return num(t, `Find the next term: ${s.slice(0, 5).join(', ')}, ?`, s[5], e);
}
function letters() {
  const s = int(0, 25), d = int(3, 7), g = i => L(s + i * d) + L(s + i * d + 1);
  return mk('Letter series', `Find the next term: ${[0, 1, 2, 3].map(g).join(', ')}, ?`, g(4), [g(5), L(s + 4 * d + 1) + L(s + 4 * d + 2), L(s + 4 * d) + L(s + 4 * d + 2), g(3)], `The first letter advances by ${d} each time; the second is the next letter.`);
}
function coding(k) {
  const [w1, w2] = shuffle(WORDS), s = int(1, 5), t = 'Coding-decoding';
  if (k === 0) return mk(t, `If ${w1} is coded as ${shift(w1, s)}, how is ${w2} coded?`, shift(w2, s), [shift(w2, s + 1), shift(w2, -s), shift(w2, s + 2), shift(w2, s - 1)], `Each letter moves ${s} place(s) forward.`);
  if (k === 1) { const r = x => [...x].reverse().join(''); return mk(t, `In a code, ${w1} is written as ${shift(r(w1), 1)}. How is ${w2} written?`, shift(r(w2), 1), [shift(w2, 1), r(w2), shift(r(w2), -1), shift(r(w2), 2)], 'Reverse the word, then move each letter one place forward.'); }
  if (k === 2) { const v = x => [...x].reduce((n, c) => n + A.indexOf(c) + 1, 0); return num(t, `If each letter is given its alphabet position and ${w1} = ${v(w1)}, then ${w2} = ?`, v(w2), `Add positions: ${[...w2].map(c => A.indexOf(c) + 1).join(' + ')} = ${v(w2)}. Shortcut: remember EJOTY = 5,10,15,20,25.`); }
  const m = x => [...x].map(c => 26 - A.indexOf(c)).join('-');
  return mk(t, `If A = 26, B = 25, ... Z = 1, then ${w2} is coded as:`, m(w2), [[...w2].map(c => A.indexOf(c) + 1).join('-'), [...w2].map(c => 27 - A.indexOf(c)).join('-'), [...w2].map(c => 25 - A.indexOf(c)).join('-'), m([...w2].reverse().join(''))], 'Code = 27 − alphabet position.');
}
function analogy(k) {
  const n = int(4, 15), t = 'Analogy';
  if (k === 0) return num(t, `${n} : ${n * n + 1} :: ${n + 3} : ?`, (n + 3) ** 2 + 1, 'Pattern: n → n² + 1.');
  if (k === 1) return num(t, `${n} : ${n ** 3 - n} :: ${n + 1} : ?`, (n + 1) ** 3 - n - 1, 'Pattern: n → n³ − n.');
  const s = int(0, 25), d = int(2, 9), tri = x => L(x) + L(x + 2) + L(x + 4);
  return mk(t, `${tri(s)} : ${tri(s + d)} :: ${tri(s + 7)} : ?`, tri(s + 7 + d), [tri(s + 8 + d), tri(s + 6 + d), tri(s + 7 - d), tri(s + 9 + d)], `Every letter moves ${d} places forward.`);
}
function odd(k) {
  const t = 'Odd one out';
  if (k === 0) { const sq = shuffle([4, 5, 6, 7, 8, 9, 11, 12, 13]).slice(0, 3).map(x => x * x), o = pick([50, 72, 90, 108, 130, 150]); return mk(t, 'Find the odd one out.', o, sq, `The other three are perfect squares; ${o} is not.`); }
  if (k === 1) { const p = shuffle([11, 13, 17, 19, 23, 29, 31, 37, 41, 43]).slice(0, 3), o = pick([21, 27, 33, 39, 49, 51, 57]); return mk(t, 'Find the odd one out.', o, p, `The other three are prime numbers; ${o} is composite.`); }
  const s = shuffle([0, 4, 8, 12, 16, 20]).slice(0, 4), grp = x => L(x) + L(x + 1) + L(x + 2), o = L(s[3]) + L(s[3] + 2) + L(s[3] + 3);
  return mk(t, 'Find the odd letter group.', o, s.slice(0, 3).map(grp), 'The other groups are three consecutive letters.');
}
function blood(k) {
  const [p, q, r, s] = shuffle(['P', 'Q', 'R', 'S', 'T', 'M', 'K']);
  const list = [
    [`${p} is the brother of ${q}. ${q} is the daughter of ${r}. ${r} is the wife of ${s}. How is ${p} related to ${s}?`, 'Son', ['Brother', 'Nephew', 'Father', 'Son-in-law'], `${q} is a daughter of ${r} and ${s}; her brother ${p} is their son.`],
    [`${p} is the father of ${q}. ${q} is the sister of ${r}. ${s} is the mother of ${p}. How is ${s} related to ${r}?`, 'Grandmother', ['Mother', 'Aunt', 'Sister', 'Grandfather'], `${p} is ${r}'s father, so ${p}'s mother is ${r}'s grandmother.`],
    [`${p} is the mother of ${q}. ${r} is the brother of ${p}. How is ${r} related to ${q}?`, 'Maternal uncle', ['Paternal uncle', 'Father', 'Cousin', 'Grandfather'], 'Mother\'s brother is the maternal uncle.'],
    [`Pointing to a photo, ${pick(NAMES)}'s brother says, "She is the daughter of my grandfather's only son." The speaker is male. How is the girl in the photo related to him?`, 'Sister', ['Mother', 'Cousin', 'Daughter', 'Aunt'], 'Grandfather\'s only son is the man\'s father; his daughter is the man\'s sister.'],
    [`${p} is the son of ${q}. ${q} is the daughter of ${r}. ${s} is the only son of ${r}. How is ${s} related to ${p}?`, 'Maternal uncle', ['Father', 'Brother', 'Paternal uncle', 'Cousin'], `${s} is the brother of ${p}'s mother ${q}.`],
    [`${p} is the husband of ${q}. ${r} is the son of ${q}. ${s} is the wife of ${r}. How is ${s} related to ${p}?`, 'Daughter-in-law', ['Daughter', 'Sister', 'Niece', 'Mother-in-law'], `${s} is married to the son in the family.`]
  ];
  const x = list[k % list.length];
  return mk('Blood relations', x[0], x[1], x[2], x[3]);
}
function direction(k) {
  const n = pick(NAMES), trip = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]]), m = int(1, 6);
  const [a, b] = trip, [d1, d2, res] = pick([['north', 'east', 'north-east'], ['north', 'west', 'north-west'], ['south', 'east', 'south-east'], ['south', 'west', 'south-west']]);
  const opp = { north: 'south', south: 'north' };
  const q = `${n} walks ${a + m} km ${d1}, then ${b} km ${d2}, then ${m} km ${opp[d1]}. `;
  if (k % 3 === 2) return mk('Direction sense', q + 'In which direction is the person now from the start?', res, ['north-east', 'north-west', 'south-east', 'south-west'], `Net movement: ${a} km ${d1} and ${b} km ${d2}.`);
  return num('Direction sense', q + 'What is the shortest distance from the starting point?', trip[2], `Net: ${a} km ${d1}, ${b} km ${d2}. Distance = √(${a}² + ${b}²) = ${trip[2]} km (Pythagorean triple).`, '', ' km');
}
function ranking(k) {
  const n = pick(NAMES), l = int(7, 20), r = int(8, 22);
  if (k % 3 === 0) return num('Ranking', `${n} is ${l}th from the left and ${r}th from the right in a row. How many people are in the row?`, l + r - 1, `Total = left + right − 1 = ${l} + ${r} − 1.`);
  const tot = l + r + int(4, 10);
  if (k % 3 === 1) return num('Ranking', `In a class of ${tot}, ${n} ranks ${l}th from the top. What is the rank from the bottom?`, tot - l + 1, `Bottom rank = ${tot} − ${l} + 1.`);
  return num('Ranking', `In a row of ${tot}, A is ${l}th from the left and B is ${r}th from the right. How many people are between them? (A is to the left of B.)`, tot - l - r, `${tot} − (${l} + ${r}) = ${tot - l - r}.`);
}
/* Syllogism: truth is checked over every possible Venn model (each term non-empty). */
const holds = (st, regs) => {
  const [type, x, y] = st, in_ = (r, i) => r >> i & 1;
  if (type === 'All') return regs.every(r => !in_(r, x) || in_(r, y));
  if (type === 'No') return regs.every(r => !(in_(r, x) && in_(r, y)));
  if (type === 'Some') return regs.some(r => in_(r, x) && in_(r, y));
  return regs.some(r => in_(r, x) && !in_(r, y));
};
const MODELS = [];
for (let m = 1; m < 256; m++) { const regs = [0, 1, 2, 3, 4, 5, 6, 7].filter(i => m >> i & 1); if ([0, 1, 2].every(t => regs.some(r => r >> t & 1))) MODELS.push(regs); }
const OPT = ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'];
const fixed = (topic, q, a, e) => ({ topic, q, o: OPT.slice(), a, e });
function syllogism(want) {
  const nouns = shuffle(['bags', 'boxes', 'crates', 'sacks', 'drums', 'bins', 'racks', 'silos', 'trucks', 'pallets', 'cartons', 'sheds']).slice(0, 3);
  const txt = s => s[0] === 'Some not' ? `Some ${nouns[s[1]]} are not ${nouns[s[2]]}.` :  `${s[0]} ${nouns[s[1]]} are ${nouns[s[2]]}.`;
  for (let tries = 0; tries < 3000; tries++) {
    const prem = [[pick(['All', 'Some', 'No']), ...shuffle([0, 1])], [pick(['All', 'Some', 'No']), ...shuffle([1, 2])]];
    const ms = MODELS.filter(r => prem.every(p => holds(p, r)));
    if (!ms.length) continue;
    const c = [0, 1].map(() => [pick(['All', 'Some', 'No', 'Some not']), ...shuffle([0, 2])]);
    if (txt(c[0]) === txt(c[1])) continue;
    const f = c.map(x => ms.every(r => holds(x, r)));
    /* skip complementary pairs, which would need an "either-or" option */
    if (!f[0] && !f[1] && ms.every(r => holds(c[0], r) !== holds(c[1], r))) continue;
    const a = f[0] && f[1] ? 2 : f[0] ? 0 : f[1] ? 1 : 3;
    if (a !== want) continue;
    return fixed('Syllogism', `Statements: ${prem.map(txt).join(' ')}\nConclusions: I. ${txt(c[0])}  II. ${txt(c[1])}`, a,
      `Draw the Venn diagrams: conclusion I ${f[0] ? 'holds in every' : 'fails in at least one'} valid diagram; conclusion II ${f[1] ? 'holds in every' : 'fails in at least one'}.`);
  }
  return syllogism((want + 1) % 4);
}
function inequality() {
  const v = shuffle(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']).slice(0, 4), ops = [0, 1, 2].map(() => pick(['>', '≥', '=', '≤', '<']));
  const test = (x, op, y) => op === '>' ? x > y : op === '≥' ? x >= y : op === '=' ? x === y : op === '≤' ? x <= y : x < y;
  const models = [];
  for (let n = 0; n < 256; n++) { const s = [n & 3, n >> 2 & 3, n >> 4 & 3, n >> 6 & 3]; if (ops.every((o, i) => test(s[i], o, s[i + 1]))) models.push(s); }
  const c = [[0, pick(['>', '≥', '=', '<', '≤']), int(2, 3)], [pick([0, 1]), pick(['>', '≥', '=', '<', '≤']), 3]];
  const f = c.map(([x, o, y]) => models.every(m => test(m[x], o, m[y])));
  const either = !f[0] && !f[1] && c[0][0] === c[1][0] && c[0][2] === c[1][2] && models.every(m => c.some(([x, o, y]) => test(m[x], o, m[y])));
  if (either || String(c[0]) === String(c[1])) return inequality();
  const t = ([x, o, y]) => `${v[x]} ${o} ${v[y]}`, a = f[0] && f[1] ? 2 : f[0] ? 0 : f[1] ? 1 : 3;
  const chain = v[0] + ' ' + ops.map((o, i) => o + ' ' + v[i + 1]).join(' ');
  return fixed('Inequality', `Statement: ${chain}\nConclusions: I. ${t(c[0])}  II. ${t(c[1])}`, a,
    `From ${chain}: I ${f[0] ? 'is always true' : 'is not necessarily true'}; II ${f[1] ? 'is always true' : 'is not necessarily true'}. A link is definite only when all signs on the path point the same way.`);
}
function clock() {
  const h = int(1, 11), m = pick([10, 20, 30, 40, 50]);
  let d = Math.abs(30 * h - 5.5 * m); d = Math.min(d, 360 - d);
  return num('Clock', `What is the smaller angle between the hands of a clock at ${h}:${m}?`, d, `Angle = |30H − 5.5M| = |${30 * h} − ${5.5 * m}|, taking the smaller angle: ${fmt(d)}°.`, '', '°');
}
function calendar() {
  const D = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], s = int(0, 6), n = int(40, 250), r = D[(s + n) % 7];
  return mk('Calendar', `If today is ${D[s]}, what day will it be after ${n} days?`, r, shuffle(D.filter(x => x !== r)), `${n} mod 7 = ${n % 7}; count ${n % 7} day(s) from ${D[s]}.`);
}
function seating(k) {
  const p = shuffle(NAMES).slice(0, 5);
  const [a, b, c, d, e] = p;
  const q = `Five people sit in a row facing north. ${c} sits exactly in the middle. ${a} sits at the extreme left end. ${b} sits immediately to the right of ${a}. ${e} sits at the extreme right end. ${d} takes the remaining seat.\n`;
  const order = [a, b, c, d, e], x = k % 2 ? int(1, 3) : int(0, 3);
  const ans = order[x + 1];
  return mk('Seating arrangement', q + `Who sits immediately to the right of ${order[x]}?`, ans, order.filter(n => n !== ans && n !== order[x]), `Order from left: ${order.join(', ')}.`);
}
function reasoning(t) {
  const out = [];
  [0, 1, 2, 3].forEach(k => out.push(series(k)));
  out.push(letters(), letters());
  [0, 1, 2, 3].forEach(k => out.push(coding(k)));
  [0, 1, 2].forEach(k => out.push(analogy(k), odd(k), blood(t * 3 + k), direction(k), ranking(k), inequality()));
  [0, 1, 2, 3].forEach(k => out.push(syllogism((k + t) % 4)));
  out.push(clock(), calendar(), seating(t));
  return out;
}

/* ---------- Quantitative ---------- */
const Q = [
  () => { const p = pick([10, 15, 20, 25, 30, 40]), b = int(4, 40) * 20; return num('Percentage', `What is ${p}% of ${b}?`, p * b / 100, `10% of ${b} = ${b / 10}; scale to ${p}%.`); },
  () => { const x = pick([10, 20, 25, 30, 40, 50]); return num('Percentage', `The price of rice rises by ${x}%. By what percent must consumption fall so that spending stays the same?`, Math.round(x / (100 + x) * 10000) / 100, `Shortcut: x/(100+x) × 100 = ${x}/${100 + x} × 100.`, '', '%'); },
  () => { const c = int(4, 30) * 50, p = pick([10, 12, 20, 30]); return num('Profit and loss', `An article bought for Rs ${c} is sold at ${p}% profit. Find the selling price.`, c * (100 + p) / 100, `SP = CP × ${(100 + p) / 100}.`, 'Rs '); },
  () => { const m = pick([20, 25, 40, 50, 60]), d = pick([5, 10, 15]); return num('Discount', `A trader marks goods ${m}% above cost and allows ${d}% discount. Find the profit percent.`, m - d - m * d / 100, `Successive change: m − d − md/100 = ${m} − ${d} − ${m * d / 100}.`, '', '%'); },
  () => { const p = int(2, 20) * 500, r = pick([4, 5, 6, 8, 10, 12]), y = int(2, 5); return num('Simple interest', `Find the simple interest on Rs ${p} at ${r}% per annum for ${y} years.`, p * r * y / 100, `SI = PRT/100. Total rate = ${r * y}%.`, 'Rs '); },
  () => { const p = int(2, 20) * 1000, r = pick([5, 10, 20]); return num('Compound interest', `Find the compound interest on Rs ${p} for 2 years at ${r}% per annum, compounded annually.`, p * ((1 + r / 100) ** 2 - 1), `Effective rate for 2 years = ${2 * r + r * r / 100}%.`, 'Rs '); },
  () => { const a = int(2, 5), b = a + int(1, 4), k = int(10, 60); return num('Ratio', `Rs ${(a + b) * k} is divided between X and Y in the ratio ${a}:${b}. Find Y's share.`, b * k, `One part = ${(a + b) * k}/${a + b} = ${k}; Y gets ${b} parts.`, 'Rs '); },
  () => { const m = int(30, 70), d = int(2, 8), v = [m - 2 * d, m - d, m, m + d, m + 2 * d]; return num('Average', `Find the average of ${shuffle(v).join(', ')}.`, m, `The numbers are evenly spaced, so the average is the middle value ${m}.`); },
  () => { const n = int(8, 30), a = int(20, 40), up = int(1, 3); return num('Average', `The average age of ${n} workers is ${a} years. When a supervisor joins, the average rises by ${up}. Find the supervisor's age.`, a + up * (n + 1), `New member = old average + rise × new count = ${a} + ${up} × ${n + 1}.`, '', ' years'); },
  () => { const s = int(6, 15), m = 3, y = int(4, 8); return num('Ages', `A father is ${m} times as old as his son. After ${y} years their ages will total ${s * (m + 1) + 2 * y}. Find the son's present age.`, s, `4x + ${2 * y} = ${s * 4 + 2 * y}, so x = ${s}.`, '', ' years'); },
  () => { const [a, b] = pick([[10, 15], [12, 24], [20, 30], [15, 30], [12, 4], [36, 45], [24, 40]]); return num('Time and work', `A can do a job in ${a} days and B in ${b} days. In how many days will they finish it together?`, a * b / (a + b), `Shortcut: ab/(a+b) = ${a * b}/${a + b}.`, '', ' days'); },
  () => { const m = int(10, 30), d = int(8, 20), n = m * d; return num('Work and manpower', `${m} labourers can unload a consignment in ${d} hours. How many hours will ${m * 2} labourers take?`, d / 2, `M1 × D1 = M2 × D2: ${n} / ${m * 2}.`, '', ' hours'); },
  () => { const [a, b] = pick([[6, 12], [10, 15], [20, 60], [12, 36], [15, 60], [8, 24], [9, 18], [12, 18], [20, 30], [24, 40], [18, 45], [30, 45], [14, 35]]); return num('Pipes and cisterns', `A pipe fills a tank in ${a} hours and another empties it in ${b} hours. If both are open, how long to fill the empty tank?`, a * b / (b - a), `Net rate = 1/${a} − 1/${b}; time = ab/(b−a).`, '', ' hours'); },
  () => { const s = pick([36, 45, 54, 60, 72, 90]), h = int(2, 6); return num('Speed and distance', `A truck travels at ${s} km/h for ${h} hours. What speed is needed to cover the same distance in ${h + 1} hours?`, s * h / (h + 1), `Distance = ${s * h} km; divide by ${h + 1}.`, '', ' km/h'); },
  () => { const x = pick([20, 24, 30, 36, 40, 45, 48, 60]), y = x * pick([2, 3, 4]); return num('Average speed', `A van goes from P to Q at ${x} km/h and returns at ${y} km/h. Find the average speed.`, 2 * x * y / (x + y), `Equal distances: 2xy/(x+y).`, '', ' km/h'); },
  () => { const v = pick([36, 54, 72, 90]), t = int(8, 20), len = v * 5 / 18 * t; return num('Trains', `A train ${len} m long runs at ${v} km/h. How many seconds does it take to cross a pole?`, t, `${v} km/h = ${v * 5 / 18} m/s; time = length/speed.`, '', ' s'); },
  () => { const b = int(10, 20), s = int(2, 6); return num('Boats and streams', `A boat goes downstream at ${b + s} km/h and upstream at ${b - s} km/h. Find the speed of the stream.`, s, `Stream = (down − up)/2.`, '', ' km/h'); },
  () => { const a = int(2, 9) * 10, p = a + int(2, 6) * 2, mean = (a + p) / 2; return num('Mixture', `Wheat at Rs ${a}/kg and Rs ${p}/kg is mixed in equal quantity. Find the cost per kg of the mixture.`, mean, `Equal quantities: simple average of the two prices.`, 'Rs '); },
  () => { const a = int(2, 8) * 1000, b = int(2, 8) * 1500, k = int(3, 9), g = gcd(a, b), tot = (a + b) / g * k * 100; return num('Partnership', `A invests Rs ${a} and B Rs ${b} for the same period. Total profit is Rs ${tot}. Find A's share.`, a / g * k * 100, `Share ratio = investment ratio ${a / g}:${b / g}.`, 'Rs '); },
  () => { const g = int(3, 15), [a, b] = pick([[2, 3], [3, 4], [4, 5], [3, 5], [5, 7]]); return num('HCF and LCM', `Two numbers are in the ratio ${a}:${b} and their HCF is ${g}. Find their LCM.`, a * b * g, `LCM = HCF × product of ratio terms = ${g} × ${a} × ${b}.`); },
  () => { const a = int(12, 30), b = int(3, 9), c = int(2, 9), d = int(4, 12); return num('Simplification', `Simplify: ${a} × ${b} + ${c * d} ÷ ${d} − ${b}`, a * b + c - b, `BODMAS: division and multiplication first: ${a * b} + ${c} − ${b}.`); },
  () => { const l = int(10, 40), b = int(5, 25); return num('Mensuration', `Find the area of a rectangular godown floor ${l} m long and ${b} m wide.`, l * b, `Area = length × breadth.`, '', ' sq m'); },
  () => { const l = int(8, 30), b = int(5, 15), h = int(3, 8); return num('Mensuration', `A store room measures ${l} m × ${b} m × ${h} m. How many crates of 1 cubic metre can it hold at most?`, l * b * h, `Volume = lbh.`); },
  () => { const r = int(3, 9), b = int(3, 9), g = gcd(r, r + b), f = (x, y) => { const h = gcd(x, y); return x / h + '/' + y / h; }; return mk('Probability', `A bag has ${r} red and ${b} blue balls. One ball is drawn at random. What is the probability that it is red?`, f(r, r + b), [f(b, r + b), f(r, r + b + 1), f(r + 1, r + b + 1), f(1, r + b), f(r, r + b + 2)], `Favourable/total = ${r}/${r + b}.`); },
  () => { const n = int(5, 25); return num('Permutation and combination', `In how many ways can 2 officers be chosen from ${n}?`, n * (n - 1) / 2, `nC2 = n(n−1)/2.`); },
  () => { const d = pick([7, 9, 11, 13]), k = int(10, 40), r = int(1, d - 1); return num('Number system', `What is the remainder when ${d * k + r} is divided by ${d}?`, r, `${d * k + r} = ${d} × ${k} + ${r}.`); },
  () => { const a = int(2, 9), x = int(3, 15), b = int(5, 30); return num('Algebra', `If ${a}x + ${b} = ${a * x + b}, find x.`, x, `x = (${a * x + b} − ${b}) / ${a}.`); },
  () => { const a = int(2, 9), b = a + int(1, 7); return num('Algebra', `Find the larger root of x² − ${a + b}x + ${a * b} = 0.`, b, `Factorise: (x − ${a})(x − ${b}) = 0.`); },
  () => { const p = int(20, 90) * 100, x = pick([10, 20]), y = pick([5, 10]); return num('Successive change', `Stock worth Rs ${p} rises by ${x}% and then falls by ${y}%. Find its final value.`, p * (1 + x / 100) * (1 - y / 100), `Net change = x − y − xy/100 = ${x - y - x * y / 100}%.`, 'Rs '); }
];
function arithmetic(t) { return Array.from({ length: 30 }, (_, i) => Q[(i + t * 7) % Q.length]()); }

/* ---------- Data Interpretation ---------- */
function distinct(n, lo, hi) { return shuffle(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)).slice(0, n).map(x => x * 10); }
function diSet(t, k) {
  const kinds = [
    ['Stock received (tonnes) at five warehouses', ['W1', 'W2', 'W3', 'W4', 'W5'], 'warehouse', ' t'],
    ['Foodgrain procured (thousand tonnes) over five years', ['2021', '2022', '2023', '2024', '2025'], 'year', ''],
    ['Monthly dispatches (truckloads) from a depot', ['Jan', 'Feb', 'Mar', 'Apr', 'May'], 'month', ''],
    ['Annual expenditure (Rs lakh) of a depot by head', ['Rent', 'Salary', 'Power', 'Transport', 'Repairs'], 'head', '']
  ];
  const [title, lab, unit, suf] = kinds[k], x = distinct(5, 20, 90), y = distinct(5, 10, 60);
  const sum = x.reduce((a, b) => a + b, 0);
  const metric = ['stock received', 'foodgrain procured', 'dispatches', 'expenditure'][k], second = k === 0 ? 'stock dispatched' : 'returns';
  let html = `<b>${title}</b>`;
  if (k === 1) html += '<div class="bars">' + x.map((v, i) => `<div><span>${lab[i]}</span><i style="width:${v / 9}%"></i><em>${v}</em></div>`).join('') + '</div>';
  else {
    const two = k === 0 ? 'Dispatched (t)' : k === 2 ? 'Returns' : '';
    html += `<table><tr><th>${unit[0].toUpperCase() + unit.slice(1)}</th>${lab.map(l => `<th>${l}</th>`).join('')}</tr><tr><th>${['Received (t)', '', 'Dispatches', 'Rs lakh'][k]}</th>${x.map(v => `<td>${v}</td>`).join('')}</tr>${two ? `<tr><th>${two}</th>${y.map(v => `<td>${v}</td>`).join('')}</tr>` : ''}</table>`;
  }
  const ex = { data: html }, T = 'Data interpretation', [i, j] = shuffle([0, 1, 2, 3, 4]);
  const hi = x.indexOf(Math.max(...x));
  const out = [
    num(T, `What is the total ${metric}?`, sum, `${x.join(' + ')} = ${sum}.`, '', suf, ex),
    num(T, `What is the average ${metric} per ${unit}?`, sum / 5, `${sum} / 5.`, '', suf, ex),
    mk(T, `For which ${unit} is the ${metric} figure the highest?`, lab[hi], shuffle(lab.filter((_, n) => n !== hi)), `${lab[hi]} has ${x[hi]}, the largest.`, ex),
    num(T, `The ${metric} figure for ${lab[i]} is what percent of that for ${lab[j]}? (nearest two decimals)`, Math.round(x[i] / x[j] * 10000) / 100, `${x[i]} / ${x[j]} × 100.`, '', '%', ex)
  ];
  if (k === 0 || k === 2) { const s = x.map((v, n) => v - y[n]), diff = s[i]; out.push(mk(T, `For ${lab[i]}, what is ${metric} minus ${second}?`, diff, [diff + 10, diff - 10, diff + 20, x[i] + y[i] + 10], `${x[i]} − ${y[i]} = ${diff}.`, ex)); }
  else { const g = gcd(x[i], x[j]), r = (a, b) => a + ':' + b; out.push(mk(T, `What is the ratio of ${metric} for ${lab[i]} to that for ${lab[j]}?`, r(x[i] / g, x[j] / g), [r(x[j] / g, x[i] / g), r(x[i] / g + 1, x[j] / g), r(x[i] / g, x[j] / g + 1), r(x[i] / g + 2, x[j] / g + 1)], `${x[i]}:${x[j]}, divide both by ${g}.`, ex)); }
  return out;
}

/* ---------- fact banks ---------- */
function expand(topic, bank) {
  const out = [];
  for (const tb of bank.tables) {
    const vals = [...new Set(tb.rows.map(r => r[1]))];
    for (const [k, v] of tb.rows) out.push({ topic, build: () => mk(topic, tb.q.replace('{k}', k), v, shuffle(vals.filter(x => x !== v)), tb.e.replace('{k}', k).replace('{v}', v)) });
  }
  for (const line of bank.mcq.trim().split('\n')) {
    const [q, c, w1, w2, w3, e] = line.split('|');
    out.push({ topic, build: () => mk(topic, q, c, [w1, w2, w3], e) });
  }
  return out;
}
/* slice n items for test t from a fixed shuffled pool (no repeats until the pool runs out) */
function slice(pool, n, t, s) { seed(s); const x = shuffle(pool); return Array.from({ length: n }, (_, i) => x[(t * n + i) % x.length]); }

const NEAR = [
  ['plentiful', 'abundant in supply'], ['wise', 'sensible', 'careful', 'very careful', 'cautious'], ['friendly', 'warm and friendly', 'sociable', 'kind'],
  ['unwilling', 'stubborn'], ['scarcity', 'shortage'], ['lazy', 'sluggish'], ['gloomy', 'threatening'], ['joyful', 'delighted'], ['lessen', 'decline'],
  ['obstruct', 'impede'], ['impartial', 'unbiased'], ['at the last moment', 'just in time'], ['try every possible way', 'make the utmost effort', 'do more than expected'],
  ['reveal a secret', 'disclose a secret by mistake'], ['very easy', 'a very easy task'], ['everlasting', 'nonstop']
];
const near = (a, b) => NEAR.some(g => g.includes(a) && g.includes(b));
function vocab(topic, pairs, ask, explain) {
  return pairs.map(([k, v]) => ({ build: () => mk(topic, ask(k), v, shuffle(pairs.map(p => p[1]).filter(x => x !== v && !near(x, v))), explain(k, v)) }));
}
function english(t) {
  const E = G.ENG, lines = s => s.trim().split('\n').map(x => x.split('|'));
  const pools = [
    [vocab('Synonyms', E.synonyms, k => `Choose the word closest in meaning to "${k.toUpperCase()}".`, (k, v) => `"${k}" means "${v}".`), 7],
    [vocab('Antonyms', E.antonyms, k => `Choose the word opposite in meaning to "${k.toUpperCase()}".`, (k, v) => `The opposite of "${k}" is "${v}".`), 6],
    [vocab('Idioms and phrases', E.idioms, k => `What does the idiom "${k}" mean?`, (k, v) => `"${k}" means: ${v}.`), 8],
    [vocab('One-word substitution', E.oneWord, k => `Give one word for: "${k}".`, (k, v) => `${v}: ${k}.`), 8],
    [lines(E.spelling).map(([c, ...w]) => ({ build: () => mk('Spelling', 'Choose the correctly spelt word.', c, w, `Correct spelling: ${c}.`) })), 4],
    [lines(E.blanks).map(([q, c, w1, w2, w3, e]) => ({ build: () => mk('Fill in the blanks', q, c, [w1, w2, w3], e) })), 6],
    [lines(E.errors).map(([a, b, c, part, e]) => ({ build: () => ({ topic: 'Error spotting', q: `Find the part with an error:\n(A) ${a}  (B) ${b}  (C) ${c}`, o: ['Part A', 'Part B', 'Part C', 'No error'], a: 'ABCN'.indexOf(part), e }) })), 6]
  ];
  const picked = pools.map(([pool, n], i) => slice(pool, n, t, 500 + i));
  const [text, qs] = E.passages[t];
  seed(9000 + t);
  const rc = qs.map(s => { const [q, c, w1, w2, w3, e] = s.split('|'); return mk('Reading comprehension', q, c, [w1, w2, w3], e, { data: `<p>${text}</p>` }); });
  return rc.concat(...picked.map(p => p.map(x => x.build())));
}

function buildTest(t) {
  const quota = [['warehousing', 'Warehousing and food storage', 8], ['agriculture', 'Agriculture', 12], ['economy', 'Economy', 12], ['static', 'Static GK', 15], ['current', 'Current affairs', 3]];
  const gaPicked = quota.map(([key, name, n], i) => slice(expand(name, G.GK[key]), n, t, 100 + i));
  const compPicked = slice(expand('Computer aptitude', G.COMP), 15, t, 200);
  seed(1000 + t * 97);
  const reason = reasoning(t);
  seed(2000 + t * 89);
  const comp = compPicked.map(x => x.build());
  seed(3000 + t * 83);
  const di = [0, 1, 2, 3].flatMap(k => diSet(t, k)), ar = arithmetic(t);
  seed(4000 + t * 79);
  const ga = gaPicked.flat().map(x => x.build());
  seed(5000 + t * 73);
  const eng = english(t);
  return {
    id: t + 1,
    sections: [
      { name: 'Reasoning & Computer Aptitude', minutes: 45, questions: reason.concat(comp) },
      { name: 'Data Interpretation & Quantitative Aptitude', minutes: 55, questions: di.concat(ar) },
      { name: 'General Awareness', minutes: 25, questions: ga },
      { name: 'English Language', minutes: 30, questions: eng },
      { name: 'Descriptive English', minutes: 25, descriptive: true, questions: G.ENG.descriptive[t] }
    ]
  };
}
G.buildTest = buildTest;
G.TEST_COUNT = 10;
G.bankSizes = () => Object.fromEntries(Object.entries(G.GK).map(([k, v]) => [k, expand(k, v).length]).concat([['computer', expand('c', G.COMP).length]]));
})(globalThis);
