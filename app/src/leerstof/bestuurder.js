// Fit en alert, rijbewijs en regels voor beginners. Sleutels 152-159 en 168-175.
export default [
  {
    id: 19,
    slug: 'fit-en-alert',
    title: 'Fit en alert achter het stuur',
    short: 'Fit rijden',
    intro:
      'Alcohol, drugs, medicijnen, vermoeidheid en emoties maken je trager en minder scherp. Rijd alleen als je fit bent.',
    sections: [
      {
        heading: 'Alcohol',
        text: 'Als ervaren bestuurder mag je niet rijden met meer dan 0,5 promille alcohol in je bloed. In je eerste vijf jaar als bestuurder is de grens 0,2 promille. Die haal je vaak al met één glas. Alleen tijd maakt je weer nuchter. Koffie, eten of slapen versnellen dat niet.',
      },
      {
        heading: 'Drugs en medicijnen',
        text: 'Voor drugs gelden wettelijke limieten. Gebruik je drugs samen met alcohol, of verschillende drugs tegelijk, dan geldt een nullimiet: je mag dan helemaal niet rijden. Ook medicijnen kunnen je rijvaardigheid verminderen. Lees de bijsluiter en vraag je arts of apotheker als je twijfelt.',
      },
      {
        heading: 'Vermoeidheid',
        text: 'Moe rijden is gevaarlijk: je reageert trager en kunt even wegvallen. Neem op lange ritten regelmatig pauze, bijvoorbeeld elke twee uur. Gapen, zware ogen en slingeren zijn signalen om te stoppen. Een open raam of harde muziek helpt maar heel even.',
      },
      {
        heading: 'Emoties en groepsdruk',
        text: 'Boosheid, stress of haast maken je roekelozer. Laat je niet opjutten door passagiers die willen dat je harder rijdt. Jij bent de bestuurder en jij beslist hoe je rijdt.',
      },
    ],
    remember: [
      'Beginnend bestuurder: maximaal 0,2 promille. Het veiligst is niet drinken.',
      'Drugs met alcohol of met andere drugs: je mag helemaal niet rijden.',
      'Twijfel over medicijnen? Vraag je arts of apotheker.',
      'Moe, boos of gestrest? Neem eerst pauze.',
    ],
    recall: {
      prompt: 'Je gaat naar een feest en moet daarna nog naar huis rijden. Wat spreek je vooraf af?',
      explanation:
        'Ik drink geen alcohol, of ik regel vooraf dat iemand anders rijdt of dat ik met het openbaar vervoer ga.',
    },
    questions: [
      {
        key: 152,
        prompt: 'Je hebt je rijbewijs twee jaar. Wat is voor jou de alcohollimiet?',
        choices: ['0,2 promille', '0,5 promille', '0,8 promille'],
        answer: 0,
        explanation:
          'In je eerste vijf jaar met rijbewijs geldt 0,2 promille. Die grens bereik je vaak al na één glas.',
        hint: 'Ben je nog beginnend bestuurder?',
      },
      {
        key: 153,
        prompt: 'Je hebt een joint gerookt en één biertje gedronken. Mag je nog rijden?',
        choices: [
          'Ja, als ik me goed voel',
          'Nee, ik mag helemaal niet rijden',
          'Ja, als ik eerst koffie drink',
        ],
        answer: 1,
        explanation:
          'Bij drugs in combinatie met alcohol geldt een nullimiet. Je mag dan niet rijden, hoe weinig je ook hebt gebruikt.',
        hint: 'Wat geldt er als je verschillende middelen combineert?',
      },
      {
        key: 154,
        prompt: 'Je krijgt nieuwe medicijnen en weet niet of je ermee mag rijden. Wat doe je?',
        choices: [
          'Ik lees de bijsluiter en vraag het mijn apotheker of arts',
          'Ik rijd gewoon, medicijnen van de dokter zijn altijd veilig',
          'Ik rijd alleen korte stukjes',
        ],
        answer: 0,
        explanation:
          'Sommige medicijnen maken je slaperig of trager. Lees de bijsluiter en vraag je apotheker of arts of je mag rijden.',
        hint: 'Wie weet hoe een medicijn werkt?',
      },
      {
        key: 155,
        prompt: 'Je rijdt al twee uur en merkt dat je steeds gaapt. Wat doe je?',
        choices: [
          'Ik zet de radio harder',
          'Ik open het raam en rijd door',
          'Ik stop op een veilige plek en neem pauze',
        ],
        answer: 2,
        explanation:
          'Gapen is een signaal van vermoeidheid. Een open raam of muziek helpt maar kort. Stop en neem pauze.',
        hint: 'Helpt frisse lucht echt tegen vermoeidheid?',
      },
      {
        key: 156,
        prompt: 'Hoe word je na het drinken van alcohol sneller nuchter?',
        choices: ['Met sterke koffie', 'Met een koude douche', 'Dat kan niet, alleen tijd helpt'],
        answer: 2,
        explanation:
          'Je lichaam breekt alcohol in een vast tempo af. Koffie, eten of een douche maken je niet sneller nuchter.',
        hint: 'Kun je het afbreken van alcohol versnellen?',
      },
      {
        key: 157,
        prompt: 'Je vrienden in de auto roepen dat je harder moet rijden. Wat doe je?',
        choices: [
          'Ik rijd zoals ik het veilig vind en zeg dat ook',
          'Ik ga iets harder om ze niet teleur te stellen',
          'Ik rijd harder zolang er geen politie is',
        ],
        answer: 0,
        explanation:
          'Jij bent de bestuurder en jij bent verantwoordelijk. Laat je niet opjutten. Rustig en duidelijk nee zeggen is sterk.',
        hint: 'Wie is verantwoordelijk voor de rit?',
      },
      {
        key: 158,
        prompt: 'Je hebt net ruzie gehad en bent erg boos. Je wilt meteen wegrijden. Wat is het beste?',
        choices: [
          'Ik wacht tot ik rustig ben',
          'Ik rijd extra hard om sneller thuis te zijn',
          'Ik rijd, met de muziek hard aan',
        ],
        answer: 0,
        explanation:
          'Met sterke emoties let je minder goed op en neem je meer risico. Kalmeer eerst, of laat iemand anders rijden.',
        hint: 'Wat doet boosheid met je rijgedrag?',
      },
      {
        key: 159,
        prompt:
          'Je hebt tot drie uur ’s nachts vier biertjes gedronken. Om acht uur ’s ochtends wil je rijden. Je bent beginnend bestuurder. Wat doe je?',
        choices: [
          'Ik heb geslapen, dus ik ben nuchter',
          'Ik rijd niet; er kan nog te veel alcohol in mijn bloed zitten',
          'Ik kan rijden als ik goed ontbijt',
        ],
        answer: 1,
        explanation:
          'Alcohol verdwijnt langzaam, ook als je slaapt. De ochtend na veel drinken kun je nog boven de limiet zitten, zeker als beginner.',
        hint: 'Verdwijnt alcohol door te slapen?',
      },
    ],
  },
  {
    id: 21,
    slug: 'rijbewijs-en-regels',
    title: 'Rijbewijs, papieren en beginners',
    short: 'Rijbewijs',
    intro: 'Wat moet je weten over je rijbewijs, je papieren en de regels voor beginnende bestuurders?',
    sections: [
      {
        heading: 'Rijbewijs B',
        text: 'Met rijbewijs B mag je een personenauto besturen. Vanaf 17 jaar mag je rijden met een begeleider (2toDrive). Een begeleider is minstens 27 jaar, heeft minstens vijf jaar een rijbewijs B en is als begeleider aangemeld. Vanaf je 18e rijd je zelfstandig.',
      },
      {
        heading: 'Beginnersrijbewijs',
        text: 'De eerste vijf jaar ben je beginnend bestuurder. Voor jou geldt een alcohollimiet van 0,2 promille. Sommige zware overtredingen worden geregistreerd. Na twee registraties meldt het Openbaar Ministerie dit aan het CBR. Het CBR besluit dan of je een maatregel krijgt.',
      },
      {
        heading: 'Papieren en verzekering',
        text: 'Neem je rijbewijs altijd mee als je rijdt; de politie kan erom vragen. Je auto moet minstens WA-verzekerd zijn: die verzekering betaalt de schade die je bij een ander veroorzaakt.',
      },
      {
        heading: 'Het theorie-examen',
        text: 'Sinds april 2025 bestaat het CBR-theorie-examen voor de auto uit 50 vragen in 30 minuten. Je hebt er 44 goed nodig. Gevaarherkenning zit in animaties: je voorspelt wat er gebeurt of hoe je reageert.',
      },
    ],
    remember: [
      'Vanaf 17 rijden met een begeleider, vanaf 18 zelfstandig.',
      'Eerste vijf jaar: beginnend bestuurder, maximaal 0,2 promille.',
      'Rijbewijs altijd bij je, de auto minstens WA-verzekerd.',
      'Het theorie-examen: 50 vragen, 30 minuten, 44 goed.',
    ],
    recall: {
      prompt: 'Welke regels gelden extra voor jou als beginnend bestuurder?',
      explanation:
        'Ik mag maximaal 0,2 promille alcohol hebben. Zware overtredingen worden geregistreerd en na twee keer kan het CBR een maatregel opleggen.',
    },
    questions: [
      {
        key: 168,
        prompt:
          'Je bent 17 en hebt je rijbewijs gehaald met 2toDrive. Wie mag naast je zitten als begeleider?',
        choices: [
          'Iemand van minstens 27 die vijf jaar rijbewijs B heeft en is aangemeld',
          'Elke vriend met een rijbewijs',
          'Iedereen van 18 jaar of ouder',
        ],
        answer: 0,
        explanation:
          'Een begeleider is minstens 27 jaar, heeft minstens vijf jaar rijbewijs B en is als begeleider aangemeld.',
        hint: 'Aan welke eisen moet een begeleider voldoen?',
      },
      {
        key: 169,
        prompt: 'Je bent 17 en hebt een rijbewijs via 2toDrive. Mag je alleen naar je werk rijden?',
        choices: [
          'Ja, als het een korte rit is',
          'Nee, tot mijn 18e alleen met een aangemelde begeleider',
          'Ja, overdag',
        ],
        answer: 1,
        explanation: 'Tot je 18e verjaardag rijd je alleen met een aangemelde begeleider naast je.',
        hint: 'Vanaf welke leeftijd rijd je zelfstandig?',
      },
      {
        key: 170,
        prompt: 'Je haalt op je 18e je rijbewijs B. Hoe lang ben je beginnend bestuurder?',
        choices: ['1 jaar', '5 jaar', '10 jaar'],
        answer: 1,
        explanation:
          'De beginnersperiode duurt vijf jaar. In die tijd gelden strengere regels, zoals 0,2 promille alcohol.',
        hint: 'Het is hetzelfde aantal jaren als de begeleider minstens rijbewijs moet hebben.',
      },
      {
        key: 171,
        prompt: 'Wat moet je bij je hebben als je auto rijdt?',
        choices: ['Mijn rijbewijs', 'Mijn paspoort', 'Mijn APK-rapport'],
        answer: 0,
        explanation: 'Neem je rijbewijs altijd mee. De politie kan vragen om het te laten zien.',
        hint: 'Wat laat zien dat jij mag rijden?',
      },
      {
        key: 172,
        prompt: 'Welke autoverzekering is minimaal verplicht?',
        choices: ['WA (wettelijke aansprakelijkheid)', 'Allrisk', 'Geen, verzekeren is vrijwillig'],
        answer: 0,
        explanation:
          'WA is verplicht. Die verzekering betaalt de schade die je bij anderen veroorzaakt.',
        hint: 'Wie betaalt de schade die jij bij een ander veroorzaakt?',
      },
      {
        key: 173,
        prompt:
          'Je bent beginnend bestuurder en voor de tweede keer wordt een zware overtreding van jou geregistreerd. Wat gebeurt er?',
        choices: [
          'Het OM meldt het aan het CBR, dat beslist over een maatregel',
          'Er gebeurt niets, het gaat om boetes',
          'Je krijgt automatisch een nieuw rijbewijs',
        ],
        answer: 0,
        explanation:
          'Na twee registraties in de beginnersperiode meldt het Openbaar Ministerie dit aan het CBR. Het CBR besluit of en welke maatregel je krijgt.',
        hint: 'Welke organisatie gaat over je rijbewijs?',
      },
      {
        key: 174,
        prompt: 'Hoe ziet het CBR-theorie-examen voor de auto er sinds april 2025 uit?',
        choices: [
          '50 vragen in 30 minuten, 44 goed',
          '65 vragen in 45 minuten, 52 goed',
          '25 vragen in 20 minuten, 21 goed',
        ],
        answer: 0,
        explanation:
          'Het examen is één geheel van 50 vragen in 30 minuten. Je slaagt met 44 goede antwoorden.',
        hint: 'Het examen is sinds 2025 één geheel.',
      },
      {
        key: 175,
        prompt: 'Hoe wordt gevaarherkenning getoetst in het theorie-examen?',
        choices: [
          'Met animaties waarin je voorspelt wat er gebeurt of hoe je reageert',
          'In een apart examen op een andere dag',
          'Het wordt niet meer getoetst',
        ],
        answer: 0,
        explanation:
          'Het examen gebruikt animaties. Je kijkt naar een verkeerssituatie en voorspelt wat er gebeurt of hoe je moet reageren. Oefen dat in de kijktraining.',
        hint: 'Denk aan de kijktraining in Rijreflex.',
      },
    ],
  },
]
