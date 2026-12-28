/* Списки критиков: лучшие фильмы года. Год → сезон (фестивали этого года, премии следующего).
   Фильм: [русское, оригинальное, международное или "", режиссёр] — сверяется с данными сезона по названию.
   Раздел-черновик: kinosezon.org/#spiski */
var CRITICS=[
 { year:2026, season:"2026-27", order:[0,1,2,3,4,11, 9,10,6, 7,8,5], lists:[
   { cols:[4,3,2,8,5,7,9,1,6,0], group:"Именные списки", critic:"Антон Долин", person:"Антон Долин", outlet:"Meduza", logo:"img/logos-media/meduza.webp", logoW:96, logoH:21, photo:"img/critics/dolin.webp", who:"кинокритик, телеграм-канал «Антон Долин»", date:"26 декабря 2026", ranked:true,
     src:"https://meduza.io/feature/2026/12/26/10-luchshih-filmov-2026-goda", srcName:"Meduza",
     films:[
      ["Минотавр","Minotaur","","Андрей Звягинцев"],
      ["Градива","La Gradiva","","Марин Атлан"],
      ["Вервульф","Werwulf","","Роберт Эггерс"],
      ["Убаный еблюдок","Bucking Fastard","","Вернер Херцог"],
      ["Одиссея","The Odyssey","","Кристофер Нолан"],
      ["Женщина неизвестна","Kvinde ukendt","Woman Unknown","Май эль-Туки"],
      ["Жозефина","Josephine","","Бет де Араужу"],
      ["Надежда","Hopeu","Hope","На Хон Джин"],
      ["Дикая лошадь номер девять","Wild Horse Nine","","Мартин Макдона"],
      ["Фатерлянд","Fatherland","","Павел Павликовский"]]},
   { cols:[6,0,8,9,3,2,10,7,5,4,1,11], group:"Именные списки", critic:"Зинаида Пронченко", person:"Зинаида Пронченко", outlet:"телеграм-канал", photo:"img/critics/pronchenko.webp", who:"кинокритик, телеграм-канал «Зинаида Пронченко»", date:"декабрь 2026", ranked:false,
     note:"Пока — из её телеграм-канала; опрос «Афиши» ещё не вышел. Без мест; два последних — бонус, документальные",
     src:"https://t.me/ZinaidaPronchenko/2391", srcName:"телеграм-канал «Зинаида Пронченко»",
     films:[
      ["","Wild Horse Nine","","Martin McDonagh"],

      ["","Fatherland","","Paweł Pawlikowski"],

      ["","Club Kid","","Jordan Firstman"],

      ["","Mr. Nelson, Did You Kill People?","Nelson-san, anata wa hito o koroshimashita ka?","Shinya Tsukamoto"],

      ["","La Gradiva","","Marine Atlan"],

      ["","You Can See Everything","","Nathan Fielder, Lance Oppenheim"],

      ["","Fjord","","Cristian Mungiu"],

      ["","Woman Unknown","Kvinde ukendt","May el-Toukhy"],

      ["","The Odyssey","","Christopher Nolan"],

      ["","Minotaur","","Andrey Zvyagintsev"],

      ["","Once Upon a Time in Harlem","","William Greaves, David Greaves"],

      ["","Boorman and the Devil","","David Kittredge"]]},
   { cols:[1,4,0,3,5,7,9,6,8,2,10], kind:"outlet", group:"Именные списки", critic:"The New York Times", logo:"img/logos-media/nyt.webp", logoW:64, logoH:46, person:"Манола Даргис", photo:"img/critics/dargis.webp", who:"кинокритик", date:"2 декабря 2026", ranked:true,
     src:"https://www.yearendlists.com/2026/manohla-dargis-best-movies-of-2026", srcName:"Year-End Lists (оригинал — nytimes.com, по подписке)",
     films:[
      ["","Once Upon a Time in Harlem","","William Greaves, David Greaves"],

      ["","All of a Sudden","Soudain","Ryusuke Hamaguchi"],

      ["","Fatherland","","Paweł Pawlikowski"],

      ["","La Gradiva","","Marine Atlan"],

      ["","Pompei: Below the Clouds","Pompei. Sotto le nuvole","Gianfranco Rosi"],

      ["","Magellan","","Lav Diaz"],

      ["","Miroirs No. 3","","Christian Petzold"],

      ["","My Undesirable Friends: Part II — Exile","","Julia Loktev"],

      ["","NAZA","","Yuval Abraham, Rachel Szor"],

      ["","You Can See Everything","","Nathan Fielder, Lance Oppenheim"],

      ["","Artificial","","Luca Guadagnino"]]},
   { cols:[7,4,2,6,3,0,1,5,8,9], kind:"outlet", group:"Именные списки", critic:"The New York Times", logo:"img/logos-media/nyt.webp", logoW:64, logoH:46, person:"Алисса Уилкинсон", photo:"img/critics/wilkinson.webp", who:"кинокритик", date:"2 декабря 2026", ranked:true,
     src:"https://www.yearendlists.com/2026/alissa-wilkinson-best-movies-of-2026", srcName:"Year-End Lists (оригинал — nytimes.com, по подписке)",
     films:[
      ["","Remake","","Ross McElwee"],

      ["","All of a Sudden","Soudain","Ryusuke Hamaguchi"],

      ["","You Can See Everything","","Nathan Fielder, Lance Oppenheim"],

      ["","My Undesirable Friends: Part II — Exile","","Julia Loktev"],

      ["","Tender Loving Care","","Mike Leigh"],

      ["","Fatherland","","Paweł Pawlikowski"],

      ["","Once Upon a Time in Harlem","","William Greaves, David Greaves"],

      ["","The Odyssey","","Christopher Nolan"],

      ["","The History of Concrete","","John Wilson"],

      ["","Blue Heron","","Sophy Romvari"]]},
   { cols:[7,1,0,3,2,4,5,6,8,9], kind:"outlet", group:"Именные списки", critic:"Time", logo:"img/logos-media/time.webp", logoW:80, logoH:25, person:"Стефани Закарек", photo:"img/critics/zacharek.webp", who:"кинокритик", date:"3 декабря 2026", ranked:true,
     src:"https://time.com/article/2026/12/03/the-10-best-movies-of-2026/", srcName:"time.com",
     films:[
      ["","Paper Tiger","","James Gray"],

      ["","Once Upon a Time in Harlem","","William Greaves, David Greaves"],

      ["","Fatherland","","Paweł Pawlikowski"],

      ["","Tender Loving Care","","Mike Leigh"],

      ["","Tony","","Matt Johnson"],

      ["","The Only Living Pickpocket in New York","","Noah Segan"],

      ["","Late Fame","","Kent Jones"],

      ["","Epic: Elvis Presley in Concert","","Baz Luhrmann"],

      ["","Young Mothers","Jeunes mères","Jean-Pierre Dardenne, Luc Dardenne"],

      ["","Making Marie Antoinette","","Eleanor Coppola"]]},
   { cols:[2,1,4,5,6,9,0,7,3,8], kind:"outlet", group:"Сводные опросы критиков", critic:"IndieWire", logo:"img/logos-media/indiewire.webp", logoW:100, logoH:20, who:"опрос 94 критиков", date:"14 декабря 2026", ranked:true,
     src:"https://www.indiewire.com/features/best-of/best-movies-of-2026-critics-poll-best-films-performances-1235235627/", srcName:"indiewire.com",
     films:[
      ["","You Can See Everything","","Nathan Fielder, Lance Oppenheim"],

      ["","Possible Love","","Lee Chang-dong"],

      ["","All of a Sudden","Soudain","Ryusuke Hamaguchi"],

      ["","The Odyssey","","Christopher Nolan"],

      ["","Wild Horse Nine","","Martin McDonagh"],

      ["","La bola negra","","Javier Calvo, Javier Ambrossi"],

      ["","Fatherland","","Paweł Pawlikowski"],

      ["","Paper Tiger","","James Gray"],

      ["","Tender Loving Care","","Mike Leigh"],

      ["","NAZA","","Yuval Abraham, Rachel Szor"]]},
   { cols:[0,2,3,5,6,7,4,8,1,9], kind:"outlet", group:"Издания", critic:"Cahiers du cinéma", logo:"img/logos-media/cahiers.webp", logoW:79, logoH:25, logoBg:"#f8da13", who:"редакция журнала", date:"27 ноября 2026", ranked:true,
     src:"https://www.yearendlists.com/2026/cahiers-du-cinema-top-10-films-of-2026", srcName:"Year-End Lists",
     films:[
      ["","A Man of His Time","Notre salut","Emmanuel Marre"],

      ["","Dao","","Alain Gomis"],

      ["","La Gradiva","","Marine Atlan"],

      ["","The Mastermind","","Kelly Reichardt"],

      ["","Ella McCay","","James L. Brooks"],

      ["","Marie Madeleine","","Gessica Généus"],

      ["","All of a Sudden","Soudain","Ryusuke Hamaguchi"],

      ["","The Unknown","L'Inconnue","Arthur Harari"],

      ["","Hope","Hopeu","Na Hong-jin"],

      ["","Thanks for Coming","Merci d'être venu","Alain Cavalier"]]},
   { kind:"outlet", group:"Сводные опросы критиков", critic:"CriticsTop10", logo:"img/logos-media/ct10.webp", logoW:62, logoH:32, who:"сводка 436 годовых десяток критиков (на 16 декабря, список ещё растёт)", date:"16 декабря 2026",
     src:"https://criticstop10.com/best-movies-of-2026/", srcName:"criticstop10.com",
     films:[
      ["","You Can See Everything","","Nathan Fielder, Lance Oppenheim"],

      ["","All of a Sudden","Soudain","Ryusuke Hamaguchi"],

      ["","Possible Love","","Lee Chang-dong"],

      ["","The Odyssey","","Christopher Nolan"],

      ["","Blue Heron","","Sophy Romvari"],

      ["","Tender Loving Care","","Mike Leigh"],

      ["","NAZA","","Yuval Abraham, Rachel Szor"],

      ["","Chronovisor","","Jack Auen, Kevin Walker"],

      ["","Paper Tiger","","James Gray"],

      ["","Once Upon a Time in Harlem","","William Greaves, David Greaves"],

      ["","La Gradiva","","Marine Atlan"],

      ["","Teenage Sex and Death at Camp Miasma","","Jane Schoenbrun"],

      ["","The Invite","","Olivia Wilde"],

      ["","Everytime","","Sandra Wollner"],

      ["","Dry Leaf","",""],

      ["","Maddie's Secret","",""],

      ["","Wild Horse Nine","","Martin McDonagh"],

      ["","Project Hail Mary","","Phil Lord, Christopher Miller"],

      ["","Nirvanna the Band the Show the Movie","","Matt Johnson"],

      ["","Fatherland","","Paweł Pawlikowski"],

      ["","The Debut","","Jesse Eisenberg"],

      ["","The Dreamed Adventure","","Valeska Grisebach"],

      ["","Remake","","Ross McElwee"],

      ["","Club Kid","","Jordan Firstman"],

      ["","Obsession","","Curry Barker"],

      ["","Coyote vs. Acme","","Dave Green"],

      ["","La bola negra","","Javier Calvo, Javier Ambrossi"],

      ["","The History of Concrete","","John Wilson"],

      ["","Primetime","","Lance Oppenheim"],

      ["","Clarissa","","Arie Esiri, Chuko Esiri"],

      ["","Minotaur","","Andrey Zvyagintsev"],

      ["","Digger","","Alejandro G. Iñárritu"],

      ["","Josephine","","Beth de Araújo"],

      ["","Wildwood","","Travis Knight"],

      ["","Miroirs No. 3","","Christian Petzold"],

      ["","Your Mother Your Mother Your Mother","","Bassam Tariq"],

      ["","28 Years Later: The Bone Temple","","Nia DaCosta"],

      ["","Mouse","",""],

      ["","Rose of Nevada","","Mark Jenkin"],

      ["","The Drama","","Kristoffer Borgli"],

      ["","Disclosure Day","","Steven Spielberg"],

      ["","Artificial","","Luca Guadagnino"],

      ["","Our Land","Nuestra tierra","Lucrecia Martel"],

      ["","A. Rimbaud","",""],

      ["","The Samurai and the Prisoner","",""],

      ["","Backrooms","","Kane Parsons"],

      ["","The Further Mis-Adventures of Cliff Booth","","David Fincher"],

      ["","Kontinental '25","","Radu Jude"],

      ["","I Love Boosters","","Boots Riley"],

      ["","Fjord","","Cristian Mungiu"]]},
   { kind:"outlet", group:"Сводные опросы критиков", critic:"Sight and Sound", logo:"img/logos-media/sightsound.webp", logoW:80, logoH:25, who:"опрос 132 критиков (BFI)", date:"2 декабря 2026",
     src:"https://www.bfi.org.uk/sight-and-sound/polls/50-best-films-2026", srcName:"bfi.org.uk",
     films:[
      ["","Fatherland","","Paweł Pawlikowski"],

      ["","All of a Sudden","Soudain","Ryusuke Hamaguchi"],

      ["","You Can See Everything","","Nathan Fielder, Lance Oppenheim"],

      ["","La Gradiva","","Marine Atlan"],

      ["","Possible Love","","Lee Chang-dong"],

      ["","NAZA","","Yuval Abraham, Rachel Szor"],

      ["","Tender Loving Care","","Mike Leigh"],

      ["","Teenage Sex and Death at Camp Miasma","","Jane Schoenbrun"],

      ["","The Invite","","Olivia Wilde"],

      ["","La bola negra","","Javier Calvo, Javier Ambrossi"],

      ["","Everytime","","Sandra Wollner"],

      ["","Once Upon a Time in Harlem","","William Greaves, David Greaves"],

      ["","Blue Heron","","Sophy Romvari"],

      ["","Obsession","","Curry Barker"],

      ["","The Odyssey","","Christopher Nolan"],

      ["","Minotaur","","Andrey Zvyagintsev"],

      ["","The Dreamed Adventure","","Valeska Grisebach"],

      ["","Backrooms","","Kane Parsons"],

      ["","Coyote vs. Acme","","Dave Green"],

      ["","Chronovisor","","Kevin Walker, Jack Auen"],

      ["","Rose of Nevada","","Mark Jenkin"],

      ["","Digger","","Alejandro G. Iñárritu"],

      ["","The Secret Agent","O Agente Secreto","Kleber Mendonça Filho"],

      ["","Dao","","Alain Gomis"],

      ["","I See Buildings Fall Like Lightning","","Clio Barnard"],

      ["","Paper Tiger","","James Gray"],

      ["","Queen at Sea","","Lance Hammer"],

      ["","The Unknown","L'Inconnue","Arthur Harari"],

      ["","My Undesirable Friends: Part II — Exile","","Julia Loktev"],

      ["","Everybody Digs Bill Evans","","Grant Gee"],

      ["","Nirvanna the Band the Show the Movie","","Matt Johnson"],

      ["","A Day in the Life of Jo: Chapter Phaedra","","Jacqueline Lentzou"],

      ["","28 Years Later: The Bone Temple","","Nia DaCosta"],

      ["","Castration Movie Chapter iii.ii Junior Ghosts – Premorphic Drift","","Louise Weard"],

      ["","The Beloved","El ser querido","Rodrigo Sorogoyen"],

      ["","Life of Jorge Luis Borges","","Mariano Llinás"],

      ["","Club Kid","","Jordan Firstman"],

      ["","Disclosure Day","","Steven Spielberg"],

      ["","Project Hail Mary","","Phil Lord, Christopher Miller"],

      ["","Resident Evil","","Zach Cregger"],

      ["","Two Prosecutors","","Sergei Loznitsa"],

      ["","Wild Horse Nine","","Martin McDonagh"],

      ["","Wildwood","","Travis Knight"],

      ["","The Drama","","Kristoffer Borgli"],

      ["","The Christophers","","Steven Soderbergh"],

      ["","I Love Boosters","","Boots Riley"],

      ["","My Wife Cries","","Angela Schanelec"],

      ["","Clarissa","","Arie Esiri, Chuko Esiri"],

      ["","The Diary of a Chambermaid","","Radu Jude"],

      ["","Rose","","Markus Schleinzer"]]},
   { kind:"outlet", group:"Издания", critic:"The Guardian", logo:"img/logos-media/guardian.webp", logoW:78, logoH:26, logoBg:"#1c2c62", who:"кинокритики газеты, британский прокат 2026 года", date:"декабрь 2026", ranked:true,
     src:"https://www.aol.com/articles/50-best-films-2026-uk-073150000.html", srcName:"перепечатка списка (оригинал — theguardian.com)",
     films:[
      ["","Minotaur","","Andrey Zvyagintsev"],

      ["","The Invite","","Olivia Wilde"],

      ["","Two Prosecutors","","Sergei Loznitsa"],

      ["","You Can See Everything","","Nathan Fielder, Lance Oppenheim"],

      ["","Possible Love","","Lee Chang-dong"],

      ["","The Secret Agent","O Agente Secreto","Kleber Mendonça Filho"],

      ["","Eagles of the Republic","","Tarik Saleh"],

      ["","NAZA","","Yuval Abraham, Rachel Szor"],

      ["","Blue Heron","","Sophy Romvari"],

      ["","Once Upon a Time in Harlem","","William Greaves, David Greaves"],

      ["","The Stranger","L'Étranger","François Ozon"],

      ["","I See Buildings Fall Like Lightning","","Clio Barnard"],

      ["","Twinless","","James Sweeney"],

      ["","La Gradiva","","Marine Atlan"],

      ["","Boorman and the Devil","","David Kittredge"],

      ["","Pompei: Below the Clouds","Pompei. Sotto le nuvole","Gianfranco Rosi"],

      ["","Ish","","Imran Perretta"],

      ["","All of a Sudden","Soudain","Ryusuke Hamaguchi"],

      ["","The Voice of Hind Rajab","","Kaouther Ben Hania"],

      ["","Hen","","György Pálfi"],

      ["","Rose","","Markus Schleinzer"],

      ["","Fatherland","","Paweł Pawlikowski"],

      ["","No Other Choice","Eojjeol suga eopda","Park Chan-wook"],

      ["","If I Had Legs I'd Kick You","","Mary Bronstein"],

      ["","My Father's Shadow","","Akinola Davies Jr."],

      ["","Queen at Sea","","Lance Hammer"],

      ["","Wild Horse Nine","","Martin McDonagh"],

      ["","Ray Gunn","","Brad Bird"],

      ["","Extra Geography","","Molly Manning Walker"],

      ["","Romería","","Carla Simón"],

      ["","La Grazia","","Paolo Sorrentino"],

      ["","Resident Evil","","Zach Cregger"],

      ["","The Odyssey","","Christopher Nolan"],

      ["","28 Years Later: The Bone Temple","","Nia DaCosta"],

      ["","Wildwood","","Travis Knight"],

      ["","Leviticus","","Adrian Chiarella"],

      ["","Landmarks","Nuestra tierra","Lucrecia Martel"],

      ["","Godzilla Minus Zero","","Takashi Yamazaki"],

      ["","La bola negra","","Javier Calvo, Javier Ambrossi"],

      ["","Is God Is","","Aleshea Harris"],

      ["","The Christophers","","Steven Soderbergh"],

      ["","Shaun the Sheep: The Beast of Mossy Bottom","","Steve Cox, Matthew Walker"],

      ["","Tuner","","Daniel Roher"],

      ["","Miroirs No. 3","","Christian Petzold"],

      ["","Sound of Falling","In die Sonne schauen","Mascha Schilinski"],

      ["","Rose of Nevada","","Mark Jenkin"],

      ["","The Sheep Detectives","","Kyle Balda"],

      ["","Teenage Sex and Death at Camp Miasma","","Jane Schoenbrun"],

      ["","Hamlet","","Aneil Karia"],

      ["","Man on the Run","","Morgan Neville"]]},
   { kind:"outlet", group:"Издания", critic:"BBC Culture", logo:"img/logos-media/bbc.webp", logoW:90, logoH:22, logoBg:"#c00001", who:"Николас Барбер и Кэрин Джеймс", date:"12 декабря 2026", ranked:true,
     src:"https://www.yearendlists.com/2026/bbc-culture-the-26-best-films-of-2026", srcName:"Year-End Lists (оригинал — bbc.com)",
     films:[
      ["","You Can See Everything","","Nathan Fielder, Lance Oppenheim"],

      ["","Primetime","","Lance Oppenheim"],

      ["","Artificial","","Luca Guadagnino"],

      ["","Elsinore","","Simon Stone"],

      ["","The Debut","","Jesse Eisenberg"],

      ["","Possible Love","","Lee Chang-dong"],

      ["","La bola negra","","Javier Calvo, Javier Ambrossi"],

      ["","Backrooms","","Kane Parsons"],

      ["","Wild Horse Nine","","Martin McDonagh"],

      ["","Wildwood","","Travis Knight"],

      ["","Fatherland","","Paweł Pawlikowski"],

      ["","La Gradiva","","Marine Atlan"],

      ["","Once Upon a Time in Harlem","","William Greaves, David Greaves"],

      ["","Digger","","Alejandro G. Iñárritu"],

      ["","Minotaur","","Andrey Zvyagintsev"],

      ["","Josephine","","Beth de Araújo"],

      ["","The Invite","","Olivia Wilde"],

      ["","The Odyssey","","Christopher Nolan"],

      ["","Nirvanna the Band the Show the Movie","","Matt Johnson"],

      ["","The Sheep Detectives","","Kyle Balda"],

      ["","28 Years Later: The Bone Temple","","Nia DaCosta"],

      ["","My Father's Shadow","","Akinola Davies Jr."],

      ["","Wuthering Heights","","Emerald Fennell"],

      ["","Project Hail Mary","","Phil Lord, Christopher Miller"],

      ["","Dead Man's Wire","","Gus Van Sant"],

      ["","The Drama","","Kristoffer Borgli"]]},
   { kind:"outlet", group:"Именные списки", critic:"The New Yorker", logo:"img/logos-media/newyorker.webp", logoW:91, logoH:22, person:"Ричард Броди", photo:"img/critics/richard-brody.webp", who:"кинокритик", date:"4 декабря 2026", ranked:true,
     src:"https://www.yearendlists.com/2026/richard-brody-the-best-movies-of-2026", srcName:"Year-End Lists (оригинал — newyorker.com)",
     films:[
      ["","Filipiñana","","Rafael Manuel"],

      ["","Paper Tiger","","James Gray"],

      ["","Teenage Sex and Death at Camp Miasma","","Jane Schoenbrun"],

      ["","Blue Heron","","Sophy Romvari"],

      ["","Once Upon a Time in Harlem","","William Greaves, David Greaves"],

      ["","You Can See Everything","","Nathan Fielder, Lance Oppenheim"],

      ["","Fast","","Rob Tregenza"],

      ["","Dreams in Nightmares","","Shatara Michelle Ford"],

      ["","Erupcja","","Pete Ohs"],

      ["","Fiume o morte!","","Igor Bezinović"],

      ["","NAZA","","Yuval Abraham, Rachel Szor"],

      ["","What Does That Nature Say to You","","Hong Sang-soo"],

      ["","Zi","","Kogonada"],

      ["","Natchez","","Suzannah Herbert"],

      ["","Remake","","Ross McElwee"],

      ["","Bitter Christmas","Amarga Navidad","Pedro Almodóvar"],

      ["","Yes","","Nadav Lapid"],

      ["","Lost Chapters","","Lorena Alvarado"],

      ["","The History of Concrete","","John Wilson"],

      ["","Wild Inside","","Penny Lane"],

      ["","I Love Boosters","","Boots Riley"]]}]},
 { year:2025, season:"2025-26", order:[0,1,2,3,4,11, 9,10,6, 7,8,5], lists:[
   { cols:[1,5,0,7,2,3,6,4,8,9], group:"Именные списки", critic:"Антон Долин", person:"Антон Долин", outlet:"Meduza", logo:"img/logos-media/meduza.webp", logoW:96, logoH:21, photo:"img/critics/dolin.webp", who:"кинокритик, телеграм-канал «Антон Долин»", date:"26 декабря 2025", ranked:true,
     src:"https://meduza.io/feature/2025/12/26/10-luchshih-filmov-2025-goda-kinokritik-meduzy-anton-dolin-uzhe-podvel-itogi", srcName:"Meduza",
     films:[
      ["Простая случайность","Yek tasadef sadeh","It Was Just an Accident","Джафар Панахи"],
      ["Битва за битвой","One Battle After Another","","Пол Томас Андерсон"],
      ["Звук падения","In die Sonne schauen","Sound of Falling","Маша Шилински"],
      ["Если бы у меня были ноги, я бы тебя пнула","If I Had Legs I'd Kick You","","Мэри Бронштейн"],
      ["Да","Ken","Yes","Надав Лапид"],
      ["Грешники","Sinners","","Райан Куглер"],
      ["Два прокурора","Two Prosecutors","","Сергей Лозница"],
      ["Микки 17","Mickey 17","","Пон Чжун Хо"],
      ["Тихий друг","Stille Freundin","Silent Friend","Ильдико Эньеди"],
      ["Отец мать сестра брат","Father Mother Sister Brother","","Джим Джармуш"]]},
   { cols:[0,1,2,9,8,6,3,4,7,5], group:"Именные списки", critic:"Зинаида Пронченко", person:"Зинаида Пронченко", outlet:"Афиша Daily", logo:"img/logos-media/afisha.webp", logoW:104, logoH:16, photo:"img/critics/pronchenko.webp", who:"кинокритик, телеграм-канал «Зинаида Пронченко»", date:"январь 2026", ranked:false,
     src:"https://daily.afisha.ru/cinema/30885-luchshie-filmy-2025-goda-vybor-kinokritikov/", srcName:"Афиша Daily, опрос критиков",
     films:[
      ["Битва за битвой","One Battle After Another","","Пол Томас Андерсон"],
      ["Грешники","Sinners","","Райан Куглер"],
      ["Простая случайность","Yek tasadef sadeh","It Was Just an Accident","Джафар Панахи"],
      ["Незнакомец из Большой арки","L'Inconnu de la Grande Arche","The Great Arch","Стефан Демустье"],
      ["После охоты","After the Hunt","","Лука Гуаданьино"],
      ["Метод исключения","Eojjeolsugaeopda","No Other Choice","Пак Чхан Ук"],
      ["Прости, детка","Sorry, Baby","","Ева Виктор"],
      ["Голубая луна","Blue Moon","","Ричард Линклейтер"],
      ["Секретный агент","O Agente Secreto","The Secret Agent","Клебер Мендонса Филью"],
      ["Микки 17","Mickey 17","","Пон Чжун Хо"]]},
   { cols:[1,0,3,2,7,6,9,8,4,5], kind:"outlet", group:"Именные списки", critic:"The New York Times", logo:"img/logos-media/nyt.webp", logoW:64, logoH:46, person:"Манола Даргис", photo:"img/critics/dargis.webp", who:"кинокритик", date:"19 декабря 2025", ranked:true,
     src:"https://www.omanobserver.om/ampArticle/1181377", srcName:"перепечатка списка (оригинал — nytimes.com, по подписке)",
     films:[["","Sinners","","Ryan Coogler"],["","One Battle After Another","","Paul Thomas Anderson"],["","Marty Supreme","","Josh Safdie"],["","It Was Just an Accident","Yek tasadef sadeh","Jafar Panahi"],["","BLKNWS: Terms & Conditions","","Kahlil Joseph"],["","My Undesirable Friends: Part I — Last Air in Moscow","","Julia Loktev"],["","Sorry, Baby","","Eva Victor"],["","The Secret Agent","O Agente Secreto","Kleber Mendonça Filho"],["","Caught by the Tides","","Jia Zhangke"],["","The Mastermind","","Kelly Reichardt"]]},
   { cols:[0,7,1,3,4,5,6,8,9,2], kind:"outlet", group:"Именные списки", critic:"The New York Times", logo:"img/logos-media/nyt.webp", logoW:64, logoH:46, person:"Алисса Уилкинсон", photo:"img/critics/wilkinson.webp", who:"кинокритик", date:"2 декабря 2025", ranked:true,
     src:"https://www.yearendlists.com/2025/alissa-wilkinson-best-movies-of-2025", srcName:"Year-End Lists (оригинал — nytimes.com, по подписке)",
     films:[["","One Battle After Another","","Paul Thomas Anderson"],["","It Was Just an Accident","Yek tasadef sadeh","Jafar Panahi"],["","My Undesirable Friends: Part I — Last Air in Moscow","","Julia Loktev"],["","Marty Supreme","","Josh Safdie"],["","The Testament of Ann Lee","","Mona Fastvold"],["","Predators","","David Osit"],["","Put Your Soul on Your Hand and Walk","","Sepideh Farsi"],["","Sinners","","Ryan Coogler"],["","Eephus","","Carson Lund"],["","The Voice of Hind Rajab","","Kaouther Ben Hania"]]},
   { cols:[1,6,8,2,4,9,7,5,3,0], kind:"outlet", group:"Именные списки", critic:"Time", logo:"img/logos-media/time.webp", logoW:80, logoH:25, person:"Стефани Закарек", photo:"img/critics/zacharek.webp", who:"кинокритик", date:"3 декабря 2025", ranked:true,
     src:"https://time.com/7333791/best-movies-2025/", srcName:"time.com",
     films:[["","Nouvelle Vague","","Richard Linklater"],["","An Officer and a Spy","J'accuse","Roman Polanski"],["","Blue Moon","","Richard Linklater"],["","Sentimental Value","Affeksjonsverdi","Joachim Trier"],["","Peter Hujar's Day","","Ira Sachs"],["","Roofman","","Derek Cianfrance"],["","Sinners","","Ryan Coogler"],["","The Mastermind","","Kelly Reichardt"],["","Kill the Jockey","El Jockey","Luis Ortega"],["","One of Them Days","","Lawrence Lamont"]]},
   { cols:[0,2,1,5,4,9,6,7,3,8], kind:"outlet", group:"Сводные опросы критиков", critic:"IndieWire", logo:"img/logos-media/indiewire.webp", logoW:100, logoH:20, who:"опрос 148 критиков", date:"15 декабря 2025", ranked:true,
     src:"https://www.worldofreel.com/blog/2025/12/15/indiewire-critics-poll-topped-by-i-mean-do-i-even-need-to-say-it", srcName:"итоги опроса (World of Reel)",
     films:[["","One Battle After Another","","Paul Thomas Anderson"],["","It Was Just an Accident","Yek tasadef sadeh","Jafar Panahi"],["","Sinners","","Ryan Coogler"],["","Sentimental Value","Affeksjonsverdi","Joachim Trier"],["","The Secret Agent","O Agente Secreto","Kleber Mendonça Filho"],["","Marty Supreme","","Josh Safdie"],["","Train Dreams","","Clint Bentley"],["","Sirât","Sirat","Oliver Laxe"],["","Hamnet","","Chloé Zhao"],["","Sorry, Baby","","Eva Victor"]]},
   { cols:[1,0,4,2,3,6,8,5,9,7], kind:"outlet", group:"Издания", critic:"Cahiers du cinéma", logo:"img/logos-media/cahiers.webp", logoW:79, logoH:25, logoBg:"#f8da13", who:"редакция журнала", date:"29 ноября 2025", ranked:true,
     src:"https://www.yearendlists.com/2025/cahiers-du-cinema-top-10-films-of-2025", srcName:"Year-End Lists",
     films:[["","Afternoons of Solitude","Tardes de soledad","Albert Serra"],["","One Battle After Another","","Paul Thomas Anderson"],["","Yes","Ken","Nadav Lapid"],["","The Secret Agent","O Agente Secreto","Kleber Mendonça Filho"],["","I Only Rest in the Storm","O Riso e a Faca","Pedro Pinho"],["","L'Aventura","","Sophie Letourneur"],["","7 Walks with Mark Brown","","Pierre Creton, Vincent Barré"],["","Nouvelle Vague","","Richard Linklater"],["","Drifting Laurent","Laurent dans le vent","Anton Balekdjian, Léo Couture, Mattéo Eustachon"],["","Miroirs No. 3","","Christian Petzold"]]},
   { kind:"outlet", group:"Сводные опросы критиков", critic:"CriticsTop10", logo:"img/logos-media/ct10.webp", logoW:62, logoH:32, who:"сводка 850+ годовых десяток критиков", date:"январь 2026", src:"https://criticstop10.com/best-movies-of-2025", srcName:"criticstop10.com",
     films:[["", "One Battle After Another", "", "Paul Thomas Anderson"], ["", "Sinners", "", "Ryan Coogler"], ["", "Marty Supreme", "", "Josh Safdie"], ["", "It Was Just an Accident", "Yek tasadef sadeh", "Jafar Panahi"], ["", "Sentimental Value", "Affeksjonsverdi", "Joachim Trier"], ["", "The Secret Agent", "O Agente Secreto", "Kleber Mendonça Filho"], ["", "Weapons", "", "Zach Cregger"], ["", "Train Dreams", "", "Clint Bentley"], ["", "Hamnet", "", "Chloé Zhao"], ["", "Sorry, Baby", "", "Eva Victor"], ["", "The Mastermind", "", "Kelly Reichardt"], ["", "If I Had Legs I'd Kick You", "", "Mary Bronstein"], ["", "No Other Choice", "Eojjeolsugaeopda", "Park Chan-wook"], ["", "Sirât", "Sirat", "Oliver Laxe"], ["", "Blue Moon", "", "Richard Linklater"], ["", "Frankenstein", "", "Guillermo del Toro"], ["", "Bugonia", "", "Yorgos Lanthimos"], ["", "Black Bag", "", "Steven Soderbergh"], ["", "Eddington", "", "Ari Aster"], ["", "The Shrouds", "", "David Cronenberg"], ["", "28 Years Later", "", "Danny Boyle"], ["", "Wake Up Dead Man: A Knives Out Mystery", "Wake Up Dead Man", "Rian Johnson"], ["", "Afternoons of Solitude", "Tardes de soledad", "Albert Serra"], ["", "Misericordia", "Miséricorde", "Alain Guiraudie"], ["", "Eephus", "", "Carson Lund"], ["", "Caught by the Tides", "Feng liu yi dai", "Jia Zhangke"], ["", "Superman", "", "James Gunn"], ["", "Nouvelle Vague", "", "Richard Linklater"], ["", "Resurrection", "Kuang ye shi dai", "Bi Gan"], ["", "The Testament of Ann Lee", "", "Mona Fastvold"], ["", "Peter Hujar's Day", "", "Ira Sachs"], ["", "F1", "", "Joseph Kosinski"], ["", "The Phoenician Scheme", "", "Wes Anderson"], ["", "Sound of Falling", "In die Sonne schauen", "Mascha Schilinski"], ["", "KPop Demon Hunters", "", "Maggie Kang, Chris Appelhans"], ["", "Cloud", "", "Kiyoshi Kurosawa"], ["", "On Becoming a Guinea Fowl", "", "Rungano Nyoni"], ["", "The Naked Gun", "", "Akiva Schaffer"], ["", "Jay Kelly", "", "Noah Baumbach"], ["", "Die My Love", "", "Lynne Ramsay"], ["", "Twinless", "", "James Sweeney"], ["", "My Undesirable Friends: Part I — Last Air in Moscow", "", "Julia Loktev"], ["", "Grand Tour", "", "Miguel Gomes"], ["", "The Voice of Hind Rajab", "Sawt Hind Rajab", "Kaouther Ben Hania"], ["", "The Perfect Neighbor", "", "Geeta Gandbhir"], ["", "April", "Aprili", "Dea Kulumbegashvili"], ["", "The Life of Chuck", "", "Mike Flanagan"], ["", "Highest 2 Lowest", "", "Spike Lee"], ["", "Friendship", "", "Andrew DeYoung"], ["", "Bring Her Back", "", "Danny Philippou, Michael Philippou"]]},
   { kind:"outlet", group:"Сводные опросы критиков", critic:"Sight and Sound", logo:"img/logos-media/sightsound.webp", logoW:80, logoH:25, who:"опрос 121 критика (BFI)", date:"5 декабря 2025", src:"https://www.bfi.org.uk/sight-and-sound/polls/50-best-films-2025", srcName:"bfi.org.uk",
     films:[["", "One Battle After Another", "", "Paul Thomas Anderson"], ["", "Sinners", "", "Ryan Coogler"], ["", "The Mastermind", "", "Kelly Reichardt"], ["", "Sirât", "Sirat", "Oliver Laxe"], ["", "The Secret Agent", "O Agente Secreto", "Kleber Mendonça Filho"], ["", "It Was Just an Accident", "Yek tasadef sadeh", "Jafar Panahi"], ["", "Sorry, Baby", "", "Eva Victor"], ["", "Weapons", "", "Zach Cregger"], ["", "Dry Leaf", "", "Alexandre Koberidze"], ["", "Resurrection", "Kuang ye shi dai", "Bi Gan"], ["", "Sentimental Value", "Affeksjonsverdi", "Joachim Trier"], ["", "Sound of Falling", "In die Sonne schauen", "Mascha Schilinski"], ["", "Kontinental '25", "", "Radu Jude"], ["", "Misericordia", "Miséricorde", "Alain Guiraudie"], ["", "No Other Choice", "Eojjeolsugaeopda", "Park Chan-wook"], ["", "Pillion", "", "Harry Lighton"], ["", "Blue Heron", "", "Sophy Romvari"], ["", "The Ice Tower", "La Tour de glace", "Lucile Hadžihalilović"], ["", "The Voice of Hind Rajab", "Sawt Hind Rajab", "Kaouther Ben Hania"], ["", "Blue Moon", "", "Richard Linklater"], ["", "A House of Dynamite", "", "Kathryn Bigelow"], ["", "Rose of Nevada", "", "Mark Jenkin"], ["", "Afternoons of Solitude", "Tardes de soledad", "Albert Serra"], ["", "April", "Aprili", "Dea Kulumbegashvili"], ["", "Eddington", "", "Ari Aster"], ["", "If I Had Legs I'd Kick You", "", "Mary Bronstein"], ["", "The Love That Remains", "Ástin sem eftir er", "Hlynur Pálmason"], ["", "Nouvelle Vague", "", "Richard Linklater"], ["", "Black Bag", "", "Steven Soderbergh"], ["", "Cloud", "", "Kiyoshi Kurosawa"], ["", "Father Mother Sister Brother", "", "Jim Jarmusch"], ["", "My Father's Shadow", "", "Akinola Davies Jr."], ["", "On Falling", "", "Laura Carreira"], ["", "Remake", "", "Ross McElwee"], ["", "The Shrouds", "", "David Cronenberg"], ["", "Silent Friend", "Stille Freundin", "Ildikó Enyedi"], ["", "Souleymane's Story", "L'Histoire de Souleymane", "Boris Lojkine"], ["", "28 Years Later", "", "Danny Boyle"], ["", "Cover-Up", "", "Laura Poitras, Mark Obenhaus"], ["", "Die My Love", "", "Lynne Ramsay"], ["", "Hamnet", "", "Chloé Zhao"], ["", "Hard Truths", "", "Mike Leigh"], ["", "Highest 2 Lowest", "", "Spike Lee"], ["", "Landmarks", "Nuestra tierra", "Lucrecia Martel"], ["", "Miroirs No. 3", "", "Christian Petzold"], ["", "Nickel Boys", "", "RaMell Ross"], ["", "Dreams (Sex Love)", "Drømmer", "Dag Johan Haugerud"], ["", "The Phoenician Scheme", "", "Wes Anderson"], ["", "What Does That Nature Say to You", "", "Hong Sang-soo"], ["", "With Hasan in Gaza", "", "Kamal Aljafari"]]},
   { kind:"outlet", group:"Издания", critic:"The Guardian", logo:"img/logos-media/guardian.webp", logoW:78, logoH:26, logoBg:"#1c2c62", who:"кинокритики газеты, британский прокат 2025 года", date:"декабрь 2025", src:"https://www.listchallenges.com/the-guardians-50-best-films-of-2025-in-the-uk", srcName:"перепечатка списка (оригинал — theguardian.com)",
     films:[["", "One Battle After Another", "", "Paul Thomas Anderson"], ["", "2000 Meters to Andriivka", "", "Mstyslav Chernov"], ["", "Young Mothers", "Jeunes mères", "Jean-Pierre Dardenne, Luc Dardenne"], ["", "The Ice Tower", "La Tour de glace", "Lucile Hadžihalilović"], ["", "Marty Supreme", "", "Josh Safdie"], ["", "Riefenstahl", "", "Andres Veiel"], ["", "The Mastermind", "", "Kelly Reichardt"], ["", "It Was Just an Accident", "Yek tasadef sadeh", "Jafar Panahi"], ["", "Nickel Boys", "", "RaMell Ross"], ["", "A Real Pain", "", "Jesse Eisenberg"], ["", "Left-Handed Girl", "", "Shih-Ching Tsou"], ["", "Predators", "", "David Osit"], ["", "Little Trouble Girls", "Kaj ti je deklica", "Urška Djukić"], ["", "Pepe", "", "Nelson Carlos De Los Santos Arias"], ["", "Pillion", "", "Harry Lighton"], ["", "Vermiglio", "", "Maura Delpero"], ["", "Blue Road: The Edna O'Brien Story", "", "Sinéad O'Shea"], ["", "Hard Truths", "", "Mike Leigh"], ["", "To a Land Unknown", "", "Mahdi Fleifel"], ["", "On Falling", "", "Laura Carreira"], ["", "Sinners", "", "Ryan Coogler"], ["", "Christy", "", "Brendan Canty"], ["", "Santosh", "", "Sandhya Suri"], ["", "The Stimming Pool", "", ""], ["", "Julie Keeps Quiet", "Julie zwijgt", "Leonardo Van Dijl"], ["", "Where Dragons Live", "", ""], ["", "A New Kind of Wilderness", "", "Silje Evensmo Jacobsen"], ["", "Holding Liat", "", "Brandon Kramer"], ["", "Dead of Winter", "", "Brian Kirk"], ["", "Sudan, Remember Us", "", "Hind Meddeb"], ["", "The Rule of Jenny Pen", "", "James Ashcroft"], ["", "Gazer", "", "Ryan J. Sloan"], ["", "The Brutalist", "", "Brady Corbet"], ["", "From Ground Zero", "", "Rashid Masharawi"], ["", "Toxic", "Akiplėša", "Saulė Bliuvaitė"], ["", "Dying", "Sterben", "Matthias Glasner"], ["", "Souleymane's Story", "L'Histoire de Souleymane", "Boris Lojkine"], ["", "Wake Up Dead Man: A Knives Out Mystery", "Wake Up Dead Man", "Rian Johnson"], ["", "Misericordia", "Miséricorde", "Alain Guiraudie"], ["", "Sorry, Baby", "", "Eva Victor"], ["", "Marlee Matlin: Not Alone Anymore", "", "Shoshannah Stern"], ["", "Bugonia", "", "Yorgos Lanthimos"], ["", "The Kingdom", "Le Royaume", "Julien Colonna"], ["", "Motherboard", "", "Victoria Mapplebeck"], ["", "The Librarians", "", "Kim A. Snyder"], ["", "Homebound", "", "Neeraj Ghaywan"], ["", "Lurker", "", "Alex Russell"], ["", "I Swear", "", "Kirk Jones"], ["", "Happyend", "", "Neo Sora"], ["", "Blue Moon", "", "Richard Linklater"]]},
   { kind:"outlet", group:"Издания", critic:"BBC Culture", logo:"img/logos-media/bbc.webp", logoW:90, logoH:22, logoBg:"#c00001", who:"Николас Барбер и Кэрин Джеймс", date:"5 декабря 2025", src:"https://www.bbc.com/mundo/articles/c62dwzyzy6xo", srcName:"BBC News Mundo",
     films:[["", "Hamnet", "", "Chloé Zhao"], ["", "Sorry, Baby", "", "Eva Victor"], ["", "Is This Thing On?", "", "Bradley Cooper"], ["", "One Battle After Another", "", "Paul Thomas Anderson"], ["", "No Other Choice", "Eojjeolsugaeopda", "Park Chan-wook"], ["", "The Secret Agent", "O Agente Secreto", "Kleber Mendonça Filho"], ["", "The Voice of Hind Rajab", "Sawt Hind Rajab", "Kaouther Ben Hania"], ["", "Sentimental Value", "Affeksjonsverdi", "Joachim Trier"], ["", "It Was Just an Accident", "Yek tasadef sadeh", "Jafar Panahi"], ["", "Marty Supreme", "", "Josh Safdie"], ["", "Wake Up Dead Man: A Knives Out Mystery", "Wake Up Dead Man", "Rian Johnson"], ["", "Father Mother Sister Brother", "", "Jim Jarmusch"], ["", "Weapons", "", "Zach Cregger"], ["", "Highest 2 Lowest", "", "Spike Lee"], ["", "Bring Her Back", "", "Danny Philippou, Michael Philippou"], ["", "Materialists", "", "Celine Song"], ["", "The Ballad of Wallis Island", "", "James Griffiths"], ["", "Lurker", "", "Alex Russell"], ["", "Companion", "", "Drew Hancock"], ["", "Sinners", "", "Ryan Coogler"], ["", "Art for Everybody", "", "Miranda Yousef"], ["", "Warfare", "", "Alex Garland, Ray Mendoza"], ["", "Holy Cow", "Vingt dieux", "Louise Courvoisier"], ["", "Wallace & Gromit: Vengeance Most Fowl", "", "Nick Park, Merlin Crossingham"], ["", "On Becoming a Guinea Fowl", "", "Rungano Nyoni"]]},
   { kind:"outlet", group:"Именные списки", critic:"The New Yorker", logo:"img/logos-media/newyorker.webp", logoW:91, logoH:22, person:"Джастин Чанг", photo:"img/critics/chang.webp", who:"кинокритик", date:"5 декабря 2025", src:"https://www.yearendlists.com/2025/justin-chang-the-best-films-of-2025", srcName:"Year-End Lists (оригинал — newyorker.com)",
     films:[["", "Sirât", "Sirat", "Oliver Laxe"], ["", "One Battle After Another", "", "Paul Thomas Anderson"], ["", "Caught by the Tides", "Feng liu yi dai", "Jia Zhangke"], ["", "Resurrection", "Kuang ye shi dai", "Bi Gan"], ["", "My Undesirable Friends: Part I — Last Air in Moscow", "", "Julia Loktev"], ["", "The Secret Agent", "O Agente Secreto", "Kleber Mendonça Filho"], ["", "Sound of Falling", "In die Sonne schauen", "Mascha Schilinski"], ["", "April", "Aprili", "Dea Kulumbegashvili"], ["", "On Becoming a Guinea Fowl", "", "Rungano Nyoni"], ["", "It Was Just an Accident", "Yek tasadef sadeh", "Jafar Panahi"], ["", "Cloud", "", "Kiyoshi Kurosawa"], ["", "Blue Moon", "", "Richard Linklater"], ["", "Who by Fire", "Comme le feu", "Philippe Lesage"], ["", "Marty Supreme", "", "Josh Safdie"], ["", "If I Had Legs I'd Kick You", "", "Mary Bronstein"], ["", "The Mastermind", "", "Kelly Reichardt"], ["", "No Other Choice", "Eojjeolsugaeopda", "Park Chan-wook"], ["", "Sorry, Baby", "", "Eva Victor"], ["", "Souleymane's Story", "L'Histoire de Souleymane", "Boris Lojkine"], ["", "Black Bag", "", "Steven Soderbergh"], ["", "Presence", "", "Steven Soderbergh"], ["", "Misericordia", "Miséricorde", "Alain Guiraudie"], ["", "Wake Up Dead Man: A Knives Out Mystery", "Wake Up Dead Man", "Rian Johnson"], ["", "Sinners", "", "Ryan Coogler"], ["", "Nouvelle Vague", "", "Richard Linklater"]]}]},
 { year:2024, season:"2024-25", order:[0,1,2,3,4,11, 9,10,6, 7,8,5], lists:[
   { cols:[4,1,8,0,9,2,3,5,6,7], group:"Именные списки", critic:"Антон Долин", person:"Антон Долин", outlet:"Meduza", logo:"img/logos-media/meduza.webp", logoW:96, logoH:21, photo:"img/critics/dolin.webp", who:"кинокритик, телеграм-канал «Антон Долин»", date:"23 декабря 2024", ranked:false,
     src:"https://meduza.io/slides/10-luchshih-filmov-2024-goda-po-versii-kinokritika-meduzy-antona-dolina", srcName:"Meduza",
     films:[
      ["Апрель","April","","Деа Кулумбегашвили"],
      ["Битлджус Битлджус","Beetlejuice Beetlejuice","","Тим Бёртон"],
      ["Вермильо","Vermiglio","","Маура Дельперо"],
      ["Виды доброты","Kinds of Kindness","","Йоргос Лантимос"],
      ["Всё, что нам кажется светом","All We Imagine as Light","","Паял Кападиа"],
      ["Мастер и Маргарита","Мастер и Маргарита","The Master and Margarita","Михаил Локшин"],
      ["Новый год, который так и не наступил","Anul Nou care n-a fost","The New Year That Never Came","Богдан Мурешану"],
      ["Носферату","Nosferatu","","Роберт Эггерс"],
      ["Саван","The Shrouds","","Дэвид Кроненберг"],
      ["Субстанция","The Substance","","Корали Фаржа"]]},
   { cols:[5,2,4,0,1,3,6,7], group:"Именные списки", critic:"Зинаида Пронченко", person:"Зинаида Пронченко", outlet:"Афиша Daily", logo:"img/logos-media/afisha.webp", logoW:104, logoH:16, photo:"img/critics/pronchenko.webp", who:"кинокритик, телеграм-канал «Зинаида Пронченко»", date:"30 декабря 2024", ranked:false,
     src:"https://daily.afisha.ru/cinema/28387-luchshie-filmy-2024-goda-vybor-kinokritikov/", srcName:"Афиша Daily, опрос критиков",
     quote:"«Что касается десятки лучших фильмов, увы, я полюбила в 2024-м лишь восемь»",
     films:[
      ["Бруталист","The Brutalist","","Брэди Корбет"],
      ["Эмилия Перес","Emilia Pérez","","Жак Одиар"],
      ["Битлджус Битлджус","Beetlejuice Beetlejuice","","Тим Бёртон"],
      ["Милосердие","Miséricorde","Misericordia","Ален Гироди"],
      ["Саван","The Shrouds","","Дэвид Кроненберг"],
      ["Рифеншталь","Riefenstahl","","Андрес Файель"],
      ["Присяжный номер два","Juror #2","","Клинт Иствуд"],
      ["Гранд-тур","Grand Tour","","Мигел Гомиш"]]},
   { cols:[0,8,1,2,4,5,6,3,7,9], kind:"outlet", group:"Именные списки", critic:"The New York Times", logo:"img/logos-media/nyt.webp", logoW:64, logoH:46, person:"Манола Даргис", photo:"img/critics/dargis.webp", who:"кинокритик", date:"30 ноября 2024", ranked:true,
     src:"https://www.yearendlists.com/2024/manohla-dargis-best-movies-of-2024", srcName:"Year-End Lists (оригинал — nytimes.com, по подписке)",
     films:[
      ["","All We Imagine as Light","","Payal Kapadia"],
      ["","Ernie Gehr: Mechanical Magic","","Ernie Gehr"],
      ["","A Real Pain","","Jesse Eisenberg"],
      ["","Do Not Expect Too Much from the End of the World","Nu astepta prea mult de la sfarsitul lumii","Radu Jude"],
      ["","Dahomey","","Mati Diop"],
      ["","Pictures of Ghosts","Retratos Fantasmas","Kleber Mendonça Filho"],
      ["","Furiosa: A Mad Max Saga","","George Miller"],
      ["","Megalopolis","","Francis Ford Coppola"],
      ["","Green Border","Zielona granica","Agnieszka Holland"],
      ["","Here","","Bas Devos"]]},
   { cols:[1,6,2,4,3,0,5,7,8,9], kind:"outlet", group:"Именные списки", critic:"The New York Times", logo:"img/logos-media/nyt.webp", logoW:64, logoH:46, person:"Алисса Уилкинсон", photo:"img/critics/wilkinson.webp", who:"кинокритик", date:"30 ноября 2024", ranked:true,
     src:"https://www.yearendlists.com/2024/alissa-wilkinson-best-movies-of-2024", srcName:"Year-End Lists (оригинал — nytimes.com, по подписке)",
     films:[
      ["","Nickel Boys","","RaMell Ross"],
      ["","Eno","","Gary Hustwit"],
      ["","Anora","","Sean Baker"],
      ["","Soundtrack to a Coup d'Etat","","Johan Grimonprez"],
      ["","Evil Does Not Exist","Aku wa sonzai shinai","Ryusuke Hamaguchi"],
      ["","Janet Planet","","Annie Baker"],
      ["","Green Border","Zielona granica","Agnieszka Holland"],
      ["","Good One","","India Donaldson"],
      ["","The Remarkable Life of Ibelin","","Benjamin Ree"],
      ["","Union","","Brett Story, Stephen Maing"]]},
   { cols:[1,6,3,0,7,2,5,4,8,9], kind:"outlet", group:"Именные списки", critic:"Time", logo:"img/logos-media/time.webp", logoW:80, logoH:25, person:"Стефани Закарек", photo:"img/critics/zacharek.webp", who:"кинокритик", date:"4 декабря 2024", ranked:true,
     src:"https://time.com/7199444/best-movies-2024/", srcName:"time.com",
     films:[
      ["","Babygirl","","Halina Reijn"],
      ["","All We Imagine as Light","","Payal Kapadia"],
      ["","The Seed of the Sacred Fig","Daneh-ye anjir-e moabed","Mohammad Rasoulof"],
      ["","Anora","","Sean Baker"],
      ["","A Complete Unknown","","James Mangold"],
      ["","Hard Truths","","Mike Leigh"],
      ["","Green Border","Zielona granica","Agnieszka Holland"],
      ["","Emilia Pérez","","Jacques Audiard"],
      ["","Flow","Straume","Gints Zilbalodis"],
      ["","DogMan","","Luc Besson"]]},
   { cols:[3,4,0,1,6,2,9,8,5,7], kind:"outlet", group:"Сводные опросы критиков", critic:"IndieWire", logo:"img/logos-media/indiewire.webp", logoW:100, logoH:20, who:"опрос 177 критиков", date:"16 декабря 2024", ranked:true,
     src:"https://www.worldofreel.com/blog/2024/12/16/indiewire-2024-critics-poll-topped-by-anora", srcName:"итоги опроса (World of Reel)",
     films:[
      ["","Anora","","Sean Baker"],
      ["","The Brutalist","","Brady Corbet"],
      ["","Nickel Boys","","RaMell Ross"],
      ["","All We Imagine as Light","","Payal Kapadia"],
      ["","Challengers","","Luca Guadagnino"],
      ["","I Saw the TV Glow","","Jane Schoenbrun"],
      ["","The Substance","","Coralie Fargeat"],
      ["","Dune: Part Two","","Denis Villeneuve"],
      ["","Do Not Expect Too Much from the End of the World","Nu astepta prea mult de la sfarsitul lumii","Radu Jude"],
      ["","Hard Truths","","Mike Leigh"]]},
   { cols:[4,1,2,6,3,0,5,7,8,9], kind:"outlet", group:"Издания", critic:"Cahiers du cinéma", logo:"img/logos-media/cahiers.webp", logoW:79, logoH:25, logoBg:"#f8da13", who:"редакция журнала", date:"28 ноября 2024", ranked:true,
     src:"https://www.yearendlists.com/2024/cahiers-du-cinema-top-ten-films-of-2024", srcName:"Year-End Lists",
     films:[
      ["","Misericordia","Miséricorde","Alain Guiraudie"],
      ["","May December","","Todd Haynes"],
      ["","In Water","Mul-an-e-seo","Hong Sangsoo"],
      ["","The Zone of Interest","","Jonathan Glazer"],
      ["","All We Imagine as Light","","Payal Kapadia"],
      ["","The Delinquents","Los delincuentes","Rodrigo Moreno"],
      ["","Evil Does Not Exist","Aku wa sonzai shinai","Ryusuke Hamaguchi"],
      ["","This Life of Mine","Ma vie ma gueule","Sophie Fillières"],
      ["","Trap","","M. Night Shyamalan"],
      ["","The Other Way Around","Volveréis","Jonás Trueba"]]},
   { kind:"outlet", group:"Сводные опросы критиков", critic:"CriticsTop10", logo:"img/logos-media/ct10.webp", logoW:62, logoH:32, who:"сводка 1000+ годовых десяток критиков", date:"итоги 2024 года",
     src:"https://criticstop10.com/best-movies-of-2024", srcName:"criticstop10.com",
     films:[
      ["","Anora","","Sean Baker"],
      ["","The Brutalist","","Brady Corbet"],
      ["","Challengers","","Luca Guadagnino"],
      ["","The Substance","","Coralie Fargeat"],
      ["","Nickel Boys","","RaMell Ross"],
      ["","I Saw the TV Glow","","Jane Schoenbrun"],
      ["","Dune: Part Two","","Denis Villeneuve"],
      ["","Conclave","","Edward Berger"],
      ["","All We Imagine as Light","","Payal Kapadia"],
      ["","A Real Pain","","Jesse Eisenberg"],
      ["","Do Not Expect Too Much from the End of the World","Nu astepta prea mult de la sfarsitul lumii","Radu Jude"],
      ["","Wicked","","Jon M. Chu"],
      ["","Sing Sing","","Greg Kwedar"],
      ["","Hard Truths","","Mike Leigh"],
      ["","A Different Man","","Aaron Schimberg"],
      ["","The Beast","La Bête","Bertrand Bonello"],
      ["","Furiosa: A Mad Max Saga","","George Miller"],
      ["","Nosferatu","","Robert Eggers"],
      ["","Love Lies Bleeding","","Rose Glass"],
      ["","Evil Does Not Exist","Aku wa sonzai shinai","Ryusuke Hamaguchi"],
      ["","The Wild Robot","","Chris Sanders"],
      ["","Janet Planet","","Annie Baker"],
      ["","No Other Land","","Basel Adra, Yuval Abraham, Hamdan Ballal, Rachel Szor"],
      ["","The Seed of the Sacred Fig","Daneh-ye anjir-e moabed","Mohammad Rasoulof"],
      ["","Juror #2","","Clint Eastwood"],
      ["","A Complete Unknown","","James Mangold"],
      ["","Civil War","","Alex Garland"],
      ["","Flow","Straume","Gints Zilbalodis"],
      ["","Last Summer","L'Été dernier","Catherine Breillat"],
      ["","Hundreds of Beavers","","Mike Cheslik"],
      ["","Hit Man","","Richard Linklater"],
      ["","Dahomey","","Mati Diop"],
      ["","Close Your Eyes","Cerrar los ojos","Víctor Erice"],
      ["","Emilia Pérez","","Jacques Audiard"],
      ["","Queer","","Luca Guadagnino"],
      ["","Red Rooms","Les Chambres rouges","Pascal Plante"],
      ["","His Three Daughters","","Azazel Jacobs"],
      ["","Megalopolis","","Francis Ford Coppola"],
      ["","Longlegs","","Osgood Perkins"],
      ["","September 5","","Tim Fehlbaum"],
      ["","Between the Temples","","Nathan Silver"],
      ["","The People's Joker","","Vera Drew"],
      ["","Universal Language","Une langue universelle","Matthew Rankin"],
      ["","Inside Out 2","","Kelsey Mann"],
      ["","Rebel Ridge","","Jeremy Saulnier"],
      ["","Good One","","India Donaldson"],
      ["","Trap","","M. Night Shyamalan"],
      ["","Green Border","Zielona granica","Agnieszka Holland"],
      ["","My Old Ass","","Megan Park"],
      ["","Soundtrack to a Coup d'Etat","","Johan Grimonprez"]]},
   { kind:"outlet", group:"Сводные опросы критиков", critic:"Sight and Sound", logo:"img/logos-media/sightsound.webp", logoW:80, logoH:25, who:"опрос 118 критиков (BFI)", date:"декабрь 2024",
     src:"https://www.bfi.org.uk/sight-and-sound/polls/50-best-films-2024", srcName:"bfi.org.uk",
     films:[
      ["","All We Imagine as Light","","Payal Kapadia"],
      ["","Anora","","Sean Baker"],
      ["","La Chimera","","Alice Rohrwacher"],
      ["","Dahomey","","Mati Diop"],
      ["","Hard Truths","","Mike Leigh"],
      ["","Caught by the Tides","Feng liu yi dai","Jia Zhangke"],
      ["","Love Lies Bleeding","","Rose Glass"],
      ["","The Substance","","Coralie Fargeat"],
      ["","No Other Land","","Basel Adra, Yuval Abraham, Hamdan Ballal, Rachel Szor"],
      ["","Nickel Boys","","RaMell Ross"],
      ["","I Saw the TV Glow","","Jane Schoenbrun"],
      ["","Evil Does Not Exist","Aku wa sonzai shinai","Ryusuke Hamaguchi"],
      ["","Challengers","","Luca Guadagnino"],
      ["","Janet Planet","","Annie Baker"],
      ["","The Zone of Interest","","Jonathan Glazer"],
      ["","Perfect Days","","Wim Wenders"],
      ["","The Brutalist","","Brady Corbet"],
      ["","Emilia Pérez","","Jacques Audiard"],
      ["","Grand Tour","","Miguel Gomes"],
      ["","Megalopolis","","Francis Ford Coppola"],
      ["","Close Your Eyes","Cerrar los ojos","Víctor Erice"],
      ["","A Different Man","","Aaron Schimberg"],
      ["","Do Not Expect Too Much from the End of the World","Nu astepta prea mult de la sfarsitul lumii","Radu Jude"],
      ["","Henry Fonda for President","","Alexander Horwath"],
      ["","Crossing","","Levan Akin"],
      ["","Kneecap","","Rich Peppiatt"],
      ["","On Becoming a Guinea Fowl","","Rungano Nyoni"],
      ["","The Shrouds","","David Cronenberg"],
      ["","Soundtrack to a Coup d'Etat","","Johan Grimonprez"],
      ["","Universal Language","Une langue universelle","Matthew Rankin"],
      ["","The Beast","La Bête","Bertrand Bonello"],
      ["","Civil War","","Alex Garland"],
      ["","Furiosa: A Mad Max Saga","","George Miller"],
      ["","The Room Next Door","","Pedro Almodóvar"],
      ["","About Dry Grasses","Kuru Otlar Üstüne","Nuri Bilge Ceylan"],
      ["","By the Stream","Suyoocheon","Hong Sangsoo"],
      ["","Misericordia","Miséricorde","Alain Guiraudie"],
      ["","Sanatorium Under the Sign of the Hourglass","","Quay Brothers"],
      ["","The Seed of the Sacred Fig","Daneh-ye anjir-e moabed","Mohammad Rasoulof"],
      ["","The Taste of Things","La Passion de Dodin Bouffant","Tran Anh Hung"],
      ["","Afternoons of Solitude","Tardes de soledad","Albert Serra"],
      ["","All of Us Strangers","","Andrew Haigh"],
      ["","April","","Dea Kulumbegashvili"],
      ["","Black Dog","Gou zhen","Guan Hu"],
      ["","Conclave","","Edward Berger"],
      ["","Dune: Part Two","","Denis Villeneuve"],
      ["","Green Border","Zielona granica","Agnieszka Holland"],
      ["","The Holdovers","","Alexander Payne"],
      ["","I'm Still Here","Ainda Estou Aqui","Walter Salles"],
      ["","Juror #2","","Clint Eastwood"]]},
   { kind:"outlet", group:"Издания", critic:"The Guardian", logo:"img/logos-media/guardian.webp", logoW:78, logoH:26, logoBg:"#1c2c62", who:"кинокритики газеты, британский прокат 2024 года", date:"декабрь 2024",
     src:"https://www.listchallenges.com/the-guardians-50-best-films-of-2024-in-the-uk", srcName:"перепечатка списка (оригинал — theguardian.com)",
     films:[
      ["","All of Us Strangers","","Andrew Haigh"],
      ["","My Favourite Cake","Keyke mahboobe man","Maryam Moghaddam, Behtash Sanaeeha"],
      ["","The Zone of Interest","","Jonathan Glazer"],
      ["","All We Imagine as Light","","Payal Kapadia"],
      ["","Anora","","Sean Baker"],
      ["","La Chimera","","Alice Rohrwacher"],
      ["","Poor Things","","Yorgos Lanthimos"],
      ["","Soundtrack to a Coup d'Etat","","Johan Grimonprez"],
      ["","The Holdovers","","Alexander Payne"],
      ["","Occupied City","","Steve McQueen"],
      ["","Àma Gloria","","Marie Amachoukeli"],
      ["","I Saw the TV Glow","","Jane Schoenbrun"],
      ["","Inside the Yellow Cocoon Shell","Bên trong vỏ kén vàng","Phạm Thiên Ân"],
      ["","The Commandant's Shadow","","Daniela Völker"],
      ["","Sleep","Jam","Jason Yu"],
      ["","Crossing","","Levan Akin"],
      ["","Conclave","","Edward Berger"],
      ["","The End We Start From","","Mahalia Belo"],
      ["","Kidnapped","Rapito","Marco Bellocchio"],
      ["","Green Border","Zielona granica","Agnieszka Holland"],
      ["","Baltimore","","Christine Molloy, Joe Lawlor"],
      ["","Dahomey","","Mati Diop"],
      ["","Small Things Like These","","Tim Mielants"],
      ["","The Goldman Case","Le Procès Goldman","Cédric Kahn"],
      ["","The Outrun","","Nora Fingscheidt"],
      ["","Black Box Diaries","","Shiori Itō"],
      ["","Disco Boy","","Giacomo Abbruzzese"],
      ["","Samsara","","Lois Patiño"],
      ["","Do Not Expect Too Much from the End of the World","Nu astepta prea mult de la sfarsitul lumii","Radu Jude"],
      ["","The Delinquents","Los delincuentes","Rodrigo Moreno"],
      ["","Christmas Eve in Miller's Point","","Tyler Taormina"],
      ["","Queer","","Luca Guadagnino"],
      ["","Hoard","","Luna Carmoon"],
      ["","The Settlers","Los colonos","Felipe Gálvez"],
      ["","Close Your Eyes","Cerrar los ojos","Víctor Erice"],
      ["","Opponent","Motståndaren","Milad Alami"],
      ["","Omen","Augure","Baloji"],
      ["","There's Still Tomorrow","C'è ancora domani","Paola Cortellesi"],
      ["","Blackbird Blackbird Blackberry","","Elene Naveriani"],
      ["","The Dead Don't Hurt","","Viggo Mortensen"],
      ["","No Other Land","","Basel Adra, Yuval Abraham, Hamdan Ballal, Rachel Szor"],
      ["","Hundreds of Beavers","","Mike Cheslik"],
      ["","Hollywoodgate","","Ibrahim Nash'at"],
      ["","A Sudden Glimpse to Deeper Things","","Mark Cousins"],
      ["","Wicked","","Jon M. Chu"],
      ["","Evil Does Not Exist","Aku wa sonzai shinai","Ryusuke Hamaguchi"],
      ["","Emilia Pérez","","Jacques Audiard"],
      ["","Monster","Kaibutsu","Hirokazu Kore-eda"],
      ["","Love Lies Bleeding","","Rose Glass"],
      ["","Heretic","","Scott Beck, Bryan Woods"]]},
   { kind:"outlet", group:"Издания", critic:"BBC Culture", logo:"img/logos-media/bbc.webp", logoW:90, logoH:22, logoBg:"#c00001", who:"Николас Барбер и Кэрин Джеймс", date:"12 декабря 2024",
     src:"https://www.elobservador.com.uy/las-mejores-peliculas-2024-segun-los-criticos-la-bbc-n5974719", srcName:"перепечатка BBC News Mundo (El Observador)",
     films:[
      ["","Immaculate","","Michael Mohan"],
      ["","Civil War","","Alex Garland"],
      ["","Love Lies Bleeding","","Rose Glass"],
      ["","La Chimera","","Alice Rohrwacher"],
      ["","Robot Dreams","","Pablo Berger"],
      ["","Io Capitano","","Matteo Garrone"],
      ["","Perfect Days","","Wim Wenders"],
      ["","Gladiator II","","Ridley Scott"],
      ["","Babygirl","","Halina Reijn"],
      ["","Hard Truths","","Mike Leigh"],
      ["","All We Imagine as Light","","Payal Kapadia"],
      ["","Emilia Pérez","","Jacques Audiard"],
      ["","Nosferatu","","Robert Eggers"],
      ["","Conclave","","Edward Berger"],
      ["","Anora","","Sean Baker"],
      ["","The Seed of the Sacred Fig","Daneh-ye anjir-e moabed","Mohammad Rasoulof"],
      ["","The Substance","","Coralie Fargeat"],
      ["","Blitz","","Steve McQueen"],
      ["","A Real Pain","","Jesse Eisenberg"],
      ["","I'm Still Here","Ainda Estou Aqui","Walter Salles"]]},
   { kind:"outlet", group:"Именные списки", critic:"The New Yorker", logo:"img/logos-media/newyorker.webp", logoW:91, logoH:22, person:"Джастин Чанг", photo:"img/critics/chang.webp", who:"кинокритик", date:"18 декабря 2024", ranked:true,
     src:"https://www.yearendlists.com/2024/justin-chang-the-best-films-of-2024", srcName:"Year-End Lists (оригинал — newyorker.com)",
     films:[
      ["","Close Your Eyes","Cerrar los ojos","Víctor Erice"],
      ["","Do Not Expect Too Much from the End of the World","Nu astepta prea mult de la sfarsitul lumii","Radu Jude"],
      ["","Evil Does Not Exist","Aku wa sonzai shinai","Ryusuke Hamaguchi"],
      ["","Nickel Boys","","RaMell Ross"],
      ["","A Different Man","","Aaron Schimberg"],
      ["","La Chimera","","Alice Rohrwacher"],
      ["","Music","","Angela Schanelec"],
      ["","No Other Land","","Basel Adra, Yuval Abraham, Hamdan Ballal, Rachel Szor"],
      ["","Green Border","Zielona granica","Agnieszka Holland"],
      ["","All We Imagine as Light","","Payal Kapadia"],
      ["","Hard Truths","","Mike Leigh"]]}]},
 { year:2023, season:"2023-24", order:[0,1,2,3,4,11, 9,10,6, 7,8,5], lists:[
   { cols:[7,4,5,3,0,6,1,2,8,9], group:"Именные списки", critic:"Антон Долин", person:"Антон Долин", outlet:"Meduza", logo:"img/logos-media/meduza.webp", logoW:96, logoH:21, photo:"img/critics/dolin.webp", who:"кинокритик, телеграм-канал «Антон Долин»", date:"декабрь 2023", ranked:true,
     src:"https://meduza.io/slides/10-luchshih-filmov-2023-goda-vybor-antona-dolina", srcName:"Meduza",
     films:[
      ["Бедные-несчастные","Poor Things","","Йоргос Лантимос"],
      ["Мальчик и птица","Kimitachi wa dou ikiru ka","The Boy and the Heron","Хаяо Миядзаки"],
      ["Американское чтиво","American Fiction","","Корд Джефферсон"],
      ["Рецепт любви","La Passion de Dodin Bouffant","The Taste of Things","Чан Ань Хунг"],
      ["Прошлые жизни","Past Lives","","Селин Сон"],
      ["Опавшие листья","Kuolleet lehdet","Fallen Leaves","Аки Каурисмяки"],
      ["Сестринство бани по-черному","Savvusanna sõsarad","Smoke Sauna Sisterhood","Анна Хинтс"],
      ["Убийцы цветочной луны","Killers of the Flower Moon","","Мартин Скорсезе"],
      ["Химера","La chimera","","Аличе Рорвахер"],
      ["MMXX","MMXX","","Кристи Пую"]]},
   { cols:[0,4,2,1,6,9,3,5,7,8], group:"Именные списки", critic:"Зинаида Пронченко", person:"Зинаида Пронченко", outlet:"Афиша Daily", logo:"img/logos-media/afisha.webp", logoW:104, logoH:16, photo:"img/critics/pronchenko.webp", who:"кинокритик, телеграм-канал «Зинаида Пронченко»", date:"30 декабря 2023", ranked:true,
     src:"https://daily.afisha.ru/cinema/26687-luchshie-filmy-2023-goda-vybor-kinokritikov/", srcName:"Афиша Daily, опрос критиков",
     films:[
      ["Убийцы цветочной луны","Killers of the Flower Moon","","Мартин Скорсезе"],
      ["Рецепт любви","La Passion de Dodin Bouffant","The Taste of Things","Чан Ань Хунг"],
      ["Опавшие листья","Kuolleet lehdet","Fallen Leaves","Аки Каурисмяки"],
      ["Анатомия падения","Anatomie d'une chute","Anatomy of a Fall","Жюстин Трие"],
      ["Фабельманы","The Fabelmans","","Стивен Спилберг"],
      ["Миссия невыполнима: Смертельная расплата. Часть первая","Mission: Impossible – Dead Reckoning Part One","","Кристофер МакКуорри"],
      ["Бедные-несчастные","Poor Things","","Йоргос Лантимос"],
      ["Рептилия","Reptile","","Грант Сингер"],
      ["Наёмный убийца","Hit Man","","Ричард Линклейтер"],
      ["Май декабрь","May December","","Тодд Хейнс"]]},
   { cols:[0,3,1,7,2,6,4,5,8,9], kind:"outlet", group:"Именные списки", critic:"The New York Times", logo:"img/logos-media/nyt.webp", logoW:64, logoH:46, person:"Манола Даргис", photo:"img/critics/dargis.webp", who:"кинокритик", date:"1 декабря 2023", ranked:true,
     src:"https://www.yearendlists.com/2023/manohla-dargis-best-movies-of-2023", srcName:"Year-End Lists (оригинал — nytimes.com, по подписке)",
     films:[
      ["","Killers of the Flower Moon","","Martin Scorsese"],
      ["","Oppenheimer","","Christopher Nolan"],
      ["","Menus-Plaisirs – Les Troisgros","","Frederick Wiseman"],
      ["","Occupied City","","Steve McQueen"],
      ["","A Thousand and One","","A.V. Rockwell"],
      ["","Asteroid City","","Wes Anderson"],
      ["","May December","","Todd Haynes"],
      ["","Showing Up","","Kelly Reichardt"],
      ["","Orlando, My Political Biography","Orlando, ma biographie politique","Paul B. Preciado"],
      ["","Stonewalling","Shi tou","Huang Ji, Ryuji Otsuka"]]},
   { cols:[0,1,5,2,9,6,3,4,7,8], kind:"outlet", group:"Именные списки", critic:"The New York Times", logo:"img/logos-media/nyt.webp", logoW:64, logoH:46, person:"Алисса Уилкинсон", photo:"img/critics/wilkinson.webp", who:"кинокритик", date:"1 декабря 2023", ranked:true,
     src:"https://www.yearendlists.com/2023/alissa-wilkinson-best-movies-of-2023", srcName:"Year-End Lists (оригинал — nytimes.com, по подписке)",
     films:[
      ["","Killers of the Flower Moon","","Martin Scorsese"],
      ["","Past Lives","","Celine Song"],
      ["","The Zone of Interest","","Jonathan Glazer"],
      ["","Reality","","Tina Satter"],
      ["","A Still Small Voice","","Luke Lorentzen"],
      ["","Oppenheimer","","Christopher Nolan"],
      ["","Smoke Sauna Sisterhood","Savvusanna sõsarad","Anna Hints"],
      ["","Godland","Vanskabte","Hlynur Pálmason"],
      ["","The Eternal Memory","La memoria infinita","Maite Alberdi"],
      ["","Menus-Plaisirs – Les Troisgros","","Frederick Wiseman"]]},
   { cols:[3,4,9,7,0,1,2,5,6,8], kind:"outlet", group:"Именные списки", critic:"Time", logo:"img/logos-media/time.webp", logoW:80, logoH:25, person:"Стефани Закарек", photo:"img/critics/zacharek.webp", who:"кинокритик", date:"1 декабря 2023", ranked:true,
     src:"https://time.com/6341118/best-movies-2023/", srcName:"time.com",
     films:[
      ["","Passages","","Ira Sachs"],
      ["","Dreamin' Wild","","Bill Pohlad"],
      ["","Are You There God? It's Me, Margaret.","","Kelly Fremon Craig"],
      ["","Killers of the Flower Moon","","Martin Scorsese"],
      ["","Past Lives","","Celine Song"],
      ["","Paris Memories","Revoir Paris","Alice Winocour"],
      ["","Priscilla","","Sofia Coppola"],
      ["","The Zone of Interest","","Jonathan Glazer"],
      ["","Maestro","","Bradley Cooper"],
      ["","Fallen Leaves","Kuolleet lehdet","Aki Kaurismäki"]]},
   { cols:[0,3,1,5,2,4,6,9,7,8], kind:"outlet", group:"Сводные опросы критиков", critic:"IndieWire", logo:"img/logos-media/indiewire.webp", logoW:100, logoH:20, who:"опрос 158 критиков", date:"11 декабря 2023", ranked:true,
     src:"https://www.worldofreel.com/blog/2023/12/11/tra1dm5r7y3nkxpnhqz4kfwkeer01z", srcName:"итоги опроса (World of Reel)",
     films:[
      ["","Killers of the Flower Moon","","Martin Scorsese"],
      ["","Oppenheimer","","Christopher Nolan"],
      ["","Poor Things","","Yorgos Lanthimos"],
      ["","Past Lives","","Celine Song"],
      ["","May December","","Todd Haynes"],
      ["","The Zone of Interest","","Jonathan Glazer"],
      ["","Anatomy of a Fall","Anatomie d'une chute","Justine Triet"],
      ["","Barbie","","Greta Gerwig"],
      ["","The Holdovers","","Alexander Payne"],
      ["","Asteroid City","","Wes Anderson"]]},
   { cols:[0,3,4,10,1,5,2,6,7,8,9], kind:"outlet", group:"Издания", critic:"Cahiers du cinéma", logo:"img/logos-media/cahiers.webp", logoW:79, logoH:25, logoBg:"#f8da13", who:"редакция журнала", date:"1 декабря 2023", ranked:true,
     src:"https://www.yearendlists.com/2023/cahiers-du-cinema-top-ten-films-of-2023", srcName:"Year-End Lists",
     films:[
      ["","Trenque Lauquen","","Laura Citarella"],
      ["","Close Your Eyes","Cerrar los ojos","Víctor Erice"],
      ["","Anatomy of a Fall","Anatomie d'une chute","Justine Triet"],
      ["","The Fabelmans","","Steven Spielberg"],
      ["","Fallen Leaves","Kuolleet lehdet","Aki Kaurismäki"],
      ["","Unrest","Unrueh","Cyril Schäublin"],
      ["","Do Not Expect Too Much from the End of the World","Nu astepta prea mult de la sfarsitul lumii","Radu Jude"],
      ["","The Temple Woods Gang","Le Gang des bois du temple","Rabah Ameur-Zaïmeche"],
      ["","Last Summer","L'Été dernier","Catherine Breillat"],
      ["","A Prince","Un prince","Pierre Creton"],
      ["","Showing Up","","Kelly Reichardt"]]},
   { kind:"outlet", group:"Сводные опросы критиков", critic:"CriticsTop10", logo:"img/logos-media/ct10.webp", logoW:62, logoH:32, who:"сводка 918 годовых десяток критиков", date:"итоги 2023 года",
     src:"https://criticstop10.com/best-movies-of-2023/", srcName:"criticstop10.com",
     films:[
      ["","Killers of the Flower Moon","","Martin Scorsese"],
      ["","Oppenheimer","","Christopher Nolan"],
      ["","Past Lives","","Celine Song"],
      ["","May December","","Todd Haynes"],
      ["","Barbie","","Greta Gerwig"],
      ["","Poor Things","","Yorgos Lanthimos"],
      ["","The Holdovers","","Alexander Payne"],
      ["","Anatomy of a Fall","Anatomie d'une chute","Justine Triet"],
      ["","The Zone of Interest","","Jonathan Glazer"],
      ["","Spider-Man: Across the Spider-Verse","","Joaquim Dos Santos, Kemp Powers, Justin K. Thompson"],
      ["","Asteroid City","","Wes Anderson"],
      ["","Showing Up","","Kelly Reichardt"],
      ["","All of Us Strangers","","Andrew Haigh"],
      ["","The Boy and the Heron","Kimitachi wa dou ikiru ka","Hayao Miyazaki"],
      ["","Fallen Leaves","Kuolleet lehdet","Aki Kaurismäki"],
      ["","American Fiction","","Cord Jefferson"],
      ["","La Chimera","","Alice Rohrwacher"],
      ["","Are You There God? It's Me, Margaret.","","Kelly Fremon Craig"],
      ["","Maestro","","Bradley Cooper"],
      ["","John Wick: Chapter 4","","Chad Stahelski"],
      ["","Godzilla Minus One","Gojira -1.0","Takashi Yamazaki"],
      ["","Passages","","Ira Sachs"],
      ["","The Killer","","David Fincher"],
      ["","Pacifiction","Tourment sur les îles","Albert Serra"],
      ["","Saltburn","","Emerald Fennell"],
      ["","Priscilla","","Sofia Coppola"],
      ["","The Taste of Things","La Passion de Dodin Bouffant","Tran Anh Hung"],
      ["","Afire","Roter Himmel","Christian Petzold"],
      ["","Perfect Days","","Wim Wenders"],
      ["","Bottoms","","Emma Seligman"],
      ["","Mission: Impossible – Dead Reckoning Part One","","Christopher McQuarrie"],
      ["","How to Blow Up a Pipeline","","Daniel Goldhaber"],
      ["","Air","","Ben Affleck"],
      ["","Talk to Me","","Danny Philippou, Michael Philippou"],
      ["","A Thousand and One","","A.V. Rockwell"],
      ["","The Iron Claw","","Sean Durkin"],
      ["","De Humani Corporis Fabrica","","Lucien Castaing-Taylor, Véréna Paravel"],
      ["","Menus-Plaisirs – Les Troisgros","","Frederick Wiseman"],
      ["","Beau Is Afraid","","Ari Aster"],
      ["","Godland","Vanskabte","Hlynur Pálmason"],
      ["","All Dirt Roads Taste of Salt","","Raven Jackson"],
      ["","BlackBerry","","Matt Johnson"],
      ["","Rye Lane","","Raine Allen-Miller"],
      ["","You Hurt My Feelings","","Nicole Holofcener"],
      ["","The Quiet Girl","An Cailín Ciúin","Colm Bairéad"],
      ["","Monster","Kaibutsu","Hirokazu Kore-eda"],
      ["","The Color Purple","","Blitz Bazawule"],
      ["","Ferrari","","Michael Mann"],
      ["","Guardians of the Galaxy Vol. 3","","James Gunn"],
      ["","Our Body","Notre corps","Claire Simon"]]},
   { kind:"outlet", group:"Сводные опросы критиков", critic:"Sight and Sound", logo:"img/logos-media/sightsound.webp", logoW:80, logoH:25, who:"опрос 106 критиков (BFI)", date:"декабрь 2023",
     src:"https://www.bfi.org.uk/sight-and-sound/polls/50-best-films-2023", srcName:"bfi.org.uk",
     films:[
      ["","Killers of the Flower Moon","","Martin Scorsese"],
      ["","The Zone of Interest","","Jonathan Glazer"],
      ["","Past Lives","","Celine Song"],
      ["","Poor Things","","Yorgos Lanthimos"],
      ["","Barbie","","Greta Gerwig"],
      ["","Oppenheimer","","Christopher Nolan"],
      ["","Passages","","Ira Sachs"],
      ["","Anatomy of a Fall","Anatomie d'une chute","Justine Triet"],
      ["","Do Not Expect Too Much from the End of the World","Nu astepta prea mult de la sfarsitul lumii","Radu Jude"],
      ["","May December","","Todd Haynes"],
      ["","Close Your Eyes","Cerrar los ojos","Víctor Erice"],
      ["","All of Us Strangers","","Andrew Haigh"],
      ["","Asteroid City","","Wes Anderson"],
      ["","Tár","","Todd Field"],
      ["","Fallen Leaves","Kuolleet lehdet","Aki Kaurismäki"],
      ["","Saint Omer","","Alice Diop"],
      ["","How to Have Sex","","Molly Manning Walker"],
      ["","Last Summer","L'Été dernier","Catherine Breillat"],
      ["","Totem","Tótem","Lila Avilés"],
      ["","Afire","Roter Himmel","Christian Petzold"],
      ["","La Chimera","","Alice Rohrwacher"],
      ["","Evil Does Not Exist","Aku wa sonzai shinai","Ryusuke Hamaguchi"],
      ["","Return to Seoul","Retour à Séoul","Davy Chou"],
      ["","The Boy and the Heron","Kimitachi wa dou ikiru ka","Hayao Miyazaki"],
      ["","Inside the Yellow Cocoon Shell","Bên trong vỏ kén vàng","Phạm Thiên Ân"],
      ["","The Beast","La Bête","Bertrand Bonello"],
      ["","Beau Is Afraid","","Ari Aster"],
      ["","The Delinquents","Los delincuentes","Rodrigo Moreno"],
      ["","The Fabelmans","","Steven Spielberg"],
      ["","Rotting in the Sun","","Sebastián Silva"],
      ["","Hit Man","","Richard Linklater"],
      ["","Music","","Angela Schanelec"],
      ["","Talk to Me","","Danny Philippou, Michael Philippou"],
      ["","The Human Surge 3","","Eduardo Williams"],
      ["","Infinity Pool","","Brandon Cronenberg"],
      ["","One Fine Morning","Un beau matin","Mia Hansen-Løve"],
      ["","The Taste of Things","La Passion de Dodin Bouffant","Tran Anh Hung"],
      ["","All Dirt Roads Taste of Salt","","Raven Jackson"],
      ["","Earth Mama","","Savanah Leaf"],
      ["","The Holdovers","","Alexander Payne"],
      ["","The Killer","","David Fincher"],
      ["","Menus-Plaisirs – Les Troisgros","","Frederick Wiseman"],
      ["","Our Body","Notre corps","Claire Simon"],
      ["","A Prince","Un prince","Pierre Creton"],
      ["","Priscilla","","Sofia Coppola"],
      ["","Reality","","Tina Satter"],
      ["","Rye Lane","","Raine Allen-Miller"],
      ["","Suzume","Suzume no tojimari","Makoto Shinkai"],
      ["","Samsara","","Lois Patiño"],
      ["","Trenque Lauquen","","Laura Citarella"]]},
   { kind:"outlet", group:"Издания", critic:"The Guardian", logo:"img/logos-media/guardian.webp", logoW:78, logoH:26, logoBg:"#1c2c62", who:"кинокритики газеты, британский прокат 2023 года", date:"декабрь 2023",
     src:"https://www.listchallenges.com/the-guardians-50-best-films-of-2023-in-the-uk", srcName:"перепечатка списка (оригинал — theguardian.com)",
     films:[
      ["","Past Lives","","Celine Song"],
      ["","Tár","","Todd Field"],
      ["","Killers of the Flower Moon","","Martin Scorsese"],
      ["","20 Days in Mariupol","","Mstyslav Chernov"],
      ["","The Boy and the Heron","Kimitachi wa dou ikiru ka","Hayao Miyazaki"],
      ["","Godland","Vanskabte","Hlynur Pálmason"],
      ["","Saint Omer","","Alice Diop"],
      ["","Anatomy of a Fall","Anatomie d'une chute","Justine Triet"],
      ["","All the Beauty and the Bloodshed","","Laura Poitras"],
      ["","Marcel the Shell with Shoes On","","Dean Fleischer Camp"],
      ["","The Eight Mountains","Le otto montagne","Felix van Groeningen, Charlotte Vandermeersch"],
      ["","Maestro","","Bradley Cooper"],
      ["","Alcarràs","","Carla Simón"],
      ["","Return to Seoul","Retour à Séoul","Davy Chou"],
      ["","Amanda","","Carolina Cavalli"],
      ["","The Eternal Daughter","","Joanna Hogg"],
      ["","Blind Willow, Sleeping Woman","Saules aveugles, femme endormie","Pierre Földes"],
      ["","Full Time","À plein temps","Éric Gravel"],
      ["","Incredible but True","Incroyable mais vrai","Quentin Dupieux"],
      ["","Pacifiction","Tourment sur les îles","Albert Serra"],
      ["","Joyland","","Saim Sadiq"],
      ["","Typist Artist Pirate King","","Carol Morley"],
      ["","The Fabelmans","","Steven Spielberg"],
      ["","Just 6.5","Metri shesh va nim","Saeed Roustayi"],
      ["","Creature","","Asif Kapadia"],
      ["","Fremont","","Babak Jalali"],
      ["","Love Life","","Koji Fukada"],
      ["","May December","","Todd Haynes"],
      ["","My Imaginary Country","Mi país imaginario","Patricio Guzmán"],
      ["","Nostalgia","Nostalgia","Mario Martone"],
      ["","Pretty Red Dress","","Dionne Edwards"],
      ["","Oppenheimer","","Christopher Nolan"],
      ["","My Name Is Alfred Hitchcock","","Mark Cousins"],
      ["","Wonka","","Paul King"],
      ["","You Hurt My Feelings","","Nicole Holofcener"],
      ["","Napoleon","","Ridley Scott"],
      ["","One Fine Morning","Un beau matin","Mia Hansen-Løve"],
      ["","Strange Way of Life","Extraña forma de vida","Pedro Almodóvar"],
      ["","Passages","","Ira Sachs"],
      ["","Name Me Lawand","","Edward Lovelace"],
      ["","Rodeo","Rodéo","Lola Quivoron"],
      ["","On the Adamant","Sur l'Adamant","Nicolas Philibert"],
      ["","The Deepest Breath","","Laura McGann"],
      ["","The Future Tense","","Christine Molloy, Joe Lawlor"],
      ["","The Damned Don't Cry","","Fyzal Boulifa"],
      ["","Tish","","Paul Sng"],
      ["","Nam June Paik: Moon Is the Oldest TV","","Amanda Kim"],
      ["","War Pony","","Riley Keough, Gina Gammell"],
      ["","Mother and Son","Un petit frère","Léonor Serraille"],
      ["","The Beasts","As bestas","Rodrigo Sorogoyen"]]},
   { kind:"outlet", group:"Издания", critic:"BBC Culture", logo:"img/logos-media/bbc.webp", logoW:90, logoH:22, logoBg:"#c00001", who:"Николас Барбер и Кэрин Джеймс", date:"1 декабря 2023",
     src:"https://www.correiobraziliense.com.br/mundo/2023/12/6663759-os-20-melhores-filmes-de-2023-segundo-os-criticos-da-bbc.html", srcName:"перепечатка BBC News Brasil (Correio Braziliense)",
     films:[
      ["","Saint Omer","","Alice Diop"],
      ["","Holy Spider","","Ali Abbasi"],
      ["","Polite Society","","Nida Manzoor"],
      ["","How to Blow Up a Pipeline","","Daniel Goldhaber"],
      ["","Past Lives","","Celine Song"],
      ["","Suzume","Suzume no tojimari","Makoto Shinkai"],
      ["","Oppenheimer","","Christopher Nolan"],
      ["","Broker","Beurokeo","Hirokazu Kore-eda"],
      ["","Anatomy of a Fall","Anatomie d'une chute","Justine Triet"],
      ["","Reality","","Tina Satter"],
      ["","Killers of the Flower Moon","","Martin Scorsese"],
      ["","Barbie","","Greta Gerwig"],
      ["","American Fiction","","Cord Jefferson"],
      ["","The Creator","","Gareth Edwards"],
      ["","Origin","","Ava DuVernay"],
      ["","The Holdovers","","Alexander Payne"],
      ["","All of Us Strangers","","Andrew Haigh"],
      ["","Poor Things","","Yorgos Lanthimos"],
      ["","The Boy and the Heron","Kimitachi wa dou ikiru ka","Hayao Miyazaki"],
      ["","Maestro","","Bradley Cooper"]]},
   { kind:"outlet", group:"Именные списки", critic:"The New Yorker", logo:"img/logos-media/newyorker.webp", logoW:91, logoH:22, person:"Ричард Броди", photo:"img/critics/richard-brody.webp", who:"кинокритик", date:"декабрь 2023", ranked:true,
     src:"https://filmcomment.com/best-films-of-2023-individual-ballots", srcName:"Film Comment — годовой бюллетень Броди (сам список в newyorker.com — по подписке)",
     films:[
      ["","Killers of the Flower Moon","","Martin Scorsese"],
      ["","Asteroid City","","Wes Anderson"],
      ["","Barbie","","Greta Gerwig"],
      ["","All Dirt Roads Taste of Salt","","Raven Jackson"],
      ["","Showing Up","","Kelly Reichardt"],
      ["","Passages","","Ira Sachs"],
      ["","Civic","",""],
      ["","A Thousand and One","","A.V. Rockwell"],
      ["","Earth Mama","","Savanah Leaf"],
      ["","Pinball: The Man Who Saved the Game","","Austin Bragg, Meredith Bragg"],
      ["","The Wonderful World of Henry Sugar","","Wes Anderson"],
      ["","Menus-Plaisirs – Les Troisgros","","Frederick Wiseman"],
      ["","Petite Solange","","Axelle Ropert"],
      ["","Ferrari","","Michael Mann"],
      ["","Orlando, My Political Biography","Orlando, ma biographie politique","Paul B. Preciado"],
      ["","Walk Up","Tab","Hong Sangsoo"],
      ["","Origin","","Ava DuVernay"],
      ["","Priscilla","","Sofia Coppola"],
      ["","The Color Purple","","Blitz Bazawule"],
      ["","Our Body","Notre corps","Claire Simon"]]}]},
 { year:2022, season:"2022-23", order:[0,1,2,3,4,11, 9,10,6, 7,8,5], lists:[
   { cols:[4,5,6,0,2,8,7,9,10,11,12,1,3,13,14], group:"Именные списки", critic:"Антон Долин", person:"Антон Долин", outlet:"Meduza", logo:"img/logos-media/meduza.webp", logoW:96, logoH:21, photo:"img/critics/dolin.webp", who:"кинокритик, телеграм-канал «Антон Долин»", date:"26 декабря 2022", ranked:true,
     src:"https://meduza.io/slides/15-filmov-2022-goda-vybor-antona-dolina", srcName:"Meduza",
     films:[
      ["Мариуполис 2","Mariupolis 2","","Мантас Кведаравичюс, Анна Белоброва"],
      ["Естественная история разрушения","The Natural History of Destruction","","Сергей Лозница"],
      ["Сказка","Skazka","Fairytale","Александр Сокуров"],
      ["Пиноккио Гильермо дель Торо","Guillermo del Toro's Pinocchio","","Гильермо дель Торо, Марк Густафсон"],
      ["Банши Инишерина","The Banshees of Inisherin","","Мартин Макдона"],
      ["Тори и Локита","Tori et Lokita","Tori and Lokita","Жан-Пьер Дарденн, Люк Дарденн"],
      ["Без медведей","Khers nist","No Bears","Джафар Панахи"],
      ["Большие змеи Улли-Кале","Bolshie zmei Ulli-Kale","","Алексей Федорченко"],
      ["Эами","Eami","","Пас Энсина"],
      ["Земля Алькаррас","Alcarràs","","Карла Симон"],
      ["Я краснею","Turning Red","","Доми Ши"],
      ["Лакричная пицца","Licorice Pizza","","Пол Томас Андерсон"],
      ["Фабельманы","The Fabelmans","","Стивен Спилберг"],
      ["Королевство. Исход","Riget: Exodus","The Kingdom Exodus","Ларс фон Триер"],
      ["Где","Xing zhe he chu","Where","Цай Минлян"]]},
   { cols:[2,4,6,5,7,1,8,0,9,3], group:"Именные списки", critic:"Зинаида Пронченко", person:"Зинаида Пронченко", outlet:"Афиша Daily", logo:"img/logos-media/afisha.webp", logoW:104, logoH:16, photo:"img/critics/pronchenko.webp", who:"кинокритик, телеграм-канал «Зинаида Пронченко»", date:"30 декабря 2022", ranked:true,
     src:"https://daily.afisha.ru/cinema/24832-luchshie-filmy-2022-goda-vybor-kinokritikov/", srcName:"Афиша Daily, опрос критиков",
     films:[
      ["Банши Инишерина","The Banshees of Inisherin","","Мартин Макдона"],
      ["Целиком и полностью","Bones and All","","Лука Гуаданьино"],
      ["Решение уйти","Heojil gyeolsim","Decision to Leave","Пак Чхан-ук"],
      ["Римини","Rimini","","Ульрих Зайдль"],
      ["Таинственное убийство","La Nuit du 12","The Night of the 12th","Доминик Молль"],
      ["Лакричная пицца","Licorice Pizza","","Пол Томас Андерсон"],
      ["Экспресс","Ekspress","","Руслан Братов"],
      ["Пиноккио Гильермо дель Торо","Guillermo del Toro's Pinocchio","","Гильермо дель Торо"],
      ["Невероятно, но факт","Incroyable mais vrai","Incredible but True","Кантен Дюпьё"],
      ["Мучения на островах","Pacifiction – Tourment sur les îles","Pacifiction","Альберт Серра"]]},
   { cols:[2,3,0,7,4,5,8,6,9,1], kind:"outlet", group:"Именные списки", critic:"The New York Times", logo:"img/logos-media/nyt.webp", logoW:64, logoH:46, person:"Манола Даргис", photo:"img/critics/dargis.webp", who:"кинокритик", date:"6 декабря 2022", ranked:true,
     src:"https://www.yearendlists.com/2022/manohla-dargis-best-movies-of-2022", srcName:"Year-End Lists (оригинал — nytimes.com, по подписке)",
     films:[
      ["","EO","IO","Jerzy Skolimowski"],
      ["","Petite Maman","","Céline Sciamma"],
      ["","Nope","","Jordan Peele"],
      ["","No Bears","Khers nist","Jafar Panahi"],
      ["","Kimi","","Steven Soderbergh"],
      ["","The Eternal Daughter","","Joanna Hogg"],
      ["","Happening","L'Événement","Audrey Diwan"],
      ["","Decision to Leave","Heojil gyeolsim","Park Chan-wook"],
      ["","Expedition Content","","Ernst Karel, Veronika Kusumaryati"],
      ["","All the Beauty and the Bloodshed","","Laura Poitras"]]},
   { cols:[0,2,3,5,7,4,8,6,1,9], kind:"outlet", group:"Именные списки", critic:"The New York Times", logo:"img/logos-media/nyt.webp", logoW:64, logoH:46, person:"Э. О. Скотт", photo:"img/critics/aoscott.webp", who:"кинокритик", date:"6 декабря 2022", ranked:true,
     src:"https://www.ilpost.it/2022/12/11/migliori-film-2022-new-york-times/", srcName:"перепечатка списка (Il Post; оригинал — nytimes.com, по подписке)",
     films:[
      ["","Nope","","Jordan Peele"],
      ["","Neptune Frost","","Saul Williams, Anisia Uzeyman"],
      ["","Mr. Bachmann and His Class","Herr Bachmann und seine Klasse","Maria Speth"],
      ["","Aftersun","","Charlotte Wells"],
      ["","No Bears","Khers nist","Jafar Panahi"],
      ["","Tár","","Todd Field"],
      ["","Happening","L'Événement","Audrey Diwan"],
      ["","Flux Gourmet","","Peter Strickland"],
      ["","All the Beauty and the Bloodshed","","Laura Poitras"],
      ["","Down with the King","","Diego Ongaro"]]},
   { cols:[3,5,0,6,8,4,2,7,9,1], kind:"outlet", group:"Именные списки", critic:"Time", logo:"img/logos-media/time.webp", logoW:80, logoH:25, person:"Стефани Закарек", photo:"img/critics/zacharek.webp", who:"кинокритик", date:"декабрь 2022", ranked:true,
     src:"https://ti.me/3F6bR9v", srcName:"time.com",
     films:[
      ["","The Fabelmans","","Steven Spielberg"],
      ["","Aftersun","","Charlotte Wells"],
      ["","Armageddon Time","","James Gray"],
      ["","Elvis","","Baz Luhrmann"],
      ["","Happening","L'Événement","Audrey Diwan"],
      ["","Tár","","Todd Field"],
      ["","EO","IO","Jerzy Skolimowski"],
      ["","Il buco","","Michelangelo Frammartino"],
      ["","The Inspection","","Elegance Bratton"],
      ["","All the Beauty and the Bloodshed","","Laura Poitras"]]},
   { cols:[4,5,2,7,3,6,0,8,9,1], kind:"outlet", group:"Сводные опросы критиков", critic:"IndieWire", logo:"img/logos-media/indiewire.webp", logoW:100, logoH:20, who:"опрос 165 критиков", date:"12 декабря 2022", ranked:true,
     src:"https://www.worldofreel.com/blog/2022/12/f769y669cmeb7vngohiv2mq30fjczw", srcName:"итоги опроса (World of Reel)",
     films:[
      ["","Tár","","Todd Field"],
      ["","Aftersun","","Charlotte Wells"],
      ["","The Banshees of Inisherin","","Martin McDonagh"],
      ["","Everything Everywhere All at Once","","Daniel Kwan, Daniel Scheinert"],
      ["","The Fabelmans","","Steven Spielberg"],
      ["","Decision to Leave","Heojil gyeolsim","Park Chan-wook"],
      ["","Nope","","Jordan Peele"],
      ["","RRR","","S. S. Rajamouli"],
      ["","Top Gun: Maverick","","Joseph Kosinski"],
      ["","All the Beauty and the Bloodshed","","Laura Poitras"]]},
   { cols:[3,1,0,2,4,5,6,7,8,9], kind:"outlet", group:"Издания", critic:"Cahiers du cinéma", logo:"img/logos-media/cahiers.webp", logoW:79, logoH:25, logoBg:"#f8da13", who:"редакция журнала", date:"1 декабря 2022", ranked:true,
     src:"https://www.yearendlists.com/2022/cahiers-du-cinema-top-ten-films-of-2022", srcName:"Year-End Lists",
     films:[
      ["","Pacifiction","Pacifiction – Tourment sur les îles","Albert Serra"],
      ["","Licorice Pizza","","Paul Thomas Anderson"],
      ["","Nope","","Jordan Peele"],
      ["","EO","IO","Jerzy Skolimowski"],
      ["","Wheel of Fortune and Fantasy","Guzen to sozo","Ryusuke Hamaguchi"],
      ["","Bowling Saturne","","Patricia Mazuy"],
      ["","Apollo 10½: A Space Age Childhood","","Richard Linklater"],
      ["","Introduction","Inteurodeoksyeon","Hong Sangsoo"],
      ["","Nobody's Hero","Viens je t'emmène","Alain Guiraudie"],
      ["","Who's Stopping Us","Quién lo impide","Jonás Trueba"]]},
   { kind:"outlet", group:"Сводные опросы критиков", critic:"CriticsTop10", logo:"img/logos-media/ct10.webp", logoW:62, logoH:32, who:"сводка 1020 годовых десяток критиков", date:"итоги 2022 года",
     src:"https://criticstop10.com/best-movies-of-2022", srcName:"criticstop10.com",
     films:[
      ["","Everything Everywhere All at Once","","Daniel Kwan, Daniel Scheinert"],
      ["","Tár","","Todd Field"],
      ["","The Banshees of Inisherin","","Martin McDonagh"],
      ["","Top Gun: Maverick","","Joseph Kosinski"],
      ["","Nope","","Jordan Peele"],
      ["","The Fabelmans","","Steven Spielberg"],
      ["","Aftersun","","Charlotte Wells"],
      ["","RRR","","S. S. Rajamouli"],
      ["","Decision to Leave","Heojil gyeolsim","Park Chan-wook"],
      ["","Glass Onion: A Knives Out Mystery","","Rian Johnson"],
      ["","The Batman","","Matt Reeves"],
      ["","Crimes of the Future","","David Cronenberg"],
      ["","EO","IO","Jerzy Skolimowski"],
      ["","Women Talking","","Sarah Polley"],
      ["","Avatar: The Way of Water","","James Cameron"],
      ["","Guillermo del Toro's Pinocchio","","Guillermo del Toro, Mark Gustafson"],
      ["","Elvis","","Baz Luhrmann"],
      ["","All the Beauty and the Bloodshed","","Laura Poitras"],
      ["","Saint Omer","","Alice Diop"],
      ["","Triangle of Sadness","","Ruben Östlund"],
      ["","The Northman","","Robert Eggers"],
      ["","Marcel the Shell with Shoes On","","Dean Fleischer Camp"],
      ["","Barbarian","","Zach Cregger"],
      ["","The Woman King","","Gina Prince-Bythewood"],
      ["","Babylon","","Damien Chazelle"],
      ["","The Eternal Daughter","","Joanna Hogg"],
      ["","Bones and All","","Luca Guadagnino"],
      ["","Turning Red","","Domee Shi"],
      ["","The Menu","","Mark Mylod"],
      ["","After Yang","","Kogonada"],
      ["","Black Panther: Wakanda Forever","","Ryan Coogler"],
      ["","Return to Seoul","Retour à Séoul","Davy Chou"],
      ["","She Said","","Maria Schrader"],
      ["","Pearl","","Ti West"],
      ["","Benediction","","Terence Davies"],
      ["","Prey","","Dan Trachtenberg"],
      ["","Armageddon Time","","James Gray"],
      ["","Happening","L'Événement","Audrey Diwan"],
      ["","X","","Ti West"],
      ["","No Bears","Khers nist","Jafar Panahi"],
      ["","We're All Going to the World's Fair","","Jane Schoenbrun"],
      ["","All Quiet on the Western Front","Im Westen nichts Neues","Edward Berger"],
      ["","Jackass Forever","","Jeff Tremaine"],
      ["","Till","","Chinonye Chukwu"],
      ["","The Whale","","Darren Aronofsky"],
      ["","Hit the Road","Jaddeh Khaki","Panah Panahi"],
      ["","Close","","Lukas Dhont"],
      ["","Living","","Oliver Hermanus"],
      ["","Emily the Criminal","","John Patton Ford"],
      ["","Cha Cha Real Smooth","","Cooper Raiff"]]},
   { kind:"outlet", group:"Сводные опросы критиков", critic:"Sight and Sound", logo:"img/logos-media/sightsound.webp", logoW:80, logoH:25, who:"опрос 93 критиков (BFI)", date:"декабрь 2022",
     src:"https://www.bfi.org.uk/sight-and-sound/polls/50-best-films-2022", srcName:"bfi.org.uk",
     films:[
      ["","Aftersun","","Charlotte Wells"],
      ["","Saint Omer","","Alice Diop"],
      ["","Decision to Leave","Heojil gyeolsim","Park Chan-wook"],
      ["","The Banshees of Inisherin","","Martin McDonagh"],
      ["","Nope","","Jordan Peele"],
      ["","All the Beauty and the Bloodshed","","Laura Poitras"],
      ["","One Fine Morning","Un beau matin","Mia Hansen-Løve"],
      ["","EO","IO","Jerzy Skolimowski"],
      ["","RRR","","S. S. Rajamouli"],
      ["","Tár","","Todd Field"],
      ["","Corsage","","Marie Kreutzer"],
      ["","Pacifiction","Pacifiction – Tourment sur les îles","Albert Serra"],
      ["","Showing Up","","Kelly Reichardt"],
      ["","Crimes of the Future","","David Cronenberg"],
      ["","The Eternal Daughter","","Joanna Hogg"],
      ["","Triangle of Sadness","","Ruben Östlund"],
      ["","Elvis","","Baz Luhrmann"],
      ["","Everything Everywhere All at Once","","Daniel Kwan, Daniel Scheinert"],
      ["","Fire of Love","","Sara Dosa"],
      ["","The Fabelmans","","Steven Spielberg"],
      ["","Godland","Vanskabte Land","Hlynur Pálmason"],
      ["","The Quiet Girl","An Cailín Ciúin","Colm Bairéad"],
      ["","De Humani Corporis Fabrica","","Lucien Castaing-Taylor, Véréna Paravel"],
      ["","Funny Pages","","Owen Kline"],
      ["","The Plains","","David Easteal"],
      ["","Flux Gourmet","","Peter Strickland"],
      ["","Guillermo del Toro's Pinocchio","","Guillermo del Toro, Mark Gustafson"],
      ["","Hit the Road","Jaddeh Khaki","Panah Panahi"],
      ["","Kimi","","Steven Soderbergh"],
      ["","Living","","Oliver Hermanus"],
      ["","Parallel Mothers","Madres paralelas","Pedro Almodóvar"],
      ["","All That Breathes","","Shaunak Sen"],
      ["","This House","Cette maison","Miryam Charles"],
      ["","Happening","L'Événement","Audrey Diwan"],
      ["","Memoria","","Apichatpong Weerasethakul"],
      ["","Men","","Alex Garland"],
      ["","The Novelist's Film","Soseolgaui yeonghwa","Hong Sang-soo"],
      ["","Top Gun: Maverick","","Joseph Kosinski"],
      ["","Trenque Lauquen","","Laura Citarella"],
      ["","Unrest","Unrueh","Cyril Schäublin"],
      ["","Vortex","","Gaspar Noé"],
      ["","Apollo 10½: A Space Age Childhood","","Richard Linklater"],
      ["","Both Sides of the Blade","Avec amour et acharnement","Claire Denis"],
      ["","Dry Ground Burning","Mato seco em chamas","Adirley Queirós, Joana Pimenta"],
      ["","Enys Men","","Mark Jenkin"],
      ["","The Innocents","De uskyldige","Eskil Vogt"],
      ["","Moonage Daydream","","Brett Morgen"],
      ["","No Bears","Khers nist","Jafar Panahi"],
      ["","A Room of My Own","Chemi otakhi","Ioseb Bliadze"],
      ["","The Worst Person in the World","Verdens verste menneske","Joachim Trier"]]},
   { kind:"outlet", group:"Издания", critic:"The Guardian", logo:"img/logos-media/guardian.webp", logoW:78, logoH:26, logoBg:"#1c2c62", who:"кинокритики газеты, британский прокат 2022 года", date:"декабрь 2022",
     src:"https://ca.movies.yahoo.com/50-best-films-2022-uk-080521536.html", srcName:"перепечатка списка (оригинал — theguardian.com)",
     films:[
      ["","Aftersun","","Charlotte Wells"],
      ["","The Quiet Girl","An Cailín Ciúin","Colm Bairéad"],
      ["","Parallel Mothers","Madres paralelas","Pedro Almodóvar"],
      ["","Flee","Flugt","Jonas Poher Rasmussen"],
      ["","Licorice Pizza","","Paul Thomas Anderson"],
      ["","Hit the Road","Jaddeh Khaki","Panah Panahi"],
      ["","RRR","","S. S. Rajamouli"],
      ["","The Wonder","","Sebastián Lelio"],
      ["","Memoria","","Apichatpong Weerasethakul"],
      ["","Decision to Leave","Heojil gyeolsim","Park Chan-wook"],
      ["","Funny Pages","","Owen Kline"],
      ["","Moonage Daydream","","Brett Morgen"],
      ["","The Banshees of Inisherin","","Martin McDonagh"],
      ["","Playground","Un monde","Laura Wandel"],
      ["","Bones and All","","Luca Guadagnino"],
      ["","Mass","","Fran Kranz"],
      ["","You Won't Be Alone","","Goran Stolevski"],
      ["","Living","","Oliver Hermanus"],
      ["","Official Competition","Competencia oficial","Mariano Cohn, Gastón Duprat"],
      ["","The Northman","","Robert Eggers"],
      ["","The Innocents","De uskyldige","Eskil Vogt"],
      ["","Nitram","","Justin Kurzel"],
      ["","Descendant","","Margaret Brown"],
      ["","Fire of Love","","Sara Dosa"],
      ["","The Gravedigger's Wife","","Khadar Ayderus Ahmed"],
      ["","White Noise","","Noah Baumbach"],
      ["","No Bears","Khers nist","Jafar Panahi"],
      ["","Cow","","Andrea Arnold"],
      ["","The Souvenir Part II","","Joanna Hogg"],
      ["","The Worst Person in the World","Verdens verste menneske","Joachim Trier"],
      ["","Crimes of the Future","","David Cronenberg"],
      ["","Corsage","","Marie Kreutzer"],
      ["","All That Breathes","","Shaunak Sen"],
      ["","Lingui, the Sacred Bonds","Lingui, les liens sacrés","Mahamat-Saleh Haroun"],
      ["","All Quiet on the Western Front","Im Westen nichts Neues","Edward Berger"],
      ["","A Banquet","","Ruth Paxton"],
      ["","Great Freedom","Große Freiheit","Sebastian Meise"],
      ["","Small Body","Piccolo corpo","Laura Samani"],
      ["","Prayers for the Stolen","Noche de fuego","Tatiana Huezo"],
      ["","Benediction","","Terence Davies"],
      ["","Everything Went Fine","Tout s'est bien passé","François Ozon"],
      ["","We","Nous","Alice Diop"],
      ["","Brian and Charles","","Jim Archer"],
      ["","The Woman King","","Gina Prince-Bythewood"],
      ["","Vortex","","Gaspar Noé"],
      ["","Glass Onion: A Knives Out Mystery","","Rian Johnson"],
      ["","Happening","L'Événement","Audrey Diwan"],
      ["","Paris, 13th District","Les Olympiades","Jacques Audiard"],
      ["","Top Gun: Maverick","","Joseph Kosinski"],
      ["","Compartment No. 6","Hytti nro 6","Juho Kuosmanen"]]},
   { kind:"outlet", group:"Издания", critic:"BBC Culture", logo:"img/logos-media/bbc.webp", logoW:90, logoH:22, logoBg:"#c00001", who:"Николас Барбер и Кэрин Джеймс", date:"16 декабря 2022",
     src:"https://yearendlists.com/2022/bbc-culture-the-20-best-films-of-2022", srcName:"Year-End Lists (оригинал — bbc.com)",
     films:[
      ["","Everything Everywhere All at Once","","Daniel Kwan, Daniel Scheinert"],
      ["","Top Gun: Maverick","","Joseph Kosinski"],
      ["","Turning Red","","Domee Shi"],
      ["","Happening","L'Événement","Audrey Diwan"],
      ["","After Yang","","Kogonada"],
      ["","Moonage Daydream","","Brett Morgen"],
      ["","Triangle of Sadness","","Ruben Östlund"],
      ["","The Eternal Daughter","","Joanna Hogg"],
      ["","The Fabelmans","","Steven Spielberg"],
      ["","RRR","","S. S. Rajamouli"],
      ["","The Banshees of Inisherin","","Martin McDonagh"],
      ["","Babylon","","Damien Chazelle"],
      ["","Glass Onion: A Knives Out Mystery","","Rian Johnson"],
      ["","Decision to Leave","Heojil gyeolsim","Park Chan-wook"],
      ["","Guillermo del Toro's Pinocchio","","Guillermo del Toro, Mark Gustafson"],
      ["","Tár","","Todd Field"],
      ["","Aftersun","","Charlotte Wells"],
      ["","Onoda: 10,000 Nights in the Jungle","Onoda, 10 000 nuits dans la jungle","Arthur Harari"],
      ["","Doctor Strange in the Multiverse of Madness","","Sam Raimi"],
      ["","Corsage","","Marie Kreutzer"]]},
   { kind:"outlet", group:"Именные списки", critic:"The New Yorker", logo:"img/logos-media/newyorker.webp", logoW:91, logoH:22, person:"Ричард Броди", photo:"img/critics/richard-brody.webp", who:"кинокритик", date:"декабрь 2022", ranked:true,
     src:"https://innovative-production.com/production/production-headlines/daley-toonkel-cline-the-new-yorkers-richard-brody-best-films-of-2022", srcName:"перепечатка списка (оригинал — newyorker.com)",
     films:[
      ["","Benediction","","Terence Davies"],
      ["","Nope","","Jordan Peele"],
      ["","Armageddon Time","","James Gray"],
      ["","No Bears","Khers nist","Jafar Panahi"],
      ["","Both Sides of the Blade","Avec amour et acharnement","Claire Denis"],
      ["","Hit the Road","Jaddeh Khaki","Panah Panahi"],
      ["","Amsterdam","","David O. Russell"],
      ["","Saint Omer","","Alice Diop"],
      ["","The Eternal Daughter","","Joanna Hogg"],
      ["","The Cathedral","","Ricky D'Ambrose"],
      ["","Till","","Chinonye Chukwu"],
      ["","Don't Worry Darling","","Olivia Wilde"],
      ["","Saturday Fiction","Lan xin da ju yuan","Lou Ye"],
      ["","In Front of Your Face","Dangsin-eolgul-apeseo","Hong Sangsoo"],
      ["","Apollo 10½: A Space Age Childhood","","Richard Linklater"],
      ["","Framing Agnes","","Chase Joynt"],
      ["","Ahed's Knee","Ha'berech","Nadav Lapid"],
      ["","The Novelist's Film","Soseolgaui yeonghwa","Hong Sang-soo"],
      ["","The Inspection","","Elegance Bratton"],
      ["","A Couple","Un couple","Frederick Wiseman"],
      ["","Master","","Mariama Diallo"],
      ["","The Tsugua Diaries","Diários de Otsoga","Maureen Fazendeiro, Miguel Gomes"],
      ["","Beba","","Rebeca Huntt"],
      ["","Clytaemnestra","","Ougie Pak"],
      ["","RRR","","S. S. Rajamouli"],
      ["","Introduction","Inteurodeoksyeon","Hong Sangsoo"],
      ["","A New Old Play","Jiao ma tang hui","Qiu Jiongjiong"],
      ["","EO","IO","Jerzy Skolimowski"],
      ["","Descendant","","Margaret Brown"],
      ["","Marcel the Shell with Shoes On","","Dean Fleischer Camp"]]}]},
];
