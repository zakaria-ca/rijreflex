// Markeringen, borden, plaats op de weg, snelweg, bebouwde kom en overwegen. Sleutels 80-103 en 112-135.
export default [
  {
    id: 10,
    slug: 'wegmarkeringen',
    title: 'Wegmarkeringen',
    short: 'Markeringen',
    intro: 'Strepen, blokken en pijlen op de weg vertellen je veel, ook zonder borden.',
    sections: [
      {
        heading: 'Doorgetrokken of onderbroken',
        text: 'Een doorgetrokken streep mag je niet overschrijden, ook niet om in te halen. Een onderbroken streep mag je wel over als het veilig is. Liggen er twee strepen naast elkaar, dan telt de streep aan jouw kant.',
      },
      {
        heading: 'Vlakken en blokken',
        text: 'Een verdrijvingsvlak, met schuine of V-vormige strepen, mag je niet berijden. Blokmarkering scheidt een doorgaande rijstrook van een in- of uitvoegstrook of van een strook die straks afbuigt. Over blokmarkering mag je wel heen.',
      },
      {
        heading: 'Haaientanden, stopstreep en pijlen',
        text: 'Haaientanden betekenen: voorrang verlenen. Een stopstreep laat zien waar je stopt bij een stopbord of verkeerslicht. Pijlen op een voorsorteervak geven de richting aan van die strook. Kies je strook op tijd en volg de pijl.',
      },
      {
        heading: 'Gele strepen en fietsstroken',
        text: 'Bij wegwerkzaamheden gelden de gele strepen, niet de witte. Een fietsstrook met een doorgetrokken streep mag je met de auto niet gebruiken. Bij een onderbroken streep mag je erover rijden als je fietsers niet hindert. Stilstaan of parkeren op een fietsstrook mag nooit.',
      },
    ],
    remember: [
      'Doorgetrokken streep: niet overschrijden.',
      'Twee strepen naast elkaar: de streep aan jouw kant telt.',
      'Verdrijvingsvlak: niet op rijden. Blokmarkering: daar mag je over.',
      'Bij werkzaamheden gaan gele strepen voor de witte.',
    ],
    recall: {
      prompt: 'Wat betekent een dubbele middenstreep met één doorgetrokken en één onderbroken lijn?',
      explanation:
        'De streep aan mijn kant telt. Is die onderbroken, dan mag ik eroverheen als het veilig is. Is die doorgetrokken, dan niet.',
    },
    questions: [
      {
        key: 80,
        prompt:
          'In het midden van de weg liggen twee strepen naast elkaar. Aan jouw kant is de streep onderbroken, aan de andere kant doorgetrokken. Mag je een trage trekker inhalen?',
        choices: [
          'Ja, als het veilig kan',
          'Nee, een dubbele streep mag je nooit over',
          'Alleen als de trekker richting naar rechts aangeeft',
        ],
        answer: 0,
        explanation:
          'Bij twee strepen naast elkaar telt de streep aan jouw kant. Die is onderbroken, dus je mag erover als je genoeg vrije weg ziet.',
        hint: 'Welke van de twee strepen hoort bij jou?',
      },
      {
        key: 81,
        prompt:
          'Je wilt de snelweg verlaten. Tussen jouw rijstrook en de uitvoegstrook ligt blokmarkering. Mag je die overschrijden?',
        choices: [
          'Ja, blokmarkering mag je overschrijden',
          'Nee, alleen bij pech',
          'Alleen als er niemand achter me rijdt',
        ],
        answer: 0,
        explanation:
          'Blokmarkering scheidt de doorgaande rijstrook van een in- of uitvoegstrook. Je mag eroverheen. Geef wel op tijd richting aan.',
        hint: 'Waarvoor is blokmarkering bedoeld?',
      },
      {
        key: 82,
        prompt:
          'Vlak voor een afrit ligt een vlak met schuine witte strepen. Je bent je afslag bijna voorbij. Mag je over dat vlak naar de afrit?',
        choices: [
          'Ja, als ik richting aangeef',
          'Nee, een verdrijvingsvlak mag je niet berijden',
          'Ja, als er niemand achter me rijdt',
        ],
        answer: 1,
        explanation:
          'Dat is een verdrijvingsvlak. Je mag er niet op rijden. Mis je je afslag, rijd dan door naar de volgende.',
        hint: 'Hoe heet een vlak met schuine strepen?',
      },
      {
        key: 83,
        prompt:
          'Je staat op een voorsorteervak met een pijl naar links, maar eigenlijk wil je rechtdoor. Naast je staat alles vol. Wat doe je?',
        choices: [
          'Ik volg de pijl en rijd straks om',
          'Ik rijd toch rechtdoor als het groen wordt',
          'Ik wissel op het kruispunt van strook',
        ],
        answer: 0,
        explanation:
          'Op een strook met een pijl volg je de richting van de pijl. Ben je te laat met voorsorteren, rijd dan rustig om.',
        hint: 'Welke richting hoort bij deze strook?',
      },
      {
        key: 84,
        prompt:
          'Een fietsstrook is van de rijbaan gescheiden door een onderbroken streep. Je moet langs een stilstaande vrachtauto en er komt geen fietser aan. Wat mag je?',
        choices: [
          'Ik mag kort over de fietsstrook rijden',
          'Ik mag nooit op een fietsstrook komen',
          'Ik mag op de fietsstrook stilstaan tot de vrachtauto weg is',
        ],
        answer: 0,
        explanation:
          'Een fietsstrook met een onderbroken streep mag je gebruiken als je geen fietsers hindert. Stilstaan of parkeren op een fietsstrook mag nooit.',
        hint: 'Wat is het verschil tussen een onderbroken en een doorgetrokken streep?',
      },
      {
        key: 85,
        prompt:
          'Bij wegwerkzaamheden zie je gele strepen over de oude witte strepen heen. Welke volg je?',
        choices: ['De witte strepen', 'De gele strepen', 'Die ik zelf het duidelijkst vind'],
        answer: 1,
        explanation: 'Bij werkzaamheden gelden de gele strepen. Ze gaan voor de witte strepen.',
        hint: 'Welke strepen zijn tijdelijk aangebracht?',
      },
      {
        key: 86,
        prompt:
          'Je nadert een kruispunt. Op jouw weghelft liggen witte driehoeken met de punt naar je toe. Wat betekent dat?',
        choices: ['Ik heb voorrang', 'Ik moet voorrang verlenen', 'Hier begint een busbaan'],
        answer: 1,
        explanation:
          'Dat zijn haaientanden. Je geeft voorrang aan bestuurders op de kruisende weg, van links en van rechts.',
        hint: 'Hoe heten die driehoeken?',
      },
      {
        key: 87,
        prompt:
          'Tussen jouw rijstrook en een fietsstrook ligt een doorgetrokken streep. Mag je op de fietsstrook rijden om langs een file te gaan?',
        choices: [
          'Ja, als ik langzaam rijd',
          'Nee, die fietsstrook mag ik niet gebruiken',
          'Ja, als er geen fietsers zijn',
        ],
        answer: 1,
        explanation:
          'Een doorgetrokken streep mag je niet overschrijden. Op een fietsstrook met zo’n streep rijd je dus niet, ook niet om een file te ontwijken.',
        hint: 'Mag je een doorgetrokken streep over?',
      },
    ],
  },
  {
    id: 11,
    slug: 'verkeersborden',
    title: 'Verkeersborden herkennen',
    short: 'Verkeersborden',
    intro:
      'Aan de vorm en de kleur van een bord zie je al wat voor bord het is. Zo herken je het sneller.',
    sections: [
      {
        heading: 'Vorm en kleur',
        text: 'Ronde borden met een rode rand verbieden iets. Blauwe ronde borden geven een gebod: dat moet je doen. Driehoekige borden met een rode rand waarschuwen. Blauwe rechthoekige borden geven informatie.',
      },
      {
        heading: 'Voorrangsborden',
        text: 'Een gele ruit betekent voorrangsweg. Een omgekeerde driehoek betekent voorrang verlenen. Een rode achthoek betekent stoppen en voorrang verlenen. Deze borden gaan boven de regel dat verkeer van rechts voorgaat.',
      },
      {
        heading: 'Wegtypen',
        text: 'Blauwe borden laten zien op wat voor weg je rijdt. Op een autosnelweg mogen alleen motorvoertuigen die harder dan 60 km/u kunnen en mogen rijden. Op een erf rijd je maximaal 15 km/u en parkeer je alleen in de vakken.',
      },
      {
        heading: 'Zones en onderborden',
        text: 'Een zonebord geldt voor alle wegen in het gebied, tot je een bord ‘einde zone’ ziet. Een onderbord onder een bord kan de regel beperken, bijvoorbeeld tot bepaalde tijden of voertuigen.',
      },
    ],
    remember: [
      'Rond met rode rand: verbod. Rond en blauw: gebod.',
      'Driehoek met rode rand: waarschuwing. Blauwe rechthoek: informatie.',
      'Een zonebord geldt tot het bord ‘einde zone’.',
      'Een onderbord vertelt wanneer of voor wie het bord geldt.',
    ],
    recall: {
      prompt: 'Hoe zie je aan een bord of het iets verbiedt, gebiedt of je waarschuwt?',
      explanation:
        'Rond met een rode rand verbiedt, rond en blauw gebiedt, een driehoek met een rode rand waarschuwt en een blauwe rechthoek geeft informatie.',
    },
    questions: [
      {
        key: 88,
        prompt: 'Wat betekent dit bord?',
        sign: 'noEntry',
        choices: ['Inrijden verboden', 'Parkeren verboden', 'Einde van alle verboden'],
        answer: 0,
        explanation:
          'Dit is het bord ‘inrijden verboden’. Je mag de weg vanaf hier niet in rijden, meestal omdat het een eenrichtingsweg is.',
        hint: 'Een rood rond bord met een witte balk.',
      },
      {
        key: 89,
        prompt: 'Wat moet je doen bij dit bord?',
        sign: 'ahead',
        choices: [
          'De richting van de pijl volgen',
          'Voorrang geven aan verkeer van voren',
          'Ik mag hier niet rechtdoor',
        ],
        answer: 0,
        explanation: 'Een blauw rond bord is een gebod. Je volgt de richting van de pijl.',
        hint: 'Wat betekent een blauw rond bord?',
      },
      {
        key: 90,
        prompt: 'Wat zegt dit bord?',
        sign: 'danger',
        choices: [
          'Er komt gevaar, let extra op',
          'Hier begint een voorrangsweg',
          'Je moet hier stoppen',
        ],
        answer: 0,
        explanation:
          'Een driehoek met een rode rand waarschuwt. Het uitroepteken betekent: gevaar. Vaak staat er een onderbord bij dat zegt wat het gevaar is.',
        hint: 'Wat betekent een driehoek met een rode rand?',
      },
      {
        key: 91,
        prompt: 'Bij dit bord begint de weg. Welk voertuig mag hier niet rijden?',
        sign: 'motorway',
        choices: ['Een personenauto', 'Een bromfiets', 'Een motor'],
        answer: 1,
        explanation:
          'Dit is een autosnelweg. Alleen motorvoertuigen die harder dan 60 km/u kunnen en mogen rijden, mogen erop. Een bromfiets hoort daar niet.',
        hint: 'Hoe hard moet een voertuig op een autosnelweg minimaal kunnen?',
      },
      {
        key: 92,
        prompt: 'Je rijdt langs dit bord een woonwijk in. Hoe lang geldt de 30 km/u?',
        sign: 'zone30',
        choices: [
          'Tot het volgende kruispunt',
          'Tot ik een bord ‘einde zone’ zie',
          'Alleen als er kinderen spelen',
        ],
        answer: 1,
        explanation:
          'Een zonebord geldt voor alle wegen in het gebied. De limiet blijft gelden tot je het bord ‘einde zone’ passeert.',
        hint: 'Wat betekent het woord zone op het bord?',
      },
      {
        key: 93,
        prompt: 'Wat zegt dit bord?',
        sign: 'roundabout',
        choices: [
          'Er komt een rotonde; rijd rond in de richting van de pijlen',
          'Hier mag je keren',
          'Je moet rechts houden',
        ],
        answer: 0,
        explanation:
          'Dit bord staat bij een rotonde. Je rijdt rond in de richting van de pijlen. Wie voorrang heeft, bepalen de haaientanden en borden.',
        hint: 'Drie pijlen in een cirkel.',
      },
      {
        key: 94,
        prompt: 'Wat betekent dit bord?',
        sign: 'speedEnd',
        choices: [
          'De aangegeven limiet stopt; de gewone limiet geldt weer',
          'Ik mag zo hard rijden als ik wil',
          'Ik moet minstens 50 km/u rijden',
        ],
        answer: 0,
        explanation:
          'Dit bord geeft het einde van de aangegeven limiet aan. Daarna geldt weer de gewone limiet voor dat soort weg.',
        hint: 'Let op de schuine strepen door het getal.',
      },
      {
        key: 95,
        prompt:
          'Onder een parkeerverbodbord hangt een onderbord met ‘ma t/m vr 8-18 h’. Het is zaterdag, twee uur ’s middags. Mag je hier parkeren?',
        choices: [
          'Ja, als er geen ander verbod geldt',
          'Nee, hier mag ik nooit parkeren',
          'Alleen kort stilstaan',
        ],
        answer: 0,
        explanation:
          'Het onderbord beperkt het verbod tot werkdagen van 8 tot 18 uur. Op zaterdag geldt dit verbod niet.',
        hint: 'Wanneer geldt het bord volgens het onderbord?',
      },
    ],
  },
  {
    id: 12,
    slug: 'plaats-op-de-weg',
    title: 'Plaats op de weg en rijstroken',
    short: 'Rijstroken',
    intro: 'Waar rijd je op de weg, en wanneer wissel je van rijstrook?',
    sections: [
      {
        heading: 'Houd rechts',
        text: 'Rijd zo veel mogelijk rechts, vooral buiten de bebouwde kom en op wegen met meerdere rijstroken. Gebruik de linker rijstrook om in te halen en ga daarna weer naar rechts. Wissel steeds één rijstrook tegelijk.',
      },
      {
        heading: 'Voorsorteren',
        text: 'Wil je afslaan? Kies op tijd de rijstrook die bij jouw richting hoort. Let op de pijlen op de weg en de borden boven de weg.',
      },
      {
        heading: 'Busbanen',
        text: 'Op een rijstrook met het woord BUS mag je niet rijden en niet stilstaan, tenzij een bord iets anders toestaat. Lijnbussen moeten daar snel en veilig kunnen doorrijden.',
      },
      {
        heading: 'Spitsstrook en rood kruis',
        text: 'Een spitsstrook is alleen open als er een groene pijl boven hangt. Een rood kruis boven een rijstrook betekent dat die strook dicht is. Rijd er niet op en verlaat hem zo snel als dat veilig kan. Verderop staat vaak een ongeluk, pech of werk.',
      },
    ],
    remember: [
      'Rechts houden. Links alleen om in te halen.',
      'Voorsorteer op tijd in de strook van jouw richting.',
      'Rood kruis boven de rijstrook: deze strook is dicht.',
      'Spitsstrook alleen met een groene pijl erboven.',
    ],
    recall: {
      prompt: 'Waarom ga je na het inhalen weer naar rechts?',
      explanation:
        'Ik houd zo veel mogelijk rechts. Links blijven rijden zonder in te halen hindert anderen die willen inhalen.',
    },
    questions: [
      {
        key: 96,
        prompt:
          'Je rijdt op een tweestrooks snelweg. De rechterstrook is vrij en je haalt niemand in. Waar rijd je?',
        choices: [
          'Op de rechterstrook',
          'Op de linkerstrook, daar is het rustiger',
          'Het maakt niet uit',
        ],
        answer: 0,
        explanation:
          'Haal je niemand in, dan rijd je rechts. Zo blijft de linkerstrook vrij voor wie wil inhalen.',
        hint: 'Wat is de hoofdregel voor je plaats op de weg?',
      },
      {
        key: 97,
        prompt: 'Boven jouw rijstrook verschijnt een rood kruis. Wat doe je?',
        choices: [
          'Ik rijd door tot het volgende bord',
          'Ik verlaat deze rijstrook zodra het veilig kan',
          'Ik rijd door, maar iets langzamer',
        ],
        answer: 1,
        explanation:
          'Een rood kruis betekent dat de rijstrook dicht is, bijvoorbeeld door een ongeluk verderop. Ga zo snel als veilig kan naar een open strook.',
        hint: 'Wat betekent rood op een matrixbord?',
      },
      {
        key: 98,
        prompt:
          'Rechts van je ligt een spitsstrook. Erboven zie je een rood kruis. Mag je de spitsstrook gebruiken?',
        choices: [
          'Ja, als het rustig is',
          'Nee, alleen als er een groene pijl boven hangt',
          'Ja, om in te halen',
        ],
        answer: 1,
        explanation:
          'Een spitsstrook is alleen open als er een groene pijl boven hangt. Een rood kruis betekent: dicht.',
        hint: 'Hoe zie je dat een spitsstrook open is?',
      },
      {
        key: 99,
        prompt:
          'Je wilt bij het volgende kruispunt linksaf. Er zijn twee rijstroken in jouw richting, met pijlen op de weg. Wat doe je?',
        choices: [
          'Op tijd naar de strook met de pijl naar links',
          'Rechts blijven en op het kruispunt naar links steken',
          'Op de strook blijven waar het minst druk is',
        ],
        answer: 0,
        explanation: 'Voorsorteren doe je op tijd, in de strook waarvan de pijl jouw richting aangeeft.',
        hint: 'Welke strook hoort bij jouw richting?',
      },
      {
        key: 100,
        prompt: 'Op een rijstrook staat het woord BUS. Mag je daar even stoppen om iemand af te zetten?',
        choices: [
          'Ja, heel even',
          'Nee, op een busbaan mag je niet stilstaan',
          'Ja, als er geen bus aankomt',
        ],
        answer: 1,
        explanation:
          'Een busbaan is voor lijnbussen. Je mag er niet rijden en ook niet stilstaan, tenzij een bord dat toestaat.',
        hint: 'Voor wie is deze strook?',
      },
      {
        key: 101,
        prompt:
          'Je rijdt buiten de bebouwde kom op een weg met één rijstrook per richting. Waar rijd je?',
        choices: ['In het midden van de weg', 'Zo veel mogelijk rechts', 'Op de middenstreep'],
        answer: 1,
        explanation:
          'Je rijdt zo veel mogelijk rechts. Houd wel een veilige afstand tot de berm en tot fietsers.',
        hint: 'Wat is de hoofdregel?',
      },
      {
        key: 102,
        prompt: 'Je wilt de snelweg verlaten. Wanneer ga je naar de uitvoegstrook?',
        choices: [
          'Zodra de uitvoegstrook begint, met richting aangeven',
          'Pas bij het einde van de uitvoegstrook',
          'Over het verdrijvingsvlak na de uitvoegstrook',
        ],
        answer: 0,
        explanation:
          'Ga zo vroeg mogelijk de uitvoegstrook op en rem daar pas af. Zo hinder je het verkeer op de doorgaande rijbaan niet.',
        hint: 'Waar rem je af: op de rijbaan of op de uitvoegstrook?',
      },
      {
        key: 103,
        prompt:
          'Je rijdt op een weg met drie rijstroken en wilt van de linker naar de rechter strook. Hoe doe je dat?',
        choices: [
          'Eén strook tegelijk, telkens kijken en richting aangeven',
          'In één beweging over twee stroken',
          'Met de alarmlichten aan',
        ],
        answer: 0,
        explanation:
          'Wissel steeds één rijstrook tegelijk. Kijk in je spiegels en dode hoek, geef richting aan en laat het verkeer op de andere strook voorgaan.',
        hint: 'Elke rijstrookwissel is een bijzondere manoeuvre.',
      },
    ],
  },
  {
    id: 14,
    slug: 'autosnelweg',
    title: 'Autosnelweg en autoweg',
    short: 'Snelweg',
    intro:
      'Op de snelweg gaat alles hard. Goed invoegen, afstand houden en weten wat je bij pech doet, zijn dan belangrijk.',
    sections: [
      {
        heading: 'Wie mag erop?',
        text: 'Op een autosnelweg mogen alleen motorvoertuigen die harder dan 60 km/u kunnen en mogen rijden. Op een autoweg ligt die grens op 50 km/u. Je mag er niet keren of achteruitrijden en niet stilstaan op de rijbaan. De vluchtstrook gebruik je alleen in noodgevallen.',
      },
      {
        heading: 'Invoegen en uitvoegen',
        text: 'Gebruik de invoegstrook om op snelheid te komen. Het verkeer op de doorgaande rijbaan gaat voor. Is er echt geen ruimte, rem dan af en wacht zo nodig aan het einde van de invoegstrook. Uitvoegen doe je vroeg; rem pas af op de uitvoegstrook.',
      },
      {
        heading: 'Help invoegers',
        text: 'Rijdt er iemand op de invoegstrook? Ga naar links als dat veilig kan, of pas je snelheid aan. Zo kan de ander makkelijker invoegen. Houd minstens twee seconden afstand tot je voorligger.',
      },
      {
        heading: 'Pech op de snelweg',
        text: 'Zet je alarmlichten aan en rijd zo ver mogelijk naar rechts, het liefst naar de vluchtstrook of een pechhaven. Trek als het kan een veiligheidshesje aan, stap uit aan de kant van de berm en wacht achter de vangrail. Bel daarna voor hulp.',
      },
    ],
    remember: [
      'Autosnelweg: alleen voor voertuigen die harder dan 60 km/u kunnen en mogen.',
      'Invoegen: het verkeer op de doorgaande rijbaan gaat voor.',
      'Nooit keren, achteruitrijden of stilstaan op de rijbaan.',
      'Pech: alarmlichten aan, naar de vluchtstrook en achter de vangrail wachten.',
    ],
    recall: {
      prompt: 'Wat doe je als je auto op de snelweg pech krijgt?',
      explanation:
        'Ik zet de alarmlichten aan, rijd zo ver mogelijk naar rechts, stap aan de bermkant uit en wacht achter de vangrail. Daarna bel ik voor hulp.',
    },
    questions: [
      {
        key: 112,
        prompt: 'Hoe hard moet je voertuig minstens kunnen en mogen rijden om op een autoweg te komen?',
        choices: ['Harder dan 30 km/u', 'Harder dan 50 km/u', 'Harder dan 80 km/u'],
        answer: 1,
        explanation:
          'Op een autoweg mogen alleen motorvoertuigen die harder dan 50 km/u kunnen en mogen rijden. Op een autosnelweg ligt die grens op 60 km/u.',
        hint: 'Een autoweg heeft een lagere grens dan een autosnelweg.',
      },
      {
        key: 113,
        prompt: 'Je rijdt de invoegstrook op. Het is druk op de rechterrijstrook. Wat doe je?',
        choices: [
          'Ik pas mijn snelheid aan en voeg in waar een opening is',
          'Ik stop aan het begin van de invoegstrook en wacht',
          'Ik voeg direct in; de anderen maken wel ruimte',
        ],
        answer: 0,
        explanation:
          'Op de invoegstrook stem je je snelheid af op het verkeer en kies je een opening. Aan het begin stoppen maakt invoegen juist moeilijk.',
        hint: 'Waar is de invoegstrook voor bedoeld?',
      },
      {
        key: 114,
        prompt:
          'Je rijdt op de rechterstrook. Op de invoegstrook rijdt een auto die wil invoegen. Links naast je is ruimte. Wat doe je?',
        choices: [
          'Ik ga naar links als dat veilig kan, of pas mijn snelheid aan',
          'Ik ga harder rijden zodat de ander achter me moet',
          'Ik rem hard af op de rijbaan',
        ],
        answer: 0,
        explanation:
          'De invoeger moet jou voor laten gaan, maar je kunt helpen door ruimte te maken. Doe dat alleen als het veilig kan.',
        hint: 'Hoe help je iemand die moet invoegen?',
      },
      {
        key: 115,
        prompt: 'Je krijgt pech op de autosnelweg. Wat doe je als eerste?',
        choices: [
          'Alarmlichten aan en zo ver mogelijk naar rechts',
          'Een gevarendriehoek op de rijbaan zetten',
          'Midden op de rijbaan uitstappen om te kijken',
        ],
        answer: 0,
        explanation:
          'Zet direct je alarmlichten aan en zet de auto zo ver mogelijk rechts. Op de rijbaan lopen of een driehoek plaatsen is levensgevaarlijk.',
        hint: 'Hoe waarschuw je meteen het verkeer achter je?',
      },
      {
        key: 116,
        prompt: 'Waar wacht je na pech op de snelweg op de pechhulp?',
        choices: [
          'In de auto op de vluchtstrook',
          'Achter de vangrail, aan de kant van de berm',
          'Op de vluchtstrook naast de auto',
        ],
        answer: 1,
        explanation:
          'Achter de vangrail ben je het veiligst. Stap uit aan de bermkant, het liefst met een veiligheidshesje aan.',
        hint: 'Waar ben je het verst van het rijdende verkeer?',
      },
      {
        key: 117,
        prompt: 'Je komt aan het einde van de invoegstrook en er is geen opening. Wat doe je?',
        choices: [
          'Ik rem af en wacht zo nodig aan het einde tot het veilig is',
          'Ik rijd verder over de vluchtstrook',
          'Ik dwing een plek af met mijn richtingaanwijzer',
        ],
        answer: 0,
        explanation:
          'Het verkeer op de doorgaande rijbaan gaat voor. Is er geen ruimte, dan rem je af en wacht je zo nodig aan het einde van de invoegstrook.',
        hint: 'Wie gaat er voor bij het invoegen?',
      },
      {
        key: 118,
        prompt:
          'Je rijdt op een autoweg met één rijstrook per richting. Mag je keren als er geen verkeer is?',
        choices: [
          'Ja, als de weg leeg is',
          'Nee, op een autoweg mag je niet keren',
          'Ja, met de alarmlichten aan',
        ],
        answer: 1,
        explanation:
          'Op een autoweg en een autosnelweg zijn keren en achteruitrijden verboden. Rijd door naar de volgende afslag.',
        hint: 'Gelden voor een autoweg dezelfde verboden als voor een autosnelweg?',
      },
      {
        key: 119,
        prompt: 'Wanneer mag je de vluchtstrook gebruiken?',
        choices: [
          'Om een file te ontwijken',
          'Alleen in noodgevallen, zoals bij pech',
          'Als ik een afrit bijna mis',
        ],
        answer: 1,
        explanation:
          'De vluchtstrook is voor noodgevallen, zoals pech. Hulpdiensten gebruiken hem om snel bij een ongeluk te komen.',
        hint: 'Waarom heet het een vluchtstrook?',
      },
    ],
  },
  {
    id: 15,
    slug: 'bebouwde-kom',
    title: 'Binnen de bebouwde kom',
    short: 'Bebouwde kom',
    intro: 'In de stad gebeurt veel tegelijk. Een lage snelheid geeft je tijd om te reageren.',
    sections: [
      {
        heading: 'Snelheden in de stad',
        text: 'De bebouwde kom begint bij het blauwe plaatsnaambord. Daar geldt 50 km/u, tenzij borden iets anders zeggen. In een zone 30 rijd je maximaal 30 km/u, tot het bord ‘einde zone’. Op een erf rijd je maximaal 15 km/u.',
      },
      {
        heading: 'Het erf',
        text: 'Op een erf mogen voetgangers de hele weg gebruiken en spelen kinderen soms op straat. Parkeren mag alleen in de vakken met een P. Verlaat je het erf, dan laat je al het andere verkeer voorgaan.',
      },
      {
        heading: 'Scholen en spelende kinderen',
        text: 'Drempels en plateaus helpen je om langzaam te rijden. Bij scholen, speelplaatsen en geparkeerde auto’s kan ineens een kind de straat op komen. Volg de aanwijzingen van een verkeersbrigadier bij een oversteekplaats.',
      },
    ],
    remember: [
      'Bebouwde kom: 50 km/u, tenzij een bord iets anders zegt.',
      'Zone 30 geldt tot het bord ‘einde zone’.',
      'Erf: maximaal 15 km/u en alleen parkeren in de vakken.',
      'Bij scholen en geparkeerde auto’s: verwacht overstekende kinderen.',
    ],
    recall: {
      prompt: 'Wat mag op een erf wel en wat niet?',
      explanation:
        'Ik rijd maximaal 15 km/u, voetgangers mogen de hele weg gebruiken en ik parkeer alleen in de vakken.',
    },
    questions: [
      {
        key: 120,
        prompt: 'Waar begint de bebouwde kom?',
        choices: ['Bij het eerste huis', 'Bij het blauwe plaatsnaambord', 'Bij de eerste lantaarnpaal'],
        answer: 1,
        explanation:
          'De bebouwde kom begint bij het blauwe plaatsnaambord. Vanaf daar geldt 50 km/u, tenzij een ander bord iets anders zegt.',
        hint: 'Welk bord zie je als je een dorp of stad in rijdt?',
      },
      {
        key: 121,
        prompt:
          'Je rijdt een zone 30 in. Na drie kruispunten heb je nog geen nieuw bord gezien. Hoe hard mag je?',
        choices: ['50 km/u', '30 km/u', '15 km/u'],
        answer: 1,
        explanation:
          'Een zonebord geldt in het hele gebied. Pas bij het bord ‘einde zone’ stopt de 30 km/u.',
        hint: 'Tot wanneer geldt een zonebord?',
      },
      {
        key: 122,
        prompt: 'Op een erf speelt een kind midden op de weg. Wat doe je?',
        choices: [
          'Ik toeter zodat het kind opzij gaat',
          'Ik rijd stapvoets en stop als het nodig is',
          'Ik rijd er snel langs',
        ],
        answer: 1,
        explanation:
          'Op een erf mogen voetgangers en spelende kinderen de hele weg gebruiken. Rijd stapvoets en wacht als het nodig is.',
        hint: 'Wie mag op een erf de hele weg gebruiken?',
      },
      {
        key: 123,
        prompt:
          'Op een erf zie je een vrije plek langs de weg, maar zonder parkeervak. Mag je daar parkeren?',
        choices: [
          'Nee, op een erf alleen in de vakken',
          'Ja, als ik niemand hinder',
          'Ja, maar korter dan een uur',
        ],
        answer: 0,
        explanation:
          'Op een erf mag je met de auto alleen parkeren in de vakken. Die herken je aan een P.',
        hint: 'Waar mag je op een erf parkeren?',
      },
      {
        key: 124,
        prompt:
          'Je rijdt langs een basisschool. Tussen geparkeerde auto’s rolt een bal de straat op. Wat doe je?',
        choices: [
          'Ik rem af en verwacht dat er een kind achteraan komt',
          'Ik rijd om de bal heen',
          'Ik toeter en rijd door',
        ],
        answer: 0,
        explanation:
          'Een bal betekent vaak dat er een kind achteraan rent. Rem af en wees klaar om te stoppen.',
        hint: 'Wie rent er vaak achter een bal aan?',
      },
      {
        key: 125,
        prompt: 'Hoe hard mag je binnen de bebouwde kom als er geen borden staan?',
        choices: ['30 km/u', '50 km/u', '60 km/u'],
        answer: 1,
        explanation:
          'Binnen de bebouwde kom is de algemene limiet 50 km/u. Borden kunnen een lagere limiet aangeven.',
        hint: 'Denk aan de algemene limiet binnen de kom.',
      },
      {
        key: 126,
        prompt:
          'In een smalle straat fietst iemand vlak voor je. Je kunt niet met genoeg ruimte inhalen. Wat doe je?',
        choices: [
          'Ik blijf op afstand achter de fietser',
          'Ik toeter zodat de fietser opzij gaat',
          'Ik haal toch in, dicht langs de fietser',
        ],
        answer: 0,
        explanation:
          'Inhalen kan alleen met genoeg ruimte opzij. Is die er niet, dan blijf je rustig achter de fietser.',
        hint: 'Hoeveel ruimte heeft een fietser nodig als je inhaalt?',
      },
      {
        key: 127,
        prompt:
          'Bij een school staat een verkeersbrigadier met een stopbord bij de oversteekplaats. Wat doe je?',
        choices: [
          'Ik stop en laat de kinderen oversteken',
          'Ik rijd door, een brigadier is geen politie',
          'Ik rijd langzaam tussen de kinderen door',
        ],
        answer: 0,
        explanation:
          'Een verkeersbrigadier mag het verkeer bij de oversteekplaats regelen. Je volgt de aanwijzing op en stopt.',
        hint: 'Moet je de aanwijzingen van een verkeersbrigadier opvolgen?',
      },
    ],
  },
  {
    id: 16,
    slug: 'overwegen-en-tunnels',
    title: 'Overwegen, tunnels en bruggen',
    short: 'Overwegen',
    intro:
      'Een trein kan niet uitwijken en in een tunnel is weinig ruimte. Daarom gelden hier strenge regels.',
    sections: [
      {
        heading: 'Overweg met spoorbomen',
        text: 'Gaan de rode lichten knipperen en klinkt de bel? Dan stop je, ook als de bomen nog omhoog staan. Blijven de lichten na een trein knipperen, dan kan er nog een trein komen. Rijd pas als de lichten uit zijn.',
      },
      {
        heading: 'Overweg zonder spoorbomen',
        text: 'Bij een overweg zonder bomen staat een andreaskruis: een wit kruis met een rode rand. Een dubbel kruis betekent dat er meer dan één spoor ligt. Kijk naar links en rechts en ga alleen over als er geen trein komt.',
      },
      {
        heading: 'Nooit stilstaan op het spoor',
        text: 'Rijd een overweg alleen op als je er in één keer af kunt. Stilstaan op een overweg mag nooit. Sta je toch vast en komt er een trein? Stap dan met iedereen direct uit en ga weg van het spoor.',
      },
      {
        heading: 'Tunnels en bruggen',
        text: 'In een tunnel mag je niet stilstaan, niet keren en niet achteruitrijden. Krijg je pech in een tunnel? Zet de alarmlichten aan, zet de auto zo dicht mogelijk tegen de wand, zet de motor uit en laat de sleutel zitten. Bij een beweegbare brug stop je bij rood licht.',
      },
    ],
    remember: [
      'Rode knipperlichten bij een overweg: stoppen, ook als de bomen nog open zijn.',
      'Rijd een overweg alleen op als je er in één keer af kunt.',
      'In een tunnel: niet stilstaan, keren of achteruitrijden.',
      'Pech in een tunnel: alarmlichten aan, tegen de wand, motor uit en de sleutel laten zitten.',
    ],
    recall: {
      prompt: 'Wanneer mag je een overweg oprijden?',
      explanation:
        'Alleen als de lichten niet knipperen en ik zeker weet dat ik er in één keer af kan, zonder op het spoor stil te staan.',
    },
    questions: [
      {
        key: 128,
        prompt:
          'Bij een overweg gaan de rode lichten knipperen, maar de spoorbomen zijn nog omhoog. Wat doe je?',
        choices: [
          'Ik rijd snel door voordat de bomen dalen',
          'Ik stop',
          'Ik rijd door als ik geen trein zie',
        ],
        answer: 1,
        explanation:
          'Rode knipperlichten betekenen stoppen. Ook als de bomen nog open zijn, komt er een trein aan.',
        hint: 'Wat betekenen rode knipperlichten?',
      },
      {
        key: 129,
        prompt: 'Na de overweg staat een file. Er is maar ruimte voor de helft van je auto. Wat doe je?',
        choices: [
          'Ik wacht vóór de overweg tot er genoeg ruimte is',
          'Ik rijd door en sta half op het spoor',
          'Ik rijd over het spoor en zet de alarmlichten aan',
        ],
        answer: 0,
        explanation:
          'Je mag nooit op een overweg stilstaan. Wacht tot er na het spoor ruimte is voor je hele auto.',
        hint: 'Mag je op een overweg stilstaan?',
      },
      {
        key: 130,
        prompt: 'Je nadert een overweg zonder spoorbomen met een dubbel andreaskruis. Wat betekent dat?',
        choices: [
          'Er ligt meer dan één spoor',
          'Er komen twee treinen tegelijk',
          'Je hebt voorrang op de trein',
        ],
        answer: 0,
        explanation:
          'Een dubbel andreaskruis betekent dat je meer dan één spoor oversteekt. Als er één trein voorbij is, kan er op het andere spoor nog een komen.',
        hint: 'Waarom staat het kruis er twee keer op?',
      },
      {
        key: 131,
        prompt: 'Er is net een trein voorbij, maar de rode lichten blijven knipperen. Wat doe je?',
        choices: [
          'Ik rijd door, de trein is weg',
          'Ik blijf wachten; er kan nog een trein komen',
          'Ik rijd langzaam om de bomen heen',
        ],
        answer: 1,
        explanation:
          'Zolang de lichten knipperen, kan er nog een trein komen, bijvoorbeeld op een ander spoor. Wacht tot ze uit zijn.',
        hint: 'Wanneer is de overweg weer vrij?',
      },
      {
        key: 132,
        prompt: 'Je auto valt stil op een overweg en de bel gaat. Wat doe je?',
        choices: [
          'Ik probeer de motor opnieuw te starten',
          'Ik stap met iedereen direct uit en ga weg van het spoor',
          'Ik zet de alarmlichten aan en blijf zitten',
        ],
        answer: 1,
        explanation:
          'Een trein kan niet op tijd stoppen. Breng iedereen meteen in veiligheid, weg van het spoor, en bel daarna 112.',
        hint: 'Wat is belangrijker: de auto of de mensen?',
      },
      {
        key: 133,
        prompt: 'Het verkeer in een tunnel staat stil. Je wilt eigenlijk terug. Wat doe je?',
        choices: [
          'Ik keer om en rijd terug',
          'Ik blijf in de rij, houd afstand en volg de aanwijzingen',
          'Ik rijd achteruit naar de ingang',
        ],
        answer: 1,
        explanation:
          'In een tunnel keer je nooit en rijd je niet achteruit. Houd afstand, let op de borden en volg de aanwijzingen.',
        hint: 'Mag je in een tunnel keren of achteruitrijden?',
      },
      {
        key: 134,
        prompt:
          'Je krijgt pech in een tunnel en kunt er niet meer uit rijden. Wat doe je met de sleutel?',
        choices: ['Ik neem hem mee', 'Ik laat hem in het contact zitten', 'Ik leg hem onder de mat'],
        answer: 1,
        explanation:
          'Laat de sleutel zitten zodat hulpdiensten je auto kunnen verplaatsen. Zet de motor uit en de alarmlichten aan.',
        hint: 'Wie moet je auto misschien verplaatsen?',
      },
      {
        key: 135,
        prompt: 'Een beweegbare brug gaat open. Het verkeerslicht ervoor springt op rood. Wat doe je?',
        choices: [
          'Ik stop voor de streep en wacht tot het licht groen wordt',
          'Ik rijd nog snel over de brug',
          'Ik rijd door zodra de slagboom omhoog gaat',
        ],
        answer: 0,
        explanation: 'Bij rood stop je. Rijd pas weer als het licht op groen springt.',
        hint: 'Welk signaal laat zien dat je weer mag rijden?',
      },
    ],
  },
]
