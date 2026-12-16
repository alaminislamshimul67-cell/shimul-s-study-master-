const $=s=>document.querySelector(s);
let lang=localStorage.getItem('sc_lang')||'bn', theme=localStorage.getItem('sc_theme')||'light', page='home';
document.body.classList.toggle('dark',theme==='dark');
const T={
 bn:{home:'হোম',daily:'আজকের পড়া',lessons:'পড়ার নোট ও ভিডিও',resources:'কোথা থেকে শিখব',computer:'কম্পিউটার স্কিল',bge:'BGE রোডম্যাপ',bcs:'BCS প্রস্তুতি',career:'চাকরি ও স্কলারশিপ',islam:'কোরআন ও হাদিস',progress:'অগ্রগতি',welcome:'তোমার পড়াশোনা, দক্ষতা ও ক্যারিয়ারের পরিকল্পনা',start:'আজকের লক্ষ্য',routine:'দৈনিক রুটিন',skills:'কম্পিউটার শেখার ধাপ',official:'অফিশিয়াল লিংক',refresh:'খবরের সোর্স খুলুন',disclaimer:'খবরের তালিকা অনলাইন সোর্সে খুলবে। এই ZIP নিজে থেকে সার্ভারে চলা দৈনিক অ্যালার্ট পাঠাতে পারে না। আবেদন করার আগে মূল বিজ্ঞপ্তি যাচাই করবে।',done:'সম্পন্ন',save:'সেভ',reset:'আজকের চেকলিস্ট রিসেট',quran:'আজকের কোরআন পাঠ',hadith:'আজকের ২টি হাদিস / ইসলামী শিক্ষা',source:'সূত্র',week:'দিন',note:'নিজের নোট',placeholder:'আজ কী শিখলে? লিখে রাখো',saved:'নোট সেভ হয়েছে।'},
 en:{home:'Home',daily:"Today's Study",lessons:'Study Notes & Videos',resources:'Learning Resources',computer:'Computer Skills',bge:'BGE Roadmap',bcs:'BCS Preparation',career:'Jobs & Scholarships',islam:'Quran & Hadith',progress:'Progress',welcome:'Plan your study, skills and career',start:"Today's goals",routine:'Daily routine',skills:'Computer learning path',official:'Official links',refresh:'Open news sources',disclaimer:'Updates open from online sources. This ZIP cannot independently send hosted daily alerts. Verify the original notice before applying.',done:'Done',save:'Save',reset:"Reset today's checklist",quran:"Today's Quran reading",hadith:"Two hadith / Islamic lessons",source:'Source',week:'Day',note:'My notes',placeholder:'What did you learn today?',saved:'Note saved.'}
};
const tx=k=>T[lang][k]||k;
const routines=[
['English 30 min','বাংলা ব্যাকরণ ২৫ মিনিট','গণিত ২৫ মিনিট','BGE ক্লাস নোট ৬০ মিনিট','BCS / বাংলাদেশ বিষয়াবলি ২০ মিনিট','কম্পিউটার স্কিল ৩০ মিনিট','কোরআন ও অর্থ ১৫ মিনিট'],
['Review yesterday’s class notes','English vocabulary 10 words','Basic math practice','Python / Excel practice','Read one reliable news report','Quran reading 15 minutes']
];
const skills=[
{title:'Level 1 — Digital Basics (Weeks 1–3)',items:['ফাইল/ফোল্ডার তৈরি, rename, copy, backup','বাংলা ও English typing practice','Google Drive: upload, folders, sharing permissions','ইমেইল লেখা, attachment পাঠানো, professional subject','Browser search, reliable source যাচাই, password safety']},
{title:'Level 2 — Office Skills (Weeks 4–7)',items:['MS Word / Google Docs: formatting, tables, references','Excel: SUM, AVERAGE, IF, sort, filter, charts','PowerPoint: clean academic slides','PDF তৈরি, merge, compress ও annotation','Google Sheets দিয়ে study tracker বানানো']},
{title:'Level 3 — Data & Research (Months 2–4)',items:['Excel intermediate: COUNTIF, SUMIF, XLOOKUP / VLOOKUP','Statistics basics: mean, median, SD, charts','Research paper search: Google Scholar, PubMed','Reference manager: Zotero basics','Scientific writing, citation ও plagiarism awareness']},
{title:'Level 4 — Programming (Months 4–8)',items:['Python: variables, conditions, loops, functions','Lists, dictionaries, files, error handling','Jupyter Notebook ও Google Colab','Pandas দিয়ে CSV/Excel data analysis','Matplotlib দিয়ে basic graph']},
{title:'Level 5 — BGE Bioinformatics (Months 8–12+)',items:['NCBI database ও FASTA format পরিচিতি','BLAST দিয়ে sequence similarity বোঝা','Basic Linux command line','Sequence alignment ও genomics concepts','ছোট reproducible project ও GitHub portfolio']}
];
const quranPlan=[
'সূরা আল-ফাতিহা ও সূরা আল-বাকারা ১–২০',
'আল-বাকারা ২১–৩৯','আল-বাকারা ৪০–৫৯','আল-বাকারা ৬০–৭৪','আল-বাকারা ৭৫–৯২','আল-বাকারা ৯৩–১১০','আল-বাকারা ১১১–১২৯',
'আল-বাকারা ১৩০–১৪১','আল-বাকারা ১৪২–১৫৭','আল-বাকারা ১৫৮–১৭৬','আল-বাকারা ১৭৭–১৮৮','আল-বাকারা ১৮৯–২০৩','আল-বাকারা ২০৪–২২১','আল-বাকারা ২২২–২৪২',
'আল-বাকারা ২৪৩–২৫২','আল-বাকারা ২৫৩–২৬০','আল-বাকারা ২৬১–২৮৩','আল-বাকারা ২৮৪–২৮৬; আলে ইমরান ১–১৫','আলে ইমরান ১৬–৩২','আলে ইমরান ৩৩–৫১','আলে ইমরান ৫২–৬৩',
'আলে ইমরান ৬৪–৮০','আলে ইমরান ৮১–১০১','আলে ইমরান ১০২–১২০','আলে ইমরান ১২১–১৪৩','আলে ইমরান ১৪৪–১৬০','আলে ইমরান ১৬১–১৮০','আলে ইমরান ১৮১–২০০','সূরা আন-নিসা ১–২৩','আন-নিসা ২৪–৪২'
];
const islamic=[
[['নিয়ত','“সব কাজ নিয়তের ওপর নির্ভরশীল।”','সহিহ বুখারি, হাদিস ১; সহিহ মুসলিম, ১৯০৭'],['সততা','কোনো কাজের উদ্দেশ্য ও নিয়ত ভালো রাখার শিক্ষা।','হাদিসটির মূল শিক্ষা; বিস্তারিত ব্যাখ্যার জন্য আলেমের কাছে জিজ্ঞাসা করো।']],
[['দ্বীনী কল্যাণকামিতা','“দ্বীন হলো কল্যাণকামিতা।”','সহিহ মুসলিম, হাদিস ৫৫'],['সত্যবাদিতা','কথা ও কাজে সত্যবাদী হওয়ার অভ্যাস গড়ে তোলো।','কুরআন ৯:১১৯; অর্থের অনুবাদ দেখে পড়ো।']],
[['ভালো কথা','“যে আল্লাহ ও শেষ দিনের প্রতি ঈমান রাখে, সে যেন ভালো কথা বলে অথবা নীরব থাকে।”','সহিহ বুখারি ৬০১৮; সহিহ মুসলিম ৪৭'],['আচরণ','কাউকে কষ্ট না দিয়ে কথা বলার চেষ্টা করো।','উপরের হাদিসের সাধারণ শিক্ষা।']],
[['পরিচ্ছন্নতা','“পবিত্রতা ঈমানের অর্ধেক।”','সহিহ মুসলিম, হাদিস ২২৩'],['পরিচ্ছন্ন অভ্যাস','নিজের শরীর, পোশাক ও পড়ার জায়গা পরিষ্কার রাখো।','সাধারণ ইসলামী আদব; নির্দিষ্ট ফিকহি বিধান নয়।']],
[['সহজ করা','“সহজ করো, কঠিন করো না; সুসংবাদ দাও, বিমুখ করো না।”','সহিহ বুখারি ৬৯; সহিহ মুসলিম ১৭৩৪'],['শেখার আদব','ধীরে ধীরে নিয়মিত শেখো; না বুঝলে জেনে নাও।','হাদিসটির সাধারণ শিক্ষা।']],
[['দয়া','“যে দয়া করে না, তার প্রতি দয়া করা হয় না।”','সহিহ বুখারি ৬০১৩; সহিহ মুসলিম ২৩১৯'],['পরিবারের হক','পরিবারের সঙ্গে সদয় আচরণ করো।','ইসলামী আদব; বিস্তারিত মাসআলা আলেমের কাছে যাচাই করো।']],
[['জ্ঞান','“যে ব্যক্তি জ্ঞান অর্জনের পথে চলে, আল্লাহ তার জন্য জান্নাতের পথ সহজ করেন।”','সহিহ মুসলিম, হাদিস ২৬৯৯'],['প্রশ্ন করা','ধর্মীয় বিষয়ে না জানলে নির্ভরযোগ্য আলেমের কাছে প্রশ্ন করো।','শিক্ষার সাধারণ নির্দেশনা।']]
];
const links=[
['BPSC — বাংলাদেশ সরকারি কর্ম কমিশন','https://bpsc.gov.bd/'],
['বাংলাদেশ সরকারি চাকরি — Teletalk','https://alljobs.teletalk.com.bd/'],
['বাংলাদেশ জাতীয় তথ্য বাতায়ন','https://bangladesh.gov.bd/'],
['DAAD Scholarship Database','https://www.daad.de/en/study-and-research-in-germany/scholarships/'],
['Erasmus Mundus Catalogue','https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en'],
['Study in Korea — GKS','https://www.studyinkorea.go.kr/'],
['MEXT — Japan Study','https://www.studyinjapan.go.jp/en/'],
['Scholarship search — Google News RSS','https://news.google.com/rss/search?q=scholarship+fully+funded+masters+Bangladesh&hl=en-BD&gl=BD&ceid=BD:en'],
['Bangladesh jobs — Google News RSS','https://news.google.com/rss/search?q=Bangladesh+job+circular+graduate&hl=en-BD&gl=BD&ceid=BD:en']
];
const learningResources=[
{group:'English — একদম Basic থেকে',goal:'প্রথমে grammar ও vocabulary, তারপর listening, speaking, reading, writing।',items:[
['British Council LearnEnglish','Grammar, vocabulary, listening, reading ও speaking practice.','https://learnenglish.britishcouncil.org/'],
['British Council LearnEnglish Teens','কিশোর শিক্ষার্থীদের জন্য level অনুযায়ী grammar, vocabulary, video ও practice.','https://learnenglishteens.britishcouncil.org/'],
['BBC Learning English','ছোট lesson, pronunciation, vocabulary ও listening.','https://www.bbc.co.uk/learningenglish'],
['YouGlish','কোনো English শব্দ বাস্তব বাক্যে কীভাবে উচ্চারণ হয় শুনতে।','https://youglish.com/']
]},
{group:'Computer — একদম শুরু থেকে',goal:'প্রথমে computer চালানো ও file management; এরপর typing, email, Word, Excel, PowerPoint।',items:[
['GCFGlobal Computer Basics','Computer, internet, email ও digital basics-এর সহজ পাঠ।','https://edu.gcfglobal.org/en/'],
['Microsoft Learn','Microsoft tools, Excel, cloud ও technology শেখার official learning platform.','https://learn.microsoft.com/training/'],
['TypingClub','Keyboard ও typing practice.','https://www.typingclub.com/'],
['Google Applied Digital Skills','বাস্তব project দিয়ে digital skills শেখা।','https://applieddigitalskills.withgoogle.com/']
]},
{group:'BGE — Biology, Genetics ও Biotechnology',goal:'নিজের বিশ্ববিদ্যালয়ের syllabus ও teacher-এর lecture notes আগে পড়বে; এই resources দিয়ে topic বুঝবে ও revision করবে।',items:[
['Khan Academy — Biology','Cell, genetics, molecular biology ও science foundation.','https://www.khanacademy.org/science/biology'],
['OpenStax Biology 2e','বিনামূল্যে online Biology textbook; chapter ধরে পড়া যায়।','https://openstax.org/details/books/biology-2e'],
['NCBI Bookshelf','Biology ও biomedical বিষয়ে textbook এবং reference chapters.','https://www.ncbi.nlm.nih.gov/books/'],
['PubMed','Biotechnology ও life-science research paper খুঁজতে।','https://pubmed.ncbi.nlm.nih.gov/']
]},
{group:'Bioinformatics ও Research Skills',goal:'Biology foundation-এর পর sequence, database, BLAST, statistics ও Python শিখবে।',items:[
['EMBL-EBI Training','Bioinformatics-এর structured tutorials ও training.','https://www.ebi.ac.uk/training/'],
['NCBI BLAST','DNA/protein sequence similarity search শেখার official tool.','https://blast.ncbi.nlm.nih.gov/Blast.cgi'],
['NCBI — Learn','NCBI databases ও tools ব্যবহারের documentation.','https://www.ncbi.nlm.nih.gov/home/learn/'],
['Google Scholar','Academic paper ও citation খুঁজতে।','https://scholar.google.com/'],
['Zotero Quick Start','Research reference গুছিয়ে রাখা ও citation শেখা।','https://www.zotero.org/support/quick_start_guide']
]},
{group:'Python, Data ও Coding',goal:'প্রথমে Python basics; এরপর ছোট practice, data analysis এবং scientific graph।',items:[
['Python Beginner Guide','Python-এর official tutorial ও beginner guidance.','https://wiki.python.org/moin/BeginnersGuide'],
['Kaggle Learn','Python, Pandas, data visualization-এর ছোট practical course.','https://www.kaggle.com/learn'],
['Google Colab','Browser-এ Python notebook চালানো; setup ছাড়াই practice.','https://colab.research.google.com/'],
['freeCodeCamp','Programming ও web/data skills-এর free lessons.','https://www.freecodecamp.org/']
]},
{group:'BCS — সরকারি ও নির্ভরযোগ্য প্রস্তুতি',goal:'সর্বশেষ BPSC syllabus ও circular-কে মূল ধরে পড়বে; guidebook কিনলে edition ও syllabus মিলিয়ে নেবে।',items:[
['Bangladesh Public Service Commission','BCS circular, syllabus, notice ও official updates.','https://bpsc.gov.bd/'],
['BPSC Preliminary Syllabus','Preliminary syllabus-এর official PDF.','https://bpsc.portal.gov.bd/'],
['Bangladesh National Portal','বাংলাদেশের ইতিহাস, প্রশাসন ও সরকারি তথ্যের primary source.','https://bangladesh.gov.bd/'],
['Bangladesh Parliament','সংবিধান ও সংসদীয় তথ্যের official source.','https://www.parliament.gov.bd/']
]},
{group:'MSc Abroad ও Scholarship প্রস্তুতি',goal:'প্রথমে country/programme shortlist, তারপর eligibility, funding, English test, CV/SOP ও deadline যাচাই।',items:[
['DAAD Scholarship Database','জার্মানির study ও scholarship options.','https://www.daad.de/en/study-and-research-in-germany/scholarships/'],
['Erasmus Mundus Catalogue','ইউরোপের Erasmus Mundus joint master programmes.','https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en'],
['Study in Korea — GKS','দক্ষিণ কোরিয়ার সরকারি scholarship information.','https://www.studyinkorea.go.kr/'],
['Study in Japan — MEXT','জাপানে study ও scholarship information.','https://www.studyinjapan.go.jp/en/']
]}
];
const learningPlan=[
['Week 1','Computer basics + file/folder + Bangla/English typing','GCFGlobal Computer Basics'],
['Week 2','Gmail, Google Drive, safe web search ও professional email','Google Applied Digital Skills'],
['Week 3','English grammar + প্রতিদিন ১০টি শব্দ + ১০ মিনিট listening','British Council + BBC Learning English'],
['Week 4','Word/Docs-এ assignment; Excel-এ simple table ও formula','Microsoft Learn'],
['Week 5','BGE: Cell Biology ও Genetics-এর class topic revise','Class notes + Khan Academy Biology'],
['Week 6','Research paper কীভাবে পড়তে হয়; abstract ও keywords চেনা','PubMed + Google Scholar'],
['Week 7','Python: variables, data types, condition ও loop','Kaggle Learn + Google Colab'],
['Week 8','BGE topic অনুযায়ী NCBI database ও BLAST পরিচিতি','NCBI + EMBL-EBI Training']
];
function resources(){return `<div class="hero"><h2>📚 কোথা থেকে শিখব, কীভাবে শিখব</h2><p>প্রতিটি বিষয়ের জন্য নির্ভরযোগ্য ওয়েবসাইট, শেখার ক্রম এবং ৮ সপ্তাহের শুরুর পরিকল্পনা। বেশিরভাগ resource বিনামূল্যে; কোনো course-এ paid certificate থাকলে সেটি না কিনেও free lesson ব্যবহার করতে পারো।</p></div>${card('শুরু করার নিয়ম',list(['একবারে একটি topic বেছে নাও; একসঙ্গে অনেক course শুরু করবে না।','প্রথমে lesson/video দেখো, তারপর নিজের ভাষায় খাতায় note লেখো।','প্রতিটি lesson শেষে practice বা quiz করো।','বিশ্ববিদ্যালয়ের BGE syllabus, teacher-এর lecture ও prescribed textbook-কে অগ্রাধিকার দাও।','প্রতি সপ্তাহে একদিন revision করে কী শিখেছ তা নিজে পরীক্ষা করো।']))}${card('৮ সপ্তাহের Beginner Learning Plan',`<div class="tablewrap"><table><thead><tr><th>সময়</th><th>কী শিখবে</th><th>কোথায়</th></tr></thead><tbody>${learningPlan.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)}${learningResources.map(g=>card(g.group,`<p>${g.goal}</p><div class="linklist">${g.items.map(it=>`<a href="${it[2]}" target="_blank" rel="noopener"><b>${it[0]}</b><br><span class="muted small">${it[1]}</span><br><span class="small">ওয়েবসাইট খুলুন ↗</span></a>`).join('')}</div>`)).join('')}${card('কোন বই পড়বে?',list(['BGE: course teacher যে textbook/edition দিয়েছেন, সেটিই আগে অনুসরণ করবে; OpenStax Biology 2e supplementary reference হিসেবে ব্যবহার করতে পারো।','BCS: সর্বশেষ BPSC syllabus ধরে একটি নির্ভরযোগ্য guide এবং previous-year question practice করবে; একাধিক guide একসঙ্গে কিনবে না।','English: British Council-এর level অনুযায়ী lesson ও নিজের vocabulary notebook দিয়ে শুরু করো।','Computer: প্রথমে GCFGlobal ও Microsoft Learn-এর free lessons; পরে প্রয়োজন অনুযায়ী practice project।']))}<div class="notice">External website-এর course, availability ও certificate policy বদলাতে পারে। কোনো scholarship বা চাকরির আবেদন করার আগে official circular-এ eligibility, deadline ও funding যাচাই করবে।</div>`}

function nav(){const items=['home','daily','lessons','resources','computer','bge','bcs','career','islam','progress'];$('#nav').innerHTML=items.map(k=>`<button class="tab ${page===k?'active':''}" data-page="${k}">${tx(k)}</button>`).join('');document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{page=b.dataset.page;render()})}
function card(title,body){return `<section class="card"><h3>${title}</h3>${body}</section>`}
function list(items){return `<ul>${items.map(x=>`<li>${x}</li>`).join('')}</ul>`}
function home(){let tasks=JSON.parse(localStorage.getItem('sc_tasks')||'[]');return `<div class="hero"><h2>${tx('welcome')}</h2><p>একটি ধাপে ধাপে পরিকল্পনা—সবকিছু একসঙ্গে নয়, প্রতিদিন অল্প অল্প করে।</p><span class="pill">BGE 1st Year → Career</span><span class="pill">BCS General Cadre</span></div><div class="grid">${card('🎯 '+tx('start'),`<p>আজকের কাজের তালিকা থেকে শুরু করো।</p><button class="btn" data-go="daily">আজকের পড়া দেখো</button>`)}${card('📚 কোথা থেকে শিখব?',`<p>English, BGE, BCS, Computer ও Research-এর জন্য সাজানো free learning resources.</p><button class="btn" data-go="resources">শেখা শুরু করো</button>`)}${card('💻 Computer Skills',`<p>Digital basics থেকে Bioinformatics পর্যন্ত শেখার রোডম্যাপ।</p><button class="btn" data-go="computer">শুরু করো</button>`)}${card('🎓 Career & Scholarship',`<p>চাকরি, MSc abroad, IELTS ও scholarship preparation.</p><button class="btn" data-go="career">দেখো</button>`)}${card('📖 Quran & Hadith',`<p>প্রতিদিনের কোরআন পাঠ ও ২টি হাদিস/ইসলামী শিক্ষা।</p><button class="btn" data-go="islam">আজকের পাঠ</button>`)}</div>${card('মনে রাখবে',`<div class="notice">বিশ্ববিদ্যালয়ের CGPA ও BGE-এর মূল পড়াশোনা আগে। BCS প্রস্তুতি ধীরে ধীরে চালাবে। চাকরি/স্কলারশিপের প্রতিটি বিজ্ঞপ্তির শেষ তারিখ ও eligibility মূল ওয়েবসাইটে যাচাই করবে।</div>`)}`}
function daily(){let day=(Math.floor(Date.now()/86400000)%7), items=routines[0];let saved=JSON.parse(localStorage.getItem('sc_daily_'+new Date().toDateString())||'[]');return `<div class="hero"><h2>📅 ${tx('routine')}</h2><p>প্রতিদিন মোটামুটি ৩ ঘণ্টা; ক্লাস/ল্যাবের চাপ অনুযায়ী কম-বেশি করবে।</p></div>${card('আজকের চেকলিস্ট',`<div id="tasks">${items.map((x,i)=>`<label class="check"><input type="checkbox" data-task="${i}" ${saved.includes(i)?'checked':''}><span>${x}</span></label>`).join('')}</div><p id="count" class="muted small">${saved.length}/${items.length} সম্পন্ন</p><div class="progress"><span id="bar" style="width:${saved.length/items.length*100}%"></span></div><button class="btn secondary" id="reset">${tx('reset')}</button>`)}${card('সাপ্তাহিক লক্ষ্য',list(['৫ দিন নিয়মিত পড়া','১ দিন রিভিশন','১টি ছোট MCQ test','সপ্তাহ শেষে দুর্বল বিষয় চিহ্নিত করা']))}${card(tx('note'),`<textarea id="note" rows="4" placeholder="${tx('placeholder')}">${localStorage.getItem('sc_note')||''}</textarea><button class="btn" id="saveNote">${tx('save')}</button><span id="savedMsg" class="muted small"></span>`)}`}
function computer(){return `<div class="hero"><h2>💻 Computer Skills Roadmap</h2><p>তোমার BGE + future Bioinformatics + scholarship application-এর জন্য দরকারি স্কিল।</p></div>${skills.map(s=>card(s.title,list(s.items))).join('')}${card('প্রথম ৭ দিনের কাজ',list(['Day 1: ফাইল-ফোল্ডার, copy/paste, screenshot','Day 2: বাংলা/English typing ১৫ মিনিট','Day 3: Gmail ও professional email','Day 4: Google Drive ও file sharing','Day 5: Word/Docs-এ ১ পৃষ্ঠার assignment format','Day 6: Excel-এ marks/expense table','Day 7: সব কাজ নিজে করে revision']))}`}
function bge(){return `<div class="hero"><h2>🧬 BGE ৪ বছরের রোডম্যাপ</h2><p>ভালো CGPA, lab foundation, research exposure ও computational skills—চারটি দিক একসঙ্গে গড়ো।</p></div>${card('১ম বর্ষ — Foundation',list(['Cell Biology, Biochemistry, Chemistry ও course basics বুঝে পড়া','প্রতিটি lab class-এর principle, aim ও observation নোট করা','CGPA লক্ষ্য নির্ধারণ; নিয়মিত class test ও revision','English scientific vocabulary এবং computer basics']))}${card('২য় বর্ষ — Core skills',list(['Molecular Biology, Genetics, Microbiology-এর ভিত্তি শক্ত করা','Excel, Python basics, NCBI ও BLAST পরিচিত হওয়া','একটি ছোট supervised academic project']))}${card('৩য় বর্ষ — Research exposure',list(['শিক্ষকের research interest খোঁজা','Research paper পড়া ও summary লেখা','Statistics, R/Python data handling','বিশ্ববিদ্যালয়ের অনুমোদিত lab training/internship']))}${card('৪র্থ বর্ষ — Thesis & next step',list(['Thesis/project ভালোভাবে সম্পন্ন করা','CV, SOP ও recommendation প্রস্তুত করা','দেশের চাকরি ও funded MSc programme-এর eligibility যাচাই','IELTS/English test প্রস্তুতি—প্রয়োজন অনুযায়ী']))}`}
function bcs(){return `<div class="hero"><h2>🏛️ BCS General Cadre</h2><p>Administration • Police • Foreign Affairs — সাধারণ ক্যাডারের জন্য ধাপে ধাপে প্রস্তুতি।</p></div>${card('Preliminary — ২০০ নম্বর',list(['বাংলা ও English','বাংলাদেশ ও আন্তর্জাতিক বিষয়াবলি','ভূগোল, পরিবেশ ও দুর্যোগ','সাধারণ বিজ্ঞান, ICT','গণিত, মানসিক দক্ষতা','নৈতিকতা, মূল্যবোধ ও সুশাসন']))}${card('Written — প্রস্তুতির ক্ষেত্র',list(['বাংলা ও English writing, translation, summary','বাংলাদেশ বিষয়াবলি ও আন্তর্জাতিক বিষয়াবলি','গাণিতিক যুক্তি ও মানসিক দক্ষতা','সাধারণ বিজ্ঞান ও প্রযুক্তি']))}${card('বর্ষভিত্তিক কৌশল',list(['১ম বর্ষ: বাংলা, English, গণিতের foundation','২য় বর্ষ: বাংলাদেশ, আন্তর্জাতিক, বিজ্ঞান ও ICT','৩য় বর্ষ: syllabus completion ও previous questions','৪র্থ বর্ষ: mock test, written practice ও viva foundation']))}${card('ক্যাডার সম্পর্কে',list(['Administration: সংবিধান, প্রশাসন, সমস্যা বিশ্লেষণ','Police: বিজ্ঞপ্তির শারীরিক/মেডিকেল যোগ্যতা যাচাই','Foreign Affairs: English writing, international relations ও diplomacy']))}<div class="notice">BCS-এর সিলেবাস, নম্বর বণ্টন, বয়স ও যোগ্যতা পরিবর্তিত হতে পারে। সর্বশেষ BPSC বিজ্ঞপ্তিই চূড়ান্ত।</div>`}
function career(){return `<div class="hero"><h2>🌍 Jobs & Scholarships</h2><p>চাকরি ও scholarship-এর খবর নিয়মিত যাচাই করার নির্ভরযোগ্য starting points.</p></div>${card('চাকরি / Job updates',`<div class="linklist">${links.slice(0,3).map(x=>`<a target="_blank" rel="noopener" href="${x[1]}">${x[0]} ↗</a>`).join('')}<a target="_blank" rel="noopener" href="${links[7][1]}">বাংলাদেশে চাকরির খবর — Google News RSS ↗</a></div>`)}${card('বিদেশে MSc / Scholarship',`<div class="linklist">${links.slice(3,7).map(x=>`<a target="_blank" rel="noopener" href="${x[1].startsWith('https:// Erasmus')?'https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en':x[1]}">${x[0]} ↗</a>`).join('')}<a target="_blank" rel="noopener" href="${links[8][1]}">Fully funded scholarship news RSS ↗</a></div>`)}${card('Scholarship readiness checklist',list(['CGPA ভালো রাখা; প্রতিটি programme-এর minimum আলাদা','English proficiency / IELTS requirement যাচাই','Academic CV ও motivation letter/SOP তৈরি','শিক্ষকদের সঙ্গে academic relationship ও recommendation','Research/thesis/project experience','Passport ও transcript প্রস্তুত রাখা','Deadline, funding coverage ও eligibility official page-এ যাচাই']))}${card('BGE career directions',list(['Pharmaceutical: QC/QA, microbiology, R&D — circular-এ BGE গ্রহণ করে কি না দেখবে','Research: molecular biology, microbiology, genomics','Bioinformatics: sequence/data analysis, Python/R','Agriculture, food ও environmental biotechnology']))}<div class="notice">${tx('disclaimer')}</div>`}
function islam(){let d=(Math.floor(Date.now()/86400000)%30), h=islamic[d%7];return `<div class="hero"><h2>📖 Quran & Daily Islamic Learning</h2><p>অল্প হলেও প্রতিদিন নিয়মিত পড়ো, অর্থ বোঝার চেষ্টা করো।</p></div>${card(tx('quran'),`<p><b>Day ${d+1}:</b> ${quranPlan[d]}</p><p class="muted small">বাংলা অনুবাদসহ নির্ভরযোগ্য মুসহাফ/অনুবাদ থেকে পড়বে। সূরা ও আয়াত নম্বর মিলিয়ে নেবে। এটি ৩০ দিনের নমুনা পাঠসূচি, সম্পূর্ণ খতমের নিশ্চয়তা নয়।</p><a target="_blank" rel="noopener" href="https://quran.com/">Quran.com — Arabic & translations ↗</a>`)}${card(tx('hadith'),h.map((x,i)=>`<div class="card"><span class="pill">${i+1}</span><h3>${x[0]}</h3><p>${x[1]}</p><p class="muted small"><b>${tx('source')}:</b> ${x[2]}</p></div>`).join(''))}${card('মাসআলা পড়ার সতর্কতা',`<p>ব্যক্তিগত ইবাদত, অজু-নামাজ, লেনদেন বা পারিবারিক বিষয়ে নির্দিষ্ট মাসআলা জানতে নিজের অনুসৃত মাজহাব/বিশ্বস্ত আলেমের কাছে যাচাই করো। অ্যাপের সাধারণ শিক্ষা ফতোয়া নয়।</p><a target="_blank" rel="noopener" href="https://islamqa.org/">প্রশ্নোত্তরের একটি রেফারেন্স উৎস ↗</a>`)}`}
function progress(){let keys=Object.keys(localStorage).filter(k=>k.startsWith('sc_daily_'));let count=keys.reduce((a,k)=>a+JSON.parse(localStorage.getItem(k)||'[]').length,0);return `<div class="hero"><h2>📈 ${tx('progress')}</h2><p>এই ডিভাইসের browser-এ locally সংরক্ষিত অগ্রগতি। Browser data clear করলে মুছে যেতে পারে।</p></div>${card('Daily checklist history',`<h2>${count}</h2><p class="muted">মোট সংরক্ষিত সম্পন্ন কাজ (এই ডিভাইসে)</p>`)}${card('তোমার লক্ষ্য',list(['BGE-তে ধারাবাহিক CGPA','প্রতিদিন English + Mathematics','ধাপে ধাপে computer skills','প্রতি সপ্তাহে BCS MCQ practice','প্রতি মাসে scholarship programme research']))}`}
function render(){if(page==='lessons'){nav();window.openStudyLessons();return}nav();let html={home,daily,resources,computer,bge,bcs,career,islam,progress}[page]();$('#app').innerHTML=html;document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{page=b.dataset.go;render()});
if(page==='daily'){let update=()=>{let a=[...document.querySelectorAll('[data-task]')].filter(x=>x.checked).map(x=>+x.dataset.task);localStorage.setItem('sc_daily_'+new Date().toDateString(),JSON.stringify(a));$('#count').textContent=`${a.length}/7 সম্পন্ন`;$('#bar').style.width=(a.length/7*100)+'%'};document.querySelectorAll('[data-task]').forEach(x=>x.onchange=update);$('#reset').onclick=()=>{localStorage.removeItem('sc_daily_'+new Date().toDateString());render()};$('#saveNote').onclick=()=>{localStorage.setItem('sc_note',$('#note').value);$('#savedMsg').textContent=tx('saved')}}
}
$('#langBtn').onclick=()=>{lang=lang==='bn'?'en':'bn';localStorage.setItem('sc_lang',lang);render()};
$('#themeBtn').onclick=()=>{theme=theme==='dark'?'light':'dark';localStorage.setItem('sc_theme',theme);document.body.classList.toggle('dark',theme==='dark')};
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
render();
