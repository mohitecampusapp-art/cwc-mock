/* Harder reasoning, quantitative and data interpretation generators.
   Uses the helpers that generators.js puts in globalThis.H. */
(function (G) {
'use strict';
const { int, pick, shuffle, gcd, fmt, mk, num } = G.H;
const NAMES = 'Aman Bina Chetan Divya Esha Farhan Gauri Harsh Isha Jatin Kavya Lokesh Meena Nitin Omi Priya Ravi Sana Tarun Usha'.split(' ');
const CITIES = ['Pune', 'Surat', 'Indore', 'Nagpur', 'Kochi', 'Patna', 'Jaipur', 'Bhopal'];
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const L = i => A[((i % 26) + 26) % 26];

function permutations(n) {
  const out = [], a = [...Array(n).keys()];
  (function rec(k) {
    if (k === n) return out.push(a.slice());
    for (let i = k; i < n; i++) { [a[k], a[i]] = [a[i], a[k]]; rec(k + 1); [a[k], a[i]] = [a[i], a[k]]; }
  })(0);
  return out;
}
/* Choose clues until only one candidate remains, then drop any clue that is not needed. */
function selectClues(all, pool) {
  let left = all;
  const chosen = [];
  for (const c of shuffle(pool)) {
    const next = left.filter(c.test);
    if (next.length && next.length < left.length) { chosen.push(c); left = next; }
    if (left.length === 1) break;
  }
  if (left.length !== 1) throw new Error('Puzzle is not unique');
  for (let i = chosen.length - 1; i >= 0; i--) {
    const rest = chosen.filter((_, j) => j !== i);
    if (all.filter(s => rest.every(c => c.test(s))).length === 1) chosen.splice(i, 1);
  }
  return shuffle(chosen);
}
const puzzleHtml = (intro, clues) => `<p>${intro}</p><ul>${clues.map(c => `<li>${c.text}</li>`).join('')}</ul>`;
const others = (names, ...not) => shuffle(names.filter(n => !not.includes(n)));
const ORD = ['', 'immediately', 'second', 'third', 'fourth'];

/* ---- linear arrangement: 7 people ---- */
function linear() {
  const n = shuffle(NAMES).slice(0, 7), all = permutations(7); /* a[person] = position */
  const sol = pick(all), pool = [];
  for (let x = 0; x < 7; x++) {
    if (sol[x] === 0 || sol[x] === 6) pool.push({ text: `${n[x]} sits at one of the extreme ends.`, test: s => s[x] === 0 || s[x] === 6 });
    for (let y = 0; y < 7; y++) {
      if (x === y) continue;
      const d = sol[x] - sol[y], g = Math.abs(d) - 1;
      if (d !== 0 && Math.abs(d) <= 3) pool.push({ text: `${n[x]} sits ${ORD[Math.abs(d)]} to the ${d > 0 ? 'right' : 'left'} of ${n[y]}.`, test: s => s[x] - s[y] === d });
      if (g >= 1 && g <= 3 && x < y) pool.push({ text: `Exactly ${g} ${g === 1 ? 'person sits' : 'people sit'} between ${n[x]} and ${n[y]}.`, test: s => Math.abs(s[x] - s[y]) === g + 1 });
      if (g > 0 && x < y) pool.push({ text: `${n[x]} is not an immediate neighbour of ${n[y]}.`, test: s => Math.abs(s[x] - s[y]) > 1 });
      if (d < -1) pool.push({ text: `${n[x]} sits somewhere to the left of ${n[y]}.`, test: s => s[x] < s[y] });
    }
  }
  const data = puzzleHtml(`Seven people, ${n.join(', ')}, sit in a row facing north.`, selectClues(all, pool));
  const row = []; sol.forEach((p, i) => row[p] = n[i]);
  const e = `The only arrangement that fits every clue, from left to right: ${row.join(', ')}.`, T = 'Seating arrangement', X = { data };
  const [i, j] = shuffle([0, 1, 2, 3, 4, 5, 6]);
  const k = int(2, 4), from = int(0, 6 - k), gap = Math.abs(i - j) - 1;
  return [
    mk(T, 'Who sits exactly in the middle of the row?', row[3], others(n, row[3]), e, X),
    mk(T, `Who sits ${ORD[k]} to the right of ${row[from]}?`, row[from + k], others(n, row[from + k], row[from]), e, X),
    mk(T, `How many people sit between ${row[i]} and ${row[j]}?`, gap, shuffle([0, 1, 2, 3, 4, 5].filter(v => v !== gap)), e, X),
    mk(T, 'Which pair sits at the two extreme ends?', `${row[0]} and ${row[6]}`, [`${row[0]} and ${row[5]}`, `${row[1]} and ${row[6]}`, `${row[1]} and ${row[5]}`, `${row[2]} and ${row[4]}`], e, X),
    mk(T, `What is the position of ${row[i]} from the left end?`, i + 1, shuffle([1, 2, 3, 4, 5, 6, 7].filter(v => v !== i + 1)), e, X)
  ];
}

/* ---- circular arrangement: 8 people facing the centre; index increases clockwise = to the left ---- */
function circular() {
  const n = shuffle(NAMES).slice(0, 8);
  const all = permutations(7).map(p => [0, ...p.map(v => v + 1)]);
  const sol = pick(all), pool = [], m = v => ((v % 8) + 8) % 8;
  for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) {
    if (x === y) continue;
    const r = m(sol[y] - sol[x]), l = m(sol[x] - sol[y]); /* x is r places to the right of y */
    if (r >= 1 && r <= 3) pool.push({ text: `${n[x]} sits ${ORD[r]} to the right of ${n[y]}.`, test: s => m(s[y] - s[x]) === r });
    if (l >= 1 && l <= 3) pool.push({ text: `${n[x]} sits ${ORD[l]} to the left of ${n[y]}.`, test: s => m(s[x] - s[y]) === l });
    if (r === 4 && x < y) pool.push({ text: `${n[x]} sits directly opposite ${n[y]}.`, test: s => m(s[x] - s[y]) === 4 });
    if (r !== 1 && r !== 7 && x < y) pool.push({ text: `${n[x]} is not an immediate neighbour of ${n[y]}.`, test: s => { const d = m(s[x] - s[y]); return d !== 1 && d !== 7; } });
  }
  const data = puzzleHtml(`Eight people, ${n.join(', ')}, sit around a circular table facing the centre.`, selectClues(all, pool));
  const at = []; sol.forEach((p, i) => at[p] = n[i]);
  const right = (i, k) => at[m(i - k)];
  const e = `Going clockwise (that is, to each person's left): ${at.join(', ')}, and back to ${at[0]}.`, T = 'Circular arrangement', X = { data };
  const [a, b, c, d] = shuffle([0, 1, 2, 3, 4, 5, 6, 7]);
  const k = pick([2, 3]), between = m(a - b) - 1;
  const pair = i => `${right(i, 1)} and ${at[m(i + 1)]}`;
  return [
    mk(T, `Who sits directly opposite ${at[a]}?`, right(a, 4), others(n, right(a, 4), at[a]), e, X),
    mk(T, `Who sits ${ORD[k]} to the right of ${at[b]}?`, right(b, k), others(n, right(b, k), at[b]), e, X),
    mk(T, `Who sits ${ORD[5 - k]} to the left of ${at[c]}?`, at[m(c + 5 - k)], others(n, at[m(c + 5 - k)], at[c]), e, X),
    mk(T, `Who are the immediate neighbours of ${at[d]}?`, pair(d), [pair(m(d + 1)), pair(m(d + 2)), pair(m(d + 4)), pair(m(d - 1))], e, X),
    mk(T, `How many people sit between ${at[a]} and ${at[b]}, counting to the right from ${at[a]}?`, between, shuffle([0, 1, 2, 3, 4, 5, 6].filter(v => v !== between)), e, X)
  ];
}

/* ---- floor puzzle: 5 floors, 5 people, 5 cities ---- */
function floors() {
  const n = shuffle(NAMES).slice(0, 5), c = shuffle(CITIES).slice(0, 5), P = permutations(5), all = [];
  for (const f of P) for (const h of P) all.push({ f, h }); /* f[person] = floor index, h[person] = city */
  const sol = pick(all), pool = [];
  const refs = [];
  n.forEach((nm, i) => refs.push({ name: nm, at: s => s.f[i], who: i }));
  c.forEach((city, j) => refs.push({ name: `the person from ${city}`, at: s => s.f[s.h.indexOf(j)], who: sol.h.indexOf(j), city: j }));
  const cap = t => t[0].toUpperCase() + t.slice(1);
  for (const x of refs) {
    const fx = x.at(sol);
    if (x.city === undefined) {
      pool.push({ text: `${x.name} lives on an ${(fx + 1) % 2 ? 'odd' : 'even'}-numbered floor.`, test: s => x.at(s) % 2 === fx % 2 });
      c.forEach((city, j) => { if (sol.h[x.who] !== j) pool.push({ text: `${x.name} is not from ${city}.`, test: s => s.h[x.who] !== j }); });
    }
    for (const y of refs) {
      if (x.who === y.who) continue;
      const d = fx - y.at(sol), g = Math.abs(d) - 1;
      if (d === 1) pool.push({ text: `${cap(x.name)} lives immediately above ${y.name}.`, test: s => x.at(s) - y.at(s) === 1 });
      if (d > 1) pool.push({ text: `${cap(x.name)} lives on a floor above ${y.name}.`, test: s => x.at(s) > y.at(s) });
      if (g >= 1 && d > 0) pool.push({ text: `Exactly ${g} floor${g > 1 ? 's are' : ' is'} between ${x.name} and ${y.name}.`, test: s => Math.abs(x.at(s) - y.at(s)) === g + 1 });
    }
  }
  const data = puzzleHtml(`${n.join(', ')} live on five floors of a building (ground floor is 1, top is 5), one person per floor. Each is from a different city: ${c.join(', ')}.`, selectClues(all, pool));
  const who = fl => sol.f.indexOf(fl);
  const e = `The only arrangement that fits, from floor 5 down to floor 1: ${[4, 3, 2, 1, 0].map(fl => `${fl + 1} – ${n[who(fl)]} (${c[sol.h[who(fl)]]})`).join('; ')}.`;
  const T = 'Floor puzzle', X = { data }, [a, b, d, f, g] = shuffle([0, 1, 2, 3, 4]);
  const gap = Math.abs(sol.f[f] - sol.f[g]) - 1;
  return [
    mk(T, `Who lives on floor ${sol.f[a] + 1}?`, n[a], others(n, n[a]), e, X),
    mk(T, `Which city is ${n[b]} from?`, c[sol.h[b]], others(c, c[sol.h[b]]), e, X),
    mk(T, `On which floor does the person from ${c[sol.h[d]]} live?`, sol.f[d] + 1, shuffle([1, 2, 3, 4, 5].filter(v => v !== sol.f[d] + 1)), e, X),
    mk(T, `How many floors are between ${n[f]} and ${n[g]}?`, gap, shuffle([0, 1, 2, 3, 4].filter(v => v !== gap)), e, X),
    mk(T, 'Which combination is correct?', `${n[g]} – floor ${sol.f[g] + 1} – ${c[sol.h[g]]}`, [1, 2, 3].map(k => `${n[g]} – floor ${sol.f[g] + 1} – ${c[(sol.h[g] + k) % 5]}`), e, X)
  ];
}

/* ---- series and coding ---- */
function series(k) {
  const a = int(2, 9), d = int(2, 6), s = [a];
  let e;
  if (k === 0) { let step = int(3, 9), dd = int(2, 6); const inc = int(2, 4); for (let i = 0; i < 6; i++) { s.push(s[i] + step); step += dd; dd += inc; } e = `Take differences twice: the second differences rise by ${inc}.`; }
  else if (k === 1) { for (let i = 1; i <= 6; i++) s.push(s[i - 1] * i + i); e = 'Pattern: ×1+1, ×2+2, ×3+3, ×4+4, ...'; }
  else if (k === 2) { for (let i = 1; i <= 6; i++) s.push(s[i - 1] + (i % 2 ? (i + d) ** 2 : -(i + d))); e = `Alternate steps: add a square, then subtract a number: +${(1 + d) ** 2}, −${2 + d}, +${(3 + d) ** 2}, −${4 + d}, ...`; }
  else { for (let i = 1; i <= 6; i++) s.push(s[i - 1] + (d + i) ** 3 - (d + i)); e = `Differences are n³ − n for n = ${d + 1}, ${d + 2}, ...`; }
  return num('Number series', `Find the next term: ${s.slice(0, 6).join(', ')}, ?`, s[6], e);
}
function coding(k) {
  const words = 'STORAGE HARVEST PROCURE GRANARY DEPOSIT CONSIGN FREIGHT PACKING LOADING SILAGES MARKETS QUINTAL'.split(' ');
  const [w1, w2] = shuffle(words), s = int(1, 4);
  const rules = [
    [w => [...w].map((ch, i) => L(A.indexOf(ch) + (i % 2 ? -(s + 1) : s))).join(''), `Odd positions move ${s} forward; even positions move ${s + 1} back.`],
    [w => [...w].reverse().map(ch => L(25 - A.indexOf(ch))).join(''), 'Reverse the word, then replace each letter with its opposite (A↔Z, B↔Y).'],
    [w => [...w].map((ch, i) => L(A.indexOf(ch) + i + s)).join(''), `The shift increases along the word: +${s}, +${s + 1}, +${s + 2}, ...`]
  ];
  const [f, why] = rules[k], right = f(w2);
  const tweak = (i, by) => right.slice(0, i) + L(A.indexOf(right[i]) + by) + right.slice(i + 1);
  return mk('Coding-decoding', `In a certain code, ${w1} is written as ${f(w1)}. How is ${w2} written in that code?`, right, [tweak(int(0, 2), 1), tweak(int(3, 4), -1), tweak(int(5, 6), 2), tweak(1, -2)], why);
}

/* ---- syllogism with three statements: every Venn model of four sets is checked ---- */
const SET = [0, 1, 2, 3].map(t => { let m = 0; for (let r = 0; r < 16; r++) if (r >> t & 1) m |= 1 << r; return m; });
const MODELS = [];
for (let m = 1; m < 65536; m++) if (SET.every(s => m & s)) MODELS.push(m);
const holds = ([type, x, y]) => {
  const both = SET[x] & SET[y], only = SET[x] & ~SET[y];
  return type === 'All' ? m => !(m & only) : type === 'No' ? m => !(m & both) : type === 'Some' ? m => !!(m & both) : m => !!(m & only);
};
const OPT = ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'];
const fixed = (topic, q, a, e) => ({ topic, q, o: OPT.slice(), a, e });
function syllogism(want) {
  const nouns = shuffle(['bags', 'boxes', 'crates', 'sacks', 'drums', 'bins', 'racks', 'silos', 'trucks', 'pallets', 'cartons', 'sheds']).slice(0, 4);
  const txt = ([t, x, y]) => t === 'Some not' ? `Some ${nouns[x]} are not ${nouns[y]}.` : `${t} ${nouns[x]} are ${nouns[y]}.`;
  for (let tries = 0; tries < 4000; tries++) {
    const prem = [[0, 1], [1, 2], [2, 3]].map(p => [pick(['All', 'Some', 'No', 'All']), ...shuffle(p)]);
    const tests = prem.map(holds), ms = MODELS.filter(m => tests.every(t => t(m)));
    if (!ms.length) continue;
    const con = () => [pick(['All', 'Some', 'No', 'Some not']), ...shuffle(pick([[0, 2], [0, 3], [1, 3]]))];
    const c = [con(), con()];
    if (txt(c[0]) === txt(c[1])) continue;
    const f = c.map(x => ms.every(holds(x)));
    if (!f[0] && !f[1] && ms.every(m => holds(c[0])(m) !== holds(c[1])(m))) continue; /* would need "either-or" */
    const ans = f[0] && f[1] ? 2 : f[0] ? 0 : f[1] ? 1 : 3;
    if (ans !== want) continue;
    return fixed('Syllogism', `Statements: ${prem.map(txt).join(' ')}\nConclusions: I. ${txt(c[0])}  II. ${txt(c[1])}`, ans,
      `Checked against every possible Venn diagram: I ${f[0] ? 'is always true' : 'can be false'}; II ${f[1] ? 'is always true' : 'can be false'}.`);
  }
  return syllogism((want + 1) % 4);
}

/* ---- inequality with two linked statements ---- */
const cmp = (x, op, y) => op === '>' ? x > y : op === '≥' ? x >= y : op === '=' ? x === y : op === '≤' ? x <= y : x < y;
const SPACE6 = [];
for (let i = 0; i < 46656; i++) { let v = i; const s = []; for (let j = 0; j < 6; j++) { s.push(v % 6); v = Math.floor(v / 6); } SPACE6.push(s); }
function inequality(want) {
  const v = shuffle('ABCDEFGHJKLM'.split('')).slice(0, 6);
  for (let tries = 0; tries < 500; tries++) {
    const way = pick([['>', '≥', '='], ['<', '≤', '=']]);
    const op = () => rnd01() < 0.8 ? pick(way) : pick(['>', '≥', '=', '≤', '<']);
    const first = [0, 1, 2].map(op), second = [0, 1].map(op), join = int(1, 2);
    const edges = [[0, first[0], 1], [1, first[1], 2], [2, first[2], 3], [join, second[0], 4], [4, second[1], 5]];
    const ms = SPACE6.filter(s => edges.every(([x, o, y]) => cmp(s[x], o, s[y])));
    if (!ms.length) continue;
    const con = () => { const [x, y] = shuffle([0, 1, 2, 3, 4, 5]); return [x, pick(['>', '≥', '=', '≤', '<']), y]; };
    const c = [con(), con()];
    const t = ([x, o, y]) => `${v[x]} ${o} ${v[y]}`;
    if (t(c[0]) === t(c[1])) continue;
    const f = c.map(([x, o, y]) => ms.every(s => cmp(s[x], o, s[y])));
    if (!f[0] && !f[1] && ms.every(s => c.some(([x, o, y]) => cmp(s[x], o, s[y])))) continue;
    const ans = f[0] && f[1] ? 2 : f[0] ? 0 : f[1] ? 1 : 3;
    if (ans !== want) continue;
    const s1 = `${v[0]} ${first[0]} ${v[1]} ${first[1]} ${v[2]} ${first[2]} ${v[3]}`, s2 = `${v[join]} ${second[0]} ${v[4]} ${second[1]} ${v[5]}`;
    return fixed('Inequality', `Statements: ${s1};  ${s2}\nConclusions: I. ${t(c[0])}  II. ${t(c[1])}`, ans,
      `Combine the statements through ${v[join]}. I ${f[0] ? 'is definitely true' : 'is not definitely true'}; II ${f[1] ? 'is definitely true' : 'is not definitely true'}.`);
  }
  return inequality((want + 1) % 4);
}
const rnd01 = () => int(0, 999) / 1000;

/* ---- coded blood relations ---- */
function codedBlood(k) {
  const [p, q, r, s] = shuffle('PQRSTKMN'.split(''));
  const key = 'A + B means A is the father of B; A − B means A is the mother of B; A × B means A is the brother of B; A ÷ B means A is the sister of B.';
  const list = [
    [`${p} + ${q} ÷ ${r} − ${s}`, p, s, 'Grandfather of', ['Father of', 'Maternal uncle of', 'Brother of', 'Grandson of'], `${p} is father of ${q}; ${q} is sister of ${r}; so ${p} is ${r}'s father; ${r} is mother of ${s}.`, true],
    [`${p} × ${q} − ${r} ÷ ${s}`, p, s, 'Maternal uncle of', ['Father of', 'Paternal uncle of', 'Brother of', 'Grandfather of'], `${p} is brother of ${q}, who is mother of ${r}; ${r} is sister of ${s}, so ${q} is also ${s}'s mother.`],
    [`${p} − ${q} + ${r} ÷ ${s}`, p, s, 'Grandmother of', ['Mother of', 'Aunt of', 'Grandfather of', 'Sister of'], `${p} is mother of ${q}; ${q} is father of ${r} and therefore of ${r}'s sibling ${s}.`],
    [`${p} ÷ ${q} + ${r} × ${s}`, p, s, 'Paternal aunt of', ['Mother of', 'Maternal aunt of', 'Sister of', 'Grandmother of'], `${p} is sister of ${q}, who is father of ${r} and of ${r}'s sibling ${s}.`]
  ];
  const [expr, x, y, ans, wrong, why] = list[k % 4];
  return mk('Coded blood relations', `${key}\nIn the expression ${expr}, how is ${x} related to ${y}?`, ans, wrong, why);
}
function direction(k) {
  const who = pick(NAMES), [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]]);
  const x = int(2, 9), y = int(2, 9);
  /* net result: a km east and b km north, hidden inside five legs with turns */
  const q = `${who} starts facing north, walks ${b + x} km, turns right and walks ${a + y} km, turns right and walks ${x + 2} km, turns right and walks ${y} km, then turns right and walks 2 km. `;
  if (k % 2) return mk('Direction sense', q + 'In which direction is the person from the starting point?', 'North-east', ['North-west', 'South-east', 'South-west'], `Net movement: ${a} km east and ${b} km north.`);
  return num('Direction sense', q + 'How far is the person from the starting point?', c, `North: ${b + x} − ${x + 2} + 2 = ${b}. East: ${a + y} − ${y} = ${a}. Distance = √(${a}² + ${b}²) = ${c}.`, '', ' km');
}

/* ---- data sufficiency: each statement is brute-forced over all two-digit numbers ---- */
const DS = ['Statement I alone is sufficient, but II alone is not', 'Statement II alone is sufficient, but I alone is not', 'Each statement alone is sufficient', 'Both statements together are needed'];
function sufficiency(want) {
  const domain = Array.from({ length: 90 }, (_, i) => i + 10);
  const isSquare = v => Number.isInteger(Math.sqrt(v));
  for (let tries = 0; tries < 20000; tries++) {
    const x = pick(domain), lo = x - int(1, 12), hi = x + int(1, 12), dv = pick([6, 7, 8, 9, 11, 12, 13, 14]);
    const digits = v => Math.floor(v / 10) + v % 10;
    const make = () => pick([
      [`n lies between ${lo} and ${hi} and is divisible by ${dv}.`, v => v > lo && v < hi && v % dv === 0],
      [`The digits of n add up to ${digits(x)} and n is ${x % 2 ? 'odd' : 'even'}.`, v => digits(v) === digits(x) && v % 2 === x % 2],
      [`n is a multiple of ${dv} greater than ${lo}.`, v => v % dv === 0 && v > lo],
      [`n is a perfect square between ${lo} and ${hi}.`, v => isSquare(v) && v > lo && v < hi],
      [`n leaves remainder ${x % dv} when divided by ${dv} and is less than ${hi}.`, v => v % dv === x % dv && v < hi],
      [`The tens digit of n is ${Math.floor(x / 10)}.`, v => Math.floor(v / 10) === Math.floor(x / 10)]
    ]);
    const one = make(), two = make();
    if (one[0] === two[0] || !one[1](x) || !two[1](x)) continue;
    const c1 = domain.filter(one[1]), c2 = domain.filter(two[1]), both = c1.filter(two[1]);
    const s1 = c1.length === 1, s2 = c2.length === 1;
    const ans = s1 && s2 ? 2 : s1 ? 0 : s2 ? 1 : both.length === 1 ? 3 : -1;
    if (ans !== want) continue;
    return { topic: 'Data sufficiency', q: `n is a two-digit number. What is the value of n?\nI. ${one[0]}\nII. ${two[0]}`, o: DS.slice(), a: ans,
      e: `I allows ${c1.length} value(s), II allows ${c2.length} value(s), and together they allow ${both.length}. n = ${x}.` };
  }
  return sufficiency((want + 1) % 4);
}

function reasoning(t) {
  return [
    ...linear(), ...circular(), ...floors(),
    series(0), series(1), series(2), series(3),
    coding(0), coding(1), coding(2),
    ...[0, 1, 2, 3].map(k => syllogism((k + t) % 4)),
    ...[0, 1, 2].map(k => inequality((k + t) % 4)),
    codedBlood(t), codedBlood(t + 1),
    direction(0), direction(1),
    sufficiency(t % 4), sufficiency((t + 3) % 4)
  ];
}

/* ---------- Quantitative ---------- */
const QUAD_OPT = ['x > y', 'x < y', 'x = y', 'The relationship cannot be established'];
function quadratic(want) {
  for (let tries = 0; tries < 2000; tries++) {
    const root = () => int(-9, 12);
    let r = [root(), root()], s = [root(), root()];
    if (want === 2) { r = [r[0], r[0]]; s = [r[0], r[0]]; }
    const gt = Math.min(...r) > Math.max(...s), lt = Math.max(...r) < Math.min(...s);
    const eq = [...r, ...s].every(v => v === r[0]);
    const mixed = r.some(a => s.some(b => a > b)) && r.some(a => s.some(b => a < b));
    const ans = gt ? 0 : lt ? 1 : eq ? 2 : mixed ? 3 : -1;
    if (ans !== want) continue;
    const eqn = (v, [a, b]) => {
      const sum = -(a + b), prod = a * b;
      const term = (c, t) => c === 0 ? '' : ` ${c < 0 ? '−' : '+'} ${Math.abs(c) === 1 && t ? '' : Math.abs(c)}${t}`;
      return `${v}²${term(sum, v)}${term(prod, '')} = 0`;
    };
    return { topic: 'Quadratic comparison', q: `Solve and compare.\nI. ${eqn('x', r)}\nII. ${eqn('y', s)}`, o: QUAD_OPT.slice(), a: ans,
      e: `x = ${r[0]}, ${r[1]} and y = ${s[0]}, ${s[1]}. Shortcut: reverse the signs of the two factors of the constant term that add up to the middle coefficient.` };
  }
  throw new Error('quadratic');
}
function wrongTerm(k) {
  const a = int(3, 12), d = int(3, 9), s = [a];
  for (let i = 1; i < 7; i++) s.push(k ? s[i - 1] * 2 + d : s[i - 1] + (d + i) * (d + i));
  const at = int(2, 5), shown = s.slice();
  shown[at] += pick([-3, -2, 2, 3]);
  return mk('Wrong number series', `One term is wrong. Find it: ${shown.join(', ')}`, shown[at], shuffle(shown.filter((_, i) => i !== at && i > 0)), `The rule is ${k ? `previous × 2 + ${d}` : `add squares ${(d + 1)}², ${(d + 2)}², ...`}; ${shown[at]} should be ${s[at]}.`);
}
const Q = [
  () => { const base = int(20, 90) * 100, up = pick([10, 20, 25]), down = pick([10, 20]), end = base * (1 + up / 100) * (1 - down / 100); return num('Percentage', `A depot's stock rose by ${up}% in April and then fell by ${down}% in May to ${fmt(end)} quintals. What was the stock before April?`, base, `Work backwards: ${fmt(end)} / (${1 + up / 100} × ${1 - down / 100}).`, '', ' quintals'); },
  () => { const tot = int(10, 60) * 200, pass = pick([60, 70, 80]), women = pick([25, 30, 40]); return num('Percentage', `Of ${tot} candidates, ${women}% are women. ${pass}% of all candidates qualify, including half of the women. How many men qualify?`, tot * pass / 100 - tot * women / 200, `Qualified = ${tot * pass / 100}; women qualified = ${tot * women / 200}; subtract.`); },
  () => { const c = int(2, 12) * 400, p = pick([20, 25, 30]), d = pick([4, 10, 20]); const mp = c * (100 + p) / (100 - d); return num('Profit and loss', `After allowing a ${d}% discount on the marked price, a trader still gains ${p}%. If the cost price is Rs ${c}, find the marked price.`, Math.round(mp * 100) / 100, `MP = CP × (100 + profit)/(100 − discount).`, 'Rs '); },
  () => { const c = int(5, 40) * 100, a = pick([10, 20]), b = pick([15, 25]); return num('Profit and loss', `A trader sells half of a consignment costing Rs ${2 * c} at ${b}% profit and the other half at ${a}% loss. Find the net profit.`, c * (b - a) / 100, `Equal cost halves: net = ${c} × (${b} − ${a})%.`, 'Rs '); },
  () => { const p = int(2, 12) * 2000, r = pick([10, 20]), diff = p * (r / 100) ** 2; return num('Compound interest', `The difference between compound and simple interest on a sum for 2 years at ${r}% per annum is Rs ${fmt(diff)}. Find the sum.`, p, `Difference = P(r/100)².`, 'Rs '); },
  () => { const p = int(2, 10) * 1000, r = pick([10, 20]); return num('Compound interest', `Find the compound interest on Rs ${p} for 3 years at ${r}% per annum, compounded annually.`, p * ((1 + r / 100) ** 3 - 1), `3-year effective rate = ${r === 10 ? '33.1' : '72.8'}%.`, 'Rs '); },
  () => { const p = int(3, 15) * 1000, r1 = pick([6, 8]), r2 = pick([10, 12]), x = int(1, Math.floor(p / 500) - 1) * 500, i = (x * r1 + (p - x) * r2) / 100; return num('Simple interest', `Rs ${p} is lent in two parts at ${r1}% and ${r2}% simple interest. The total interest for one year is Rs ${i}. Find the part lent at ${r1}%.`, x, `Alligation: average rate ${fmt(i / p * 100)}% splits the sum inversely to the rate differences.`, 'Rs '); },
  () => { const [a, b] = pick([[2, 3], [3, 4], [3, 5], [4, 5], [4, 7], [5, 7]]), k = int(4, 15), add = int(2, 9) * a, w = a * k + add, r = b * k, h = gcd(w, r); return num('Ratio', `The ratio of wheat to rice bags in a godown is ${a}:${b}. After ${add} bags of wheat are added it becomes ${w / h}:${r / h}. How many rice bags are there?`, r, `Wheat = ${a}x and rice = ${b}x, so (${a}x + ${add}) / ${b}x = ${w / h}/${r / h}, giving x = ${k}.`); },
  () => { const n = int(20, 40), avg = int(40, 60), old = int(25, 45), neu = old + n * int(1, 3); return num('Average', `The average weight of ${n} bags is ${avg} kg. One bag of ${old} kg was recorded in place of its correct weight, and the true average is ${(neu - old) / n} kg higher. Find the correct weight of that bag.`, neu, `Correct = wrong + rise × count.`, '', ' kg'); },
  () => { const [m, w] = pick([[10, 30], [15, 25], [30, 10], [25, 15], [15, 45], [45, 15], [35, 15], [15, 35]]), am = int(12, 20) * 100, aw = am - 400; return num('Average and alligation', `The average salary of all workers is Rs ${(m * am + w * aw) / (m + w)}. Men average Rs ${am} and women Rs ${aw}. If there are ${m} men, how many women are there?`, w, `Alligation: men : women = (average − women's) : (men's − average).`); },
  () => { const s = int(8, 18), f = s * 3, y = f - 2 * s; return num('Ages', `A father is three times as old as his daughter. In ${y} years he will be twice her age. What will be the sum of their ages after 5 years?`, f + s + 10, `3x + ${y} = 2(x + ${y}) gives x = ${s}.`, '', ' years'); },
  () => { const [a, b, c] = pick([[10, 15, 30], [12, 15, 20], [20, 30, 60], [8, 12, 24], [15, 20, 60]]); const lcm = (x, y) => x * y / gcd(x, y), W = lcm(lcm(a, b), c), r = W / a + W / b + W / c, first = 2 * (W / a + W / b + W / c); return num('Time and work', `A, B and C can do a job alone in ${a}, ${b} and ${c} days. All work together for 2 days, then A leaves. How many more days do B and C need? (up to two decimals)`, Math.round((W - first) / (W / b + W / c) * 100) / 100, `Take total work = ${W} units; combined rate = ${r}/day.`, '', ' days'); },
  () => { const k = int(2, 6), men = 3 * k, women = 4 * k, d = int(6, 12) * 2; return num('Work and manpower', `${men} men or ${women} women can finish a task in ${d * 7} days. How many days will ${men} men and ${women} women together take?`, d * 7 / 2, `${men} men = ${women} women, so the workforce doubles.`, '', ' days'); },
  () => { const [a, b, t] = pick([[20, 30, 4], [12, 24, 4], [15, 30, 5], [30, 45, 9], [10, 40, 4]]); return num('Pipes and cisterns', `Pipes P and Q fill a tank in ${a} and ${b} minutes. Both are opened, and after ${t} minutes P is closed. How many more minutes will Q take to fill the tank?`, Math.round((1 - t / a - t / b) * b * 100) / 100, `Filled in ${t} min = ${t}/${a} + ${t}/${b}; Q fills the rest.`, '', ' min'); },
  () => { const s = int(8, 14) * 5, late = pick([15, 20, 30]), d = s * (s - 10) * late / 60 / 10; return num('Speed and distance', `A truck at ${s} km/h reaches on time. At ${s - 10} km/h it is ${late} minutes late. Find the distance.`, Math.round(d * 100) / 100, `Distance = S1 × S2 / (S1 − S2) × time difference.`, '', ' km'); },
  () => { const rel = pick([90, 108, 126, 144]), t = pick([8, 10, 12]), total = rel * 5 / 18 * t, l1 = Math.round(total * pick([0.4, 0.5, 0.6])), v = pick([36, 40, 45, 48, 54, 60]); return num('Trains', `Two trains ${l1} m and ${total - l1} m long run in opposite directions and cross each other in ${t} seconds. One runs at ${v} km/h. Find the speed of the other.`, rel - v, `Relative speed = ${total}/${t} m/s = ${rel} km/h; subtract ${v}.`, '', ' km/h'); },
  () => { const b = int(10, 18), s = int(2, 6), t = int(2, 5), d = (b * b - s * s) * t; return num('Boats and streams', `A boat's speed in still water is ${b} km/h and the stream flows at ${s} km/h. A trip to a point and back takes ${2 * b * t} hours. How far is the point?`, d, `d/(b+s) + d/(b−s) = total, so d = total × (b² − s²)/2b.`, '', ' km'); },
  () => { const v = int(4, 12) * 10, out = v / 10, left = v * 0.81; return num('Mixture', `A drum holds ${v} litres of pure liquid. ${out} litres are removed and replaced by water, and this is done twice. How much pure liquid remains?`, left, `Remaining = V(1 − x/V)² = ${v} × 0.81.`, '', ' litres'); },
  () => { const x = int(20, 40), y = x + int(10, 20), m = x + int(3, 9), g = gcd(y - m, m - x); return mk('Mixture and alligation', `In what ratio must pulses at Rs ${x}/kg be mixed with pulses at Rs ${y}/kg to get a mixture worth Rs ${m}/kg?`, `${(y - m) / g}:${(m - x) / g}`, [`${(m - x) / g}:${(y - m) / g}`, `${(y - m) / g + 1}:${(m - x) / g}`, `${(y - m) / g}:${(m - x) / g + 1}`, `${(y - m) / g + 2}:${(m - x) / g + 1}`], `Alligation: (${y} − ${m}) : (${m} − ${x}).`); },
  () => { const a = int(3, 9) * 1000, b = int(3, 9) * 1000, m = pick([4, 6, 8]), ua = a * 12, ub = b * (12 - m), g = gcd(ua, ub), unit = (ua + ub) / g; return num('Partnership', `A starts a business with Rs ${a}. B joins after ${m} months with Rs ${b}. The year's profit is Rs ${unit * 500}. Find B's share.`, ub / g * 500, `Ratio of capital × months = ${ua / g}:${ub / g}.`, 'Rs '); },
  () => { const r = pick([7, 14, 21]), h = int(5, 15); return num('Mensuration', `A cylindrical silo has radius ${r} m and height ${h} m. Find its curved surface area. (π = 22/7)`, 2 * 22 * r * h / 7, `CSA = 2πrh.`, '', ' sq m'); },
  () => { const l = int(20, 40), b = int(10, 19), w = int(1, 3); return num('Mensuration', `A path ${w} m wide runs all around the outside of a ${l} m × ${b} m godown. Find the area of the path.`, (l + 2 * w) * (b + 2 * w) - l * b, `Outer area − inner area.`, '', ' sq m'); },
  () => { const r = int(3, 6), g = int(3, 6), n = r + g, fav = r * g, tot = n * (n - 1) / 2, h = gcd(fav, tot), f = (a, b) => { const k = gcd(a, b); return a / k + '/' + b / k; }; return mk('Probability', `A box has ${r} red and ${g} green tags. Two are drawn together. What is the probability of getting one of each colour?`, `${fav / h}/${tot / h}`, [f(r * (r - 1) / 2, tot), f(g * (g - 1) / 2, tot), f(r * g, n * n), f(tot - fav, tot), f(fav, tot + n), f(r, n)], `${r} × ${g} / ${n}C2.`); },
  () => { const v = int(2, 3), c = int(4, 6); const fact = x => x < 2 ? 1 : x * fact(x - 1); const word = c + v; return num('Permutation and combination', `${c} different consonants and ${v} different vowels are arranged in a row so that all vowels stay together. How many arrangements are possible?`, fact(word - v + 1) * fact(v), `Treat the vowels as one unit: ${word - v + 1}! × ${v}!.`); }
];
function arithmetic(t) {
  const out = [0, 1, 2, 3, (t % 4), ((t + 1) % 4)].map(quadratic);
  out.push(wrongTerm(0), wrongTerm(1));
  for (let i = 0; i < 22; i++) out.push(Q[(i + t * 5) % Q.length]());
  return out;
}

/* ---------- Data Interpretation: two linked series, multi-step questions ---------- */
function diSet(k) {
  const [title, unit, labels, cap] = [
    ['Stock received and percentage dispatched', 'warehouse', ['W1', 'W2', 'W3', 'W4', 'W5'], 'Received (t)'],
    ['Foodgrain procured and percentage sent to the PDS', 'year', ['2021', '2022', '2023', '2024', '2025'], 'Procured (t)'],
    ['Bags handled and percentage found damp', 'month', ['Jan', 'Feb', 'Mar', 'Apr', 'May'], 'Bags'],
    ['Depot budget and percentage actually spent', 'depot', ['P', 'Q', 'R', 'S', 'T'], 'Budget (Rs lakh)']
  ][k];
  const x = shuffle([4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16]).slice(0, 5).map(v => v * 100);
  const p = shuffle([10, 15, 20, 25, 30, 35, 40, 45, 60, 75]).slice(0, 5);
  const used = x.map((v, i) => v * p[i] / 100), rest = x.map((v, i) => v - used[i]);
  const word = ['dispatched', 'sent to the PDS', 'damp', 'spent'][k], not = ['not dispatched', 'not sent to the PDS', 'dry', 'unspent'][k];
  const data = `<b>${title}</b><table><tr><th>${unit}</th>${labels.map(l => `<th>${l}</th>`).join('')}</tr><tr><th>${cap}</th>${x.map(v => `<td>${v}</td>`).join('')}</tr><tr><th>% ${word}</th>${p.map(v => `<td>${v}%</td>`).join('')}</tr></table>`;
  const X = { data }, T = 'Data interpretation', [a, b, c, d] = shuffle([0, 1, 2, 3, 4]), g = gcd(used[a], rest[b]);
  const sumUsed = used.reduce((m, v) => m + v, 0), sumX = x.reduce((m, v) => m + v, 0);
  const ratio = (m, n) => m + ':' + n;
  const r2 = v => Math.round(v * 100) / 100;
  return [
    num(T, `What is the total quantity or amount ${word} for ${labels[a]} and ${labels[b]} together?`, used[a] + used[b], `${used[a]} + ${used[b]}.`, '', '', X),
    mk(T, `What is the ratio of the amount ${word} for ${labels[a]} to the amount ${not} for ${labels[b]}?`, ratio(used[a] / g, rest[b] / g), [ratio(rest[b] / g, used[a] / g), ratio(used[a] / g + 1, rest[b] / g), ratio(used[a] / g, rest[b] / g + 2), ratio(used[a] / g + 2, rest[b] / g + 1)], `${used[a]} : ${rest[b]}.`, X),
    num(T, `Overall, what percent of the total was ${word}? (two decimals)`, r2(sumUsed / sumX * 100), `${sumUsed} / ${sumX} × 100. Do not average the percentages.`, '', '%', X),
    num(T, `The amount ${not} for ${labels[c]} is what percent of the total for ${labels[d]}? (two decimals)`, r2(rest[c] / x[d] * 100), `${rest[c]} / ${x[d]} × 100.`, '', '%', X),
    num(T, `What is the average amount ${not} per ${unit}?`, (sumX - sumUsed) / 5, `(${sumX} − ${sumUsed}) / 5.`, '', '', X)
  ];
}
G.HARD = { reasoning, arithmetic, di: () => [0, 1, 2, 3].flatMap(diSet) };
})(globalThis);
