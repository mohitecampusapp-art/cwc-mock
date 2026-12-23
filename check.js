// Run with: node check.js   (validates all 10 tests)
['bank-gk', 'bank-computer', 'bank-english', 'bank-extra', 'generators', 'hard', 'descriptive', 'comprehension'].forEach(f => require('./js/' + f + '.js'));
let problems = 0;
const bad = m => { problems++; if (problems < 40) console.log('PROBLEM:', m); };
const seen = {};
for (let t = 0; t < TEST_COUNT; t++) {
  const test = buildTest(t);
  const counts = test.sections.map(s => s.questions.length);
  if (counts.join() !== '50,50,50,50,2') bad(`test ${t + 1} counts ${counts}`);
  test.sections.filter(s => !s.descriptive).forEach(s => s.questions.forEach((q, i) => {
    const where = `T${t + 1} ${q.topic} #${i + 1}: ${q.q}`;
    if (q.o.length !== 4 || new Set(q.o).size !== 4) bad('options ' + where + ' ' + q.o);
    if (!(q.a >= 0 && q.a < 4) || !q.e) bad('answer/explanation ' + where);
    if (q.o.some(x => x === 'undefined' || x === 'NaN' || !x) || /undefined|NaN/.test(q.q + q.e)) bad('bad text ' + where);
    const id = q.q + (q.data || '') + q.o.slice().sort().join();
    (seen[id] = seen[id] || []).push(t + 1);
  }));
}
const repeats = Object.entries(seen).filter(([, v]) => v.length > 1);
console.log('Bank sizes:', bankSizes(), '(needed: warehousing 80, agriculture 120, economy 120, static 150, current 30, computer 150)');
const E = ENG, n = s => s.trim().split('\n').length;
console.log('English:', { synonyms: E.synonyms.length, antonyms: E.antonyms.length, idioms: E.idioms.length, oneWord: E.oneWord.length, spelling: n(E.spelling), blanks: n(E.blanks), errors: n(E.errors) }, '(needed 70,60,80,80,40,60,60)');
console.log('Repeated objective questions:', repeats.length);
repeats.slice(0, 8).forEach(([k, v]) => console.log('  tests', v.join(','), k.slice(0, 80)));
console.log('Problems:', problems);
