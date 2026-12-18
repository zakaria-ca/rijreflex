// Kwetsbare verkeersdeelnemers, gevaar herkennen (kijktraining) en weer. Sleutels 136-151 en 160-167.
export default [
  {
    id: 17,
    slug: 'kwetsbare-verkeersdeelnemers',
    title: 'Voetgangers, fietsers en kinderen',
    short: 'Kwetsbaar',
    intro:
      'Voetgangers, fietsers en kinderen hebben geen kreukelzone. Daarom heb jij extra verantwoordelijkheid.',
    sections: [
      {
        heading: 'Voetgangers en zebrapaden',
        text: 'Laat voetgangers op een zebrapad voorgaan, en ook voetgangers die duidelijk willen oversteken. Iemand met een witte stok is blind of slechtziend: laat diegene altijd voorgaan.',
      },
      {
        heading: 'Fietsers',
        text: 'Een fietser kan ineens uitwijken voor een kuil, een plas of een open portier. Houd bij het inhalen ruim afstand opzij. Een fietser die over de schouder kijkt, wil misschien afslaan of uitwijken.',
      },
      {
        heading: 'Kinderen en ouderen',
        text: 'Kinderen zijn klein, onvoorspelbaar en schatten snelheid slecht in. Ouderen hebben soms meer tijd nodig om over te steken. Rijd langzamer waar zij zijn en wacht rustig tot ze veilig aan de overkant zijn.',
      },
      {
        heading: 'Je portier openen',
        text: 'Kijk voordat je je portier opent of er een fietser aankomt. Open het portier met de hand die het verst van de deur zit. Dan draai je je bovenlijf en kijk je vanzelf achterom.',
      },
    ],
    remember: [
      'Voetgangers op of bij een zebrapad: voor laten gaan.',
      'Iemand met een witte stok gaat altijd voor.',
      'Houd ruim afstand opzij als je een fietser inhaalt.',
      'Kijk achterom voordat je je portier opent.',
    ],
    recall: {
      prompt: 'Hoe open je je portier zonder een fietser te raken?',
      explanation:
        'Ik kijk in de spiegel en open de deur met de hand die het verst van de deur zit. Dan kijk ik vanzelf achterom.',
    },
    questions: [
      {
        key: 136,
        prompt: 'Een voetganger met een witte stok wil oversteken. Er is geen zebrapad. Wat doe je?',
        choices: [
          'Ik laat de voetganger voorgaan',
          'Ik rijd door, want er is geen zebrapad',
          'Ik toeter zodat de voetganger weet dat ik eraan kom',
        ],
        answer: 0,
        explanation:
          'Iemand met een witte stok is blind of slechtziend. Je laat diegene altijd voorgaan, ook zonder zebrapad.',
        hint: 'Wat betekent een witte stok?',
      },
      {
        key: 137,
        prompt:
          'Je wilt een fietser inhalen op een smalle weg. Er komt een tegenligger aan. Wat doe je?',
        choices: [
          'Ik wacht achter de fietser tot ik met ruimte kan inhalen',
          'Ik haal in en ga dicht langs de fietser',
          'Ik toeter zodat de fietser naar de kant gaat',
        ],
        answer: 0,
        explanation:
          'Een fietser kan slingeren of uitwijken. Haal alleen in als je ruim afstand kunt houden. Anders wacht je.',
        hint: 'Hoeveel ruimte heeft een fietser nodig?',
      },
      {
        key: 138,
        prompt: 'Een fietser voor je kijkt over de linkerschouder. Wat kan er gebeuren?',
        choices: [
          'De fietser wil misschien naar links',
          'De fietser gaat stoppen',
          'Er gebeurt niets bijzonders',
        ],
        answer: 0,
        explanation:
          'Een fietser die achterom kijkt, wil vaak afslaan of uitwijken. Houd afstand en wees klaar om te remmen.',
        hint: 'Waarom kijkt iemand achterom?',
      },
      {
        key: 139,
        prompt:
          'Je staat geparkeerd en wilt uitstappen aan de bestuurderskant. Hoe open je het portier het veiligst?',
        choices: [
          'Met mijn rechterhand, zodat ik vanzelf achteromkijk',
          'Snel en in één keer helemaal open',
          'Met mijn linkerhand, zonder om te kijken',
        ],
        answer: 0,
        explanation:
          'Met je verste hand draai je je bovenlijf en zie je fietsers die eraan komen. Open het portier daarna rustig.',
        hint: 'Welke hand laat je vanzelf omdraaien?',
      },
      {
        key: 140,
        prompt:
          'Een groep kinderen loopt op de stoep naast de weg. Eén kind loopt vlak langs de rand. Wat doe je?',
        choices: [
          'Ik ga langzamer rijden en houd extra afstand',
          'Ik toeter om ze te waarschuwen',
          'Ik rijd gewoon door, ze lopen op de stoep',
        ],
        answer: 0,
        explanation:
          'Kinderen kunnen plotseling de weg op stappen. Rijd langzamer en houd ruim afstand, zodat je kunt stoppen.',
        hint: 'Hoe voorspelbaar zijn kinderen?',
      },
      {
        key: 141,
        prompt: 'Een oudere voetganger steekt langzaam over op een zebrapad. Wat doe je?',
        choices: [
          'Ik wacht rustig tot de voetganger aan de overkant is',
          'Ik rijd achter de voetganger langs zodra er ruimte is',
          'Ik toeter om haast te maken',
        ],
        answer: 0,
        explanation:
          'Geef ouderen de tijd. Rijd pas als de voetganger veilig aan de overkant is en je niemand meer hindert.',
        hint: 'Wanneer is een zebrapad weer vrij?',
      },
      {
        key: 142,
        prompt: 'Voor je staat een bus bij een halte. Wat verwacht je?',
        choices: [
          'Dat er mensen voor of achter de bus de straat op lopen',
          'Dat de bus blijft staan tot ik voorbij ben',
          'Niets, bij een bushalte gebeurt nooit iets',
        ],
        answer: 0,
        explanation:
          'Mensen die uit de bus komen, steken vaak vlak voor of achter de bus over. Rijd langzaam en wees klaar om te stoppen.',
        hint: 'Waar lopen mensen heen die net uit de bus komen?',
      },
      {
        key: 143,
        prompt:
          'Je hebt groen en slaat rechtsaf. Op de oversteekplaats in de straat die je in rijdt, lopen voetgangers die ook groen hebben. Wat doe je?',
        choices: [
          'Ik laat de voetgangers eerst oversteken',
          'Ik rijd door, want ik heb groen',
          'Ik rijd er langzaam tussendoor',
        ],
        answer: 0,
        explanation:
          'Jij slaat af en de voetgangers gaan rechtdoor. Ook als jullie allebei groen hebben, laat je ze eerst oversteken.',
        hint: 'Wie gaat rechtdoor en wie slaat af?',
      },
    ],
  },
  {
    id: 18,
    slug: 'gevaar-herkennen',
    title: 'Gevaar herkennen',
    short: 'Gevaar zien',
    intro: 'Ervaren bestuurders zien gevaar al aankomen voordat het gebeurt. Dat kun je trainen.',
    sections: [
      {
        heading: 'Kijk ver vooruit',
        text: 'Kijk niet alleen naar de auto vlak voor je, maar ook verder de weg op, langs de kanten en in je spiegels. Hoe eerder je iets ziet, hoe meer tijd je hebt om te reageren.',
      },
      {
        heading: 'Zoek de aanwijzingen',
        text: 'Een bal, een bus bij een halte, iemand in een geparkeerde auto of een fietser die achterom kijkt: zulke aanwijzingen voorspellen wat er gaat gebeuren. Vraag je steeds af: wat kan er nu gebeuren?',
      },
      {
        heading: 'Reageer op tijd',
        text: 'Zie je een mogelijk gevaar? Neem gas terug, zet je voet boven de rem en houd ruimte. Zo kun je rustig remmen als het nodig is, in plaats van op het laatste moment.',
      },
      {
        heading: 'Zo werkt de kijktraining',
        text: 'Bij de vragen van deze les zie je een bewegende verkeerssituatie. Op het spannendste moment bevriest het beeld. Jij voorspelt wat er gebeurt of wat je doet. Daarna zie je hoe het afloopt en waar je naar had moeten kijken. Het theorie-examen van het CBR werkt ook met zulke animaties.',
      },
    ],
    remember: [
      'Kijk ver vooruit, opzij en in je spiegels.',
      'Een aanwijzing, zoals een bal of een bus bij een halte, voorspelt gevaar.',
      'Twijfel je? Gas los en voet boven de rem.',
      'Vraag je steeds af: wat kan er nu gebeuren?',
    ],
    recall: {
      prompt: 'Noem drie aanwijzingen die laten zien dat er gevaar kan komen.',
      explanation:
        'Een bal die de straat op rolt, een bus die bij een halte staat en een fietser die over de schouder kijkt.',
    },
    questions: [
      {
        key: 144,
        kijk: 'bal',
        prompt: 'Je rijdt door een straat met geparkeerde auto’s. Wat gaat er waarschijnlijk gebeuren?',
        choices: [
          'Er rent een kind achter de bal aan',
          'De bal rolt vanzelf terug',
          'De geparkeerde auto rijdt weg',
        ],
        answer: 0,
        explanation:
          'Een bal komt zelden alleen. Rem af en houd rekening met een kind dat tussen de auto’s vandaan komt.',
        hint: 'Wie hoort er vaak bij een rollende bal?',
      },
      {
        key: 145,
        kijk: 'portier',
        prompt: 'In de geparkeerde auto rechts voor je zit iemand achter het stuur. Waar let je op?',
        choices: [
          'Een portier dat ineens opengaat',
          'Een trein die nadert',
          'Het verkeerslicht verderop',
        ],
        answer: 0,
        explanation:
          'Iemand in een geparkeerde auto kan zomaar het portier openen of wegrijden. Houd ruimte opzij en rijd langzamer.',
        hint: 'Wat kan iemand in een geparkeerde auto doen?',
      },
      {
        key: 146,
        kijk: 'bus',
        prompt: 'Voor je staat een bus bij een halte. Wat doe je?',
        choices: [
          'Snel langs de bus rijden voordat hij wegrijdt',
          'Langzaam rijden; er kan iemand voor de bus oversteken',
          'Toeteren zodat iedereen je hoort',
        ],
        answer: 1,
        explanation:
          'Mensen die uit de bus komen, lopen vaak vlak voor de bus de straat op. Je ziet ze pas op het laatste moment.',
        hint: 'Wat zie je niet doordat de bus in de weg staat?',
      },
      {
        key: 147,
        kijk: 'fietser',
        prompt: 'De fietser voor je kijkt over de linkerschouder. Wat gaat de fietser doen?',
        choices: ['Naar links oversteken', 'Stoppen aan de rechterkant', 'Harder gaan fietsen'],
        answer: 0,
        explanation:
          'Achteromkijken is een aanwijzing dat de fietser naar links wil. Blijf erachter en geef de fietser de ruimte.',
        hint: 'Waarom zou iemand over de linkerschouder kijken?',
      },
      {
        key: 148,
        kijk: 'rechts',
        prompt: 'Je nadert een gelijkwaardig kruispunt. Rechts staat een hoge heg. Wat doe je?',
        choices: [
          'Snelheid minderen, er kan verkeer van rechts komen',
          'Doorrijden, ik zie niemand',
          'Toeteren en doorrijden',
        ],
        answer: 0,
        explanation:
          'Achter de heg kan verkeer van rechts aankomen. Dat heeft voorrang. Rijd langzaam genoeg om te kunnen stoppen.',
        hint: 'Wie heeft voorrang op een gelijkwaardig kruispunt?',
      },
      {
        key: 149,
        kijk: 'invoegen',
        prompt:
          'Je rijdt op de rechterstrook van de snelweg. Op de invoegstrook wil iemand invoegen. Wat doe je?',
        choices: [
          'Naar links als dat veilig kan, of snelheid aanpassen',
          'Gas geven zodat de ander achter me moet',
          'Hard remmen op de rijbaan',
        ],
        answer: 0,
        explanation:
          'Door op tijd naar links te gaan of je snelheid aan te passen, kan de ander rustig invoegen. Hard remmen is gevaarlijk voor het verkeer achter je.',
        hint: 'Hoe maak je ruimte zonder nieuw gevaar?',
      },
      {
        key: 150,
        kijk: 'zebra',
        prompt: 'Een voetganger loopt snel naar het zebrapad. Wat doe je?',
        choices: [
          'Afremmen en de voetganger laten oversteken',
          'Doorrijden, de voetganger staat nog niet op het zebrapad',
          'Toeteren',
        ],
        answer: 0,
        explanation:
          'Een voetganger die duidelijk wil oversteken, laat je voorgaan. Rem op tijd af zodat je rustig kunt stoppen.',
        hint: 'Moet de voetganger al op het zebrapad staan?',
      },
      {
        key: 151,
        kijk: 'remlichten',
        prompt: 'Bij de auto’s voor je gaan de remlichten branden. Wat doe je?',
        choices: [
          'Gas los, remmen en afstand houden',
          'Snel naar links om ze in te halen',
          'Doorrijden en kijken wat er gebeurt',
        ],
        answer: 0,
        explanation:
          'Remlichten verderop zijn een vroeg signaal. Laat meteen het gas los en rem, zodat je niet hard hoeft te remmen.',
        hint: 'Wat betekenen remlichten verderop voor jou?',
      },
    ],
  },
  {
    id: 20,
    slug: 'weer-en-wegdek',
    title: 'Weer en wegdek',
    short: 'Weer en wegdek',
    intro: 'Regen, gladheid, mist en wind veranderen hoe je auto rijdt. Pas je snelheid en afstand aan.',
    sections: [
      {
        heading: 'Regen en aquaplaning',
        text: 'Op een nat wegdek is je remweg langer. Neem meer afstand. Na een lange droge periode maakt de eerste regen de weg extra glad. Gaat je auto drijven op een laag water? Dat heet aquaplaning: laat het gas los, rem niet en houd het stuur recht tot je weer grip hebt.',
      },
      {
        heading: 'Gladheid',
        text: 'Bij vorst kan het glad zijn, vooral op bruggen, viaducten en in de schaduw. Rijd rustig, rem op tijd en voorzichtig en stuur zonder schokken. Je remweg kan vele malen langer zijn.',
      },
      {
        heading: 'Mist',
        text: 'Bij mist rijd je langzamer en met dimlicht. Mistlampen voor mag je gebruiken als het zicht ernstig beperkt is. Het mistachterlicht alleen bij mist of sneeuwval met minder dan 50 meter zicht.',
      },
      {
        heading: 'Wind en banden',
        text: 'Harde zijwind kan je auto opzij duwen, vooral op bruggen, op open stukken en net na een vrachtauto. Houd het stuur stevig vast. Banden moeten minstens 1,6 millimeter profiel hebben. In de winter is meer profiel veiliger.',
      },
    ],
    remember: [
      'Nat wegdek: langere remweg en meer afstand.',
      'Aquaplaning: gas los, niet remmen en het stuur recht houden.',
      'Bij vorst worden bruggen en viaducten het eerst glad.',
      'Zijwind: houd het stuur stevig vast, vooral bij bruggen en vrachtauto’s.',
    ],
    recall: {
      prompt: 'Wat doe je als je auto ineens gaat drijven op een plas water?',
      explanation:
        'Ik laat het gas los, rem niet en houd het stuur recht tot de banden weer grip hebben.',
    },
    questions: [
      {
        key: 160,
        prompt: 'Je rijdt door een diepe plas en voelt dat het stuur ineens licht wordt. Wat doe je?',
        choices: [
          'Hard remmen',
          'Gas los, niet remmen en het stuur recht houden',
          'Snel naar links sturen',
        ],
        answer: 1,
        explanation:
          'Dat is aquaplaning. Als je remt of stuurt, kun je slippen. Laat het gas los en houd het stuur recht tot je weer grip hebt.',
        hint: 'Je banden hebben even geen contact met de weg.',
      },
      {
        key: 161,
        prompt: 'Het heeft gevroren. Waar is de kans op gladheid het grootst?',
        choices: ['Op bruggen en viaducten', 'In een tunnel', 'Op een weg tussen huizen'],
        answer: 0,
        explanation:
          'Bruggen en viaducten koelen van boven én van onderen af. Daar wordt het het eerst glad.',
        hint: 'Welke stukken weg koelen van alle kanten af?',
      },
      {
        key: 162,
        prompt: 'Na weken droog weer begint het te regenen. Waarom is de weg nu extra glad?',
        choices: [
          'Vuil en olie op de weg vormen met het water een gladde laag',
          'Regenwater is gladder dan sneeuw',
          'De banden worden kouder door de regen',
        ],
        answer: 0,
        explanation:
          'Na een droge periode liggen er stof, rubber en olie op de weg. Met de eerste regen wordt dat een gladde laag.',
        hint: 'Wat ligt er op de weg na een droge periode?',
      },
      {
        key: 163,
        prompt: 'Door mist kun je nog 80 meter ver kijken. Welke verlichting gebruik je?',
        choices: [
          'Dimlicht en eventueel mistlampen voor, maar geen mistachterlicht',
          'Groot licht en het mistachterlicht',
          'Alleen dagrijlicht',
        ],
        answer: 0,
        explanation:
          'Het mistachterlicht mag pas bij minder dan 50 meter zicht. Bij 80 meter gebruik je dimlicht en eventueel mistlampen voor.',
        hint: 'Wat is de grens voor het mistachterlicht?',
      },
      {
        key: 164,
        prompt: 'Je haalt op een brug met harde zijwind een vrachtauto in. Waar let je op?',
        choices: [
          'Ik houd het stuur stevig vast; na de vrachtauto kan een windvlaag komen',
          'Ik rijd dicht langs de vrachtauto, daar is minder wind',
          'Ik laat het stuur losser, de auto corrigeert zichzelf',
        ],
        answer: 0,
        explanation:
          'Naast een vrachtauto ben je even uit de wind. Daarna kan een windvlaag je opzij duwen. Houd het stuur stevig vast.',
        hint: 'Wat gebeurt er als de vrachtauto je niet meer afschermt?',
      },
      {
        key: 165,
        prompt: 'Het sneeuwt en de weg is glad. Je moet stoppen voor een kruispunt. Hoe rem je?',
        choices: ['Vroeg en voorzichtig', 'Laat en hard', 'Met de handrem'],
        answer: 0,
        explanation:
          'Op een gladde weg is je remweg veel langer. Rem op tijd en rustig, zodat je banden grip houden.',
        hint: 'Hoe voorkom je dat je wielen slippen?',
      },
      {
        key: 166,
        prompt: 'Na een stortbui staan er plassen op de snelweg. Wat doe je?',
        choices: [
          'Ik verminder mijn snelheid om aquaplaning te voorkomen',
          'Ik rijd hard door de plassen, dan gaat het snel',
          'Ik zigzag om de plassen heen',
        ],
        answer: 0,
        explanation:
          'Hoe harder je rijdt, hoe groter de kans op aquaplaning. Rijd langzamer bij plassen.',
        hint: 'Wanneer is de kans op aquaplaning het grootst?',
      },
      {
        key: 167,
        prompt: 'Hoeveel profiel moeten je banden volgens de wet minstens hebben?',
        choices: ['0,5 millimeter', '1,6 millimeter', '8 millimeter'],
        answer: 1,
        explanation:
          'Het wettelijke minimum is 1,6 millimeter. Met meer profiel heb je meer grip, zeker in de winter en bij regen.',
        hint: 'Het is iets meer dan anderhalve millimeter.',
      },
    ],
  },
]
