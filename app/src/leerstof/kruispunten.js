// Rotondes, hulpdiensten en bijzondere manoeuvres. Sleutels 64-79 en 104-111.
export default [
  {
    id: 8,
    slug: 'rotondes',
    title: 'Rotondes, trams en uitritten',
    short: 'Rotondes',
    intro: 'Rotondes, trams en uitritten kom je overal tegen. Elk heeft eigen voorrangsregels.',
    sections: [
      {
        heading: 'Voorrang op de rotonde',
        text: 'Bij de meeste rotondes staan haaientanden en een bord ‘voorrang verlenen’. Verkeer dat al op de rotonde rijdt, gaat dan voor. Staan er geen borden en liggen er geen haaientanden? Dan geldt de gewone regel: verkeer van rechts gaat voor. Dat is dan het verkeer dat de rotonde op rijdt.',
      },
      {
        heading: 'Richting aangeven en fietsers',
        text: 'Verlaat je de rotonde, dan geef je richting aan naar rechts. Dat is verplicht. Doe het niet te vroeg, anders denken anderen dat je een afslag eerder neemt. Ligt er een fietspad vlak om de rotonde, dan hoort dat bij de rotonde. Verlaat je de rotonde, dan laat je fietsers die daar rechtdoor gaan voor.',
      },
      {
        heading: 'Turborotonde',
        text: 'Op een turborotonde kies je je rijstrook vóór de rotonde. Volg de borden en de pijlen op de weg. Op de rotonde zelf kun je meestal niet meer van rijstrook wisselen.',
      },
      {
        heading: 'Trams en uitritten',
        text: 'Een tram kan niet uitwijken en heeft een lange remweg. Stopt een tram bij een halte midden op de straat zonder perron? Laat de mensen die in- en uitstappen eerst oversteken. Rijd je een uitrit af, bijvoorbeeld van een parkeerterrein, dan laat je al het verkeer voorgaan, ook voetgangers op de stoep.',
      },
    ],
    remember: [
      'Haaientanden en een bord bij de rotonde: verkeer óp de rotonde gaat voor.',
      'Geen borden en geen haaientanden: verkeer van rechts gaat voor.',
      'Verlaat je de rotonde, geef dan richting aan naar rechts.',
      'Uit een uitrit laat je al het verkeer voorgaan, ook voetgangers.',
    ],
    recall: {
      prompt: 'Hoe weet je bij een rotonde wie er voorrang heeft?',
      explanation:
        'Ik kijk naar de haaientanden en het bord. Staan die er, dan gaat het verkeer op de rotonde voor. Zonder borden en haaientanden gaat verkeer van rechts voor.',
    },
    questions: [
      {
        key: 64,
        prompt:
          'Je nadert een rotonde met haaientanden en een bord ‘voorrang verlenen’. Van links rijdt een auto over de rotonde. Wie gaat voor?',
        choices: [
          'Jij, want je komt van rechts',
          'De auto op de rotonde',
          'Wie het eerst bij de rotonde is',
        ],
        answer: 1,
        explanation:
          'Het bord en de haaientanden gelden voor jou. Verkeer dat al op de rotonde rijdt gaat voor, ook al komt het van links.',
        hint: 'Voor wie gelden de haaientanden?',
      },
      {
        key: 65,
        prompt:
          'Je rijdt op een kleine rotonde zonder borden en zonder haaientanden. Van rechts wil een auto de rotonde op. Wie gaat voor?',
        choices: [
          'Ik, want ik rijd al op de rotonde',
          'De auto die van rechts de rotonde op rijdt',
          'Ik, als ik richting aangeef',
        ],
        answer: 1,
        explanation:
          'Zonder borden of haaientanden is een rotonde een gewoon kruispunt. Dan gaat verkeer van rechts voor, ook als dat de rotonde op wil.',
        hint: 'Welke regel geldt als er niets geregeld is?',
      },
      {
        key: 66,
        prompt: 'Je neemt op de rotonde de tweede afslag. Wanneer geef je richting aan naar rechts?',
        choices: [
          'Al bij het oprijden',
          'Vlak voordat ik de rotonde verlaat',
          'Niet, op een rotonde hoeft dat niet',
        ],
        answer: 1,
        explanation:
          'Bij het verlaten van de rotonde geef je richting aan naar rechts. Dat is verplicht. Te vroeg aangeven kan anderen in verwarring brengen.',
        hint: 'Op welk moment verander je echt van richting?',
      },
      {
        key: 67,
        prompt: 'Je nadert een turborotonde en wilt linksaf. Wanneer kies je je rijstrook?',
        choices: [
          'Vóór de rotonde, met de borden en pijlen',
          'Op de rotonde, als ik zie waar ik heen moet',
          'Het maakt niet uit, ik kan altijd wisselen',
        ],
        answer: 0,
        explanation:
          'Op een turborotonde liggen de rijstroken vast. Op de rotonde zelf kun je meestal niet meer wisselen. Kies daarom vooraf de juiste strook.',
        hint: 'Kun je op een turborotonde nog van strook wisselen?',
      },
      {
        key: 68,
        prompt:
          'Je verlaat een rotonde. Op het fietspad vlak langs de rotonde rijdt een fietser rechtdoor. Er liggen geen haaientanden voor de fietser. Wat doe je?',
        choices: [
          'Ik laat de fietser voorgaan',
          'Ik rijd door, want ik heb richting aangegeven',
          'Ik toeter zodat de fietser stopt',
        ],
        answer: 0,
        explanation:
          'Een fietspad vlak langs de rotonde hoort bij de rotonde. Jij slaat af en laat fietsers die rechtdoor gaan voor.',
        hint: 'Wie verandert van richting en wie gaat rechtdoor?',
      },
      {
        key: 69,
        prompt:
          'Een tram stopt bij een halte midden op de straat. Er is geen perron en er stappen mensen uit. Wat doe je?',
        choices: [
          'Ik rijd langzaam rechts langs de tram',
          'Ik stop en laat ze oversteken',
          'Ik toeter en rijd door',
        ],
        answer: 1,
        explanation:
          'Wie bij zo’n halte in- of uitstapt, moet over de weg lopen. Je laat deze mensen eerst oversteken.',
        hint: 'Waar lopen de mensen die uitstappen naartoe?',
      },
      {
        key: 70,
        prompt:
          'Je rijdt van een parkeerterrein over een doorlopende stoep naar de straat. Op die stoep komt een voetganger aanlopen. Wie gaat eerst?',
        choices: ['De voetganger', 'Jij, omdat je al rijdt', 'Jij, als je richting aangeeft'],
        answer: 0,
        explanation:
          'Een uitrit afrijden is een bijzondere manoeuvre. Je laat al het verkeer voorgaan, ook voetgangers op de stoep.',
        hint: 'Wat voor manoeuvre is het afrijden van een uitrit?',
      },
      {
        key: 71,
        prompt: 'Waarom houd je extra ruimte rond een tram?',
        choices: [
          'Een tram kan niet uitwijken en heeft een lange remweg',
          'Een tram rijdt altijd harder dan een auto',
          'Een tram mag nooit stoppen',
        ],
        answer: 0,
        explanation:
          'Een tram rijdt over rails en kan niet om je heen sturen. Door zijn gewicht heeft hij ook een lange remweg.',
        hint: 'Waarover rijdt een tram?',
      },
    ],
  },
  {
    id: 9,
    slug: 'hulpdiensten',
    title: 'Hulpdiensten en bijzonder verkeer',
    short: 'Hulpdiensten',
    intro: 'Je hoort een sirene, maar je ziet nog niets. Wat doe je, en wat juist niet?',
    sections: [
      {
        heading: 'Herken een voorrangsvoertuig',
        text: 'Een voorrangsvoertuig voert blauw zwaailicht én laat de sirene horen. Geef het voorrang en maak ruim baan. Zie je alleen een zwaailicht zonder sirene? Dan is het geen voorrangsvoertuig, maar let wel extra op. Een oranje zwaailicht waarschuwt voor een langzaam of bijzonder voertuig en geeft geen voorrang.',
      },
      {
        heading: 'Maak veilig ruimte',
        text: 'Ga minder hard rijden, kijk waar het geluid vandaan komt en ga opzij als dat veilig kan. Rijd niet door rood en breng niemand in gevaar. Plotseling stoppen midden op de weg maakt het voor de hulpdienst juist lastiger.',
      },
      {
        heading: 'Verkeersregelaars',
        text: 'Aanwijzingen van een verkeersregelaar gaan boven verkeerslichten, borden en regels. Steekt de regelaar één arm recht omhoog? Dan stopt het verkeer uit alle richtingen. Houdt de regelaar beide armen zijwaarts? Dan stopt het verkeer van voren en van achteren.',
      },
      {
        heading: 'Stoeten en bussen',
        text: 'Een militaire colonne en een begrafenisstoet mag je niet onderbreken. Geeft een lijnbus binnen de bebouwde kom bij een halte richting aan om weg te rijden? Geef de bus dan de gelegenheid om weg te rijden.',
      },
    ],
    remember: [
      'Blauw zwaailicht én sirene: voorrang geven en ruim baan maken.',
      'Rijd nooit door rood, ook niet voor een ambulance.',
      'Arm recht omhoog bij een verkeersregelaar: iedereen stopt.',
      'Een bus binnen de kom die bij een halte wegrijdt: laat hem gaan.',
    ],
    recall: {
      prompt: 'Wat doe je als je een sirene hoort, maar het voertuig nog niet ziet?',
      explanation:
        'Ik ga minder hard rijden, kijk en luister waar het vandaan komt en maak ruimte zodra ik het zie, zonder anderen in gevaar te brengen.',
    },
    questions: [
      {
        key: 72,
        prompt: 'Wanneer is een ambulance een voorrangsvoertuig?',
        choices: [
          'Altijd, ook zonder signalen',
          'Als het blauwe zwaailicht én de sirene aan staan',
          'Alleen als het blauwe zwaailicht aan staat',
        ],
        answer: 1,
        explanation:
          'Pas met blauw zwaailicht en sirene is het een voorrangsvoertuig. Dan geef je voorrang en maak je ruim baan.',
        hint: 'Er zijn twee signalen tegelijk nodig.',
      },
      {
        key: 73,
        prompt:
          'Je staat als eerste voor een rood verkeerslicht. Achter je nadert een ambulance met zwaailicht en sirene. Wat doe je?',
        choices: [
          'Ik rijd door rood om plaats te maken',
          'Ik blijf staan en maak alleen ruimte als dat veilig kan',
          'Ik zet mijn alarmlichten aan en stap uit',
        ],
        answer: 1,
        explanation:
          'Door rood rijden blijft verboden en kan botsingen geven met het kruisende verkeer. Maak ruimte als dat veilig kan. De ambulance zoekt zelf een weg.',
        hint: 'Welke regel blijft gelden, ook met een ambulance achter je?',
      },
      {
        key: 74,
        prompt: 'Je hoort een sirene, maar je ziet het voertuig nog niet. Wat doe je?',
        choices: [
          'Ik geef gas om snel weg te zijn',
          'Ik ga minder hard rijden en kijk waar het vandaan komt',
          'Ik stop meteen midden op de weg',
        ],
        answer: 1,
        explanation:
          'Door snelheid te minderen en goed te kijken, kun je op tijd en veilig ruimte maken. Plotseling stoppen midden op de weg is gevaarlijk.',
        hint: 'Wat heb je nodig om goed te kunnen reageren?',
      },
      {
        key: 75,
        prompt: 'Een verkeersregelaar steekt één arm recht omhoog. Wat betekent dat?',
        choices: [
          'Alleen verkeer van rechts moet stoppen',
          'Verkeer uit alle richtingen moet stoppen',
          'Je mag doorrijden als het groen is',
        ],
        answer: 1,
        explanation:
          'Eén arm recht omhoog is het algemene stopteken. Iedereen die nadert, stopt. Een aanwijzing gaat boven het verkeerslicht.',
        hint: 'Dit is het algemene stopteken.',
      },
      {
        key: 76,
        prompt:
          'Een verkeersregelaar staat met beide armen zijwaarts gestrekt. Jij nadert van voren. Wat doe je?',
        choices: ['Ik stop', 'Ik rijd door', 'Ik rijd om de regelaar heen'],
        answer: 0,
        explanation:
          'Met beide armen zijwaarts stopt het verkeer van voren en van achteren. Jij komt van voren, dus je stopt.',
        hint: 'Wie kijkt tegen de borst of de rug van de regelaar aan?',
      },
      {
        key: 77,
        prompt:
          'Een begrafenisstoet rijdt voor je het kruispunt over. Er valt een gat tussen twee auto’s van de stoet. Wat doe je?',
        choices: [
          'Ik rijd door het gat',
          'Ik wacht tot de hele stoet voorbij is',
          'Ik toeter zodat de stoet doorrijdt',
        ],
        answer: 1,
        explanation:
          'Een begrafenisstoet en een militaire colonne mag je niet onderbreken. Wacht tot de laatste auto voorbij is.',
        hint: 'Mag je een stoet onderbreken?',
      },
      {
        key: 78,
        prompt:
          'Binnen de bebouwde kom staat een lijnbus bij een halte. De bus geeft richting aan om weg te rijden. Jij nadert van achteren. Wat doe je?',
        choices: [
          'Ik geef de bus de gelegenheid om weg te rijden',
          'Ik haal de bus nog snel in',
          'Ik toeter dat ik eraan kom',
        ],
        answer: 0,
        explanation:
          'Binnen de bebouwde kom geef je een lijnbus die bij een halte richting aangeeft de gelegenheid om weg te rijden. Rem rustig af.',
        hint: 'Welke regel geldt voor bussen binnen de bebouwde kom?',
      },
      {
        key: 79,
        prompt:
          'Voor je rijdt langzaam een tractor met een oranje zwaailicht. Wat betekent dat voor jou?',
        choices: [
          'Ik moet de tractor overal voor laten gaan',
          'Het is geen voorrangsvoertuig; ik haal in als dat veilig en toegestaan is',
          'Ik moet achter de tractor blijven tot hij afslaat',
        ],
        answer: 1,
        explanation:
          'Een oranje zwaailicht waarschuwt voor een langzaam of bijzonder voertuig. Het geeft geen voorrang. Haal alleen in als het veilig en toegestaan is.',
        hint: 'Welke kleur zwaailicht hoort bij voorrangsvoertuigen?',
      },
    ],
  },
  {
    id: 13,
    slug: 'bijzondere-manoeuvres',
    title: 'Bijzondere manoeuvres',
    short: 'Manoeuvres',
    intro:
      'Wegrijden, keren of achteruitrijden: bij zulke manoeuvres laat je al het andere verkeer voorgaan.',
    sections: [
      {
        heading: 'Wat is een bijzondere manoeuvre?',
        text: 'Wegrijden vanaf de kant, keren, achteruitrijden, van rijstrook wisselen en een in- of uitrit in- of afrijden zijn bijzondere manoeuvres. Ook een erf verlaten hoort erbij. Je laat dan al het overige verkeer voorgaan, ook voetgangers.',
      },
      {
        heading: 'Wegrijden',
        text: 'Kijk in je spiegels en over je schouder naar je dode hoek. Geef richting aan, maar wacht tot de weg echt vrij is. Je richtingaanwijzer en een lichtsignaal van een ander geven je geen voorrang.',
      },
      {
        heading: 'Keren en achteruitrijden',
        text: 'Keer alleen waar het mag en waar je goed zicht hebt. Rijd langzaam achteruit en kijk zelf achterom, niet alleen in je spiegels of op de camera. Op een autosnelweg en een autoweg zijn keren en achteruitrijden verboden.',
      },
    ],
    remember: [
      'Bij een bijzondere manoeuvre gaat al het andere verkeer voor.',
      'Richting aangeven geeft je geen voorrang.',
      'Achteruitrijden: langzaam en zelf achteromkijken.',
      'Een erf of uitrit verlaten: iedereen voor laten gaan.',
    ],
    recall: {
      prompt: 'Noem drie bijzondere manoeuvres en wat ze gemeen hebben.',
      explanation:
        'Wegrijden, keren en achteruitrijden. Bij alle drie laat ik het overige verkeer voorgaan.',
    },
    questions: [
      {
        key: 104,
        prompt: 'Je staat geparkeerd en wilt wegrijden. Achter je nadert een fietser. Wat doe je?',
        choices: [
          'Ik rijd weg, want ik heb richting aangegeven',
          'Ik laat de fietser eerst passeren',
          'Ik toeter en rijd weg',
        ],
        answer: 1,
        explanation:
          'Wegrijden is een bijzondere manoeuvre. Je laat al het verkeer voorgaan, ook de fietser achter je.',
        hint: 'Wie gaat voor als je wegrijdt?',
      },
      {
        key: 105,
        prompt: 'Je wilt keren in een smalle straat. In de verte nadert een auto. Wat doe je?',
        choices: [
          'Ik keer snel voordat de auto er is',
          'Ik wacht tot ik kan keren zonder iemand te hinderen',
          'Ik keer met mijn alarmlichten aan',
        ],
        answer: 1,
        explanation:
          'Keren is een bijzondere manoeuvre. Je mag niemand hinderen, dus wacht tot de weg echt vrij is.',
        hint: 'Wat voor soort manoeuvre is keren?',
      },
      {
        key: 106,
        prompt:
          'Je rijdt achteruit een parkeervak uit. Je auto heeft een achteruitrijcamera. Wat doe je?',
        choices: [
          'Ik vertrouw volledig op de camera',
          'Ik kijk ook zelf achterom en rondom',
          'Ik rijd snel achteruit om niemand op te houden',
        ],
        answer: 1,
        explanation:
          'Een camera laat maar een deel van de omgeving zien. Kijk ook zelf achterom en rondom en rijd langzaam.',
        hint: 'Ziet een camera alles om je auto heen?',
      },
      {
        key: 107,
        prompt: 'Je hebt op de autosnelweg je afrit gemist. Wat doe je?',
        choices: [
          'Ik rijd door naar de volgende afrit',
          'Ik rijd over de vluchtstrook achteruit',
          'Ik keer bij de eerste opening in de middenberm',
        ],
        answer: 0,
        explanation:
          'Keren en achteruitrijden zijn op de autosnelweg verboden en levensgevaarlijk. Rijd door naar de volgende afrit.',
        hint: 'Wat is op de autosnelweg altijd verboden?',
      },
      {
        key: 108,
        prompt:
          'Je rijdt een woonerf uit, een gewone straat op. Van links komt een auto. Wie gaat voor?',
        choices: ['Ik, want ik kom van rechts', 'De auto van links', 'Wie het eerst rijdt'],
        answer: 1,
        explanation:
          'Een erf verlaten is een bijzondere manoeuvre. Daarom laat je ook een auto van links voorgaan.',
        hint: 'Welke manoeuvre maak je als je een erf verlaat?',
      },
      {
        key: 109,
        prompt:
          'Je wilt wegrijden vanaf de kant. Een auto die eraan komt, knippert met zijn koplampen. Wat betekent dat voor jou?',
        choices: [
          'Ik krijg voorrang, dus ik rijd meteen weg',
          'Er verandert niets; ik kijk zelf of het veilig is',
          'Ik moet nu blijven staan',
        ],
        answer: 1,
        explanation:
          'Een lichtsignaal van een ander verandert de voorrang niet. Je rijdt pas weg als je zelf ziet dat het veilig is.',
        hint: 'Kan een lichtsignaal een verkeersregel veranderen?',
      },
      {
        key: 110,
        prompt: 'Je wilt op een drukke weg naar de rijstrook links van je. Wie gaat voor?',
        choices: [
          'Ik, als ik richting aangeef',
          'Het verkeer op de linker rijstrook',
          'Wie het hardst rijdt',
        ],
        answer: 1,
        explanation:
          'Van rijstrook wisselen is een bijzondere manoeuvre. Het verkeer op de strook waar je naartoe wilt, gaat voor.',
        hint: 'Is van rijstrook wisselen een bijzondere manoeuvre?',
      },
      {
        key: 111,
        prompt: 'Je auto staat in een rij geparkeerde auto’s. Hoe rijd je veilig weg?',
        choices: [
          'Spiegels, over mijn schouder kijken, richting aangeven, nog een keer kijken en dan rijden',
          'Richting aangeven en meteen wegrijden',
          'Alleen in de binnenspiegel kijken',
        ],
        answer: 0,
        explanation:
          'In de spiegels zie je je dode hoek niet. Kijk daarom ook over je schouder, geef richting aan en controleer nog een keer.',
        hint: 'Welke stappen helpen je om niemand over het hoofd te zien?',
      },
    ],
  },
]
