'use strict';
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('cwc2_' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('cwc2_' + k, JSON.stringify(v)); } catch { /* private mode */ } },
  del(k) { try { localStorage.removeItem('cwc2_' + k); } catch { /* ignore */ } }
};
let test, state, timer = null, filter = 'all', openHint = null; /* hint is closed by default */
const LETTERS = 'ABCD';

/* flat list of the sections in this attempt */
const secs = () => state.section === null ? test.sections : [test.sections[state.section]];
const key = (s, q) => test.sections.indexOf(secs()[s]) + '-' + q;
const save = () => store.set('attempt', state);
const hintOn = () => store.get('hint', true);

function home() {
  stopTimer();
  const best = store.get('best', {}), pending = store.get('attempt', null);
  let cards = '';
  for (let i = 1; i <= TEST_COUNT; i++) {
    cards += `<div class="card"><h3>Mock Test ${i}</h3>
      <p>202 questions · 230 marks · 180 min</p>
      <p class="muted">${best[i] === undefined ? 'Not attempted' : 'Best objective score: ' + best[i] + ' / 200'}</p>
      <button class="primary" data-start="${i}">Start full test</button>
      <select data-section="${i}"><option value="">Practise one section…</option>
        <option value="0">Reasoning &amp; Computer</option><option value="1">DI &amp; Quant</option>
        <option value="2">General Awareness</option><option value="3">English</option><option value="4">Descriptive</option></select></div>`;
  }
  app.innerHTML = `<header><h1>CWC Junior Executive (General)</h1><p>10 practice mock tests. These are original practice questions, not past papers.</p></header>
    <main>${pending && !pending.done ? `<div class="notice">You have an unfinished attempt of Mock Test ${pending.id}. <button class="primary" id="resume">Resume</button> <button id="discard">Discard</button></div>` : ''}
    <div class="notice">Marking: +1 correct, −0.25 wrong, 0 unattempted. Answers and explanations appear only after you submit. Current affairs reflect December 2026 or earlier; check them again before your exam.</div>
    <div class="panel"><h2>Descriptive English Lab</h2><p>Writing guide, essays, comprehension and letters with model answers, type-along typing practice, timer and draft checker.</p><button class="primary" id="lab">Open the lab</button></div>
    <div class="grid">${cards}</div></main>`;
  document.getElementById('lab').onclick = DESC.lab;
  app.querySelectorAll('[data-start]').forEach(b => b.onclick = () => start(+b.dataset.start, null));
  app.querySelectorAll('[data-section]').forEach(s => s.onchange = () => s.value !== '' && start(+s.dataset.section, +s.value));
  if (pending && !pending.done) {
    document.getElementById('resume').onclick = () => { state = pending; test = buildTest(state.id - 1); exam(); scrollTo(0, 0); };
    document.getElementById('discard').onclick = () => { store.del('attempt'); home(); };
  }
}

function start(id, section) {
  const old = store.get('attempt', null);
  if (old && !old.done && !confirm('This will discard your unfinished attempt. Continue?')) return home();
  openHint = null;
  test = buildTest(id - 1);
  const minutes = section === null ? 180 : test.sections[section].minutes;
  state = { id, section, answers: {}, review: {}, text: {}, self: {}, sec: 0, q: 0, end: Date.now() + minutes * 60000, done: false };
  save(); exam(); scrollTo(0, 0);
}

function stopTimer() { clearInterval(timer); timer = null; }
function tick() {
  const left = Math.max(0, Math.round((state.end - Date.now()) / 1000)), el = document.getElementById('clock');
  if (el) {
    el.textContent = [left / 3600, left % 3600 / 60, left % 60].map(n => String(Math.floor(n)).padStart(2, '0')).join(':');
    el.classList.toggle('low', left < 300);
  }
  if (!left && !state.done) { alert('Time is up. Your test is being submitted.'); submit(); }
}

function exam() {
  stopTimer();
  const S = secs(), sec = S[state.sec], q = sec.questions[state.q], k = key(state.sec, state.q);
  let body;
  if (sec.descriptive) {
    body = `<p class="qtext"><b>${q.type}</b> (${q.marks} marks, about ${q.words} words)<br>${esc(q.prompt)}</p>
      <div class="actions"><button id="hint">${hintOn() ? 'Hide model answer (write on my own)' : 'Show model answer in the box'}</button></div>
      ${hintOn() ? `<p class="muted">The grey text is the model answer. Click in the box and type over it. Press Enter at ↵.</p>
      <div class="typebox"><div id="ghost" aria-hidden="true"></div><textarea id="ans" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="Your answer">${esc(state.text[k] || '')}</textarea><span id="wc"></span></div>`
      : `<div class="writebox"><textarea id="ans" rows="14" placeholder="Type your answer here">${esc(state.text[k] || '')}</textarea><span id="wc" title="words written / word limit"></span></div>`}`;
  } else {
    const open = openHint === state.id + ':' + k;
    body = `${q.data ? `<div class="data">${q.data}</div>` : ''}<p class="qtext">${esc(q.q)}</p>
      <button class="eye" id="eye" aria-expanded="${open}">👁 ${open ? 'Hide hint' : 'Show hint'}</button>${open ? `<div class="hint">${hintHtml(q)}</div>` : ''}` +
      q.o.map((o, i) => `<label class="opt${state.answers[k] === i ? ' sel' : ''}"><input type="radio" name="o" value="${i}" ${state.answers[k] === i ? 'checked' : ''}> <b>${LETTERS[i]}.</b> ${esc(o)}</label>`).join('');
  }
  const palette = sec.questions.map((_, i) => {
    const x = key(state.sec, i), answered = sec.descriptive ? (state.text[x] || '').trim() : state.answers[x] !== undefined;
    return `<button class="pal${answered ? ' ans' : ''}${state.review[x] ? ' rev' : ''}${i === state.q ? ' cur' : ''}" data-q="${i}">${i + 1}</button>`;
  }).join('');
  app.innerHTML = `<div class="bar"><b>Mock Test ${state.id}</b><span id="clock"></span><button class="danger" id="submit">Submit test</button></div>
    <nav class="tabs">${S.map((s, i) => `<button class="${i === state.sec ? 'on' : ''}" data-s="${i}">${esc(s.name)}</button>`).join('')}</nav>
    <div class="exam"><section class="panel"><div class="muted">Question ${state.q + 1} of ${sec.questions.length}</div>${body}
      <div class="actions"><button id="prev">← Previous</button><button id="clear">Clear</button><button id="mark">${state.review[k] ? 'Unmark' : 'Mark for review'}</button><button class="primary" id="next">Save &amp; Next →</button></div></section>
    <aside class="panel"><div class="palette">${palette}</div><p class="muted"><span class="key ans"></span> Answered <span class="key rev"></span> Marked <span class="key cur"></span> Current</p><button id="exit">Save &amp; exit</button></aside></div>`;
  const $ = id => document.getElementById(id);
  if ($('eye')) $('eye').onclick = () => { openHint = openHint === state.id + ':' + k ? null : state.id + ':' + k; exam(); };
  app.querySelectorAll('[name=o]').forEach(r => r.onchange = () => { state.answers[k] = +r.value; save(); exam(); });
  if (sec.descriptive) {
    const ta = $('ans'), count = () => DESC.counter(ta, $('wc'), q.words);
    const ghost = $('ghost'), show = () => { if (ghost) DESC.paint(ghost, ta.value, DESC.target(test.id - 1, state.q)); count(); };
    ta.oninput = () => { state.text[k] = ta.value; save(); show(); };
    if (ghost) {
      ta.onpaste = ta.ondrop = e => e.preventDefault();
      ta.onclick = ta.onkeyup = () => ta.setSelectionRange(ta.value.length, ta.value.length);
    }
    $('hint').onclick = () => { store.set('hint', !hintOn()); exam(); };
    show();
  }
  app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { openHint = null; state.sec = +b.dataset.s; state.q = 0; save(); exam(); });
  app.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { openHint = null; state.q = +b.dataset.q; save(); exam(); });
  const move = d => {
    let s = state.sec, i = state.q + d;
    if (i >= S[s].questions.length) { if (s + 1 < S.length) { s++; i = 0; } else i--; }
    if (i < 0) { if (s > 0) { s--; i = S[s].questions.length - 1; } else i = 0; }
    openHint = null; state.sec = s; state.q = i; save(); exam(); scrollTo(0, 0);
  };
  $('prev').onclick = () => move(-1);
  $('next').onclick = () => move(1);
  $('clear').onclick = () => { delete state.answers[k]; delete state.text[k]; save(); exam(); };
  $('mark').onclick = () => { if (state.review[k]) delete state.review[k]; else state.review[k] = 1; save(); exam(); };
  $('exit').onclick = home;
  $('submit').onclick = () => {
    const total = S.filter(s => !s.descriptive).reduce((n, s) => n + s.questions.length, 0);
    if (confirm(`Submit now? You answered ${Object.keys(state.answers).length} of ${total} objective questions.`)) submit();
  };
  tick(); if (!state.done) timer = setInterval(tick, 1000);
}

function score() {
  const rows = [], topics = {};
  secs().forEach((sec, s) => {
    if (sec.descriptive) return;
    const r = { name: sec.name, total: sec.questions.length, c: 0, w: 0 };
    sec.questions.forEach((q, i) => {
      const a = state.answers[key(s, i)], t = topics[q.topic] ||= { c: 0, w: 0, n: 0 };
      t.n++;
      if (a === undefined) return;
      if (a === q.a) { r.c++; t.c++; } else { r.w++; t.w++; }
    });
    r.score = r.c - 0.25 * r.w; rows.push(r);
  });
  return { rows, topics };
}

function submit() {
  stopTimer(); state.done = true; save();
  if (state.section === null) {
    const total = score().rows.reduce((n, r) => n + r.score, 0), best = store.get('best', {});
    if (best[state.id] === undefined || total > best[state.id]) { best[state.id] = total; store.set('best', best); }
  }
  filter = 'all'; results(); scrollTo(0, 0);
}

function results() {
  const { rows, topics } = score(), sum = f => rows.reduce((n, r) => n + f(r), 0);
  const c = sum(r => r.c), w = sum(r => r.w), tot = sum(r => r.total), sc = sum(r => r.score);
  const pct = (a, b) => b ? (a / b * 100).toFixed(1) + '%' : '–';
  const hasDesc = secs().some(s => s.descriptive);
  const selfTotal = () => Object.values(state.self).reduce((n, v) => n + v, 0);
  const weak = Object.entries(topics).filter(([, t]) => t.c / t.n < 0.6).sort((a, b) => a[1].c / a[1].n - b[1].c / b[1].n).slice(0, 8);

  let html = `<div class="bar"><b>Result: Mock Test ${state.id}</b><button id="home">All tests</button></div><main>`;
  if (rows.length) html += `<div class="panel"><h2>Objective score: ${sc} / ${tot}</h2>
    <table><tr><th>Section</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Negative</th><th>Accuracy</th><th>Score</th></tr>
    ${rows.map(r => `<tr><td>${esc(r.name)}</td><td>${r.c}</td><td>${r.w}</td><td>${r.total - r.c - r.w}</td><td>−${r.w * 0.25}</td><td>${pct(r.c, r.c + r.w)}</td><td>${r.score} / ${r.total}</td></tr>`).join('')}
    <tr><th>Total</th><th>${c}</th><th>${w}</th><th>${tot - c - w}</th><th>−${w * 0.25}</th><th>${pct(c, c + w)}</th><th>${sc} / ${tot}</th></tr></table></div>`;
  if (hasDesc) html += `<div class="panel"><h2>Descriptive (self-marked): <span id="selftotal">${selfTotal()}</span> / 30</h2>
    ${rows.length ? `<p><b>Combined total: <span id="grand">${sc + selfTotal()}</span> / ${tot + 30}</b></p>` : ''}
    <p class="muted">A static website cannot grade writing. Compare your answer with the model points and give yourself marks.</p></div>`;
  if (rows.length) html += `<div class="panel"><h2>Weak topics and what to revise next</h2>${weak.length ? '<ol>' + weak.map(([n, t]) => `<li><b>${esc(n)}</b>: ${t.c}/${t.n} correct${t.w > t.c ? ' – many wrong answers, so revise the basics and avoid guessing' : ' – practise more questions on this'}</li>`).join('') + '</ol>' : '<p>No topic is below 60%. Well done.</p>'}</div>`;

  html += `<div class="panel"><h2>Solutions</h2><div class="actions">${['all', 'wrong', 'skipped', 'correct'].map(f => `<button class="${f === filter ? 'primary' : ''}" data-f="${f}">${f[0].toUpperCase() + f.slice(1)}</button>`).join('')}</div></div>`;

  secs().forEach((sec, s) => {
    let items = '', lastData = '';
    sec.questions.forEach((q, i) => {
      const k = key(s, i);
      if (sec.descriptive) {
        items += `<div class="sol"><p class="qtext"><b>Q${i + 1}. ${q.type}</b> – ${esc(q.prompt)}</p>
          <p><b>Your answer:</b></p><p class="pre box">${esc(state.text[k] || 'Not attempted')}</p>
          <p class="explain"><b>Model points:</b> ${esc(q.points)}</p>
          ${DESC.checksHtml(state.text[k] || '', q)}${DESC.modelHtml(test.id - 1, i)}
          <p class="muted">Marking guide (15): ${q.type === 'Comprehension' ? 'correct points 9, own words 3, grammar and length 3' : 'content 6, structure 3, grammar and spelling 4, word limit and format 2'}.</p>
          <label>My marks (0–15): <input type="number" min="0" max="15" step="0.5" data-self="${k}" value="${state.self[k] ?? ''}"></label></div>`;
        return;
      }
      const a = state.answers[k], status = a === undefined ? 'skipped' : a === q.a ? 'correct' : 'wrong';
      if (filter !== 'all' && filter !== status) return;
      const data = q.data && q.data !== lastData ? `<div class="data">${q.data}</div>` : '';
      lastData = q.data || '';
      items += `<div class="sol ${status}">${data}<p class="qtext"><b>Q${i + 1}.</b> <span class="tag">${status}</span> <span class="muted">${esc(q.topic)}</span><br>${esc(q.q)}</p>
        ${q.o.map((o, n) => `<div class="opt${n === q.a ? ' right' : n === a ? ' bad' : ''}"><b>${LETTERS[n]}.</b> ${esc(o)}${n === q.a ? ' ✔ Correct answer' : ''}${n === a ? ' (your answer)' : ''}</div>`).join('')}
        <p class="explain"><b>Explanation:</b> ${esc(q.e)}</p></div>`;
    });
    if (items) html += `<div class="panel"><h3>${esc(sec.name)}</h3>${items}</div>`;
  });
  app.innerHTML = html + '</main>';
  document.getElementById('home').onclick = () => { store.del('attempt'); home(); };
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filter = b.dataset.f; results(); });
  app.querySelectorAll('[data-self]').forEach(el => el.oninput = () => {
    state.self[el.dataset.self] = Math.min(15, Math.max(0, +el.value || 0)); save();
    document.getElementById('selftotal').textContent = selfTotal();
    const g = document.getElementById('grand'); if (g) g.textContent = sc + selfTotal();
  });
}

const last = store.get('attempt', null);
if (last && last.done) { state = last; test = buildTest(state.id - 1); results(); } else home();
