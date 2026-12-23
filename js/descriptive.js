/* Descriptive English: model answers, writing guide, draft checker and practice lab. */
(function (G) {
'use strict';

/* MODELS[test][0] = essay, MODELS[test][1] = letter or report */
const MODELS = [
[`Role of Warehousing in India's Food Security

Food security means that every person can obtain enough safe food throughout the year. Harvests, however, arrive only in certain months. Warehousing connects the season of plenty with the months of need, and therefore stands at the centre of India's food system.

The Food Corporation of India, the Central Warehousing Corporation, State Warehousing Corporations and private operators store foodgrain for the buffer stock and the Public Distribution System. This reserve allows the government to supply ration shops, respond to droughts and floods, and restrain sudden price rises. Without reliable storage, a good harvest could not protect the country against a bad one.

Scientific storage also preserves what farmers have already produced. Proper drying, stacking on dunnage, regular inspection and timely fumigation reduce losses caused by moisture, insects and rodents. Negotiable warehouse receipts offer a further benefit: a farmer can borrow against stored produce instead of selling in haste when prices are low.

Yet serious gaps remain. Capacity is unevenly spread, some stocks still lie in open storage, and many small farmers have no suitable godown nearby. The remedy lies in building modern silos in surplus and deficit regions, strengthening cooperative storage at the village level, tracking stocks digitally and training warehouse staff.

In short, food security does not end in the field. A grain saved is as valuable as a grain grown, and every well-managed warehouse is a promise that no household will go hungry merely because the harvest season has passed.`,
`From: The Depot Supervisor, Central Warehouse, Nagpur
Date: 12 August 2026

To: The Regional Manager, Regional Office, Mumbai

Subject: Urgent repair of seepage in Godown No. 3

Sir/Madam,

I wish to report that water seepage was noticed on 11 August in the north wall of Godown No. 3, following two days of heavy rain. Damp patches extend along nearly ten metres, and water has begun to collect near the floor.

About 400 bags of wheat are stacked close to the affected wall. As an immediate measure, we have shifted these bags to a dry bay, added fresh dunnage and covered the adjoining stacks. No damage to stock has been found so far, but further rain may cause mould and insect infestation. It may also weaken the wall itself.

I therefore request you to send an engineer within three days and to sanction repair of the wall and the roof drain. A photograph of the affected portion is enclosed for your reference.

Yours faithfully,
(Signature)
Depot Supervisor`],
[`Reducing Food Wastage: Everyone's Responsibility

A half-eaten plate at a wedding and a sack of spoiled onions in a market may seem unrelated, but both represent the same loss. Wasted food carries with it the water, land, labour and money used to produce it, while many people still do not have enough to eat.

Waste occurs at every stage. On the farm, crops are damaged by poor harvesting and delay. During transport, fruit and vegetables are crushed or overheated. In storage, moisture and pests take their share. Shops discard produce that merely looks imperfect, and households cook or buy more than they need.

Because the causes are many, the solution must be shared. The government can expand scientific storage and cold chains, especially near farming areas. Businesses can handle goods with care, plan their stock sensibly and donate safe surplus food. Institutions such as canteens can record what is thrown away and adjust their menus. Families can prepare a shopping list, use older items first and serve smaller portions, with the freedom to take more.

Small habits matter because they are repeated millions of times. A community kitchen that collects untouched food from functions, for instance, can turn a disposal problem into meals for those in need.

Reducing waste is therefore not a task to be left to officials alone. It begins with a simple question before we buy, cook or serve: will this be used? If each of us answers honestly, we shall feed more people without cultivating a single extra acre.`,
`Report on Fire-Safety Drill

To: The Warehouse Manager
From: Safety Coordinator
Date: 5 September 2026

Objective
To test the readiness of staff to respond to a fire and to evacuate the premises safely.

Details
The drill was held on 4 September at 11.00 a.m. at Godown No. 2. Thirty-two employees, including security staff and handling workers, took part.

Sequence of events
The alarm was sounded at 11.00 a.m. Staff switched off equipment, left through the marked exits and gathered at the assembly point. A head count was completed in six minutes. Two trained employees then demonstrated the use of fire extinguishers.

Observations
Evacuation was orderly and the wardens performed well. However, one exit was partly blocked by empty pallets, and several newly appointed workers did not know the location of the assembly point.

Recommendations
1. Keep all exits and passages clear and check them daily.
2. Include fire safety in the induction of new workers.
3. Display route maps at each entrance.
4. Conduct drills every six months.

(Signature)
Safety Coordinator`],
[`Digital Payments and the Indian Economy

A tea seller who displays a printed code and receives ten rupees directly into a bank account shows how deeply digital payments have entered Indian life. The Unified Payments Interface, introduced in 2016, has made the instant transfer of money simple, inexpensive and familiar.

The benefits are considerable. Customers need not carry cash or look for change. Traders receive money at once and can keep a clear record of sales, which may later help them obtain credit. Government benefits can be sent straight to bank accounts, reducing delay and leakage. A wider record of transactions also makes the economy more transparent.

However, convenience brings risks. Fraudsters trick people into sharing passwords or approving false requests. Network failures can interrupt business. Many elderly and rural citizens are still uncomfortable with smartphones, and some have poor connectivity. A system that serves only the confident user will widen inequality.

These problems call for practical safeguards. Banks and schools should teach people never to share a one-time password or PIN. Complaints must be resolved quickly, and responsibility for losses should be clearly defined. Mobile networks need to reach remote areas, while cash must remain acceptable for those who depend on it.

Digital payments are not an end in themselves. Their value lies in saving time, widening access and building trust. With secure technology and informed users, they can help small enterprises grow and bring more citizens into the formal economy. India has built an impressive highway for money; the next task is to ensure that everyone can travel on it safely.`,
`From: The Purchase Officer, ABC Warehousing Depot, Pune
Date: 14 March 2026

To: The Manager, XYZ Packaging Suppliers, Nashik

Subject: Damaged packing in consignment against Order No. 245

Dear Sir/Madam,

We refer to our Order No. 245 for 1,000 jute bags, delivered to our depot on 11 March 2026.

On inspection at the time of receipt, we found that 8 of the 20 bales had torn outer wrapping. In these bales, about 150 bags were wet or stained and cannot be used for storing foodgrain. The damage was noted on the delivery challan in the presence of your driver, and photographs are enclosed.

As these bags are required for the coming procurement season, we request you to replace the damaged quantity within seven days at your cost. Please also arrange to collect the defective bags. Should replacement not be possible, kindly issue a credit note for the corresponding amount.

We have valued our association with your firm and trust that you will attend to the matter promptly and improve the packing of future consignments.

Yours faithfully,
(Signature)
Purchase Officer`],
[`Climate Change and Indian Agriculture

For generations, Indian farmers have read the sky to decide when to sow and when to harvest. Climate change is making that judgement far harder. With a large share of cultivated land still dependent on the monsoon, even a small shift in weather can upset a family's entire year.

The effects are already a cause for concern. Rain may arrive late, stop for weeks or fall heavily within a few days. Heat waves can shrivel grain and reduce milk yields. Floods and droughts damage soil and crops, while warmer conditions may help certain pests to spread. Lower or uncertain output reduces rural income and pushes up food prices for everyone.

Adaptation must therefore be a national priority. Scientists should develop and promote varieties that tolerate heat, drought and flooding. Drip and sprinkler irrigation can save water, and rainwater harvesting can recharge local sources. Millets and pulses deserve greater support in dry regions. Timely weather advice on mobile phones can help farmers choose sowing dates, while crop insurance can soften the blow of failure. Better warehouses and cold stores are equally necessary to protect whatever is harvested.

Farmers cannot bear the cost of change alone. Governments must invest, researchers must explain their findings in local languages, and consumers must avoid waste. Villages should also share responsibility for ponds, trees and soil.

Climate change cannot be wished away, but its damage can be limited. An agriculture that is prepared, diverse and careful with water will protect both the farmer's livelihood and the nation's food.`,
`From: Ravi Kumar, Junior Executive, Central Warehouse, Indore
Date: 2 June 2026

To: The Warehouse Manager, Central Warehouse, Indore

Subject: Permission to attend a training course on scientific storage

Respected Sir/Madam,

I request your permission to attend a five-day course on Scientific Storage and Pest Management, to be held at Hapur from 6 to 10 July 2026.

The course covers moisture control, inspection of stocks, safe fumigation and the maintenance of storage records. These subjects relate directly to my duties, particularly the weekly inspection of foodgrain stacks. The training would help me to identify infestation early and reduce storage losses. I shall also share the main points with my colleagues on my return.

To ensure that work is not affected, Ms. Sana has agreed to look after stock entries and inspections during my absence. All pending records will be completed before I leave.

I shall be grateful if you would approve my nomination and the travel arrangements as per rules.

Thank you.

Yours faithfully,
(Signature)
Ravi Kumar`],
[`Women in the Workforce

From classrooms and farms to laboratories and boardrooms, women contribute to every part of India's life. Much of their labour, however, is unpaid or unrecorded, and many who wish to take up paid employment are unable to do so. An economy that uses only part of its talent cannot reach its full strength.

Paid work benefits far more than the individual. It raises household income, gives women a stronger voice in decisions and often leads to greater spending on children's health and education. Workplaces with people of varied experience may also understand their customers better.

The obstacles are familiar. Women still carry most of the responsibility for cooking, cleaning and care. Unsafe or irregular transport limits where they can work. Some face unequal pay, harassment or doubts about their ability, while the lack of childcare forces others to leave after becoming mothers.

Progress requires action on several fronts. Good schooling must be followed by skills that match available jobs. Employers should provide equal pay for equal work, effective complaint committees, creches where needed and flexible hours where the job permits. Local authorities can improve lighting, toilets and public transport. Self-help groups can give rural women access to savings, credit and markets. Men, too, must accept a fair share of work at home.

The aim is not to tell every woman what she should do. It is to ensure that she has a real choice. When that choice exists, families become more secure, institutions become more balanced and the nation grows in a fairer way.`,
`Report on Pest Infestation in Stored Pulses

To: The Warehouse Manager
From: Technical Assistant
Date: 18 August 2026

Detection
During the routine inspection on 17 August, live insects and damaged grains were found in Stack No. 7 of Godown No. 1, which holds gram. The pest was identified as the pulse beetle.

Extent
About 60 of the 300 bags showed signs of infestation. Neighbouring stacks were examined and found to be unaffected.

Action taken
1. The stack was isolated and movement of its bags was stopped.
2. The floor and walls around it were cleaned and spillage removed.
3. Trained staff carried out fumigation under airtight covers on 17 August.
4. Warning notices were displayed and entry to the area was restricted.

Follow-up
The covers will be removed after the prescribed exposure period and samples will be checked on 25 August.

Recommendations
Moisture content should be tested at receipt, old and new stocks should be kept apart, and pulses should be inspected every fortnight during the monsoon.

(Signature)
Technical Assistant`],
[`Technology in Supply Chain Management

A customer can now follow a parcel on a telephone from the seller's store to the doorstep. Behind this simple screen lies a chain of purchasing, storage and transport that technology has made faster and more visible.

Barcodes and radio frequency tags identify goods without lengthy manual entry. A warehouse management system records where each item is kept and which should leave first. Satellite tracking shows the movement of vehicles, while sensors report changes in temperature and humidity. Managers can thus reduce errors, avoid shortages and respond before goods are spoiled. A clear record also helps to trace a faulty batch and improves accountability.

Technology is not a cure for poor management, however. Equipment is costly, and small firms may find it difficult to afford. Wrong data entered into a system will produce wrong decisions. Power failures and cyber attacks can halt operations. Some employees also fear that machines will replace them.

A sensible approach is to begin with the most pressing problem, test a solution on a small scale and expand it after learning from experience. Staff should be trained before new equipment arrives. Backup procedures and data security must form part of the design and not be added later.

The purpose of a supply chain is to deliver the right goods, in the right condition, at the right time. Technology helps immensely in meeting that purpose, but people still set priorities, check results and solve the unexpected problem. The best systems combine accurate machines with responsible and skilled workers.`,
`To
The Editor
The Daily Times, Nashik

Date: 20 July 2026

Subject: Poor condition of the road from Pimpalgaon to the market yard

Sir/Madam,

Through your newspaper, I wish to draw the attention of the authorities to the poor state of the road connecting Pimpalgaon with the district market yard.

For over a year the road has been full of deep potholes, and after the recent rains long stretches remain under water. A journey of thirty minutes now takes more than two hours. Vegetables and fruit are bruised on the way and reach the market late, so farmers receive lower prices. Vehicle owners have raised their charges, and accidents involving two-wheelers have become common. Consumers, too, ultimately pay for this loss.

Residents have submitted representations to the local office on two occasions, but only temporary patching has been done.

I request the concerned department to repair the road before the harvest season, provide proper drainage and fix responsibility for its regular maintenance.

Yours faithfully,
(Signature)
A resident of Pimpalgaon`],
[`Cooperatives and Rural Development

A small farmer acting alone has little power to bargain, borrow or invest. When hundreds of such farmers join together, their position changes. This is the idea of a cooperative: an enterprise owned and controlled by its members to meet their common needs.

India's dairy cooperatives show what collective effort can achieve. Milk producers receive a regular market, while shared chilling, processing and marketing give them benefits that no single household could arrange. Similar societies can supply seeds and fertiliser, offer credit, store produce and sell it in larger quantities. They create local employment and keep a greater share of earnings within the village.

Not every society has succeeded. In some, a few influential persons control decisions. Political interference, weak accounts, delayed payments and lack of professional managers damage members' confidence. A cooperative exists in name alone when its members neither receive information nor take part.

Reform must begin with accountability. Elections should be fair and regular, accounts audited and decisions explained in simple language. Computerisation of credit societies can reduce errors and delay. Members and office bearers need training in finance and management, and women and small producers deserve a genuine voice. Societies can also build village godowns, which help farmers avoid distress sales.

Rural development is not merely the construction of roads and buildings. It also means enabling people to solve their problems together. A well-run cooperative does exactly this. It turns individual weakness into shared strength and gives villagers both an income and a stake in their own progress.`,
`From: dispatch@abcstores.example
To: purchase@client.example
Date: 9 October 2026
Subject: Revised dispatch date for Order No. 518

Dear Mr. Mehta,

I am writing to inform you that the dispatch of your Order No. 518, scheduled for 10 October, will be delayed. I sincerely apologise for the inconvenience.

During our final inspection yesterday, we found that part of the packing material had been damaged by dampness. Rather than send goods that might suffer in transit, we have decided to repack the entire consignment.

The order will now be dispatched on 14 October and is expected to reach your premises by 16 October. If you need any portion urgently, we can send 40 per cent of the quantity on 11 October at no additional freight charge. Kindly let us know your preference by tomorrow.

To prevent a recurrence, we are moving packing material to a raised, dry store and checking it two days before every scheduled dispatch.

Please feel free to contact me if you have any questions. We value your business and appreciate your understanding.

Regards,
Priya Sharma
Dispatch Officer`],
[`Water Conservation: Need of the Hour

Water is so familiar that we often notice its value only when the tap runs dry. India supports a very large population with a limited share of the world's fresh water. Falling groundwater, polluted rivers and uncertain rainfall make conservation an urgent duty.

Agriculture uses the largest share of water, and much of it is lost through flooding of fields. Drip and sprinkler irrigation, level land and suitable crops can produce more with less. Industries should treat and reuse waste water instead of releasing it into rivers. In towns, leaking pipes and careless use waste water that has already been collected, cleaned and pumped at public expense.

Rain offers a valuable opportunity. Rooftop harvesting can fill storage tanks and recharge the ground, while ponds and lakes can hold the monsoon's excess. Many old water bodies need only to be cleared of rubbish, silt and encroachment to serve again. Local communities are often best placed to protect them.

Laws and projects will achieve little without changed habits. We can close the tap while brushing, repair leaks promptly, use a bucket rather than a running hose and reuse water for plants where it is safe. Schools and resident associations can measure consumption and set simple targets.

Conservation does not ask us to live without water. It asks us to use it with respect and fairness, remembering those who walk long distances to fetch it and those who will be born after us. Every drop saved today strengthens tomorrow's security.`,
`Report on Annual Physical Stock Verification

To: The Regional Manager
From: Depot Manager, Central Warehouse, Surat
Date: 6 April 2026

Scope and team
The annual verification was conducted from 1 to 3 April 2026 by a team consisting of the Depot Manager, the Accounts Assistant and a representative of the Regional Office.

Method
Stacks were counted bag by bag wherever possible. Five per cent of bags were weighed at random, moisture was tested, and the results were compared with the stock register.

Findings
The register showed 12,450 bags, while 12,444 bags were found. No difference was found in other commodities. The shortage of six bags of rice relates to an entry for delivery on 30 March that had not been posted. The delivery note was verified and the register has been corrected. Stocks were generally sound, though 20 bags were torn.

Recommendations
1. Post every receipt and issue on the same day.
2. Repack torn bags immediately.
3. Conduct a surprise check of selected stacks every month.

The team is grateful to the depot staff for their cooperation.

Signatures of the verification team`],
[`Public Sector Enterprises and National Development

After Independence, India needed steel, power, transport and machinery, but private capital was limited. The public sector was given the task of building this foundation. Many enterprises established then and later continue to serve the nation.

Their contribution extends beyond profit. They operate in strategic fields such as energy and defence production, take services to less developed areas and provide employment. The Central Warehousing Corporation, for instance, offers scientific storage that supports farmers, trade and food distribution. In times of emergency, public bodies can act where immediate commercial return is small.

Public enterprises have also faced justified criticism. Some suffer from slow decisions, delayed projects, outdated technology and repeated losses. Unclear objectives and frequent interference can weaken responsibility. Money tied up in an inefficient unit is money unavailable for schools or hospitals.

The answer is neither to praise nor to reject the whole sector. Each enterprise should have clear goals, professional leadership and enough freedom to take commercial decisions. In return, it must publish its results and accept accountability. Social duties should be identified openly so that their cost is understood. Investment in technology and employee training is essential. Where public ownership no longer serves a useful purpose, reform or disinvestment may be considered with fairness to workers.

A modern public sector should combine the discipline of a good business with the conscience of a public institution. When it does so, it can strengthen infrastructure, promote balanced growth and give citizens reliable service.`,
`From: The Accounts Officer, ABC Warehousing Depot, Bhopal
Date: 3 April 2026

To: The Branch Manager, National Bank, Main Branch, Bhopal

Subject: Request for a certified account statement for audit

Dear Sir/Madam,

Our depot maintains a current account with your branch, bearing number XXXXXX4821, in the name of ABC Warehousing Depot.

Our annual audit is scheduled to begin on 20 April 2026. We therefore request you to provide a certified statement of the account for the period from 1 April 2025 to 31 March 2026. We also request a certificate confirming the balance as on 31 March 2026.

Kindly issue these documents by 15 April so that our records may be reconciled before the auditors arrive. Any applicable charges may be debited to the above account. Our authorised representative, Mr. Jatin Verma, will collect the documents on presenting his identity card.

Please let us know in advance if any further authorisation is needed from our side. We thank you for your continued cooperation.

Yours faithfully,
(Signature)
Accounts Officer`],
[`Skill Development for a Developed India by 2047

India aims to become a developed nation by 2047, the centenary of its Independence. Its large young population can power this ambition, but numbers alone do not create prosperity. People need the ability to do productive work and to keep learning as that work changes.

There is often a gap between what students study and what employers require. A young person may hold a certificate yet lack practical experience, clear communication or confidence with digital tools. At the same time, many industries report difficulty in finding trained workers. Automation is changing old occupations and creating new ones.

Skill development must therefore begin early and continue through life. Schools should build sound reading, numeracy and problem-solving. Vocational courses should be treated with the same respect as academic study. Industry can help design syllabi and offer paid apprenticeships. Training centres need qualified instructors and modern equipment, and their success should be judged by the jobs and incomes their trainees obtain, not merely by enrolment.

Access is equally important. Rural youth, women and persons with disabilities should be able to learn near their homes, online or at convenient hours. Workers already employed need short courses that upgrade their skills without forcing them to leave their jobs.

Government, employers, institutions and learners all share responsibility. A developed India will not be measured only by highways or tall buildings. It will be measured by whether its citizens have the skill and opportunity to earn with dignity. Investing in them is the surest investment in 2047.`,
`From: The Warehouse Manager, ABC Warehouse, Industrial Area, Patna
Date: 7 November 2026

To: The Station House Officer, Industrial Area Police Station, Patna

Subject: Theft of goods from the warehouse premises

Sir/Madam,

I wish to report a theft at our warehouse, which occurred between 9.00 p.m. on 6 November and 6.00 a.m. on 7 November 2026.

When the store was opened this morning, the lock of the rear shutter was found broken. A check against the stock register showed that 25 bags of sugar, each weighing 50 kg, were missing. One security guard was on duty at the main gate. The camera covering the rear entrance had recorded until about 2.15 a.m., after which its cable appears to have been cut.

The area has been left undisturbed for your inspection. The available camera footage, a copy of the stock register and the guard's statement can be provided.

I request you to register a complaint, investigate the matter and take steps to recover the goods. Kindly provide a copy of the registered report for our records.

Yours faithfully,
(Signature)
Warehouse Manager`]
];

const COMP_RUBRIC = [['Correct points from the passage', 9], ['Answered in your own words', 3], ['Grammar, spelling and length', 3]];
const RUBRIC = [['Content: answers the task, relevant points, examples', 6], ['Structure: clear opening, body and ending', 3], ['Language: grammar, spelling, vocabulary', 4], ['Word limit and format', 2]];

const GUIDE = `
<!--
<table><tr><th>Stage</th><th>Essay</th><th>Letter / report</th></tr>
<tr><td>Read the task and plan</td><td>3 min</td><td>2 min</td></tr><tr><td>Write</td><td>10 min</td><td>8 min</td></tr><tr><td>Check</td><td>2 min</td><td>2 min</td></tr></table>
--><h3>Essay: paragraph plan</h3>
<ol><li><b>Introduction (40 words):</b> a fact, scene or definition, then your main view.</li>
<li><b>Body 1 (60):</b> importance or causes, with an example.</li><li><b>Body 2 (50):</b> problems or the other side.</li>
<li><b>Body 3 (60):</b> practical solutions: government, business, citizens.</li><li><b>Conclusion (40):</b> restate your view in new words and look ahead. Add no new argument.</li></ol>
<p><b>When ideas do not come,</b> use PESTEL: Political, Economic, Social, Technological, Environmental, Legal.</p>
<h3>Formats</h3>
<p><b>Formal letter:</b> sender and date → recipient → subject → salutation → purpose → details → action requested → closing and signature. Pair "Sir/Madam" with "Yours faithfully", and a name ("Dear Mr. Rao") with "Yours sincerely".</p>
<p><b>Report:</b> title → To, From, Date → objective or background → facts → observations → recommendations → signature. Write in the past tense and give numbers.</p>
<p><b>Email:</b> clear subject → greeting → purpose in the first line → details → next step → sign-off.</p>
<p><b>Letter to the editor:</b> To the Editor → subject → "Through your newspaper, I wish to draw attention to…" → effects → remedy → Yours faithfully.</p>
<h3>Useful phrases</h3>
<ul><li><b>Opening:</b> "In recent years…", "Few issues affect daily life as much as…"</li><li><b>Adding:</b> moreover, in addition, equally important</li>
<li><b>Contrast:</b> however, yet, on the other hand</li><li><b>Result:</b> therefore, consequently, as a result</li><li><b>Closing:</b> "In short…", "The way forward lies in…"</li>
<li><b>Letters:</b> "I wish to bring to your notice…", "I request you to…", "I shall be grateful if…"</li></ul>
<h3>Common mistakes</h3>
<table><tr><th>Wrong</th><th>Right</th></tr><tr><td>discuss about</td><td>discuss</td></tr><tr><td>informations, furnitures, equipments</td><td>information, furniture, equipment</td></tr>
<tr><td>revert back, return back</td><td>revert / reply, return</td></tr><tr><td>Despite of</td><td>Despite / In spite of</td></tr><tr><td>one of the best officer</td><td>one of the best officers</td></tr>
<tr><td>I am working here since 2020</td><td>I have been working here since 2020</td></tr><tr><td>Kindly do the needful</td><td>State the exact action you want</td></tr></table>
<h3>Marking guide used here (15 per task)</h3><ul>${RUBRIC.map(([t, m]) => `<li>${t}: <b>${m}</b></li>`).join('')}</ul>
<p class="muted">This is a practice guide, not an official CWC marking scheme. Confirm the word limits and task types in the current notification.</p>`;

const countWords = s => (s.trim().match(/\S+/g) || []).length;

/* Live "words / limit" counter in the bottom-right corner of the writing box.
   Grey below the target range, green inside it (90-110%), red above. */
function counter(ta, el, limit) {
  const n = countWords(ta.value);
  el.textContent = n + '/' + limit;
  el.className = 'counter' + (n > limit * 1.1 ? ' over' : n >= limit * 0.9 ? ' good' : '');
}

function comprehensionChecks(t, words, task) {
  const clean = s => ' ' + s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const passage = clean(task.prompt), w = clean(t).trim().split(' ');
  const copied = w.some((_, i) => i + 8 <= w.length && passage.includes(' ' + w.slice(i, i + 8).join(' ') + ' '));
  return [
    [words >= 90 && words <= 125, words + ' words (aim for 90–125 in total)'],
    [[1, 2, 3].every(n => new RegExp('(^|\\n)\\s*' + n + '[.)]').test(t)), 'Number your answers 1, 2 and 3 on separate lines'],
    [!copied, copied ? 'You copied 8 or more words in a row; paraphrase' : 'No long copied phrases'],
    [!/(^|[\s"(])i([\s,.']|$)/.test(t), 'Write the pronoun "I" as a capital'],
    [!/\b([a-z]+)[ \t]+\1\b/i.test(t), 'No doubled words']
  ];
}

/* Simple rule checks. They do not judge meaning or catch every grammar error. */
function analyse(text, task) {
  const t = text.trim(), words = countWords(t), out = [];
  const add = (ok, msg) => out.push([ok, msg]);
  if (!t) return [[false, 'Nothing written yet.']];
  if (task.type === 'Comprehension') return comprehensionChecks(t, words, task);
  const essay = task.type === 'Essay', lo = Math.round(task.words * 0.9), hi = Math.round(task.words * 1.1);
  add(words >= lo && words <= hi, `${words} words (aim for ${lo}–${hi})`);
  const paras = t.split(/\n\s*\n|\n/).filter(p => countWords(p) > 3).length, need = essay ? 4 : 3;
  add(paras >= need, `${paras} paragraph(s); use at least ${need}`);
  const sentences = t.split(/[.!?]+(?=\s|$)/).filter(s => countWords(s) > 2);
  const long = sentences.filter(s => countWords(s.split('\n').pop()) > 35).length;
  add(!long, long ? `${long} sentence(s) over 35 words; split them` : 'No over-long sentences');
  add(!/(^|[\s"(])i([\s,.']|$)/.test(t), 'Write the pronoun "I" as a capital');
  const dbl = t.match(/\b([a-z]+)[ \t]+\1\b/i);
  add(!dbl, dbl ? `Repeated word: "${dbl[0]}"` : 'No doubled words');
  const informal = t.match(/\b(gonna|wanna|stuff|kids|lots of|u|ur|pls|plz|thx|can't|don't|won't|isn't|doesn't|didn't)\b/gi);
  add(!informal, informal ? `Informal or contracted words: ${[...new Set(informal)].join(', ')}` : 'Formal register');
  const slips = t.match(/\b(discuss about|informations|furnitures|equipments|revert back|return back|despite of|do the needful|more better)\b/gi);
  add(!slips, slips ? `Common errors found: ${[...new Set(slips)].join(', ')}` : 'None of the listed common errors');
  const linkers = (t.match(/\b(however|moreover|therefore|thus|yet|also|for instance|for example|consequently|in addition|in short|finally|but|while|at the same time|because|instead|too)\b/gi) || []).length;
  if (essay) add(linkers >= 3, `${linkers} linking word(s); aim for 3 or more`);
  else {
    const p = task.prompt.toLowerCase();
    if (/write a (notice-style )?report/.test(p)) {
      add(/report/i.test(t.split('\n')[0]), 'Start with a title containing "Report"');
      add(/\bfrom\s*:/i.test(t) && /\bto\s*:/i.test(t), 'Include "To:" and "From:" lines');
      add(/recommend/i.test(t), 'Include recommendations');
    } else {
      add(/subject\s*:/i.test(t), 'Include a "Subject:" line');
      add(/\b(dear|sir|madam)\b/i.test(t), 'Include a salutation');
      add(/(yours (faithfully|sincerely)|regards|thank)/i.test(t), 'Include a polite closing');
    }
    add(/\b(20\d\d)\b/.test(t), 'Include the date');
  }
  return out;
}
const checksHtml = (text, task) => `<ul class="checks">${analyse(text, task).map(([ok, m]) => `<li class="${ok ? 'ok' : 'no'}">${ok ? '✔' : '✘'} ${esc(m)}</li>`).join('')}</ul>
  <p class="muted">Automatic checks cover length, format and a few common slips only. They do not judge ideas or full grammar.</p>`;
const modelHtml = (test, i) => `<details class="model"><summary>Show full model answer (${countWords(MODELS[test][i])} words including headings)</summary><p class="pre box">${esc(MODELS[test][i])}</p><p class="muted">One good answer, not the only one. Names, dates and figures are made up for practice.</p></details>`;

/* ---------- practice lab ---------- */
let clockId = null;
const stopClock = () => { clearInterval(clockId); clockId = null; };
function lab() {
  stopClock(); stopTimer();
  const tasks = G.ENG.descriptive;
  const label = (task, t) => task.type === 'Essay' ? task.prompt.replace(/^.*?"(.*)"$/, '$1') : task.type === 'Comprehension' ? 'Passage ' + (t + 1) + ': ' + task.title : task.prompt;
  const list = i => tasks.map((set, t) => `<li><button class="linkish" data-task="${t}-${i}">${esc(label(set[i], t))}</button>${store.get('draft_' + t + '-' + i, '') ? ' <span class="tag">draft saved</span>' : ''}</li>`).join('');
  app.innerHTML = `<div class="bar"><b>Descriptive English Lab</b><button id="back">All tests</button></div><main>
    <div class="panel"><details><summary><b>Writing guide: score-high strategy, structure, formats and mistakes</b></summary>${G.DESC.STRATEGY}${GUIDE}</details></div>
    <div class="panel"><h2>Essays</h2><ol>${list(0)}</ol></div><div class="panel"><h2>Comprehension</h2><ol>${list(1)}</ol></div><div class="panel"><h2>Extra: letters and reports</h2><ol>${list(2)}</ol></div></main>`;
  document.getElementById('back').onclick = home;
  app.querySelectorAll('[data-task]').forEach(b => b.onclick = () => write(...b.dataset.task.split('-').map(Number)));
  scrollTo(0, 0);
}
function write(t, i) {
  stopClock();
  const task = G.ENG.descriptive[t][i], key = 'draft_' + t + '-' + i;
  app.innerHTML = `<div class="bar"><b>${esc(task.type)}</b><span id="clock">15:00</span><button id="back">All tasks</button></div><main><div class="panel">
    <p class="qtext"><b>${esc(task.prompt)}</b><br><span class="muted">${task.marks} marks · about ${task.words} words</span></p>
    <div class="writebox"><textarea id="draft" rows="18" placeholder="Plan for 2–3 minutes, then write here">${esc(store.get(key, ''))}</textarea><span id="count" title="words written / word limit"></span></div>
    <div class="actions"><button id="typeBtn">⌨ Type along with model answer</button><button id="timerBtn">Start 15-minute timer</button><button class="primary" id="checkBtn">Check my draft</button></div>
    <div id="feedback"></div></div></main>`;
  const $ = id => document.getElementById(id), ta = $('draft');
  const count = () => counter(ta, $('count'), task.words);
  ta.oninput = () => { store.set(key, ta.value); count(); }; count();
  $('back').onclick = lab;
  $('typeBtn').onclick = () => { stopClock(); G.DESC.typing(t, i, () => write(t, i)); };
  $('timerBtn').onclick = () => {
    stopClock();
    const end = Date.now() + 15 * 60000;
    clockId = setInterval(() => {
      const el = $('clock'), left = Math.max(0, Math.round((end - Date.now()) / 1000));
      if (!el) return stopClock();
      el.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
      el.classList.toggle('low', left < 120);
      if (!left) { stopClock(); el.textContent = 'Time up'; }
    }, 500);
  };
  $('checkBtn').onclick = () => {
    $('feedback').innerHTML = `<h3>Draft checks</h3>${checksHtml(ta.value, task)}<h3>Mark yourself</h3>
      ${(task.type === 'Comprehension' ? COMP_RUBRIC : RUBRIC).map(([label, max]) => `<label class="rubric"><span>${label}</span><input type="number" min="0" max="${max}" step="0.5" data-max="${max}"> / ${max}</label>`).join('')}
      <p><b>Total: <span id="total">0</span> / 15</b></p><p class="explain"><b>Model points:</b> ${esc(task.points)}</p>${modelHtml(t, i)}`;
    const boxes = [...app.querySelectorAll('[data-max]')];
    boxes.forEach(b => b.oninput = () => $('total').textContent = boxes.reduce((n, x) => n + Math.min(+x.dataset.max, Math.max(0, +x.value || 0)), 0));
  };
  scrollTo(0, 0);
}
G.DESC = { MODELS, analyse, counter, countWords, checksHtml, modelHtml, lab };
})(globalThis);
