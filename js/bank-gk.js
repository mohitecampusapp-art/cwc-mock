/* General Awareness bank.
   TABLES: [question template, explanation template, "key=value; ..."]  wrong options come from the other values.
   MCQ:    "question|correct|wrong1|wrong2|wrong3|explanation"            */
(function (G) {
const T = (q, e, rows) => ({ q, e, rows: rows.split(';').map(s => s.trim()).filter(Boolean).map(s => s.split('=')) });

const warehousingTables = [
  T('What is the usual safe moisture limit for storing {k}?', 'The usual safe storage moisture limit for {k} is about {v}.',
    'paddy and wheat=12%; groundnut pods=7%; mustard seed=8%; soybean=10%; turmeric=9%'),
  T('Which insect or pest is known as the "{k}"?', 'The "{k}" is the common name of {v}.',
    'rice weevil=Sitophilus oryzae; lesser grain borer=Rhyzopertha dominica; khapra beetle=Trogoderma granarium; red flour beetle=Tribolium castaneum; angoumois grain moth=Sitotroga cerealella; pulse beetle=Callosobruchus chinensis; saw-toothed grain beetle=Oryzaephilus surinamensis; rice moth=Corcyra cephalonica; Indian meal moth=Plodia interpunctella; house rat=Rattus rattus'),
  T('In warehousing and logistics, the abbreviation "{k}" stands for:', '{k} = {v}.',
    'FIFO=First In, First Out; LIFO=Last In, First Out; FEFO=First Expired, First Out; SKU=Stock Keeping Unit; EOQ=Economic Order Quantity; JIT=Just In Time; CFS=Container Freight Station; ICD=Inland Container Depot; 3PL=Third Party Logistics; RFID=Radio Frequency Identification; WMS=Warehouse Management System; CAP=Cover and Plinth; e-NWR=Electronic Negotiable Warehouse Receipt; WDRA=Warehousing Development and Regulatory Authority; FCI=Food Corporation of India; CONCOR=Container Corporation of India; FSSAI=Food Safety and Standards Authority of India; TPDS=Targeted Public Distribution System; ABC analysis=Always Better Control analysis; VED analysis=Vital, Essential, Desirable analysis; FSN analysis=Fast, Slow and Non-moving analysis; GRN=Goods Received Note; MOQ=Minimum Order Quantity; BOL=Bill of Lading')
];

const warehousingMCQ = `
In which year was the Central Warehousing Corporation established?|1957|1965|1949|1972|CWC was set up in March 1957.
CWC functions under which Union Ministry?|Ministry of Consumer Affairs, Food and Public Distribution|Ministry of Agriculture and Farmers Welfare|Ministry of Commerce and Industry|Ministry of Cooperation|CWC is under the Department of Food and Public Distribution.
CWC is currently governed by which Act?|Warehousing Corporations Act, 1962|Essential Commodities Act, 1955|Warehousing Act, 2007|Food Corporations Act, 1964|The 1962 Act replaced the Agricultural Produce (Development and Warehousing) Corporations Act, 1956.
The Warehousing (Development and Regulation) Act was passed in:|2007|1962|1999|2013|The 2007 Act made warehouse receipts negotiable and provided for WDRA.
WDRA came into existence in:|2010|2002|2007|2016|WDRA was constituted on 26 October 2010 under the 2007 Act.
The headquarters of CWC is in:|New Delhi|Mumbai|Nagpur|Hyderabad|CWC's corporate office is in New Delhi.
According to CWC's 2026 recruitment advertisement, how many warehouses did CWC operate as on 30 June 2026?|967|467|1,567|267|The advertisement states 967 warehouses with about 154 lakh MT capacity.
State Warehousing Corporations are jointly owned by the State Government and:|Central Warehousing Corporation|Food Corporation of India|NABARD|Reserve Bank of India|CWC and the State Government share the equity, generally 50:50.
The Food Corporation of India was set up under the:|Food Corporations Act, 1964|Warehousing Corporations Act, 1962|Essential Commodities Act, 1955|Companies Act, 1956|FCI began functioning in 1965 under the 1964 Act.
CAP storage mainly refers to:|Open storage on plinths with covers|Storage in sealed steel silos|Cold storage below 0 degrees|Underground pit storage|CAP = Cover and Plinth, used as a temporary open storage method.
Which fumigant is most commonly used in food grain warehouses in India?|Aluminium phosphide|Chlorine gas|Sulphur hexafluoride|Carbon monoxide|Aluminium phosphide releases phosphine gas.
Aluminium phosphide releases which gas on contact with moisture?|Phosphine|Ammonia|Methane|Hydrogen sulphide|Phosphine is highly toxic, so only trained persons may fumigate.
Dunnage in a warehouse is used mainly to:|Prevent moisture rising from the floor into stacks|Increase the weight of bags|Label the consignments|Fumigate the stacks|Wooden crates, poly sheets or bamboo mats keep stacks off the floor.
A warehouse licensed to store imported goods before payment of customs duty is a:|Bonded warehouse|Cold storage|Field warehouse|Distribution centre|Duty is paid when goods are cleared from the bonded warehouse.
A negotiable warehouse receipt can be:|Transferred by endorsement and used to obtain a loan|Used only as a gate pass|Cancelled by any bank|Used only by the government|It lets farmers pledge stored produce instead of making a distress sale.
The regulator of negotiable warehouse receipts in India is:|WDRA|SEBI|IRDAI|FSSAI|WDRA registers warehouses that issue negotiable warehouse receipts.
Which Act was enacted to control the production, supply and distribution of essential goods?|Essential Commodities Act, 1955|Consumer Protection Act, 2019|Competition Act, 2002|Warehousing Act, 2007|The 1955 Act allows stock limits to check hoarding.
The National Food Security Act was enacted in:|2013|2005|2009|2016|NFSA 2013 covers up to 75% rural and 50% urban population.
Under NFSA, priority households are entitled to how much foodgrain per person per month?|5 kg|10 kg|3 kg|15 kg|Antyodaya households get 35 kg per household per month.
Under Antyodaya Anna Yojana, each household is entitled to:|35 kg of foodgrain per month|5 kg per month|50 kg per month|20 kg per month|AAY targets the poorest of poor families.
The stock of foodgrains kept to meet emergencies and supply the PDS is called:|Buffer stock|Safety deposit|Margin stock|Dead stock|FCI and state agencies maintain it in the central pool.
"Economic cost" of foodgrain to FCI includes MSP plus:|Procurement incidentals and distribution costs|Only transport cost|Only export duty|Retail profit|Economic cost = MSP + procurement incidentals + distribution cost.
Silos are best described as:|Tall or bulk storage structures for grain|Refrigerated trucks|Weighing machines|Moisture meters|Steel silos allow mechanised bulk handling with low losses.
Which instrument measures relative humidity of air?|Hygrometer|Hydrometer|Lactometer|Anemometer|A hydrometer measures the density of liquids.
Aflatoxin in stored grain and groundnut is produced by:|Aspergillus fungi|Bacteria of the genus Bacillus|Weevils|Rats|Aspergillus flavus grows in moist, warm storage.
Which vertebrate pests cause losses in godowns both by eating and contaminating grain?|Rodents|Earthworms|Frogs|Snails|Rodent-proofing and baiting are standard controls.
Cold chain is most essential for:|Perishable produce, dairy and vaccines|Cement|Coal|Iron ore|It maintains low temperature from production to consumption.
Cross-docking means:|Moving inbound goods directly to outbound transport with little or no storage|Storing goods for over a year|Docking two ships together|Repacking damaged stock|It cuts holding cost and time.
The reorder level of stock is normally equal to:|Lead time demand plus safety stock|Maximum stock minus EOQ|Only the safety stock|Average stock multiplied by two|Order is placed when stock falls to this level.
Kisan Rail services were introduced mainly to transport:|Perishable farm produce|Fertilizers|Coal|Farm machinery|The first Kisan Rail ran in August 2020.
Which is a controlled-atmosphere storage method?|Hermetic storage|Sun drying|Winnowing|Threshing|Airtight storage lowers oxygen and raises carbon dioxide, killing insects.
Pradhan Mantri Kisan SAMPADA Yojana is implemented by the Ministry of:|Food Processing Industries|Consumer Affairs|Rural Development|Textiles|It supports food processing and cold chain infrastructure.
The Agriculture Infrastructure Fund of Rs 1 lakh crore mainly finances:|Post-harvest management infrastructure such as warehouses|Crop insurance premium|Free seeds|Farm loan waivers|Launched in 2020 with interest subvention on loans.
`;

const agriTables = [
  T('The {k} is associated mainly with increased production of:', 'The {k} relates to {v}.',
    'White Revolution=milk; Blue Revolution=fish; Yellow Revolution=oilseeds; Pink Revolution=meat and prawns; Golden Revolution=fruits and honey; Silver Revolution=eggs; Brown Revolution=leather and cocoa; Grey Revolution=fertilisers'),
  T('The {k} is located at:', 'The {k} is at {v}.',
    'National Dairy Research Institute=Karnal; National Rice Research Institute=Cuttack; Indian Grain Storage Management and Research Institute=Hapur; Central Potato Research Institute=Shimla; Indian Institute of Sugarcane Research=Lucknow; Central Institute for Cotton Research=Nagpur; Indian Institute of Pulses Research=Kanpur; Central Food Technological Research Institute=Mysuru; Indian Institute of Spices Research=Kozhikode; International Rice Research Institute=Los Banos; Central Tobacco Research Institute=Rajahmundry; Indian Institute of Horticultural Research=Bengaluru; Central Arid Zone Research Institute=Jodhpur'),
  T('Which of these is the scientific name of {k}?', 'The scientific name of {k} is {v}.',
    'rice=Oryza sativa; wheat=Triticum aestivum; maize=Zea mays; gram (chickpea)=Cicer arietinum; pigeon pea=Cajanus cajan; groundnut=Arachis hypogaea; soybean=Glycine max; sugarcane=Saccharum officinarum; potato=Solanum tuberosum; mustard=Brassica juncea; pearl millet=Pennisetum glaucum; sorghum=Sorghum bicolor; finger millet=Eleusine coracana; tea=Camellia sinensis; jute (white)=Corchorus capsularis; sunflower=Helianthus annuus'),
  T('Deficiency of which nutrient causes {k}?', '{k} is caused by deficiency of {v}.',
    'Khaira disease of rice=zinc; whiptail of cauliflower=molybdenum; heart rot of sugar beet=boron; grey speck of oats=manganese; reclamation disease of cereals=copper'),
  T('{k} is mainly a:', '{k} is a {v}.',
    'Rhizobium=nitrogen-fixing bacterium in legume root nodules; urea=nitrogen fertiliser; muriate of potash=potassium fertiliser; single super phosphate=phosphorus fertiliser; gypsum=amendment for alkaline soils; agricultural lime=amendment for acidic soils; Trichoderma=fungal biocontrol agent; Azolla=water fern used as biofertiliser; 2,4-D=selective herbicide'),
  T('Which state is the largest producer of {k} in India (recent official estimates)?', '{v} leads in {k} production.',
    'saffron=Jammu and Kashmir; natural rubber=Kerala; coffee=Karnataka; tea=Assam; jute=West Bengal; bajra=Rajasthan; onion=Maharashtra; groundnut=Gujarat; soybean=Madhya Pradesh')
];

const agriMCQ = `
Which of these is a kharif crop?|Paddy|Wheat|Mustard|Gram|Kharif crops are sown with the monsoon.
Which of these is a rabi crop?|Wheat|Cotton|Jute|Soybean|Rabi crops are sown in winter and harvested in spring.
Which of these is typically a zaid crop?|Watermelon|Wheat|Arhar|Jute|Zaid is the short summer season between rabi and kharif.
Minimum Support Prices are announced by the Government on the recommendation of the:|Commission for Agricultural Costs and Prices|NITI Aayog|Finance Commission|Reserve Bank of India|CACP recommends; the Cabinet Committee on Economic Affairs approves.
How many crops have mandated MSPs (excluding the FRP crop, sugarcane)?|22|14|6|40|14 kharif, 6 rabi and 2 commercial crops.
The price fixed by the Centre for sugarcane is called:|Fair and Remunerative Price|Minimum Export Price|Issue Price|Market Intervention Price|States may announce a higher State Advised Price.
NABARD was established in:|1982|1969|1975|1991|NABARD was set up on 12 July 1982.
NABARD was set up on the recommendation of which committee?|Sivaraman Committee|Narasimham Committee|Kelkar Committee|Rangarajan Committee|The B. Sivaraman Committee recommended it.
e-NAM is:|An electronic national agriculture market portal|A crop insurance scheme|A soil testing kit|A fertiliser subsidy card|Launched in April 2016 to link APMC mandis.
PM-KISAN provides eligible farmer families income support of:|Rs 6,000 per year|Rs 2,000 per year|Rs 12,000 per year|Rs 500 per year|Paid in three instalments of Rs 2,000.
Pradhan Mantri Fasal Bima Yojana is a:|Crop insurance scheme|Irrigation scheme|Food processing scheme|Dairy scheme|Launched in 2016.
Under PMFBY, the maximum farmer premium for kharif food and oilseed crops is:|2%|1.5%|5%|10%|2% kharif, 1.5% rabi, 5% commercial and horticultural crops.
The Kisan Credit Card scheme was introduced in:|1998|1988|2004|2014|It gives farmers timely short-term credit.
The Soil Health Card scheme was launched in:|2015|2005|2010|2019|Launched at Suratgarh, Rajasthan, in February 2015.
"Per Drop More Crop" is associated with:|Pradhan Mantri Krishi Sinchayee Yojana|PM-KISAN|e-NAM|MGNREGA|It promotes drip and sprinkler irrigation.
Which soil is most suitable for cotton?|Black soil|Laterite soil|Desert soil|Mountain soil|Black (regur) soil retains moisture.
Growing crops without soil in nutrient solution is called:|Hydroponics|Sericulture|Apiculture|Olericulture|Water supplies the dissolved nutrients.
Rearing of silkworms is known as:|Sericulture|Apiculture|Pisciculture|Viticulture|Sericulture gives raw silk.
Rearing of honey bees is:|Apiculture|Floriculture|Aquaculture|Sericulture|Apis = bee.
Cultivation of grapes is called:|Viticulture|Horticulture of nuts|Silviculture|Pomology of citrus|Viticulture is grape growing.
The ideal pH range for most crops is:|6.0 to 7.5|3.0 to 4.0|8.5 to 9.5|10 to 11|Most nutrients are available near neutral pH.
The N:P:K content of urea is mainly:|46% nitrogen|18% nitrogen|60% potash|16% phosphate|Urea is the most concentrated solid nitrogen fertiliser in common use.
Father of the Green Revolution in India is:|M.S. Swaminathan|Verghese Kurien|C. Subramaniam|Raj Krishna|Swaminathan led the high-yielding variety programme.
Operation Flood was associated with:|Dr Verghese Kurien|Dr M.S. Swaminathan|Dr B.P. Pal|Dr Hiralal Chaudhuri|It made India the largest milk producer.
India is the world's largest producer of:|Milk|Wheat|Maize|Soybean|India has led world milk output for over two decades.
National Farmers' Day (Kisan Diwas) is observed on:|23 December|2 October|14 November|5 June|It marks the birth anniversary of Chaudhary Charan Singh.
World Food Day is observed on:|16 October|7 April|22 April|5 December|FAO was founded on 16 October 1945.
World Soil Day is observed on:|5 December|22 March|5 June|16 September|Proclaimed by the UN.
The International Year of Millets was:|2023|2019|2021|2025|Proposed by India.
Which crop group is called "nutri-cereals"?|Millets|Pulses|Oilseeds|Spices|Millets are rich in fibre and micronutrients.
Which irrigation method saves the most water?|Drip irrigation|Flood irrigation|Furrow irrigation|Basin irrigation|Water is applied directly to the root zone.
Zero tillage means:|Sowing without ploughing the field|Growing without seeds|Farming without water|Harvesting by hand|It saves fuel and conserves soil moisture.
The agency that procures pulses and oilseeds under price support is mainly:|NAFED|SEBI|TRIFED only|NHAI|NAFED is the cooperative marketing federation.
The Jute Corporation of India undertakes price support for:|Raw jute|Raw cotton|Raw silk|Raw rubber|It procures jute at MSP.
The Cotton Corporation of India is under the Ministry of:|Textiles|Agriculture|Commerce|Cooperation|CCI undertakes MSP operations in cotton.
Winnowing is used to:|Separate grain from chaff|Sow seeds|Apply fertiliser|Dry vegetables in ovens|Moving air blows away the lighter chaff.
`;

const econTables = [
  T('In economics, "{k}" refers to:', '{k}: {v}.',
    'inflation=a sustained rise in the general price level; deflation=a sustained fall in the general price level; stagflation=high inflation with stagnant output and unemployment; disinflation=a slowdown in the rate of inflation; fiscal deficit=total expenditure minus total receipts excluding borrowings; revenue deficit=revenue expenditure minus revenue receipts; primary deficit=fiscal deficit minus interest payments; repo rate=the rate at which RBI lends to banks against securities; standing deposit facility=a window where banks park surplus funds with RBI without collateral; cash reserve ratio=the share of deposits banks keep as cash with RBI; statutory liquidity ratio=the share of deposits banks keep in liquid assets such as government securities; open market operations=purchase and sale of government securities by RBI; GDP=the value of final goods and services produced within a country in a period; monopoly=a market with a single seller; monopsony=a market with a single buyer; oligopoly=a market with a few large sellers; dumping=selling abroad below the price charged at home; devaluation=an official lowering of a currency\'s external value; disinvestment=sale of government equity in public enterprises; Giffen good=a good whose demand rises when its price rises; opportunity cost=the value of the next best alternative forgone; crowding out=government borrowing reducing private investment; current account deficit=excess of current payments over current receipts from abroad'),
  T('{k} is the regulator of:', '{k} regulates {v}.',
    'SEBI=the securities market; IRDAI=the insurance sector; PFRDA=pension funds; TRAI=telecom services; CCI=competition and anti-trust matters; CERC=inter-state electricity tariffs; RERA=the real estate sector; IBBI=insolvency and bankruptcy professionals'),
  T('The headquarters of the {k} is in:', 'The {k} is headquartered in {v}.',
    'International Monetary Fund and World Bank=Washington D.C.; World Trade Organization=Geneva; Food and Agriculture Organization=Rome; Asian Development Bank=Manila; New Development Bank=Shanghai; Asian Infrastructure Investment Bank=Beijing; OPEC=Vienna; OECD=Paris; International Maritime Organization=London; UN Environment Programme=Nairobi; SAARC=Kathmandu; ASEAN=Jakarta'),
  T('The currency of {k} is the:', 'The currency of {k} is the {v}.',
    'Japan=yen; China=yuan (renminbi); South Korea=won; Thailand=baht; Malaysia=ringgit; Bangladesh=taka; Bhutan=ngultrum; Myanmar=kyat; Vietnam=dong; South Africa=rand; Brazil=real; Russia=rouble; Switzerland=franc; Saudi Arabia=riyal; Iran=rial; Israel=shekel; Turkey=lira; Poland=zloty; Mongolia=tugrik; Cambodia=riel')
];

const econMCQ = `
The Reserve Bank of India was established in:|1935|1949|1921|1955|RBI began on 1 April 1935.
RBI was nationalised in:|1949|1935|1969|1980|Nationalised on 1 January 1949.
Fourteen major banks were nationalised in:|1969|1949|1980|1991|Six more followed in 1980.
One-rupee notes are issued by the:|Government of India|Reserve Bank of India|State Bank of India|SEBI|They carry the Finance Secretary's signature.
India's inflation target under flexible inflation targeting is:|4% with a band of plus or minus 2%|2% with a band of 1%|6% with a band of 2%|5% with no band|The target is measured by CPI.
The Monetary Policy Committee has how many members?|6|5|7|9|Three from RBI and three external members.
GST was introduced in India on:|1 July 2017|1 April 2016|1 January 2018|8 November 2016|Enabled by the 101st Constitutional Amendment.
The GST Council is chaired by the:|Union Finance Minister|Prime Minister|RBI Governor|President|It is set up under Article 279A.
Under GST rate rationalisation effective 22 September 2025, the two main slabs are:|5% and 18%|12% and 28%|8% and 16%|3% and 15%|A separate higher rate applies to certain sin and luxury goods.
NITI Aayog replaced the Planning Commission on:|1 January 2015|26 January 2014|15 August 2016|1 April 2017|The Prime Minister is its chairperson.
The Finance Commission is constituted under which Article?|280|148|324|352|It is normally constituted every five years.
The Chairman of the Sixteenth Finance Commission is:|Arvind Panagariya|N.K. Singh|Y.V. Reddy|Vijay Kelkar|Its award period is 2026-31.
The First Five Year Plan began in:|1951|1947|1956|1961|It focused on agriculture.
The Economic Survey is prepared by the:|Department of Economic Affairs, Ministry of Finance|NITI Aayog|RBI|National Statistics Office|Prepared under the Chief Economic Adviser.
The Union Budget is referred to in the Constitution as the:|Annual Financial Statement|Appropriation Account|Money Plan|Fiscal Report|Article 112.
Which is a direct tax?|Income tax|GST|Customs duty|Excise duty|Its burden cannot be shifted.
Which index is used as RBI's inflation target measure?|Consumer Price Index (Combined)|Wholesale Price Index|GDP deflator|Producer Price Index|CPI-C is published by the NSO.
SIDBI mainly finances:|Micro, small and medium enterprises|Large ports|Farm cooperatives only|Foreign governments|Small Industries Development Bank of India.
The apex institution for export-import finance in India is:|EXIM Bank|NABARD|NHB|MUDRA|Established in 1982.
The top loan category under Pradhan Mantri MUDRA Yojana introduced in 2024 is:|Tarun Plus, up to Rs 20 lakh|Kishor, up to Rs 1 crore|Shishu, up to Rs 5 lakh|Tarun, up to Rs 2 crore|Tarun Plus extends loans from Rs 10 lakh to Rs 20 lakh.
UPI in India is operated by:|National Payments Corporation of India|SEBI|SBI|Ministry of Finance|NPCI launched UPI in 2016.
The minimum amount for an RTGS transaction is:|Rs 2 lakh|Rs 1|Rs 50,000|Rs 10 lakh|NEFT has no minimum.
Deposit insurance by DICGC covers each depositor per bank up to:|Rs 5 lakh|Rs 1 lakh|Rs 10 lakh|Rs 50 lakh|Raised from Rs 1 lakh in 2020.
A central bank raising the repo rate generally aims to:|Control inflation|Increase money supply|Reduce exports|Raise tax revenue|Costlier borrowing cools demand.
The Lorenz curve shows:|Inequality in income distribution|Inflation and unemployment|Tax rate and revenue|Price and supply|The Gini coefficient is derived from it.
The Phillips curve relates:|Inflation and unemployment|Income and savings|Price and quantity supplied|Tax and revenue|It shows a short-run trade-off.
`;

const staticTables = [
  T('Which Article of the Indian Constitution deals with {k}?', '{v} deals with {k}.',
    'equality before law=Article 14; abolition of untouchability=Article 17; protection of life and personal liberty=Article 21; the right to education=Article 21A; constitutional remedies=Article 32; organisation of village panchayats=Article 40; the Uniform Civil Code=Article 44; fundamental duties=Article 51A; the Election Commission=Article 324; financial emergency=Article 360; amendment of the Constitution=Article 368; the Comptroller and Auditor General=Article 148; the Attorney General=Article 76; a money bill definition=Article 110; President\'s Rule in a state=Article 356; national emergency=Article 352; the Union Public Service Commission=Article 315; the pardoning power of the President=Article 72'),
  T('The classical or well-known dance form "{k}" belongs mainly to:', '{k} is from {v}.',
    'Bharatanatyam=Tamil Nadu; Kathakali=Kerala; Kuchipudi=Andhra Pradesh; Odissi=Odisha; Sattriya=Assam; Cheraw=Mizoram; Garba=Gujarat; Lavani=Maharashtra; Bhangra=Punjab; Ghoomar=Rajasthan; Yakshagana=Karnataka; Chhau (Purulia)=West Bengal'),
  T('The {k} is a dam/project on which river?', 'The {k} is on the {v}.',
    'Hirakud Dam=Mahanadi; Sardar Sarovar Dam=Narmada; Bhakra Dam=Sutlej; Tehri Dam=Bhagirathi; Nagarjuna Sagar Dam=Krishna; Mettur Dam=Cauvery; Ukai Dam=Tapi; Gandhi Sagar Dam=Chambal; Rihand Dam=Rihand; Farakka Barrage=Ganga; Pong Dam=Beas; Salal Project=Chenab'),
  T('{k} National Park is located in:', '{k} National Park is in {v}.',
    'Kaziranga=Assam; Jim Corbett=Uttarakhand; Gir=Gujarat; Kanha=Madhya Pradesh; Sundarbans=West Bengal; Periyar=Kerala; Ranthambore=Rajasthan; Simlipal=Odisha; Bandipur=Karnataka; Dudhwa=Uttar Pradesh; Keibul Lamjao=Manipur; Hemis=Ladakh'),
  T('Who wrote "{k}"?', '"{k}" was written by {v}.',
    'Gitanjali=Rabindranath Tagore; Discovery of India=Jawaharlal Nehru; Anandamath=Bankim Chandra Chattopadhyay; Godan=Premchand; Wings of Fire=A.P.J. Abdul Kalam; India Wins Freedom=Maulana Abul Kalam Azad; Arthashastra=Kautilya; Gita Rahasya=Bal Gangadhar Tilak; The God of Small Things=Arundhati Roy; Train to Pakistan=Khushwant Singh'),
  T('Who was associated with {k}?', '{k}: {v}.',
    'founding the Brahmo Samaj=Raja Ram Mohan Roy; founding the Arya Samaj=Swami Dayanand Saraswati; founding the Ramakrishna Mission=Swami Vivekananda; founding the Satyashodhak Samaj=Jyotirao Phule; founding the Indian National Army\'s revival in 1943=Subhas Chandra Bose; the Bardoli Satyagraha=Vallabhbhai Patel; founding the Servants of India Society=Gopal Krishna Gokhale; founding the Aligarh college (MAO College)=Syed Ahmed Khan; founding the Ghadar Party as first president=Sohan Singh Bhakna; the Bhoodan movement=Vinoba Bhave')
];

const staticMCQ = `
The Battle of Plassey was fought in:|1757|1764|1857|1526|Siraj-ud-Daulah was defeated by the East India Company.
The Indian National Congress was founded in:|1885|1857|1905|1920|The first session was in Bombay.
The Jallianwala Bagh massacre took place in:|1919|1905|1930|1942|13 April 1919, Amritsar.
The Dandi March began in:|1930|1920|1942|1919|It started the Civil Disobedience Movement.
The Quit India Movement was launched in:|1942|1939|1930|1946|Launched in August 1942.
The Constitution of India was adopted on:|26 November 1949|26 January 1950|15 August 1947|9 December 1946|It came into force on 26 January 1950.
The Chairman of the Drafting Committee of the Constitution was:|B.R. Ambedkar|Rajendra Prasad|Jawaharlal Nehru|B.N. Rau|Rajendra Prasad presided over the Constituent Assembly.
The maximum strength of the Rajya Sabha is:|250|245|552|238|238 elected plus 12 nominated.
The minimum age to be a member of the Lok Sabha is:|25 years|18 years|30 years|35 years|For Rajya Sabha it is 30.
The longest river entirely within peninsular India is the:|Godavari|Krishna|Narmada|Mahanadi|About 1,465 km.
The Tropic of Cancer does NOT pass through:|Odisha|Gujarat|Tripura|Jharkhand|It crosses eight states; Odisha is not one.
The highest peak entirely within India's undisputed territory is:|Nanda Devi|Anamudi|Guru Shikhar|Dodabetta|Nanda Devi is in Uttarakhand.
The Ten Degree Channel separates:|Andaman Islands and Nicobar Islands|India and Sri Lanka|Lakshadweep and Maldives|India and Myanmar|It lies in the Bay of Bengal.
The largest state of India by area is:|Rajasthan|Madhya Pradesh|Maharashtra|Uttar Pradesh|About 3.42 lakh sq km.
Vitamin C deficiency causes:|Scurvy|Rickets|Beriberi|Night blindness|Citrus fruits are rich in vitamin C.
The SI unit of force is the:|Newton|Joule|Pascal|Watt|F = ma.
The gas most abundant in Earth's atmosphere is:|Nitrogen|Oxygen|Carbon dioxide|Argon|About 78%.
The chemical formula of common salt is:|NaCl|KCl|Na2CO3|CaCO3|Sodium chloride.
India's first satellite was:|Aryabhata|Bhaskara|Rohini|INSAT-1A|Launched in 1975.
Chandrayaan-3 landed on the Moon on:|23 August 2023|22 October 2008|14 July 2023|2 September 2023|India observes 23 August as National Space Day.
The Bharat Ratna was first awarded in:|1954|1950|1947|1961|Rajagopalachari, Radhakrishnan and C.V. Raman were the first recipients.
World Environment Day is observed on:|5 June|22 April|16 September|21 March|Since the 1970s, following the Stockholm Conference.
The number of players of one side on the field in kho-kho (standard play) is:|9 chasers|5|11|15|Eight sit and one actively chases.
`;

/* Current affairs: keep verified; update before the exam. */
const currentMCQ = `
Who is the Governor of the Reserve Bank of India (December 2026)?|Sanjay Malhotra|Shaktikanta Das|Urjit Patel|Michael Patra|Sanjay Malhotra took office in December 2024.
Who is the Chief Justice of India (December 2026)?|Justice Surya Kant|Justice B.R. Gavai|Justice Sanjiv Khanna|Justice D.Y. Chandrachud|Justice Surya Kant is the 53rd CJI.
Who is the Chief Election Commissioner of India (December 2026)?|Gyanesh Kumar|Rajiv Kumar|Sushil Chandra|Sunil Arora|Gyanesh Kumar is the 26th CEC.
The Union Budget 2026-27 was presented on:|1 February 2026|28 February 2026|1 April 2026|31 January 2026|Presented by Nirmala Sitharaman.
The fiscal deficit target in Budget 2026-27 is:|4.3% of GDP|5.1% of GDP|3.0% of GDP|4.9% of GDP|Down from a revised 4.4% in 2025-26.
The revenue deficit target in Budget 2026-27 is:|1.5% of GDP|3.5% of GDP|0.5% of GDP|2.9% of GDP|Same as the 2025-26 revised estimate.
Capital expenditure proposed in Budget 2026-27 is about:|Rs 12.2 lakh crore|Rs 5.5 lakh crore|Rs 20 lakh crore|Rs 7.5 lakh crore|A key focus on infrastructure.
Total expenditure in Budget 2026-27 is about:|Rs 53.5 lakh crore|Rs 39.5 lakh crore|Rs 71 lakh crore|Rs 25 lakh crore|Net tax receipts are about Rs 28.7 lakh crore.
The debt-to-GDP ratio projected in Budget 2026-27 is about:|55.6%|72.1%|40.0%|64.8%|Budget estimate for 2026-27.
The MSP of wheat for Rabi Marketing Season 2026-27 is:|Rs 2,585 per quintal|Rs 2,275 per quintal|Rs 2,425 per quintal|Rs 3,100 per quintal|Up Rs 160 from Rs 2,425.
The increase in wheat MSP for RMS 2026-27 over the previous season was:|Rs 160|Rs 40|Rs 300|Rs 425|From Rs 2,425 to Rs 2,585.
The MSP of common paddy for Kharif Marketing Season 2026-27 is:|Rs 2,441 per quintal|Rs 2,183 per quintal|Rs 2,369 per quintal|Rs 2,800 per quintal|Up Rs 72 from Rs 2,369.
Which country won the FIFA World Cup 2026?|Spain|Argentina|France|Brazil|Spain beat Argentina 1-0 after extra time.
The FIFA World Cup 2026 was co-hosted by:|USA, Canada and Mexico|Spain, Portugal and Morocco|Qatar and Saudi Arabia|Argentina, Uruguay and Paraguay|It was the first 48-team World Cup.
The 2026 Winter Olympics were held in:|Italy (Milan-Cortina)|China (Beijing)|France (the Alps)|Switzerland (St. Moritz)|Held in February 2026.
Which country won the most gold medals at the 2026 Winter Olympics?|Norway|United States|Germany|Canada|Norway topped the medal table.
India won the ICC Women's Cricket World Cup 2025 by defeating:|South Africa|Australia|England|New Zealand|India's first women's ODI World Cup title.
Which country won the ICC Men's T20 World Cup 2026?|India|New Zealand|Australia|South Africa|India beat New Zealand in the final.
The 2025 Nobel Peace Prize was awarded to:|Maria Corina Machado|Narges Mohammadi|Nihon Hidankyo|Malala Yousafzai|Awarded for work for democratic rights in Venezuela.
The 2025 Nobel Prize in Literature went to:|Laszlo Krasznahorkai|Han Kang|Jon Fosse|Annie Ernaux|He is a Hungarian author.
COP30, the 2025 UN climate conference, was held in:|Belem, Brazil|Baku, Azerbaijan|Dubai, UAE|Glasgow, UK|Held in November 2025.
The 2025 G20 Summit was hosted by:|South Africa|India|Brazil|Indonesia|Held in Johannesburg.
The 2026 Commonwealth Games were hosted by:|Glasgow|Birmingham|Ahmedabad|Melbourne|Ahmedabad is to host the 2030 Games.
The BRICS chair for 2026 is:|India|Russia|Brazil|China|India holds the 2026 chairship.
Which city was chosen to host the 2030 Commonwealth Games?|Ahmedabad|Bhubaneswar|Hyderabad|Pune|Confirmed in November 2025.
The Viksit Bharat target year is:|2047|2030|2040|2075|It marks 100 years of Independence.
The 2025 ICC Champions Trophy was won by:|India|New Zealand|Pakistan|England|India beat New Zealand in Dubai.
The 2025 World Test Championship final was won by:|South Africa|Australia|India|England|South Africa beat Australia at Lord's.
Under the new tax regime from FY 2025-26, income up to what level bears no tax due to rebate (before standard deduction)?|Rs 12 lakh|Rs 7 lakh|Rs 5 lakh|Rs 15 lakh|Announced in Budget 2025-26.
India's first Vande Bharat sleeper train was flagged off in 2026 between:|Howrah and Guwahati (Kamakhya)|Delhi and Mumbai|Chennai and Bengaluru|Mumbai and Ahmedabad|Flagged off in January 2026.
`;

G.GK = {
  warehousing: { tables: warehousingTables, mcq: warehousingMCQ },
  agriculture: { tables: agriTables, mcq: agriMCQ },
  economy: { tables: econTables, mcq: econMCQ },
  static: { tables: staticTables, mcq: staticMCQ },
  current: { tables: [], mcq: currentMCQ }
};
})(globalThis);
