/* English bank: vocabulary tables, sentence items, 10 passages, 20 descriptive tasks. */
(function (G) {
const P = s => s.split(';').map(x => x.trim()).filter(Boolean).map(x => x.split('='));

const synonyms = P('abundant=plentiful; adverse=unfavourable; candid=frank; diligent=hardworking; meticulous=very careful; obsolete=outdated; prudent=wise; reluctant=unwilling; lucid=clear; arduous=difficult; benevolent=kind; concise=brief; deter=discourage; eminent=distinguished; feeble=weak; genuine=authentic; hamper=obstruct; impartial=unbiased; jubilant=joyful; keen=eager; lethargic=sluggish; mitigate=lessen; novice=beginner; ominous=threatening; perpetual=everlasting; quaint=old-fashioned and charming; resilient=quick to recover; scrutinise=examine closely; tranquil=calm; ubiquitous=found everywhere; vindicate=clear of blame; wary=cautious; zeal=enthusiasm; augment=increase; brevity=shortness; coerce=compel; dearth=scarcity; elated=delighted; frugal=thrifty; gregarious=sociable; hostile=unfriendly; incessant=nonstop; judicious=sensible; lament=mourn; meagre=scanty; notorious=infamous; obstinate=stubborn; placate=pacify; rectify=correct; solitude=aloneness; tedious=boring; urge=insist; verbose=wordy; wane=decline; adept=skilled; bleak=gloomy; cordial=warm and friendly; docile=submissive; exorbitant=excessive in price; futile=useless; hinder=impede; immense=huge; lenient=merciful; mundane=ordinary; negligent=careless');

const antonyms = P('accept=reject; ancient=modern; artificial=natural; barren=fertile; bold=timid; compulsory=voluntary; conceal=reveal; diminish=enlarge; expand=contract; frequent=rare; generous=miserly; humble=arrogant; include=exclude; liability=asset; optimist=pessimist; permanent=temporary; praise=censure; rigid=flexible; scarce=plentiful; shallow=deep; transparent=opaque; victory=defeat; victim=culprit; surplus=shortage; harmony=discord; guilty=innocent; export=import; emigrate=immigrate; maximum=minimum; ascend=descend; benign=malignant; cheerful=gloomy; chaos=order; condemn=commend; diligent=lazy; encourage=dissuade; fragile=sturdy; genuine=fake; hasten=delay; inferior=superior; knowledge=ignorance; lethargic=energetic; mandatory=optional; novel=hackneyed; obscure=well known; profit=loss; prosperity=poverty; reluctant=willing; sacred=profane; summit=base; tranquil=turbulent; unite=divide; vague=precise; wax (of the moon)=wane; zenith=nadir; abundance=scarcity; acquit=convict; affirm=deny; amateur=professional; antipathy=fondness; arrival=departure; blunt=sharp');

const idioms = P("a blessing in disguise=something good that first seemed bad; a piece of cake=a very easy task; break the ice=start a friendly conversation; burn the midnight oil=work late into the night; cry over spilt milk=regret what cannot be undone; hit the nail on the head=say exactly the right thing; once in a blue moon=very rarely; spill the beans=reveal a secret; at the eleventh hour=at the last moment; bite the bullet=face something unpleasant bravely; beat about the bush=avoid the main point; call a spade a spade=speak plainly; let the cat out of the bag=disclose a secret by mistake; in hot water=in trouble; a red letter day=a memorably happy day; add fuel to the fire=make a bad situation worse; an apple of discord=a cause of quarrel; turn a deaf ear=refuse to listen; keep one's fingers crossed=hope for a good outcome; leave no stone unturned=try every possible way; make hay while the sun shines=use an opportunity while it lasts; the tip of the iceberg=a small visible part of a bigger problem; go the extra mile=do more than expected; pull strings=use influence secretly; read between the lines=find the hidden meaning; sit on the fence=avoid taking sides; a white elephant=a costly and useless possession; to and fro=back and forth; by leaps and bounds=very rapidly; through thick and thin=in good and bad times; in the nick of time=just in time; bury the hatchet=make peace; face the music=accept the consequences; a bolt from the blue=a sudden shock; cut corners=do something cheaply or carelessly to save effort; at loggerheads=in strong disagreement; take with a pinch of salt=not believe completely; on cloud nine=extremely happy; a wild goose chase=a hopeless pursuit; give the cold shoulder=deliberately ignore; blow one's own trumpet=boast about oneself; get cold feet=become nervous and hesitate; the last straw=the final trouble that makes things unbearable; in black and white=in writing; hand in glove=working closely, often in wrongdoing; throw in the towel=admit defeat; see eye to eye=agree fully; under the weather=feeling unwell; the ball is in your court=it is your turn to act; a storm in a teacup=great fuss over a small matter; nip in the bud=stop something at an early stage; make both ends meet=manage within one's income; rain or shine=whatever happens; cost an arm and a leg=be very expensive; play second fiddle=take a less important role; start from scratch=begin from nothing; a dark horse=an unexpected winner; eat humble pie=admit a mistake with humility; take the bull by the horns=tackle a difficulty directly; in a nutshell=very briefly; up in the air=undecided; build castles in the air=daydream about unlikely plans; fish in troubled waters=gain advantage from a confused situation; a fish out of water=a person ill at ease in unfamiliar surroundings; end in smoke=come to nothing; move heaven and earth=make the utmost effort; wash one's hands of=refuse further responsibility; hold one's horses=wait and be patient; on the spur of the moment=without planning; a feather in one's cap=an achievement to be proud of; stand on one's own feet=be independent; out of the woods=free from danger; a hard nut to crack=a difficult problem; break new ground=do something never done before; flog a dead horse=waste effort on a settled matter; hit below the belt=attack unfairly; keep at arm's length=avoid becoming friendly; lose one's head=panic or lose self-control; pay through the nose=pay far too much; smell a rat=suspect something wrong");

const oneWord = P('one who knows everything=omniscient; one who is all powerful=omnipotent; one present everywhere=omnipresent; a person who loves books=bibliophile; one who hates mankind=misanthrope; one who loves mankind=philanthropist; government by the people=democracy; government by a few=oligarchy; government by one with absolute power=autocracy; government by officials=bureaucracy; a speech made without preparation=extempore; a life history written by oneself=autobiography; a life history written by another=biography; that which cannot be read=illegible; that which cannot be corrected=incorrigible; that which cannot be avoided=inevitable; that which cannot be conquered=invincible; that which cannot be heard=inaudible; one who cannot make errors=infallible; fit to be eaten=edible; liable to break easily=brittle; a place where grain is stored=granary; a place where birds are kept=aviary; a place where bees are kept=apiary; a place for keeping fish=aquarium; a home for orphans=orphanage; a study of insects=entomology; a study of birds=ornithology; a study of soil=pedology; a study of ancient things through excavation=archaeology; a study of population statistics=demography; a doctor who treats children=paediatrician; a doctor who treats the skin=dermatologist; one who does not believe in God=atheist; one unsure whether God exists=agnostic; one who eats only plant food=vegetarian; one who eats both plants and flesh=omnivore; a person who speaks two languages=bilingual; one who is indifferent to pleasure and pain=stoic; one who looks at the bright side=optimist; a remedy for all ills=panacea; a word opposite in meaning=antonym; an animal living on land and water=amphibian; happening once a year=annual; happening once in two years=biennial; lasting a very short time=ephemeral; a handwritten book or document=manuscript; an official count of population=census; a list of items to be discussed at a meeting=agenda; a written record of a meeting=minutes; animals of a region=fauna; plants of a region=flora; killing of one\'s own self=suicide; murder of a king=regicide; fear of water=hydrophobia; fear of closed spaces=claustrophobia; one who walks on foot=pedestrian; one who works for no pay=volunteer; a person new to a job=novice; being without a name=anonymous; a book published after the author\'s death is=posthumous; a person who leaves a country to settle elsewhere=emigrant; a sound that can be heard=audible; something no longer in use=obsolete; a medicine that kills pain=analgesic; decision that cannot be changed=irrevocable; one who is unable to pay debts=insolvent; a person with long experience=veteran; a general pardon to offenders=amnesty; a collection of poems=anthology; the art of beautiful handwriting=calligraphy; to free someone from blame=exonerate; one who compiles a dictionary=lexicographer; a person who is fond of fine food=gourmet; a room where goods are stored before sale=stockroom; an office holder without salary=honorary; words written on a tomb=epitaph; a person who is difficult to please=fastidious; one who sacrifices life for a cause=martyr');

/* correct|wrong|wrong|wrong */
const spelling = `accommodate|accomodate|acommodate|accommadate
necessary|neccessary|necesary|neccesary
occurrence|occurence|occurrance|ocurrence
embarrass|embarass|embarras|emberrass
maintenance|maintainance|maintenence|maintanance
privilege|priviledge|privelege|privilage
separate|seperate|separete|seperete
definitely|definately|definitly|defanitely
receipt|reciept|receit|receipet
committee|commitee|comittee|committe
conscientious|consciencious|conscientous|concientious
millennium|millenium|milennium|millennuim
questionnaire|questionaire|questionnair|questionare
bureaucracy|beaurocracy|bureacracy|burocracy
entrepreneur|entreprenuer|enterpreneur|entrepeneur
liaison|liason|liasion|laison
perseverance|perseverence|perserverance|persiverance
supersede|supercede|superceed|superseed
harass|harrass|harras|haras
rhythm|rythm|rhythym|rhythem
consignment|consinement|consignmant|consigment
fumigation|fumigasion|fumegation|fumigetion
perishable|perishible|parishable|perisheble
quarantine|quarentine|quarantene|qurantine
surveillance|surveilance|surveillence|servillance
acquisition|aquisition|acquisation|acquistion
grievance|greivance|grievence|grivance
exaggerate|exagerate|exaggarate|exxagerate
parliament|parliment|parliamant|parlaiment
possession|posession|possesion|posesion
recommend|recomend|reccommend|recommand
schedule|shedule|schedual|scedule
tariff|tarrif|tarif|tarriff
efficient|effecient|efficiant|eficient
warehouse|wearhouse|warehause|werehouse
achievement|acheivement|achievment|achivement
government|goverment|govenment|governmant
environment|enviroment|environmant|envirnoment
beginning|begining|beggining|begginning
independent|independant|indipendent|independint`;

/* sentence|correct|wrong|wrong|wrong|rule */
const blanks = `The manager insisted ___ checking every consignment.|on|at|for|to|"Insist" takes "on".
She has been working here ___ 2019.|since|for|from|by|"Since" marks a starting point.
He is senior ___ me by three years.|to|than|from|over|Senior, junior, superior take "to".
The stock was damaged ___ the heavy rain.|owing to|in spite of|instead of|apart from|"Owing to" shows cause.
No sooner did the truck arrive ___ unloading began.|than|when|then|that|No sooner ... than.
Hardly had he sat down ___ the phone rang.|when|than|then|that|Hardly ... when.
The committee has not yet arrived ___ a decision.|at|on|to|in|Arrive at a decision.
The report must be submitted ___ Friday at the latest.|by|since|until|during|"By" sets a deadline.
If I ___ the manager, I would hire more staff.|were|am|will be|have been|Unreal condition uses "were".
If it had rained, the crop ___ survived.|would have|will have|would|had|Third conditional.
He is good ___ keeping records.|at|in to|on|for to|Good at.
The clerk was accused ___ negligence.|of|for|with|on|Accused of.
The firm is charged ___ misleading buyers.|with|of|for|about|Charged with.
Please refrain ___ smoking in the godown.|from|of|to|against|Refrain from.
The new rules will come ___ force in April.|into|in to the|on|at|Come into force.
She congratulated him ___ his promotion.|on|for|at|with|Congratulate on.
He prefers tea ___ coffee.|to|than|over than|from|Prefer X to Y.
The farmers depend ___ the monsoon.|on|of|at|with|Depend on.
The auditor looked ___ the complaint carefully.|into|after|up to|down|Look into = investigate.
The meeting was put ___ until Monday.|off|out|up with|down|Put off = postpone.
We have run ___ of packing material.|out|off|over|away|Run out of.
They had to call ___ the strike.|off|for|on|at|Call off = cancel.
The fire was put ___ within an hour.|out|off|away|down with|Put out = extinguish.
He cannot put up ___ such delays.|with|to|on|for|Put up with = tolerate.
Neither the officer nor the clerks ___ present.|were|was|is|has|Verb agrees with the nearer subject.
Each of the bags ___ been weighed.|has|have|are|were|"Each" is singular.
The number of complaints ___ fallen.|has|have|are|were|"The number of" is singular.
A number of workers ___ absent today.|are|is|has|was|"A number of" is plural.
By next June, he ___ here for ten years.|will have worked|works|has worked|worked|Future perfect.
The train ___ before we reached the station.|had left|has left|leaves|was leave|Earlier past action takes past perfect.
I look forward to ___ from you.|hearing|hear|heard|have hear|"To" here is a preposition.
The goods are stored ___ the supervision of an officer.|under|below|beneath|down|Under supervision.
He is too weak ___ lift the sack.|to|for|that|so as|Too ... to.
The work was so heavy ___ he needed help.|that|as|than|to|So ... that.
Unless you ___ hard, you will not qualify.|work|do not work|will not work|did not work|"Unless" is already negative.
She as well as her friends ___ coming.|is|are|were|have|The verb agrees with "she".
The inspector asked whether the stacks ___ fumigated.|had been|has been|have been|are being been|Reported speech shifts tense back.
We must comply ___ safety rules.|with|to|by with|for|Comply with.
The loss was attributed ___ poor storage.|to|for|with|on|Attributed to.
He abstained ___ voting.|from|of|to|off|Abstain from.
The price of pulses has risen ___ 8% this month.|by|with|from to|at|"By" shows the margin of change.
This method is superior ___ the old one.|to|than|from|over than|Superior to.
The manager is acquainted ___ the new software.|with|to|of|about to|Acquainted with.
I have no objection ___ your proposal.|to|at|for|on|Objection to.
The warehouse is equipped ___ fire extinguishers.|with|by|of|from|Equipped with.
He has an aptitude ___ mathematics.|for|of|on|with|Aptitude for.
The clerk was absorbed ___ his work.|in|at|on|with in|Absorbed in.
They were prevented ___ entering the yard.|from|to|of|against|Prevent from.
The officer is responsible ___ the stock.|for|of|to do|with|Responsible for a thing.
The rumour turned ___ to be false.|out|up|over|off|Turn out = prove to be.`;

/* partA|partB|partC|error part (A/B/C/N)|explanation */
const errors = `Each of the warehouses|have a separate|register for stock.|B|"Each" takes a singular verb: has.
The furnitures in|the office was|recently replaced.|A|"Furniture" is uncountable.
He is one of the best|officer in|the department.|B|"One of the" takes a plural noun: officers.
I have seen him|yesterday at|the railway station.|A|Use simple past with "yesterday": I saw him.
She does not know|to drive|a forklift.|B|"Know how to drive".
The manager, along with his staff,|are attending|the training today.|B|Subject is "the manager": is attending.
Neither of the two plans|is suitable|for our depot.|N|The sentence is correct.
The scenery of Kashmir|are very|beautiful.|B|"Scenery" is singular: is.
He returned back|from the depot|late at night.|A|"Back" is redundant after "returned".
We discussed about|the new tariff|at length.|A|"Discuss" takes no preposition.
The police has|arrested the|two suspects.|A|"Police" takes a plural verb: have.
If he will come,|we shall start|the inspection.|A|Use simple present in the if-clause: If he comes.
He is more wiser|than his|elder brother.|A|Double comparative.
The news about the merger|is not|yet confirmed.|N|The sentence is correct.
Ten kilometres|are a long distance|to walk.|B|A distance as one unit takes "is".
She has been living|in Pune from|the last five years.|B|Use "for" with a period.
The reason for his absence|is because|he was ill.|B|Say "the reason is that".
One should do|his duty|sincerely.|B|"One" takes "one's".
The clerk gave me|an important|informations.|C|"Information" is uncountable.
No sooner had the bell rung|when the workers|left the yard.|B|"No sooner" pairs with "than".
I am working|in this company|since 2020.|A|Use present perfect continuous: have been working.
The quality of these grains|are not|up to the mark.|B|Subject "quality" is singular.
Mathematics is|my favourite|subject.|N|The sentence is correct.
He did not went|to the office|on Monday.|A|After "did not" use the base form "go".
Neither of the clerks|have submitted|the report.|B|"Neither of" takes a singular verb: has submitted.
Despite of the rain,|the unloading|continued.|A|"Despite" takes no "of".
Between you and I,|the audit was|not satisfactory.|A|After a preposition use "me".
Every one of the sacks|were checked|at the gate.|B|"Every one" takes a singular verb: was checked.
You are requested to|revert back to us|by Monday.|B|"Back" is redundant with "revert".
He is elder than|all the other|clerks here.|A|Use "older than"; "elder" does not take "than".
The number of trucks|waiting outside|is large.|N|The sentence is correct.
Although he is poor,|but he is|honest.|B|Do not use "but" with "although".
Sita is taller|than any girl|in her class.|B|Say "any other girl".
The equipments were|checked before|the shift began.|A|"Equipment" is uncountable.
I would rather|to stay at home|than go out.|B|"Would rather" takes the base verb.
He asked me|that why I was|late.|B|Do not use "that" before a question word.
The officer ordered|for an inquiry|into the loss.|B|The verb "order" takes a direct object without "for".
Bread and butter|are my usual|breakfast.|B|A single dish takes a singular verb: is.
They have been waiting|for the lorry|since morning.|N|The sentence is correct.
Hardly he had reached|the gate when|it started raining.|A|Inversion is needed: Hardly had he reached.
The sheep is|grazing in|the field.|N|The sentence is correct.
Please explain me|the procedure for|issuing receipts.|A|Say "explain to me".
He is junior than|me in|the organisation.|A|"Junior" takes "to".
Every boy and every girl|were given|a certificate.|B|"Every ... and every" takes a singular verb.
She is married with|a warehouse manager|from Nagpur.|A|"Married to".
The stock lying in|these godowns belong|to the Corporation.|B|Subject "stock" is singular: belongs.
My luggages|have been|misplaced.|A|"Luggage" is uncountable.
The teacher as well as|the students is|happy with the result.|N|The verb agrees with "the teacher".
He performed|good in|the written test.|B|Use the adverb "well".
Unless you do not|pay the fee,|you cannot appear.|A|"Unless" is already negative.
I have less|friends than|my brother.|A|Use "fewer" with countable nouns.
This is the man|whom I think|is responsible.|B|"Who" is the subject of "is responsible".
The depot remained closed|due to a strike|for two days.|N|The sentence is correct.
Having finished the work,|the lights were|switched off.|B|Dangling modifier: the subject should be the person who finished.
He availed of|the opportunity|to learn accounts.|A|Standard form is "availed himself of".
Its high time|we upgraded|our records system.|A|"It's" (it is) is required.
The cattle was|grazing near|the warehouse.|A|"Cattle" takes a plural verb.
Walking along the road,|a truck hit|the man.|B|Dangling modifier: the truck was not walking.
I object to|him leaving|without permission.|B|Formal usage needs the possessive: his leaving.
The work has been|completed by the team|successfully.|N|The sentence is correct.`;

/* 10 passages: [text, [ "q|correct|w|w|w|why" x5 ]] */
const passages = [
['Post-harvest losses quietly erode a farmer\'s income. Grain that leaves the field in good condition may lose weight and quality through excess moisture, insects, rodents and rough handling. Scientific warehousing addresses these risks by drying produce before storage, stacking it on dunnage, inspecting it regularly and fumigating when needed. It also offers a financial benefit: a farmer who holds a negotiable warehouse receipt can borrow against the stored produce and sell later, when prices are better, instead of selling immediately after harvest when markets are crowded.',
['What is the main idea of the passage?|Scientific warehousing reduces losses and helps farmers financially|Farmers should never sell their grain|Insects are the only cause of loss|Loans are risky for farmers|Both protection and finance are discussed.','Which is NOT mentioned as a cause of loss?|Theft|Excess moisture|Rodents|Rough handling|Theft does not appear.','A negotiable warehouse receipt allows a farmer to:|borrow against stored produce|avoid drying produce|get free storage|export without duty|Stated in the last sentence.','The word "erode" here means:|gradually reduce|suddenly increase|protect|measure|Losses slowly wear away income.','Markets just after harvest are described as:|crowded|closed|profitable|regulated|Hence prices tend to be low.']],
['Reading is often praised as a source of information, but its deeper value lies in the patience it teaches. A book does not hurry to please. It asks the reader to follow an argument through several pages, to hold one idea in mind while meeting another, and sometimes to admit that an earlier opinion was mistaken. Screens that offer a new item every few seconds train the opposite habit. This is no reason to reject technology; it is a reason to keep a part of the day for slow attention.',
['According to the author, the deeper value of reading is that it:|teaches patience|gives quick entertainment|replaces schooling|improves eyesight|First sentence.','The author\'s attitude to technology is:|balanced|hostile|indifferent|worshipful|He does not reject it.','Screens with constant new items:|train impatience|improve argument skills|encourage slow attention|correct mistakes|They train the opposite habit.','The opposite of "mistaken" in this context is:|correct|doubtful|hurried|forgotten|Mistaken = wrong.','The author recommends:|reserving time for slow attention|giving up all screens|reading only news|avoiding opinions|Last sentence.']],
['Cities depend on a chain that most residents never see. Milk, vegetables and medicines travel from farms and factories through collection centres, refrigerated vehicles and storage units before reaching shops. If temperature rises at any one point, the damage may not be visible until much later. A cold chain is therefore only as strong as its weakest link. Investment in large cold stores is useful, but it achieves little if small collection points lack power or if vehicles wait for hours in the sun.',
['"A cold chain is only as strong as its weakest link" means:|a failure at any stage can spoil the product|only large stores matter|chains are made of metal|transport is unimportant|The whole chain must hold temperature.','Damage from temperature rise may be:|invisible until later|seen at once|always reversible|harmless|Stated directly.','Large cold stores alone:|achieve little if other links fail|solve the whole problem|are useless|raise the temperature|Last sentence.','The word "residents" means:|people who live in a place|shop owners|farm workers|drivers|Resident = inhabitant.','A suitable title is:|The Weakest Link in the Cold Chain|The History of Milk|Why Cities Grow|Sunlight and Health|It captures the argument.']],
['Public servants are often told to follow rules, and rightly so: rules protect citizens from whim and favouritism. Yet a rule is written for the cases its authors could imagine. When an unusual case arrives, mechanical application may defeat the very purpose the rule was meant to serve. The answer is not to ignore it, which would invite the favouritism it prevents. The better course is to apply it where it fits, record honestly where it does not, and ask those with authority to amend it.',
['Rules protect citizens from:|whim and favouritism|taxes|unemployment|technology|First sentence.','Mechanical application of a rule may:|defeat its purpose|always succeed|end favouritism|amend it|Stated in the passage.','The author advises that in unusual cases one should:|record the problem and seek amendment|ignore the rule quietly|refuse all work|invent a private rule|Last sentence.','"Amend" means:|change formally|abolish|obey|hide|Amend = revise.','The tone of the passage is:|reasoned and balanced|sarcastic|humorous|despairing|It weighs both sides.']],
['Millets were once common on Indian plates but gave way to rice and wheat as irrigation and procurement favoured those two. Millets need less water, tolerate heat and grow on poor soils. They are also rich in fibre and minerals. Reviving them is not simply a matter of telling consumers that they are healthy. Farmers will sow them only if a reliable buyer exists, and families will cook them only if they are easy to prepare and reasonably priced.',
['Rice and wheat gained ground because of:|irrigation and procurement support|lower water use|higher fibre|poor soils|First sentence.','Which is NOT a quality of millets mentioned?|Long shelf life|Heat tolerance|Low water need|Richness in minerals|Shelf life is not mentioned.','Farmers will sow millets if:|a reliable buyer exists|consumers are told they are healthy|irrigation stops|wheat is banned|Stated directly.','"Reviving" means:|bringing back into use|exporting|storing|replacing|Revive = restore.','The author suggests that health messages alone are:|not enough|fully sufficient|harmful|illegal|"Not simply a matter of telling consumers".']],
['A young clerk once complained that stock verification was dull, since the figures almost always matched. An older colleague replied that the matching was the achievement. Accurate entries, made on the day goods moved, meant there was nothing to discover later. Where records are written from memory at the end of the week, verification becomes exciting indeed, but the excitement is paid for in losses, disputes and suspicion. Good record keeping is dull in the way that a sound roof is dull.',
['The young clerk found verification dull because:|figures almost always matched|it took a week|records were lost|the roof leaked|First sentence.','The older colleague believed that matching figures were:|an achievement|an accident|a sign of fraud|unimportant|Stated directly.','Entries should be made:|on the day goods move|at week end|from memory|only at audit|Stated in the passage.','The comparison with a sound roof suggests that good records:|work unnoticed by preventing trouble|are expensive to build|need no care|are exciting|A good roof draws no attention.','"Disputes" means:|disagreements|deliveries|discounts|duties|Dispute = quarrel.']],
['Rainwater that falls on a warehouse roof is usually sent straight into a drain. A large shed can shed lakhs of litres in a single monsoon. With gutters, filters and a recharge pit, much of this water can return to the ground or serve for cleaning and fire reserves. The cost is modest when planned during construction and higher when added later. The idea is not new; many old houses had tanks beneath their courtyards. What is new is the scale of roof available today.',
['Rainwater from warehouse roofs is usually:|drained away|sold|stored in silos|used for fumigation|First sentence.','Which use is mentioned?|Fire reserve|Drinking without treatment|Power generation|Cooling silos|Stated in the passage.','The system is cheapest when:|planned during construction|added later|built in summer|left unfiltered|Stated directly.','According to the author, what is new is:|the scale of roof available|the idea of saving rain|the monsoon|the courtyard|Last sentence.','"Modest" here means:|fairly small|shy|huge|hidden|Modest cost = moderate.']],
['Automation in storage is sometimes described as a contest between machines and workers. The reality is more mixed. Conveyors and scanners take over lifting and counting, tasks that injure backs and tire eyes. At the same time, someone must maintain the equipment, resolve the errors it reports and decide what to do with a torn bag that no sensor expected. The workers who gain are those offered training before the machines arrive, not after their old tasks have disappeared.',
['The author views the machine versus worker contest as:|an oversimplification|entirely correct|already decided|irrelevant to storage|"The reality is more mixed."','Which task do conveyors and scanners take over?|Lifting and counting|Deciding on torn bags|Maintaining equipment|Training staff|Stated directly.','Workers benefit most when:|trained before machines arrive|trained after jobs vanish|machines are banned|they count manually|Last sentence.','"Resolve" here means:|settle|record|create|ignore|Resolve errors = fix them.','The torn bag is an example of:|a situation needing human judgement|a sensor success|a training cost|an injury|No sensor expected it.']],
['Trust in a market depends on measurement. A seller who knows that the weighbridge is calibrated, and a buyer who knows that the moisture meter is honest, can agree on a price without quarrelling over the goods themselves. When instruments are doubtful, each side builds the doubt into its offer: the buyer pays less and the seller expects to be cheated. Testing and certification may look like paperwork, but they lower the hidden cost of suspicion for everyone.',
['Trust in a market depends on:|measurement|advertising|location|quarrelling|First sentence.','When instruments are doubtful, the buyer:|pays less|pays more|stops measuring|certifies the goods|Stated directly.','Certification helps by:|lowering the cost of suspicion|adding paperwork only|raising prices|removing sellers|Last sentence.','"Calibrated" means:|checked and adjusted for accuracy|painted|locked|sold|Calibration ensures accuracy.','The best title is:|Honest Measurement, Honest Markets|The History of Paper|How to Bargain|Moisture in Grain|It captures the theme.']],
['Forecasts are rarely exactly right, and this leads some managers to abandon them. That is a mistake. A forecast of arrivals need not be perfect to be useful; it only has to be better than a guess, and its errors must be studied. If a depot expects arrivals to peak in April and they peak in May, the question is why. Each answer improves the next estimate. Planning without any forecast is still forecasting, only with the assumption that tomorrow will look like today.',
['The author thinks abandoning forecasts is:|a mistake|wise|unavoidable|cheap|Stated directly.','A forecast is useful if it is:|better than a guess|always exact|never reviewed|very long|Stated directly.','When a forecast misses, one should:|study why|blame the depot|stop planning|hide the error|Each answer improves the next.','Planning without a forecast assumes:|tomorrow will look like today|arrivals will double|errors are useful|April is busiest|Last sentence.','"Abandon" means:|give up|improve|follow|announce|Abandon = discard.']]
];

const essay = (title, points) => ({ type: 'Essay', words: 250, marks: 15, prompt: 'Write an essay of about 250 words on: "' + title + '"', points });
const letter = (prompt, points) => ({ type: 'Letter / Report', words: 180, marks: 15, prompt, points });

const descriptive = [
 [essay('Role of warehousing in India\'s food security', 'Food security needs availability and access all year, but harvests are seasonal. Warehousing bridges this gap. CWC, State Warehousing Corporations, FCI and private operators store grain for the buffer stock and the public distribution system. Scientific storage limits losses from moisture and pests. Negotiable warehouse receipts let farmers avoid distress sales. Challenges include uneven capacity, reliance on open storage and weak rural access. Way forward: steel silos, cooperative godowns, digital stock tracking and trained staff. Conclude that saved grain is as valuable as grown grain.'),
  letter('As a depot supervisor, write a letter to the Regional Manager reporting seepage in a godown and requesting urgent repair.', 'Sender address and date; designation and address of recipient; subject line; salutation. Para 1: location and date the seepage was noticed. Para 2: stocks at risk and interim steps (shifting stacks, adding dunnage, covering). Para 3: specific request with timeline. Polite close, name and designation.')],
 [essay('Reducing food wastage: everyone\'s responsibility', 'Waste happens at farm, transport, storage, retail and home. It wastes water, land, labour and money while people remain hungry. Government: storage and cold chain. Business: better handling and donation. Households: planned buying and proper storage. Give one local example and end with a clear call to action.'),
  letter('Write a report to your manager on a fire-safety drill conducted at your warehouse.', 'Title; To, From, Date; objective; date, time and participants; sequence of events; observations (what went well, gaps); recommendations; signature.')],
 [essay('Digital payments and the Indian economy', 'UPI growth; convenience and transparency; benefits to small traders; credit history; risks such as fraud, outages and the digital divide; safeguards: awareness, grievance redress, connectivity. Balanced conclusion.'),
  letter('Write a letter to a supplier complaining about damaged packing in a recent consignment.', 'Reference to order and delivery date; number of damaged packages and nature of damage; evidence noted at receipt; remedy sought (replacement or credit) within a set time; courteous but firm tone.')],
 [essay('Climate change and Indian agriculture', 'Erratic monsoon, heat waves, floods, pests; effects on yield, income and prices; adaptation: resilient varieties, micro-irrigation, crop insurance, advisories, millets, better storage. Conclude with shared action.'),
  letter('Write an application to your officer requesting permission to attend a training course on scientific storage.', 'Subject; course name, dates, venue; relevance to duties; arrangement for work during absence; request and thanks.')],
 [essay('Women in the workforce', 'Current participation and its value; barriers: care burden, safety, pay gaps; enablers: education, childcare, flexible work, safe transport, skilling; examples such as self-help groups; conclusion on inclusive growth.'),
  letter('Write a notice-style report on a pest infestation detected in stored pulses and the action taken.', 'When and where detected; pest identified; extent; action: segregation, fumigation by trained staff, safety sealing; follow-up inspection date; preventive recommendations.')],
 [essay('Technology in supply chain management', 'RFID, barcodes, WMS, GPS, sensors; gains in accuracy, speed, traceability; costs, training, cyber risk, job change; phased adoption; conclusion.'),
  letter('Write a letter to the editor about poor road conditions delaying farm produce reaching the market.', 'Sir/Madam; subject; location; effects on farmers and consumers; past complaints; request to authorities; Yours faithfully.')],
 [essay('Cooperatives and rural development', 'Meaning; examples such as dairy cooperatives; pooling of inputs, credit, storage, marketing; problems: politicisation, weak management; reforms: computerisation of credit societies, transparency, training; conclusion.'),
  letter('Draft an email to a client explaining a delay in dispatch and giving a revised schedule.', 'Clear subject; greeting; apology; honest reason; new date; steps to prevent recurrence; contact; sign-off.')],
 [essay('Water conservation: need of the hour', 'Scarcity and groundwater depletion; agriculture as main user; rainwater harvesting, drip irrigation, reuse, leak repair; community role; conclusion.'),
  letter('Write a report on the annual physical stock verification of your depot.', 'Title, date, team; method; book vs physical balance; discrepancies and reasons; condition of stock; recommendations; signatures.')],
 [essay('Public sector enterprises and national development', 'Role in infrastructure, employment, strategic sectors and price stability (include CWC); criticisms: inefficiency, delays; reforms: autonomy, accountability, technology, professional management; balanced conclusion.'),
  letter('Write a letter to a bank manager requesting a certificate of account statement for audit purposes.', 'Sender; date; recipient; subject; account details (masked); period required; purpose; deadline; thanks and signature.')],
 [essay('Skill development for a developed India by 2047', 'Young population; gap between education and jobs; apprenticeships, industry links, digital skills, lifelong learning; role of government, firms and individuals; conclusion tied to 2047.'),
  letter('Write a letter to the police station reporting a theft of goods from a warehouse premises.', 'Facts in order: date, time, place; items and quantity; how discovered; security measures; request to register a complaint and investigate; enclosures; signature.')]
];

G.ENG = { synonyms, antonyms, idioms, oneWord, spelling, blanks, errors, passages, descriptive };
})(globalThis);
