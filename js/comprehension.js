/* Written comprehension tasks, typing practice mode and the score-high strategy.
   Loaded after descriptive.js. Task order per test becomes: essay, comprehension, letter. */
(function (G) {
'use strict';

/* [passage, q1, a1, q2, a2, q3, a3] */
const SETS = [
['India harvests foodgrain in a few busy months, but people need it every day. Between the field and the plate lies storage, a stage that receives far less attention than production. Grain kept in the open or in damp sheds absorbs moisture, attracts insects and feeds rodents. The loss is not only of weight but also of nutrition and market value. Building more godowns helps, yet capacity alone is not enough. A well-built warehouse that is poorly managed can spoil stock as surely as an open yard. Regular inspection, clean floors, proper stacking and accurate records matter as much as walls and roofs. These routine tasks seldom make news, but they decide how much of a harvest actually reaches the table.',
'Why does storage deserve attention?', 'Grain is harvested only in certain months but eaten throughout the year. Storage connects these periods, and poor storage allows moisture, insects and rodents to damage the harvest before people can consume it.',
'What kinds of loss does poor storage cause?', 'Poor storage reduces the weight of grain and also lowers its nutritional quality and market value. The damage is therefore greater than it may appear from the quantity of grain that is missing.',
'Why is building more godowns not enough?', 'New capacity helps only when it is managed properly. Without regular inspection, clean floors, correct stacking and accurate records, stock can spoil inside a well-built warehouse just as it would in the open.'],
['Many farmers sell their produce soon after harvest, when supplies are plentiful and prices are low. They do so not out of ignorance but out of need: loans must be repaid and household expenses cannot wait. A warehouse receipt offers another path. The farmer deposits produce in a registered warehouse and receives a document that records its quantity and quality. A bank can lend against this document, giving the farmer cash without an immediate sale. When prices improve, the produce is sold and the loan repaid. The system works only if the receipt is trusted. Buyers and banks must be confident that the goods exist, that their quality is correctly stated and that they will be kept safely. Regulation and honest warehousing provide that confidence.',
'Why do many farmers sell immediately after harvest?', 'They need money urgently to repay loans and meet household expenses. Although prices are usually low because supplies are plentiful at that time, these pressing needs leave them little choice but to sell.',
'How does a warehouse receipt help a farmer?', 'It records the quantity and quality of deposited produce, allowing the farmer to borrow money against it. The farmer can thus meet expenses and wait to sell when market prices become more favourable.',
'What makes the receipt system work?', 'It depends on trust. Banks and buyers must know that the goods really exist, are accurately graded and are stored safely. Proper regulation and honest warehouse management create this necessary confidence.'],
['A rat in a godown eats only a small quantity of grain each day, but that is not the whole damage. It spoils far more with droppings and urine, gnaws through bags and may harm electric wires. Killing a few rats with poison brings only temporary relief if food, water and shelter remain available, because the survivors breed quickly. Effective control begins with the building. Gaps under doors should be closed, drains covered with mesh and spilled grain swept up daily. Vegetation and rubbish around the walls should be cleared. Traps and baits then deal with the animals that still get in. Prevention is less dramatic than a campaign of killing, yet it is usually cheaper and lasts longer.',
'Why is the damage caused by a rat greater than what it eats?', 'A rat contaminates much grain with droppings and urine, tears storage bags and may damage electric wires. These losses far exceed the small amount of food that it actually consumes each day.',
'Why does poisoning alone give only temporary relief?', 'If rats can still find food, water and shelter, the survivors quickly breed and rebuild their numbers. Killing some animals does not remove the conditions that attracted them to the godown.',
'What preventive measures does the passage suggest?', 'Workers should close gaps under doors, cover drains with mesh, sweep spilled grain daily and remove vegetation and rubbish near walls. Traps and baits can then handle any rats that still enter.'],
['Offices once judged a clerk by the thickness of the registers he maintained. Today much of that information sits in computers, and it is tempting to believe that records have become reliable simply because they are digital. They have not. A machine stores exactly what it is given. If a delivery is entered twice, or not at all, the screen will show the mistake with perfect neatness. Digital systems do offer real advantages: they calculate instantly, allow several people to see the same figure and keep a trail of changes. These advantages are realised only when entries are made promptly, access is controlled and figures are compared with the physical stock. Technology can expose carelessness, but it cannot replace care.',
'Why are digital records not automatically reliable?', 'A computer stores whatever users enter. If a delivery is recorded twice or omitted, the system preserves that error and displays it neatly, which may make incorrect information appear trustworthy.',
'What advantages do digital systems offer?', 'They perform calculations instantly, allow several people to view the same information and maintain a record of changes. These features make sharing, checking and tracing data much easier than with paper registers.',
'What is needed to realise these advantages?', 'Users must enter information promptly, access to the system must be controlled and computer figures must be compared with actual stock. In short, technology still depends on careful and responsible people.'],
['Plastic became popular because it is light, cheap and strong. The same qualities make it troublesome once thrown away. A discarded bag may travel on the wind, block a drain and remain for many years. Recycling helps, but mixed and dirty plastic is difficult and costly to process. It is therefore better to reduce waste before it is created. Shops can stop wrapping goods that need no wrapping, and buyers can carry reusable bags. Where plastic is necessary, as in some medical and food uses, it should be collected separately and handled properly. The aim is not to treat a useful material as an enemy. It is to stop using a long-lasting material for tasks that last only a few minutes.',
'Why are the useful qualities of plastic also a problem?', 'Its lightness lets discarded pieces travel easily, while its strength makes them last for years. Low cost also encourages careless use, so plastic collects in the environment and blocks drains.',
'Why is recycling not a complete solution?', 'Plastic that is mixed or dirty is difficult and expensive to process. Recycling can reduce the problem, but it is more effective to prevent unnecessary plastic waste from being created at all.',
'What approach does the author recommend?', 'The author suggests avoiding unnecessary wrapping, using reusable bags and separately collecting essential plastic. Plastic should not be rejected completely, but it should not be wasted on very brief uses.'],
['Accidents in workplaces are often blamed on the person who was closest when something went wrong. A worker slips, and the report says he was careless. Such a conclusion is quick, but it teaches little. Why was the floor wet? Had the leak been reported earlier? Was there a warning sign, and was the area properly lit? Asking these questions does not excuse negligence; it reveals conditions that would trap the next person as well. A good safety system encourages staff to report near misses, incidents in which no one was hurt but easily could have been. If employees fear punishment for reporting them, the organisation loses its cheapest warning. Silence may make the records look clean while the danger remains.',
'Why is blaming the nearest person unhelpful?', 'It gives a quick explanation but ignores conditions such as leaks, poor lighting or missing signs. Unless these underlying causes are found and corrected, another worker may suffer the same accident.',
'What is a near miss?', 'A near miss is an incident that could easily have injured someone but did not. It provides an opportunity to identify and remove a hazard before it causes actual harm.',
'Why should staff not be punished for reporting near misses?', 'Fear of punishment may keep employees silent. The organisation would then lose valuable early warnings, and although its safety records might appear good, dangerous conditions would continue to exist.'],
['A village pond is easy to neglect because no single household owns it. Rubbish gathers at its edges, silt reduces its depth and parts of its bed are occupied for other uses. When summer arrives, people notice that wells have run low. Restoring the pond requires more than removing weeds once. The channels that bring rainwater must be cleared, the banks strengthened and waste water kept out. Residents also need to agree who will watch over it after the work is finished. Money from the government can pay for excavation, but it cannot by itself create a sense of ownership. A pond survives when the people who benefit from it regard its care as their own business.',
'Why is a village pond often neglected?', 'It belongs to the community rather than to a single household, so individuals may assume that others will care for it. As a result, rubbish, silt and encroachment gradually damage the pond.',
'What does proper restoration involve?', 'Restoration includes clearing rainwater channels, strengthening banks, preventing waste water from entering and arranging continued supervision. Removing weeds only once is not enough to keep the pond useful.',
'Why is government money alone insufficient?', 'Funds can pay for physical work such as excavation, but they cannot make residents feel responsible. The pond will remain healthy only when its users continue to protect and maintain it.'],
['Newcomers to an office often hesitate to ask questions for fear of appearing slow. They nod at instructions and hope that the meaning will become clear later. Sometimes it does, but often the result is work that must be done again. A sensible question asked at the start saves time for both the learner and the supervisor. It is most useful when the learner has first thought about the task and can say which part is unclear. Supervisors have a duty too. A sharp reply to one question may silence many later ones. An office where doubts can be raised openly is not less disciplined. It simply discovers misunderstandings while they are still small and inexpensive to correct.',
'Why do newcomers often avoid asking questions?', 'They worry that colleagues may think they are slow to understand. Instead of admitting confusion, they appear to agree with instructions and hope that everything will become clear later.',
'When is a question most useful?', 'A question is especially useful when it is asked early, after the learner has considered the task and identified the unclear part. This helps the supervisor give a precise answer and prevents rework.',
'What responsibility do supervisors have?', 'Supervisors should respond patiently and encourage staff to raise doubts. A harsh answer can discourage further questions, allowing small misunderstandings to grow into costly mistakes.'],
['A weather forecast that speaks of a seventy per cent chance of rain is sometimes mocked when the day stays dry. The complaint misunderstands the statement. It did not promise rain; it said that rain was more likely than not. A farmer can still use such information well. If spraying would be wasted by a shower, waiting a day may be wise. If harvested grain is lying outside, covering it costs little compared with the damage rain could do. The decision depends not only on the probability but also on what stands to be lost. Good use of forecasts does not remove uncertainty. It helps people choose the action whose possible regret they can best afford.',
'Why is mocking a forecast after a dry day unfair?', 'A seventy per cent chance does not guarantee rain. It means that rain is likely while still leaving a possibility of dry weather, so one dry day does not by itself prove the forecast wrong.',
'How can a farmer use such a forecast?', 'The farmer may postpone spraying to avoid waste or cover harvested grain lying outside. These actions use the likelihood of rain to reduce possible loss, even though the outcome is uncertain.',
'What two things should guide the decision?', 'The farmer should consider both the probability of rain and the seriousness of the possible loss. A cheap precaution is sensible when rain could cause expensive or irreversible damage.'],
['Courtesy at a service counter is sometimes treated as decoration, pleasant but unimportant. For the visitor it can decide whether a task is completed. A person unfamiliar with forms may leave in confusion if the answer is a shrug or a hurried phrase. Courtesy does not mean agreeing to every request. An official must often refuse what rules do not permit. The refusal can still explain the reason, state what is possible and direct the person to the right place. Such an answer may take one extra minute, yet it can prevent repeated visits and angry disputes. Respect is therefore part of efficiency, not a rival to it, especially in offices that serve people who have little time or money to spare.',
'Why is courtesy important at a service counter?', 'It helps visitors understand what they need to do, particularly if forms are unfamiliar. A careless answer may confuse them and prevent them from completing work that matters to them.',
'How can an official refuse a request courteously?', 'The official can explain why the request cannot be accepted, say what alternative is permitted and direct the person to the correct place. Courtesy does not require breaking rules.',
'Why is respect part of efficiency?', 'A clear and respectful answer may take slightly longer, but it can prevent repeated visits and disputes. This saves time and effort for both the public and the office staff.']
];

const D = G.ENG.descriptive, MODELS = G.DESC.MODELS;
SETS.forEach(([passage, q1, a1, q2, a2, q3, a3], t) => {
  const task = {
    type: 'Comprehension', words: 105, marks: 15,
    prompt: `Read the passage and answer in your own words (about 30–40 words each, 5 marks each). Number your answers.\n\n${passage}\n\n1. ${q1}\n2. ${q2}\n3. ${q3}`,
    title: q1,
    points: 'Each answer should state the relevant point from the passage, in your own words, without outside opinions.'
  };
  D[t] = [D[t][0], task, D[t][1]];
  MODELS[t] = [MODELS[t][0], `1. ${a1}\n\n2. ${a2}\n\n3. ${a3}`, MODELS[t][1]];
});

/* grey model text with the typed characters coloured; anything typed past the end is shown after it */
function paint(ghost, v, target) {
  let html = '';
  for (let n = 0; n < target.length; n++) {
    const cls = [n < v.length ? (v[n] === target[n] ? 'hit' : 'miss') : '', n === v.length ? 'caret' : ''].join(' ').trim();
    const ch = target[n] === '\n' ? '↵\n\n' : esc(target[n]);
    html += cls ? `<span class="${cls}">${ch}</span>` : ch;
  }
  if (v.length >= target.length) html += esc(v.slice(target.length)) + '<span class="caret"></span>';
  ghost.innerHTML = html;
  const caret = ghost.querySelector('.caret');
  if (caret && v.length) { const r = caret.getBoundingClientRect(); if (r.bottom > innerHeight - 40 || r.top < 80) caret.scrollIntoView({ block: 'center' }); }
}
G.DESC.paint = paint;
G.DESC.target = (t, i) => MODELS[t][i].replace(/\n+/g, '\n').trim();

/* ---------- typing practice: the model answer shows inside the box and you type over it ---------- */
function typing(t, i, back) {
  const task = D[t][i];
  const target = G.DESC.target(t, i), total = G.DESC.countWords(target);
  let started = 0, keys = 0, hits = 0, last = '', clock = null;
  app.innerHTML = `<div class="bar"><b>Type along: ${esc(task.type)}</b><span id="clock">0:00</span><button id="back">Back</button></div><main><div class="panel">
    <p class="qtext"><b>${esc(task.prompt)}</b></p>
    <p class="muted">The grey text is the model answer. Click inside the box and type over it. Green is correct, red is wrong. Press Enter at ↵.</p>
    <p id="stats"></p>
    <div class="typebox"><div id="ghost" aria-hidden="true"></div><textarea id="type" maxlength="${target.length}" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="Type the model answer"></textarea><span id="count" class="counter"></span></div>
    <div class="actions"><button id="restart">Restart</button></div></div></main>`;
  const $ = id => document.getElementById(id), ta = $('type'), ghost = $('ghost');
  const secs = () => started ? (Date.now() - started) / 1000 : 0;
  const stats = () => {
    const v = ta.value, right = [...v].filter((c, n) => c === target[n]).length, s = secs();
    $('stats').innerHTML = `<b>Speed:</b> ${s > 2 ? Math.round(right / 5 / (s / 60)) : 0} WPM &nbsp; <b>Accuracy:</b> ${keys ? Math.round(hits / keys * 100) : 100}% &nbsp; <b>Done:</b> ${Math.round(v.length / target.length * 100)}%${v.length >= target.length ? ' &nbsp; ✔ Finished' : ''}`;
    $('clock').textContent = Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    $('count').textContent = G.DESC.countWords(v) + '/' + total;
  };
  const stop = () => { clearInterval(clock); clock = null; };
  const draw = () => paint(ghost, ta.value, target);
  ta.oninput = () => {
    const v = ta.value;
    if (!started) { started = Date.now(); clock = setInterval(() => document.getElementById('type') === ta ? stats() : stop(), 1000); }
    for (let n = last.length; n < v.length; n++) { keys++; if (v[n] === target[n]) hits++; }
    last = v; draw(); stats();
    if (v.length >= target.length) stop();
  };
  /* typing practice: no pasting, and the cursor always stays at the end */
  ta.onpaste = ta.ondrop = e => e.preventDefault();
  ta.onclick = ta.onkeyup = () => ta.setSelectionRange(ta.value.length, ta.value.length);
  $('back').onclick = () => { stop(); back(); };
  $('restart').onclick = () => { stop(); typing(t, i, back); };
  draw(); stats(); ta.focus({ preventScroll: true }); scrollTo(0, 0);
}
G.DESC.typing = typing;

G.DESC.STRATEGY = `
<h3>Score-high strategy</h3>
<p>Focus on word limits, simple paragraphs and error-free typing rather than complex vocabulary.</p>
<h4>1. Time management (30 minutes)</h4>
<ul><li><b>0–3 Plan:</b> pick the easiest essay topic, note 3–4 ideas, and skim the comprehension questions before the passage.</li>
<li><b>3–16 Essay:</b> finish within 13 minutes.</li><li><b>16–27 Comprehension:</b> type short, direct answers in your own words.</li>
<li><b>27–30 Proofread:</b> spelling, full stops, capitals and double spaces.</li></ul>
<h4>2. Essay</h4>
<ul><li><b>Introduction (25–30 words):</b> define the topic or say why it matters now.</li>
<li><b>Body (two paragraphs):</b> causes or benefits, then challenges and solutions, with 1–2 relevant facts, schemes or warehousing angles.</li>
<li><b>Conclusion (25–30 words):</b> balanced and forward-looking, with no new argument.</li>
<li>Stay within ±10% of the limit (225–275 for 250 words). For 250 words the body needs about 170–200 words.</li>
<li>Keep sentences to about 12–18 words. No bullet points unless asked.</li></ul>
<h4>3. Comprehension</h4>
<ul><li>Read the questions first.</li><li>Paraphrase; do not copy whole sentences.</li><li>Write 2–3 crisp sentences (30–40 words) per question unless told otherwise.</li><li>Stick to the passage: no outside facts or opinions.</li></ul>
<h4>4. Typing habits</h4>
<ul><li>Type steadily at 85–90% of your top speed, so you backspace less.</li><li>Press Enter once between paragraphs. Avoid Tab and multiple spaces.</li></ul>
<p class="muted">Check the official information handout for the real word limits, penalties and typing rules (for example, whether copy-paste is disabled).</p>`;
})(globalThis);
