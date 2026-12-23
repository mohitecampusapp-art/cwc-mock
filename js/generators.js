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
  ans = Math.round(ans * 100) / 100;
  const step = Number.isInteger(ans) ? Math.max(1, Math.round(Math.abs(ans) * 0.05)) : 0.5;
  const c = shuffle([1, -1, 2, -2, 3, -3, 4]).map(k => ans + k * step).filter(v => v > 0 || ans <= 0);
  const f = v => pre + fmt(v) + suf;
  return mk(topic, q, f(ans), c.map(f), e, extra);
}

G.H = { int, pick, shuffle, gcd, fmt, mk, num };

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
  const reason = G.HARD.reasoning(t);
  seed(2000 + t * 89);
  const comp = compPicked.map(x => x.build());
  seed(3000 + t * 83);
  const di = G.HARD.di(), ar = G.HARD.arithmetic(t);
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
      { name: 'Descriptive English', minutes: 30, descriptive: true, questions: G.ENG.descriptive[t].slice(0, 2) }
    ]
  };
}
G.buildTest = buildTest;
G.TEST_COUNT = 10;
G.bankSizes = () => Object.fromEntries(Object.entries(G.GK).map(([k, v]) => [k, expand(k, v).length]).concat([['computer', expand('c', G.COMP).length]]));
})(globalThis);
