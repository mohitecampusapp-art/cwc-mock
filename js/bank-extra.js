/* Extra items so that the 10 tests do not repeat facts. Same formats as the other banks. */
(function (G) {
const T = (q, e, rows) => ({ q, e, rows: rows.split(';').map(s => s.trim()).filter(Boolean).map(s => s.split('=')) });

G.GK.warehousing.tables.push(T('In storage and inventory, "{k}" means:', '{k}: {v}.',
  'safety stock=extra stock held against uncertainty; lead time=the gap between placing and receiving an order; dead stock=items that have not moved for a long period; stock-out=running out of an item; palletisation=grouping goods on a platform for mechanical handling; fumigation=using toxic gas to kill pests; aeration=passing air through grain to control temperature; shrinkage=loss of stock between records and physical count; throughput=quantity of goods passing through a facility in a period; demurrage=charge for detaining a wagon or vessel beyond free time'));

G.GK.agriculture.tables.push(
  T('{k} is the edible or economic part known botanically or commonly as the:', 'For {k}, it is the {v}.',
    'potato=stem tuber; carrot=tap root; sweet potato=root tuber; onion=bulb; ginger=rhizome; cauliflower=immature flower head (curd); clove=dried flower bud; saffron=stigma and style; cinnamon=bark; groundnut=seed inside a pod'),
  T('Which of these diseases or pests mainly attacks {k}?', '{v} is a major problem of {k}.',
    'rice=blast; wheat=yellow rust; sugarcane=red rot; cotton=pink bollworm; pigeon pea=Fusarium wilt of arhar; potato=late blight; mango=mango hopper; groundnut=tikka leaf spot; coconut=rhinoceros beetle; pearl millet=green ear disease'),
  T('The term "{k}" refers to:', '{k} is {v}.',
    'olericulture=the cultivation of vegetables; pomology=the study of fruit growing; floriculture=the cultivation of flowers; silviculture=the growing of forest trees; vermiculture=the rearing of earthworms; agronomy=the science of field crops and soil management; monoculture=growing a single crop on the same land; crop rotation=growing different crops in sequence on a field; mixed cropping=growing two or more crops together'));

G.GK.economy.tables.push(
  T('The "{k}" is associated with:', 'The {k} relates to {v}.',
    'Narasimham Committee=banking sector reforms; Raja Chelliah Committee=tax reforms; Urjit Patel Committee=the monetary policy framework; Tendulkar Committee=poverty estimation; Kelkar Task Force=direct and indirect tax and FRBM roadmap; Malhotra Committee=insurance sector reforms; Shanta Kumar Committee=restructuring of the Food Corporation of India; Nachiket Mor Committee=financial inclusion and payments banks; Bimal Jalan Committee=the economic capital framework of RBI'),
  T('{k} is published by the:', '{k} is published by the {v}.',
    'World Economic Outlook=International Monetary Fund; World Development Report=World Bank; Human Development Report=United Nations Development Programme; World Investment Report=UNCTAD; Global Competitiveness Report=World Economic Forum; The State of Food and Agriculture=Food and Agriculture Organization; Financial Stability Report (India)=Reserve Bank of India; Consumer Price Index (India)=National Statistics Office'),
  T('In banking and finance, "{k}" means:', '{k}: {v}.',
    'NPA=a loan on which payment is overdue beyond the set period, usually 90 days; bull market=a market with rising prices; bear market=a market with falling prices; IPO=the first public sale of a company\'s shares; dividend=a share of profit paid to shareholders; bond=a debt instrument paying interest; priority sector lending=mandatory bank credit to specified sectors; KYC=verification of a customer\'s identity; CASA=current account and savings account deposits'),
  T('The Indian state of {k} has its capital at:', 'The capital of {k} is {v}.',
    'Sikkim=Gangtok; Mizoram=Aizawl; Nagaland=Kohima; Meghalaya=Shillong; Manipur=Imphal; Tripura=Agartala; Arunachal Pradesh=Itanagar; Chhattisgarh=Raipur; Jharkhand=Ranchi; Odisha=Bhubaneswar'));

G.GK.static.tables.push(
  T('The capital of {k} is:', 'The capital of {k} is {v}.',
    'Australia=Canberra; Canada=Ottawa; Brazil=Brasilia; Turkey=Ankara; New Zealand=Wellington; Switzerland=Bern; Kenya=Nairobi; Vietnam=Hanoi; Argentina=Buenos Aires; Egypt=Cairo; Spain=Madrid; Norway=Oslo; Austria=Vienna; Peru=Lima; Cuba=Havana'),
  T('The deficiency of {k} mainly causes:', 'Deficiency of {k} causes {v}.',
    'vitamin A=night blindness; vitamin B1=beriberi; vitamin B3=pellagra; vitamin D=rickets; vitamin K=delayed blood clotting; iodine=goitre; iron=anaemia; vitamin B12=pernicious anaemia'),
  T('The instrument used to measure {k} is the:', '{k} is measured with the {v}.',
    'atmospheric pressure=barometer; wind speed=anemometer; earthquakes=seismograph; electric current=ammeter; potential difference=voltmeter; density of liquids=hydrometer; altitude=altimeter; blood pressure=sphygmomanometer; very high temperature=pyrometer'),
  T('The chemical symbol of {k} is:', 'The symbol of {k} is {v}.',
    'iron=Fe; gold=Au; silver=Ag; sodium=Na; potassium=K; lead=Pb; tin=Sn; copper=Cu; mercury=Hg; tungsten=W'),
  T('The famous monument "{k}" is located in:', '{k} is in {v}.',
    'Charminar=Hyderabad; Hawa Mahal=Jaipur; Gateway of India=Mumbai; Victoria Memorial=Kolkata; Qutub Minar=Delhi; Gol Gumbaz=Vijayapura; Sun Temple=Konark; Buland Darwaza=Fatehpur Sikri; Bara Imambara=Lucknow; Brihadeeswara Temple=Thanjavur'));

G.COMP.tables.push(
  T('In computing, the term "{k}" means:', '{k}: {v}.',
    'bandwidth=the data carrying capacity of a connection; pixel=the smallest element of a screen image; malware=any malicious software; spam=unwanted bulk messages; server=a computer that provides services to other computers; browser=software used to view web pages; algorithm=a step-by-step procedure to solve a problem; debugging=finding and fixing errors in a program; backup=a spare copy of data for recovery; firmware=software stored permanently in a hardware device; multitasking=running several tasks at the same time; download=copying data from a remote system to your device'),
  T('Which of these best describes a {k}?', 'A {k} is {v}.',
    'repeater=a device that regenerates a weakening signal; switch=a device connecting devices within a LAN using MAC addresses; gateway=a node linking networks that use different protocols; barcode reader=an optical device that reads printed line codes; joystick=a lever used to control movement in games; touchpad=a flat pointing surface on laptops; webcam=a camera that sends live video to a computer; light pen=a pointing device used directly on a screen'),
  T('In MS Office, the feature "{k}" is used to:', '{k} is used to {v}.',
    'Mail Merge=create personalised letters from a data list; Pivot Table=summarise large data sets; Freeze Panes=keep rows or columns visible while scrolling; Format Painter=copy formatting from one place to another; Track Changes=record edits made to a document; Slide Sorter=rearrange slides using thumbnails; Data Validation=restrict what can be typed in a cell; Conditional Formatting=style cells according to their values; Spell Check=find spelling mistakes; Page Break=start content on a new page'));

const add = (o, k, s) => { o[k] += '\n' + s.trim(); };
add(G.ENG, 'blanks', `
The new clerk is not familiar ___ the procedure.|with|to|of|at|Familiar with something.
He was deprived ___ his due promotion.|of|from|off|for|Deprived of.
The goods consist ___ wheat and rice.|of|with|in to|from|Consist of.
She is confident ___ passing the test.|of|for|to|with|Confident of.
The officer was annoyed ___ the delay.|at|of|for|to|Annoyed at something.
If you heat ice, it ___.|melts|would melt|melted|had melted|Zero conditional for facts.
Scarcely had we left ___ it began to hail.|when|than|then|that|Scarcely ... when.
The staff were asked to adhere ___ the schedule.|to|with|on|at|Adhere to.
He has been suffering ___ fever since Monday.|from|with|of|by|Suffer from.
Our depot is situated ___ the national highway.|on|in to|at to|onto|"On" a highway.`);
G.ENG.synonyms.push(['bizarre', 'strange'], ['wretched', 'miserable'], ['dubious', 'doubtful'], ['fortify', 'strengthen'], ['swift', 'rapid']);
G.ENG.oneWord.push(['one who walks in sleep', 'somnambulist']);
})(globalThis);
