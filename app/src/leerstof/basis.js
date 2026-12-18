// De eerste acht lessen. De vraagsleutels 0-31 komen uit de eerste versie en veranderen nooit,
// want opgeslagen herhalingen verwijzen ernaar. Nieuwe vragen krijgen een nieuwe, unieke sleutel.
export default [
  {
    id: 0,
    slug: 'voorrang',
    title: 'Voorrang op kruispunten',
    short: 'Voorrang',
    intro: 'Een fietser komt van rechts uit een smalle straat. Hoe bepaal je wie er eerst mag?',
    sections: [
      {
        heading: 'Kijk eerst naar de weg',
        text: 'Neem gas terug en kijk of je de kruising vrij kunt maken. Let op aanwijzingen, verkeerslichten, borden en haaientanden. Zie je haaientanden op jouw weghelft? Geef dan voorrang aan bestuurders op de kruisende weg, van beide kanten.',
      },
      {
        heading: 'Wie komt er van rechts?',
        text: 'Op een gelijkwaardig kruispunt geef je als automobilist voorrang aan bestuurders van rechts. Ook iemand die fietst is een bestuurder. De breedte van de straat en de grootte van het voertuig spelen geen rol.',
      },
      {
        heading: 'Let op twee uitzonderingen',
        text: 'Zonder andere voorrangsregeling gaat een tram ook van links voor. En kom je van een onverharde weg, zoals een zandweg? Dan geef je bestuurders op de verharde weg van beide kanten voorrang.',
      },
      {
        heading: 'Voorrang krijgen, niet nemen',
        text: 'Een gele ruit betekent dat je op een voorrangsweg rijdt. Verkeer uit de zijwegen geeft jou dan voorrang, ook van rechts. Een driehoekig bord met een kruis waarvan de staande balk dik is, kondigt een voorrangskruispunt aan. Heb je voorrang? Kijk toch of de ander echt wacht.',
      },
    ],
    remember: [
      'Zonder borden, haaientanden of lichten gaat verkeer van rechts voor, ook een fietser.',
      'Haaientanden op jouw weghelft: voorrang geven aan verkeer van links én rechts.',
      'Een tram gaat ook van links voor. Vanaf een onverharde weg geef je voorrang.',
      'Heb je voorrang? Kijk toch of de ander echt wacht.',
    ],
    recall: {
      prompt:
        'Wanneer laat je op een kruispunt zonder voorrangstekens of lichten een bestuurder van links voorgaan? Noem twee situaties.',
      explanation:
        'Ik laat een tram van links voor. Ook als ik zelf van een onverharde weg kom, geef ik bestuurders van links op de verharde weg voorrang.',
    },
    questions: [
      {
        key: 0,
        prompt:
          'Je rijdt rechtdoor op een gelijkwaardig kruispunt. Van rechts komt een fietser uit een smallere straat. Wie gaat eerst?',
        scene: 0,
        choices: ['Jij, want je rijdt rechtdoor', 'De fietser', 'Jij, want jouw straat is breder'],
        answer: 1,
        explanation:
          'Ook een fietser is een bestuurder. Op dit gelijkwaardige kruispunt geef je de fietser van rechts voorrang, ongeacht de breedte van de straat.',
        hint: 'Wie is hier bestuurder? Vergelijk daarna van welke kant jullie komen.',
      },
      {
        key: 1,
        prompt:
          'Je nadert haaientanden. Op de kruisende weg komt alleen van links een auto aan. Er zijn geen verkeerslichten. Wat doe je?',
        scene: 1,
        choices: [
          'Ik geef de auto voorrang',
          'Ik rijd eerst omdat ik van rechts kom',
          'Ik stop en rijd dan vóór de auto langs',
        ],
        answer: 0,
        explanation:
          'Haaientanden gelden voor bestuurders op de kruisende weg uit beide richtingen. De auto van links moet ongehinderd verder kunnen.',
        hint: 'Kijk naar de markering op jouw weghelft. Maakt het dan uit van welke kant de auto komt?',
      },
      {
        key: 2,
        prompt:
          'Je komt van een onverharde zandweg. Van links nadert een motor op de asfaltweg die je wilt oversteken. Er zijn geen borden of lichten. Wie gaat eerst?',
        choices: [
          'Jij, omdat je van rechts komt',
          'Degene die het eerst bij de kruising is',
          'De motorrijder',
        ],
        answer: 2,
        explanation:
          'Vanuit een onverharde weg geef je voorrang aan bestuurders op de verharde weg. De motor komt weliswaar van links, maar rijdt op asfalt.',
        hint: 'Vergelijk eerst het wegdek van de twee wegen.',
      },
      {
        key: 3,
        prompt: 'Op een gelijkwaardig kruispunt kruist een tram van links jouw route. Wie gaat voor?',
        choices: ['Jij, omdat je van rechts komt', 'De tram', 'De tram, maar alleen als hij belt'],
        answer: 1,
        explanation:
          'Op een gelijkwaardig kruispunt heeft een tram ook van links voorrang. Daarvoor hoeft de bestuurder geen belsignaal te geven.',
        hint: 'Denk aan de uitzondering voor verkeer op rails.',
      },
      {
        key: 32,
        prompt:
          'Je rijdt op een voorrangsweg met een gele ruit langs de kant. Bij het volgende kruispunt komt van rechts een auto uit een zijstraat. Wie gaat eerst?',
        choices: [
          'Jij, want je rijdt op de voorrangsweg',
          'De auto van rechts, want rechts gaat voor',
          'De auto van rechts, als die al stilstaat',
        ],
        answer: 0,
        explanation:
          'Op een voorrangsweg geeft verkeer uit de zijwegen jou voorrang, ook van rechts. Let wel op of de ander echt wacht.',
        hint: 'Kijk naar het bord langs jouw weg. Gaat dat boven de regel van rechts?',
      },
      {
        key: 33,
        prompt:
          'Op een gelijkwaardig kruispunt komt van rechts een auto en van links een fietser. Jullie gaan alle drie rechtdoor. Wie mag als eerste?',
        choices: ['De fietser van links', 'Jij', 'De auto van rechts'],
        answer: 2,
        explanation:
          'De auto van rechts heeft niemand rechts van zich. Die gaat eerst, daarna jij en dan de fietser, die jou van rechts ziet komen.',
        hint: 'Kijk voor iedereen apart wie er van rechts komt.',
      },
      {
        key: 34,
        prompt:
          'Je rijdt op een voorrangsweg. Een fietser uit een zijweg van links lijkt niet te gaan stoppen. Wat doe je?',
        choices: [
          'Ik rijd door, want ik heb voorrang',
          'Ik rem af en laat de fietser gaan',
          'Ik toeter en rijd door',
        ],
        answer: 1,
        explanation:
          'Voorrang moet je krijgen, niet nemen. Neemt iemand je voorrang, dan voorkom je een botsing door af te remmen.',
        hint: 'Wat is belangrijker: gelijk hebben of een botsing voorkomen?',
      },
      {
        key: 35,
        prompt: 'Wat betekent dit bord?',
        sign: 'priorityCross',
        choices: [
          'Ik heb voorrang op het eerstvolgende kruispunt',
          'Ik geef voorrang aan verkeer van rechts',
          'Er komt een gelijkwaardig kruispunt',
        ],
        answer: 0,
        explanation:
          'Dit is het bord voorrangskruispunt. Op het eerstvolgende kruispunt heb jij voorrang. Blijf kijken of anderen echt wachten.',
        hint: 'Let op de dikke staande balk in het kruis.',
      },
    ],
  },
  {
    id: 1,
    slug: 'afslaan',
    title: 'Afslaan en oversteken',
    short: 'Afslaan',
    intro: 'Je wilt rechtsaf. De weg voor je is vrij, maar wie kan er nog naast en achter je rijden?',
    sections: [
      {
        heading: 'Kijk langs je auto',
        text: 'Kijk in je spiegels, geef op tijd richting aan en controleer je dode hoek. Sla je af? Laat verkeer dat op dezelfde weg rechtdoor gaat voorgaan. Denk ook aan de voetganger naast je en de fietser vlak achter je.',
      },
      {
        heading: 'Vergelijk de bochten',
        text: 'Jij wilt linksaf en een tegemoetkomende auto wil rechtsaf dezelfde straat in. Jij maakt de lange bocht. Laat de tegenligger met de korte bocht voorgaan. Let op bij trams, want voor trambestuurders gelden andere afslagregels.',
      },
      {
        heading: 'Kijk tot aan de stoep',
        text: 'Bij een zebrapad zonder verkeerslichten laat je voetgangers voorgaan die oversteken of duidelijk op het punt staan over te steken. Houd genoeg afstand om rustig te stoppen. Haal vlak voor of op het zebrapad geen voertuig in.',
      },
      {
        heading: 'Wachten om linksaf te slaan',
        text: 'Komt er een tegenligger rechtdoor terwijl jij linksaf wilt? Dan gaat de tegenligger eerst, want afslaand verkeer laat rechtdoorgaand verkeer voor. Houd je wielen recht vooruit terwijl je wacht. Word je van achteren aangereden, dan schiet je niet de tegenrichting in.',
      },
    ],
    remember: [
      'Afslaand verkeer laat rechtdoorgaand verkeer op dezelfde weg voorgaan, ook fietsers en voetgangers.',
      'Linksaf terwijl de tegenligger rechtsaf dezelfde straat in gaat: de korte bocht gaat voor.',
      'Kijk vlak voor het afslaan over je schouder naar je dode hoek.',
      'Wacht je om linksaf te slaan? Houd je wielen recht vooruit.',
    ],
    recall: {
      prompt: 'Je wilt rechtsaf. Naar wie kijk je rechts naast en vlak achter je, en waarom?',
      explanation:
        'Ik kijk onder meer naar fietsers en voetgangers. Als ze op dezelfde weg rechtdoor gaan, laat ik ze voorgaan.',
    },
    questions: [
      {
        key: 4,
        prompt:
          'Je slaat rechtsaf. Op de stoep naast je loopt iemand rechtdoor over de zijstraat. Er ligt geen zebrapad. Wie gaat eerst?',
        scene: 2,
        choices: ['De voetganger', 'Jij, omdat er geen zebrapad is', 'Jij, omdat je richting aangeeft'],
        answer: 0,
        explanation:
          'De voetganger gaat op dezelfde weg rechtdoor. Als afslaande automobilist laat je diegene ook zonder zebrapad voorgaan.',
        hint: 'Wie verandert van richting en wie vervolgt de weg rechtdoor?',
      },
      {
        key: 5,
        prompt:
          'Je wilt linksaf. Een tegenligger in een auto wil rechtsaf dezelfde straat in. Er zijn geen lichten. Wie gaat eerst?',
        scene: 3,
        choices: [
          'Jij, want je staat al voorgesorteerd',
          'Degene die het eerst richting aangaf',
          'De tegenligger',
        ],
        answer: 2,
        explanation:
          'De tegenligger slaat rechtsaf en maakt de korte bocht. Jij slaat linksaf en laat de tegenligger voorgaan.',
        hint: 'Volg de pijlen. Wie maakt de korte bocht en wie de lange?',
      },
      {
        key: 6,
        prompt:
          'Een wandelaar staat bij een zebrapad zonder verkeerslichten en wil duidelijk oversteken. Moet je diegene nu al voor laten gaan?',
        choices: [
          'Pas zodra er een voet op de rijbaan staat',
          'Ja, ook vlak voor het oversteken',
          'Alleen als de wandelaar een teken geeft',
        ],
        answer: 1,
        explanation:
          'De bedoeling om over te steken is duidelijk. Geef de wandelaar ruimte en wacht ook als diegene nog op de stoep staat.',
        hint: 'Maakt het verschil of iemand al loopt of aanstalten maakt?',
      },
      {
        key: 7,
        prompt:
          'Je wilt rechtsaf. Op de fietsstrook rechts naast je rijdt een fietser rechtdoor. Je hebt al richting aangegeven. Wat doe je?',
        choices: [
          'Ik sla meteen af',
          'Ik laat de fietser voorgaan',
          'Ik stuur naar rechts zodat de fietser wacht',
        ],
        answer: 1,
        explanation:
          'Richting aangeven laat zien wat je van plan bent. De fietser gaat op dezelfde weg rechtdoor en mag eerst.',
        hint: 'Een knipperlicht laat zien wat je wilt doen. Wat doet de fietser?',
      },
      {
        key: 36,
        prompt:
          'Je wilt linksaf. Een tegenligger rijdt rechtdoor. Er zijn geen borden of lichten. Wie gaat eerst?',
        choices: [
          'Jij, want je gaf eerder richting aan',
          'De tegenligger',
          'Wie het eerst bij het kruispunt is',
        ],
        answer: 1,
        explanation:
          'Je verandert van richting en de tegenligger gaat rechtdoor op dezelfde weg. Daarom laat je de tegenligger eerst gaan.',
        hint: 'Wie gaat rechtdoor en wie slaat af?',
      },
      {
        key: 37,
        prompt: 'Je staat stil en wacht om linksaf te slaan. Hoe staan je voorwielen het veiligst?',
        choices: ['Al schuin naar links', 'Recht vooruit', 'Schuin naar rechts'],
        answer: 1,
        explanation:
          'Met rechte wielen word je bij een aanrijding van achteren niet de tegenrichting in geduwd. Draai pas als je echt gaat.',
        hint: 'Waar beland je als iemand achter op je auto botst?',
      },
      {
        key: 38,
        prompt:
          'Je slaat linksaf een zijstraat in. Op het zebrapad in die zijstraat loopt een voetganger. Wat doe je?',
        choices: [
          'Ik rijd achter de voetganger langs',
          'Ik wacht tot de voetganger is overgestoken',
          'Ik toeter zodat de voetganger opschiet',
        ],
        answer: 1,
        explanation:
          'Voetgangers op een zebrapad laat je voorgaan, ook als je net de hoek om komt. Wacht rustig tot de oversteek vrij is.',
        hint: 'Welke regel geldt bij een zebrapad, ook als je afslaat?',
      },
      {
        key: 39,
        prompt:
          'Je hebt richting aangegeven om rechtsaf te slaan. Wanneer kijk je over je rechterschouder?',
        choices: [
          'Nooit, de spiegel is genoeg',
          'Vlak voordat ik afsla',
          'Pas als ik al afgeslagen ben',
        ],
        answer: 1,
        explanation:
          'In je dode hoek kan een fietser rijden die je in de spiegel niet ziet. Kijk daarom vlak voor het afslaan over je schouder.',
        hint: 'Wat zie je níet in je spiegels?',
      },
    ],
  },
  {
    id: 2,
    slug: 'borden-en-lichten',
    title: 'Borden en verkeerslichten',
    short: 'Borden en lichten',
    intro: 'Soms krijg je op één kruising verschillende signalen. Zo bepaal je welk teken je volgt.',
    sections: [
      {
        heading: 'Herken het verschil',
        text: 'Een omgekeerde witte driehoek met rode rand betekent dat je voorrang geeft aan bestuurders op de kruisende weg. Bij het rode achthoekige stopbord moet je bovendien volledig stoppen. Staat er een stopstreep, stop dan daarvoor.',
      },
      {
        heading: 'Reageer op de kleur',
        text: 'Bij rood stop je. Bij geel stop je ook, tenzij je al zo dichtbij bent dat stoppen redelijkerwijs niet meer kan. Bij groen mag je door als je het kruispunt vrij kunt maken. Een verlichte pijl geldt alleen voor die richting.',
      },
      {
        heading: 'Volg de juiste aanwijzing',
        text: 'Een aanwijzing van een bevoegde verkeersregelaar gaat boven het verkeerslicht. Een werkend verkeerslicht gaat op zijn beurt boven de tekens die de voorrang regelen. Kijk dus ook bij een bekend kruispunt wie het verkeer regelt.',
      },
      {
        heading: 'Knipperend geel of lichten uit',
        text: 'Knippert het gele licht, of zijn de verkeerslichten uit? Dan bepalen de borden en haaientanden wie voorrang heeft. Staan die er niet, dan geldt de gewone regel: verkeer van rechts gaat voor.',
      },
    ],
    remember: [
      'Volgorde: aanwijzing van een verkeersregelaar, dan verkeerslicht, dan borden, dan de regels.',
      'Bij een stopbord stop je altijd helemaal, ook als de weg leeg is.',
      'Bij geel stop je, tenzij veilig stoppen niet meer kan.',
      'Knipperend geel of lichten uit: de borden en regels bepalen de voorrang.',
    ],
    recall: {
      prompt: 'Wat is het verschil tussen het driehoekige bord ‘Verleen voorrang’ en een stopbord?',
      explanation:
        'Bij beide geef ik bestuurders op de kruisende weg voorrang. Bij een stopbord moet ik ook volledig stoppen als de weg leeg is.',
    },
    questions: [
      {
        key: 8,
        prompt:
          'Je nadert een rood achthoekig stopbord met een stopstreep. De kruisende weg is leeg en er zijn geen verkeerslichten. Wat moet je doen?',
        choices: [
          'Stapvoets doorrijden',
          'Alleen stoppen als er verkeer komt',
          'Volledig stoppen vóór de streep',
        ],
        answer: 2,
        explanation:
          'Een stopbord verplicht je ook op een lege kruising tot stilstand. Kijk daarna of je veilig verder kunt.',
        hint: 'Wat is het verschil tussen een omgekeerde driehoek en een rood achthoekig bord?',
      },
      {
        key: 9,
        prompt: 'Het verkeerslicht springt op geel. Je kunt ruim op tijd veilig stoppen. Wat doe je?',
        choices: ['Ik stop', 'Ik rijd door tot het rood wordt', 'Ik versnel om nog mee te kunnen'],
        answer: 0,
        explanation:
          'Geel betekent stoppen. Doorrijden mag pas als je al zo dicht bij het licht bent dat stoppen redelijkerwijs niet meer mogelijk is.',
        hint: 'Bedenk in welk geval je bij geel nog mag doorrijden.',
      },
      {
        key: 10,
        prompt:
          'Je hebt groen, maar door een file zou je midden op het kruispunt stil komen te staan. Wat doe je?',
        choices: [
          'Ik rijd op tot halverwege',
          'Ik wacht vóór het kruispunt tot er ruimte is',
          'Ik rijd door en zet mijn alarmlichten aan',
        ],
        answer: 1,
        explanation:
          'Je mag het kruispunt niet blokkeren. Wacht tot je er helemaal overheen kunt en controleer opnieuw of je groen hebt.',
        hint: 'Kijk voorbij het verkeerslicht. Is er na het kruispunt ruimte voor je auto?',
      },
      {
        key: 11,
        prompt:
          'Een bevoegde verkeersregelaar geeft jou een stopteken terwijl je verkeerslicht groen is. Wat doe je?',
        choices: [
          'Ik volg het groene licht',
          'Ik rijd stapvoets verder',
          'Ik stop op aanwijzing van de verkeersregelaar',
        ],
        answer: 2,
        explanation:
          'De aanwijzing van een bevoegde verkeersregelaar gaat boven het licht. Houd het stopteken aan tot de situatie verandert.',
        hint: 'Wat weegt zwaarder, een aanwijzing van een bevoegd persoon of het licht?',
      },
      {
        key: 40,
        prompt:
          'De verkeerslichten op een kruispunt knipperen geel. Er staan geen borden en er liggen geen haaientanden. Van rechts komt een auto. Wie gaat voor?',
        choices: [
          'De auto van rechts',
          'Jij, want de lichten werken niet',
          'Wie het eerst bij de streep is',
        ],
        answer: 0,
        explanation:
          'Knipperend geel betekent dat de lichten de voorrang niet regelen. Zonder borden of haaientanden gaat verkeer van rechts voor.',
        hint: 'Wat geldt er als lichten en borden niets regelen?',
      },
      {
        key: 41,
        prompt: 'Wat betekent dit bord?',
        sign: 'yield',
        choices: [
          'Voorrang verlenen aan bestuurders op de kruisende weg',
          'Je hebt voorrang op het volgende kruispunt',
          'Je moet altijd helemaal stoppen',
        ],
        answer: 0,
        explanation:
          'De omgekeerde driehoek betekent voorrang verlenen aan bestuurders op de kruisende weg, van links en van rechts. Stoppen hoeft alleen als dat nodig is.',
        hint: 'Vergelijk dit bord met het rode achthoekige stopbord.',
      },
      {
        key: 42,
        prompt:
          'Je staat voor een rood licht. Een bevoegde verkeersregelaar gebaart dat je door moet rijden. Wat doe je?',
        choices: [
          'Ik wacht op groen',
          'Ik rijd door op aanwijzing van de verkeersregelaar',
          'Ik rijd pas als ook het licht op groen springt',
        ],
        answer: 1,
        explanation:
          'Een aanwijzing van een bevoegde verkeersregelaar gaat boven het verkeerslicht. Je volgt de aanwijzing op.',
        hint: 'Wat gaat er boven een verkeerslicht?',
      },
      {
        key: 43,
        prompt:
          'Het licht springt op geel terwijl je zo dicht bij de stopstreep bent dat je niet meer veilig kunt stoppen. Wat doe je?',
        choices: ['Ik rem zo hard mogelijk', 'Ik rijd door', 'Ik stop midden op het kruispunt'],
        answer: 1,
        explanation:
          'Bij geel stop je, behalve als je zo dichtbij bent dat stoppen redelijkerwijs niet meer kan. Dan rijd je door.',
        hint: 'Wanneer mag je bij geel nog doorrijden?',
      },
    ],
  },
  {
    id: 3,
    slug: 'snelheid',
    title: 'Snelheid en afstand',
    short: 'Snelheid',
    intro: 'Wat mag je hier rijden en hoeveel ruimte heb je nodig om op tijd stil te staan?',
    sections: [
      {
        heading: 'Herken het wegtype',
        text: 'Met een gewone personenauto zonder aanhanger is de basislimiet binnen de bebouwde kom 50 km/u en op een erf 15 km/u. Buiten de kom is dat 80 km/u op een gewone weg, 100 op een autoweg en 130 op een autosnelweg. Let steeds op afwijkende borden.',
      },
      {
        heading: 'Lees de tijden erbij',
        text: 'Op veel snelwegen geldt overdag een lagere limiet. Staat onder het bord met 100 de tijd 6–19 h? Dan geldt die 100 van 6 uur ’s ochtends tot 7 uur ’s avonds. Bij verschillende limieten op vaste borden en matrixborden geldt de laagste.',
      },
      {
        heading: 'Houd ruimte om te stoppen',
        text: 'Je stopafstand bestaat uit de afstand die je tijdens je reactie aflegt en de afstand die je daarna remt. Je moet kunnen stoppen binnen het vrije stuk weg dat je ziet. Neem bij regen meer afstand en vertraag vóór een onoverzichtelijke bocht.',
      },
      {
        heading: 'Twee seconden afstand',
        text: 'Houd op een droge weg minstens twee seconden afstand tot je voorligger. Tel vanaf het moment dat die een vast punt passeert, zoals een paal. Bij regen, gladheid of slecht zicht neem je meer afstand. Rijd je twee keer zo hard, dan wordt je remweg ongeveer vier keer zo lang.',
      },
    ],
    remember: [
      'Binnen de kom 50, op een erf 15, buiten de kom 80, op een autoweg 100 en op een autosnelweg 130 km/u, tenzij borden iets anders zeggen.',
      'Gelden er verschillende limieten, dan houd je je aan de laagste.',
      'Stopafstand is reactieafstand plus remweg.',
      'Twee keer zo hard rijden geeft een ongeveer vier keer zo lange remweg.',
    ],
    recall: {
      prompt: 'Uit welke twee afstanden bestaat je stopafstand?',
      explanation:
        'Ik tel de afstand die ik tijdens mijn reactie afleg op bij de afstand die ik daarna nodig heb om te remmen.',
    },
    questions: [
      {
        key: 12,
        prompt: 'Je rijdt een erf op. Wat is hier de maximumsnelheid voor je auto?',
        choices: ['15 km/u', '20 km/u', '30 km/u'],
        answer: 0,
        explanation:
          'Op een erf mag je maximaal 15 km/u rijden. Voetgangers mogen er de volle breedte van de weg gebruiken.',
        hint: 'Op een erf kunnen voetgangers over de hele breedte van de weg lopen.',
      },
      {
        key: 13,
        prompt:
          'Het is twee uur ’s middags. Op de snelweg staat een bord met 100 en daaronder ‘6–19 h’. Er zijn geen andere beperkingen. Hoe hard mag je met je personenauto zonder aanhanger?',
        choices: ['130 km/u', '100 km/u', '120 km/u'],
        answer: 1,
        explanation:
          'Twee uur ’s middags valt binnen de aangegeven uren. De limiet van 100 km/u geldt dus nu.',
        hint: 'Zet het tijdstip om naar de 24-uursklok en vergelijk het met het onderbord.',
      },
      {
        key: 14,
        prompt:
          'Een vast bord geeft 100 km/u aan. Het matrixbord boven jouw rijstrook toont 70. Welke maximumsnelheid geldt nu?',
        choices: ['100 km/u', '85 km/u', '70 km/u'],
        answer: 2,
        explanation:
          'Van de twee aangegeven maximumsnelheden geldt de laagste. Pas je snelheid dus aan naar maximaal 70 km/u.',
        hint: 'Bij twee verschillende limieten moet je je aan beide kunnen houden.',
      },
      {
        key: 15,
        prompt:
          'Tijdens je reactie leg je 14 meter af. Vanaf het begin van het remmen heb je nog 18 meter nodig om stil te staan. Wat is je totale stopafstand?',
        choices: ['32 meter', '18 meter', '14 meter'],
        answer: 0,
        explanation:
          'Tel de reactieafstand en de remweg bij elkaar op. In deze situatie is dat 14 plus 18, dus 32 meter.',
        hint: 'Waar rijdt de auto in de tijd tussen het zien van gevaar en het indrukken van de rem?',
      },
      {
        key: 44,
        prompt: 'Je rijdt twee keer zo hard als eerst. Hoe verandert je remweg ongeveer?',
        choices: [
          'Hij wordt twee keer zo lang',
          'Hij wordt ongeveer vier keer zo lang',
          'Hij blijft even lang',
        ],
        answer: 1,
        explanation:
          'De remweg groeit met het kwadraat van de snelheid. Twee keer zo snel betekent ongeveer vier keer zo veel remweg.',
        hint: 'De remweg groeit veel sneller dan de snelheid.',
      },
      {
        key: 45,
        prompt: 'Hoe controleer je op een droge weg of je genoeg afstand houdt tot je voorligger?',
        choices: [
          'Ik tel minstens twee seconden nadat mijn voorligger een vast punt passeert',
          'Ik houd één autolengte afstand',
          'Ik kijk of ik de kentekenplaat nog kan lezen',
        ],
        answer: 0,
        explanation:
          'Met de tweesecondenregel groeit je afstand vanzelf mee met je snelheid. Bij regen of gladheid neem je meer.',
        hint: 'Een afstand in tijd past zich aan je snelheid aan.',
      },
      {
        key: 46,
        prompt:
          'Je rijdt buiten de bebouwde kom op een gewone weg. Er staan geen borden. Hoe hard mag je met je personenauto zonder aanhanger?',
        choices: ['60 km/u', '80 km/u', '100 km/u'],
        answer: 1,
        explanation:
          'Buiten de bebouwde kom is de algemene limiet 80 km/u. Op een autoweg is het 100 en op een autosnelweg 130, tenzij borden iets anders zeggen.',
        hint: 'Denk aan de limieten per wegtype.',
      },
      {
        key: 47,
        prompt: 'Het regent hard en de weg is nat. Wat doe je met je volgafstand?',
        choices: [
          'Ik houd gewoon twee seconden',
          'Ik neem meer dan twee seconden',
          'Ik rijd dichter achter mijn voorligger om beter te zien',
        ],
        answer: 1,
        explanation:
          'Op een nat wegdek is je remweg langer en zie je minder. Neem daarom meer afstand dan op een droge weg.',
        hint: 'Wat doet een nat wegdek met je remweg?',
      },
    ],
  },
  {
    id: 4,
    slug: 'inhalen',
    title: 'Inhalen en invoegen',
    short: 'Inhalen',
    intro:
      'Een vrije plek op de rijstrook naast je kan snel verdwijnen. Zo wissel je met aandacht voor het andere verkeer.',
    sections: [
      {
        heading: 'Kies de juiste kant',
        text: 'Als automobilist haal je normaal links in. Een voertuig dat links heeft voorgesorteerd én richting naar links aangeeft om af te slaan, haal je rechts in als daar veilig ruimte voor is. Bij fileverkeer mag je een file ook rechts inhalen.',
      },
      {
        heading: 'Kijk vóór je verplaatst',
        text: 'Van rijstrook wisselen is een bijzondere manoeuvre. Je laat het overige verkeer voorgaan. Kijk in je spiegels en controleer de dode hoek. Geef op tijd richting aan en controleer nogmaals of je genoeg ruimte hebt.',
      },
      {
        heading: 'Zoek een plek in de stroom',
        text: 'Kijk vanaf de invoegstrook vroeg naar het verkeer op de doorgaande rijbaan. Kies een opening en stem je snelheid daarop af. Laat het verkeer op de doorgaande rijbaan voorgaan. Ook met je richtingaanwijzer aan moet je zelf een veilige opening kiezen.',
      },
      {
        heading: 'Wanneer inhalen niet mag',
        text: 'Haal niet in over een doorgetrokken streep of waar een inhaalverbod geldt. Vlak voor en op een zebrapad haal je geen voertuig in. Zie je niet genoeg vrije weg voor de hele inhaalactie? Wacht dan. Word je zelf ingehaald, houd dan rechts en ga niet harder rijden.',
      },
    ],
    remember: [
      'Haal links in. Rechts mag alleen bij uitzonderingen, zoals een file, een linksafslaander of een tram.',
      'Van rijstrook wisselen: spiegels, dode hoek, richting aangeven en nog een keer kijken.',
      'Bij invoegen gaat het verkeer op de doorgaande rijbaan voor.',
      'Niet inhalen bij een doorgetrokken streep, een inhaalverbod of vlak voor een zebrapad.',
    ],
    recall: {
      prompt: 'Wie laat je voorgaan bij het invoegen en wat verandert er als je richting aangeeft?',
      explanation:
        'Ik laat het verkeer op de doorgaande rijbaan voorgaan. Mijn knipperlicht laat zien wat ik wil doen en geeft me geen voorrang.',
    },
    questions: [
      {
        key: 16,
        prompt:
          'Er is geen file. Je rijdt op een gewone tweestrooks snelweg en wilt een auto op de rechterstrook inhalen. Welke kant kies je?',
        choices: [
          'Rechts over de vluchtstrook',
          'Links, zodra dat veilig kan',
          'De kant met de meeste ruimte',
        ],
        answer: 1,
        explanation:
          'In deze situatie geldt de hoofdregel. Kijk of de linkerstrook vrij is en haal links in.',
        hint: 'Is er een uitzondering van toepassing, zoals een file?',
      },
      {
        key: 17,
        prompt:
          'Je rijdt op de invoegstrook met je richtingaanwijzer aan. Een auto rijdt naast je op de doorgaande rijbaan. Wie moet de ander voor laten gaan?',
        choices: [
          'Jij laat de auto op de doorgaande rijbaan voorgaan',
          'De ander moet naar links',
          'De ander moet voor je afremmen',
        ],
        answer: 0,
        explanation:
          'Invoegen is een bijzondere manoeuvre. Pas je snelheid aan en zoek een veilige opening zonder de ander te hinderen.',
        hint: 'Welke bestuurder voert de bijzondere manoeuvre uit?',
      },
      {
        key: 18,
        prompt:
          'Op de rijstrook links van je staat een file. Jouw rijstrook in dezelfde richting rijdt langzaam door. Mag je de file rechts voorbijrijden?',
        choices: [
          'Alleen als links niemand rijdt',
          'Nee, ik moet achter de laatste auto blijven',
          'Ja, ik mag een file rechts inhalen',
        ],
        answer: 2,
        explanation:
          'Bij fileverkeer mag je een file rechts inhalen. Houd het snelheidsverschil klein en let op verkeer dat van rijstrook wisselt.',
        hint: 'De normale regel voor inhalen kent uitzonderingen. Wat gebeurt er links van je?',
      },
      {
        key: 19,
        prompt:
          'Je wilt naar links. In je spiegels lijkt de rijstrook vrij, maar in je dode hoek rijdt een motor. Wat doe je?',
        choices: [
          'Ik begin alvast op te schuiven',
          'Ik blijf op mijn rijstrook en laat de motor voorgaan',
          'Ik wissel meteen na het aangeven van richting',
        ],
        answer: 1,
        explanation:
          'Een motor kan buiten het bereik van je spiegels vallen. Wissel pas van rijstrook zodra je zeker weet dat de ruimte vrij is.',
        hint: 'Wat zie je bij een extra controle over je schouder?',
      },
      {
        key: 48,
        prompt: 'Wat betekent dit bord?',
        sign: 'noOvertaking',
        choices: [
          'Ik mag hier geen andere auto’s inhalen',
          'Alleen vrachtauto’s mogen hier niet inhalen',
          'Ik mag hier alleen rechts inhalen',
        ],
        answer: 0,
        explanation:
          'Dit is een inhaalverbod. Je mag hier geen andere motorvoertuigen inhalen, tot het bord dat het einde van het verbod aangeeft.',
        hint: 'Welke auto is rood getekend?',
      },
      {
        key: 49,
        prompt:
          'Voor je rijdt een trage trekker. Om hem in te halen moet je de doorgetrokken middenstreep over. Wat doe je?',
        choices: [
          'Ik haal snel in als er geen tegenligger is',
          'Ik blijf erachter tot inhalen veilig én toegestaan is',
          'Ik haal in over de berm aan de rechterkant',
        ],
        answer: 1,
        explanation:
          'Een doorgetrokken streep mag je niet overschrijden, ook niet om in te halen. Wacht tot de streep onderbroken is en je genoeg vrije weg ziet.',
        hint: 'Mag je een doorgetrokken streep overschrijden?',
      },
      {
        key: 50,
        prompt: 'Je wordt op een weg met één rijstrook per richting ingehaald. Wat doe je?',
        choices: [
          'Ik houd rechts en ga niet harder rijden',
          'Ik ga harder rijden zodat het sneller gaat',
          'Ik rem hard af',
        ],
        answer: 0,
        explanation:
          'Door rechts te houden en je snelheid niet te verhogen, maak je het inhalen korter en veiliger.',
        hint: 'Hoe help je de inhaler om snel weer naar rechts te gaan?',
      },
      {
        key: 51,
        prompt:
          'In het midden van de weg rijdt een tram. Rechts naast de tram is genoeg ruimte. Aan welke kant haal je hem in?',
        choices: ['Rechts, als dat veilig kan', 'Links, zoals altijd', 'Je mag een tram nooit inhalen'],
        answer: 0,
        explanation:
          'Een tram haal je rechts in. Let goed op mensen die naar een tramhalte lopen of eruit stappen.',
        hint: 'Trams zijn een van de uitzonderingen op links inhalen.',
      },
    ],
  },
  {
    id: 5,
    slug: 'parkeren',
    title: 'Stilstaan en parkeren',
    short: 'Parkeren',
    intro: 'Je zet iemand af of wacht even op een vriend. Voor de verkeersregels maakt dat verschil.',
    sections: [
      {
        heading: 'Wat doe je bij de stoep?',
        text: 'Iemand direct laten in- of uitstappen en onmiddellijk goederen laden of lossen vallen onder stilstaan. Wacht je in de auto op iemand die nog binnen is? Dan parkeer je, ook als je de motor laat draaien.',
      },
      {
        heading: 'Volg de gele lijn',
        text: 'Langs een onderbroken gele streep mag je niet parkeren. Langs een doorgetrokken gele streep mag je zelfs niet even stilstaan om iemand af te zetten. Verplicht stoppen voor het verkeer moet natuurlijk wel.',
      },
      {
        heading: 'Meet vanaf de juiste plek',
        text: 'Parkeer op minstens vijf meter van een kruispunt en houd in- en uitritten vrij. Op een zebrapad en binnen vijf meter aan beide kanten ervan mag je ook niet vrijwillig stilstaan. Zo kunnen anderen de oversteek goed zien.',
      },
      {
        heading: 'Plekken waar je nooit stilstaat',
        text: 'Op een overweg, in een tunnel, op een fietspad of fietsstrook, bij een bushalte en op een busbaan mag je niet vrijwillig stilstaan. Op de rijbaan van een autosnelweg of autoweg ook niet. Parkeren mag ook niet voor een in- of uitrit, op een voorrangsweg buiten de bebouwde kom en naast een andere geparkeerde auto.',
      },
    ],
    remember: [
      'Direct in- of uitstappen en meteen laden of lossen is stilstaan. Wachten is parkeren.',
      'Onderbroken gele streep: niet parkeren. Doorgetrokken gele streep: niet stilstaan.',
      'Parkeer minstens 5 meter van een kruispunt. Op en binnen 5 meter van een zebrapad sta je niet stil.',
      'Nooit stilstaan op een overweg, in een tunnel, op een fietspad of fietsstrook of bij een bushalte.',
    ],
    recall: {
      prompt: 'Hoe zie je aan een gele streep of je iemand direct mag laten uitstappen?',
      explanation:
        'Een onderbroken gele streep laat direct uitstappen toe als er verder geen verbod geldt. Bij een doorgetrokken gele streep mag ik daar niet voor stoppen.',
    },
    questions: [
      {
        key: 20,
        prompt:
          'Je staat aan de kant met draaiende motor. Je wacht drie minuten tot je vriend het huis uit komt. Wat doe je volgens de regels?',
        choices: ['Alleen stilstaan omdat de motor draait', 'Laden en lossen', 'Parkeren'],
        answer: 2,
        explanation:
          'Je wacht op iemand die nog binnen is. Dat is parkeren, ook als je achter het stuur blijft en de motor draait.',
        hint: 'Is er al iemand aan het instappen of wacht je nog?',
      },
      {
        key: 21,
        prompt: 'Je wilt iemand direct laten uitstappen langs een doorgetrokken gele streep. Mag dat?',
        choices: [
          'Nee, hier mag ik ook niet vrijwillig stilstaan',
          'Ja, als ik in de auto blijf',
          'Ja, met de alarmlichten aan',
        ],
        answer: 0,
        explanation:
          'Een doorgetrokken gele streep verbiedt vrijwillig stilstaan. Zoek een andere veilige plek om je passagier af te zetten.',
        hint: 'Kijk goed of de lijn onderbroken of doorgetrokken is.',
      },
      {
        key: 22,
        prompt:
          'Er is een vrije plek op drie meter van een kruispunt. Mag je daar je auto parkeren om boodschappen te doen?',
        choices: [
          'Ja, als ik binnen vijf minuten terug ben',
          'Nee, ik moet minstens vijf meter afstand houden',
          'Ja, als ik de zijstraat vrijhoud',
        ],
        answer: 1,
        explanation:
          'Op minder dan vijf meter van het kruispunt mag je niet parkeren. De duur van je bezoek speelt geen rol.',
        hint: 'Vergelijk de afstand met de vijfmeterregel.',
      },
      {
        key: 23,
        prompt:
          'Je wilt een passagier laten instappen op vier meter ná een zebrapad. Mag je daar vrijwillig stilstaan?',
        choices: [
          'Ja, het verbod geldt alleen vóór het zebrapad',
          'Ja, bij direct instappen mag het altijd',
          'Nee, het verbod geldt ook vlak erna',
        ],
        answer: 2,
        explanation:
          'Binnen vijf meter aan beide kanten van het zebrapad geldt een verbod op vrijwillig stilstaan. Rijd verder naar een veilige plek.',
        hint: 'Geldt de vrije ruimte rond een zebrapad aan één kant of aan allebei?',
      },
      {
        key: 52,
        prompt: 'Je wilt iemand laten uitstappen op een fietsstrook. Mag je daar even stilstaan?',
        choices: [
          'Ja, als het snel gaat',
          'Nee, op een fietsstrook mag je niet stilstaan',
          'Ja, met de alarmlichten aan',
        ],
        answer: 1,
        explanation:
          'Op een fietsstrook en een fietspad mag je niet stilstaan, ook niet om iemand te laten uitstappen. Zoek een plek waar het wel mag.',
        hint: 'Voor wie is een fietsstrook bedoeld?',
      },
      {
        key: 53,
        prompt: 'Mag je je auto parkeren langs een voorrangsweg buiten de bebouwde kom?',
        choices: ['Ja, als ik helemaal rechts sta', 'Nee, dat is verboden', 'Alleen overdag'],
        answer: 1,
        explanation:
          'Op een voorrangsweg buiten de bebouwde kom mag je niet parkeren. Een stilstaande auto is daar gevaarlijk voor het snelle verkeer.',
        hint: 'Hoe hard rijdt het verkeer op zo’n weg?',
      },
      {
        key: 54,
        prompt: 'Je ziet dit bord. Mag je hier iemand direct laten uitstappen?',
        sign: 'noParking',
        choices: [
          'Ja, even stilstaan om iemand te laten uitstappen mag',
          'Nee, hier mag je helemaal niet stoppen',
          'Alleen met de motor uit',
        ],
        answer: 0,
        explanation:
          'Dit is een parkeerverbod. Kort stilstaan om iemand direct te laten in- of uitstappen mag wel. Wachten niet.',
        hint: 'Is dit een parkeerverbod of een stopverbod?',
      },
      {
        key: 55,
        prompt: 'Je ziet dit bord. Mag je hier iemand direct laten uitstappen?',
        sign: 'noStopping',
        choices: [
          'Ja, als het snel gaat',
          'Nee, hier mag je niet stilstaan',
          'Ja, als er niemand achter me rijdt',
        ],
        answer: 1,
        explanation:
          'Dit is een stopverbod. Je mag hier niet vrijwillig stilstaan, ook niet even om iemand te laten uitstappen.',
        hint: 'Let op het rode kruis in het bord.',
      },
    ],
  },
  {
    id: 6,
    slug: 'verlichting',
    title: 'Zicht en verlichting',
    short: 'Verlichting',
    intro:
      'De mist wordt dikker. Welk licht helpt jou om te zien en welk licht helpt de bestuurder achter je?',
    sections: [
      {
        heading: 'Begin met dimlicht',
        text: 'Rijd tussen zonsondergang en zonsopgang met dimlicht. Doe dat overdag ook als het zicht ernstig wordt belemmerd. Controleer of je achterlichten branden. Bij dagrijlicht alleen blijven die bij sommige auto’s uit.',
      },
      {
        heading: 'Voorkom verblinding',
        text: 'Op een donkere weg kun je ’s nachts groot licht gebruiken om verder te kijken. Schakel terug naar dimlicht zodra je een andere weggebruiker tegenkomt of als je een ander voertuig op korte afstand volgt. Denk ook aan fietsers.',
      },
      {
        heading: 'Maak onderscheid tussen voor en achter',
        text: 'Mistlampen vóór mag je gebruiken als mist, sneeuwval of regen het zicht ernstig belemmert. Het mistachterlicht mag alleen bij mist of sneeuwval met minder dan 50 meter zicht. Zet het weer uit zodra het zicht voldoende verbetert.',
      },
      {
        heading: 'Zie en word gezien',
        text: 'Maak vóór vertrek alle ruiten en spiegels schoon en ijsvrij. Staat de zon laag? Doe de zonneklep omlaag, rijd langzamer en houd meer afstand. Word je verblind door een tegenligger, kijk dan naar de rechterkant van de weg en verminder je snelheid.',
      },
    ],
    remember: [
      'Donker: dimlicht. Groot licht alleen als je niemand tegenkomt en niemand dicht volgt.',
      'Mistlampen voor: alleen als mist, sneeuwval of regen het zicht ernstig belemmert.',
      'Mistachterlicht: alleen bij mist of sneeuwval met minder dan 50 meter zicht.',
      'Laagstaande zon of verblinding: lager tempo en meer afstand.',
    ],
    recall: {
      prompt: 'Welke twee dingen controleer je voordat je het mistachterlicht aanzet?',
      explanation:
        'Ik kijk waardoor het zicht slecht is en hoe ver ik kan kijken. Het moet gaan om mist of sneeuwval met minder dan 50 meter zicht.',
    },
    questions: [
      {
        key: 24,
        prompt:
          'Het is donker. Je rijdt met groot licht op een landweg en een fietser komt je tegemoet. Wat doe je?',
        choices: [
          'Ik schakel over op dimlicht',
          'Ik houd groot licht aan',
          'Ik schakel over op alleen stadslicht',
        ],
        answer: 0,
        explanation:
          'Ook een fietser kan verblind raken. Schakel bij een tegemoetkomende weggebruiker tijdig over op dimlicht.',
        hint: 'Wie kan er door jouw licht worden verblind?',
      },
      {
        key: 25,
        prompt:
          'Door zware regen zie je nog maar 40 meter ver. Er is geen mist of sneeuw. Mag het mistachterlicht aan?',
        choices: [
          'Ja, want ik zie minder dan 50 meter',
          'Ja, zodra ik ook de mistlampen vóór gebruik',
          'Nee, regen alleen is geen reden',
        ],
        answer: 2,
        explanation:
          'Voor het mistachterlicht tellen de oorzaak én de afstand. Alleen mist of sneeuwval met minder dan 50 meter zicht voldoet.',
        hint: 'Naast de zichtafstand telt ook de oorzaak van het slechte zicht.',
      },
      {
        key: 26,
        prompt: 'Door dichte mist is het zicht nog 35 meter. Mag je het mistachterlicht aanzetten?',
        choices: [
          'Alleen ’s nachts',
          'Ja, want door mist is het zicht minder dan 50 meter',
          'Nee, pas bij minder dan 20 meter zicht',
        ],
        answer: 1,
        explanation:
          'Dichte mist beperkt hier het zicht tot minder dan 50 meter. Dan mag het mistachterlicht aan, ook overdag.',
        hint: 'Controleer zowel de oorzaak van het slechte zicht als de grens van 50 meter.',
      },
      {
        key: 27,
        prompt: 'Je volgt ’s nachts een auto op korte afstand. Welk licht gebruik je bij helder weer?',
        choices: ['Dimlicht', 'Groot licht', 'Alleen dagrijlicht'],
        answer: 0,
        explanation:
          'Groot licht kan via de spiegels verblinden. Gebruik nu dimlicht en vergroot je volgafstand.',
        hint: 'Kan jouw licht de bestuurder voor je via de spiegels bereiken?',
      },
      {
        key: 56,
        prompt: 'Je rijdt overdag bij slecht zicht met alleen dagrijlicht aan. Wat controleer je?',
        choices: [
          'Of mijn achterlichten ook branden',
          'Of mijn mistachterlicht aan staat',
          'Niets, dagrijlicht is altijd genoeg',
        ],
        answer: 0,
        explanation:
          'Bij sommige auto’s branden met dagrijlicht de achterlichten niet. Zet bij slecht zicht je dimlicht aan, zodat je ook van achteren gezien wordt.',
        hint: 'Wie moet jou van achteren kunnen zien?',
      },
      {
        key: 57,
        prompt: 'Een tegenligger rijdt met groot licht en verblindt je. Wat doe je?',
        choices: [
          'Ik kijk naar de rechterkant van de weg en ga langzamer rijden',
          'Ik zet ook mijn groot licht aan',
          'Ik kijk recht in de lampen om de afstand te schatten',
        ],
        answer: 0,
        explanation:
          'Door naar de rechterkant van de weg te kijken, houd je je koers vast zonder verblind te raken. Minder vaart geeft je tijd.',
        hint: 'Waar kun je naartoe kijken zonder in het licht te staren?',
      },
      {
        key: 58,
        prompt: 'De zon staat laag recht voor je en je ziet slecht. Wat doe je?',
        choices: [
          'Zonneklep omlaag, langzamer rijden en meer afstand houden',
          'Mijn mistachterlicht aanzetten',
          'Gewoon doorrijden, het duurt maar even',
        ],
        answer: 0,
        explanation:
          'Met een laagstaande zon zie je anderen slecht. Gebruik de zonneklep, verlaag je snelheid en houd meer ruimte.',
        hint: 'Hoe geef je jezelf meer tijd om te reageren?',
      },
      {
        key: 59,
        prompt:
          'Je auto is ’s ochtends bevroren. Er is alleen een klein kijkgat in de voorruit. Wat doe je?',
        choices: [
          'Ik vertrek, het ijs smelt onderweg',
          'Ik maak alle ruiten en spiegels ijsvrij',
          'Ik rijd met mijn hoofd uit het zijraam',
        ],
        answer: 1,
        explanation:
          'Met een klein kijkgat zie je fietsers en overstekers van opzij niet. Maak alle ruiten en spiegels vrij voordat je vertrekt.',
        hint: 'Wat moet je allemaal kunnen zien tijdens het rijden?',
      },
    ],
  },
  {
    id: 7,
    slug: 'veilig-op-weg',
    title: 'Veilig op weg',
    short: 'Veiligheid',
    intro: 'Loop vóór vertrek drie dingen na die tijdens het rijden een groot verschil maken.',
    sections: [
      {
        heading: 'Iedereen in de gordel',
        text: 'Iedereen in een gewone personenauto gebruikt de beschikbare gordel, ook achterin. Laat de band over je schouder en laag over je heupen lopen. Geef iedere passagier een eigen zitplaats met een eigen gordel.',
      },
      {
        heading: 'Kinderen veilig mee',
        text: 'De hoofdregel voor kinderen onder de 18 die kleiner zijn dan 1,35 meter is een passend, goedgekeurd kinderzitje. Gebruik je voorin een achterwaarts gericht babyzitje? Dan moet de bijbehorende voorairbag uitgeschakeld zijn.',
      },
      {
        heading: 'Stel je route vooraf in',
        text: 'Tijdens het rijden mag je geen telefoon of ander mobiel apparaat voor communicatie of informatieverwerking vasthouden. Zet meldingen uit en stel je navigatie in voordat je vertrekt. Moet je onderweg iets aanpassen? Parkeer eerst op een veilige plek.',
      },
      {
        heading: 'Afleiding herkennen',
        text: 'Ook handsfree bellen, een druk gesprek of eten kan je aandacht wegtrekken. Merk je dat iets je afleidt? Stop het gesprek of zoek een veilige plek om te stoppen. Stel je hoofdsteun zo af dat de bovenkant ongeveer gelijk is met de bovenkant van je hoofd.',
      },
    ],
    remember: [
      'Iedereen in de gordel, ook achterin en op korte ritten.',
      'Kinderen kleiner dan 1,35 meter: een passend, goedgekeurd kinderzitje.',
      'Achterwaarts gericht babyzitje voorin: de airbag aan die kant uit.',
      'Telefoon niet vasthouden tijdens het rijden, ook niet in de file of voor rood.',
    ],
    recall: {
      prompt: 'Hoe voorkom je dat je onderweg je telefoon moet pakken voor navigatie?',
      explanation:
        'Ik stel mijn route vooraf in en zet meldingen uit. Als ik de route moet aanpassen, parkeer ik eerst op een veilige plek.',
    },
    questions: [
      {
        key: 28,
        prompt:
          'Je brengt een volwassen vriend een paar straten verder. Hij zit achterin en heeft een gordel beschikbaar. Moet hij die om?',
        choices: [
          'Alleen buiten de bebouwde kom',
          'Ja, ook op deze korte rit',
          'Alleen als er voorin iemand zit',
        ],
        answer: 1,
        explanation:
          'Ook achterin gebruik je de beschikbare gordel. De lengte van de rit verandert die verplichting niet.',
        hint: 'Is de lengte van de rit bepalend voor de gordelplicht?',
      },
      {
        key: 29,
        prompt:
          'Je brengt dagelijks je eigen kind van zes jaar en 1,20 meter lang naar school. Wat gebruik je in je personenauto?',
        choices: [
          'Alleen de gewone gordel',
          'Een kussen van de bank met de gewone gordel',
          'Een passend, goedgekeurd kinderzitje',
        ],
        answer: 2,
        explanation:
          'Je kind is kleiner dan 1,35 meter. Voor dit dagelijkse vervoer heb je een geschikt en goedgekeurd kinderzitje nodig.',
        hint: 'Vergelijk de lengte van het kind met de grens van 1,35 meter.',
      },
      {
        key: 30,
        prompt:
          'Je zet een achterwaarts gericht babyzitje op de passagiersstoel voorin. Wat moet je controleren vóór vertrek?',
        choices: [
          'Of de voorairbag aan die kant uit staat',
          'Of de voorairbag aan die kant aan staat',
          'Of de achterbank leeg is',
        ],
        answer: 0,
        explanation:
          'Een actieve voorairbag kan het zitje hard raken. Gebruik deze plaats voor een achterwaarts gericht zitje alleen met uitgeschakelde voorairbag.',
        hint: 'Wat zou een uitklappende airbag doen met een achterwaarts gericht zitje?',
      },
      {
        key: 31,
        prompt:
          'Je rijdt stapvoets in de file. Mag je je telefoon even vasthouden om op de kaart te kijken?',
        choices: [
          'Ja, zolang ik langzamer dan 10 km/u rijd',
          'Nee, ook stapvoets ben ik aan het rijden',
          'Ja, zolang ik geen bericht typ',
        ],
        answer: 1,
        explanation:
          'Tijdens het rijden mag je de telefoon ook voor navigatie niet vasthouden. Parkeer veilig als je de route moet aanpassen.',
        hint: 'Staat de auto stil of ben je nog aan het rijden?',
      },
      {
        key: 60,
        prompt: 'Hoe stel je je hoofdsteun goed af?',
        choices: [
          'De bovenkant ongeveer gelijk met de bovenkant van mijn hoofd',
          'Zo laag mogelijk, ter hoogte van mijn nek',
          'Dat maakt niet uit',
        ],
        answer: 0,
        explanation:
          'Een goed afgestelde hoofdsteun vangt je hoofd op bij een aanrijding van achteren en beschermt je nek.',
        hint: 'Waar moet je hoofd tegenaan komen als je naar achteren wordt geduwd?',
      },
      {
        key: 61,
        prompt:
          'Je staat stil voor een rood verkeerslicht. Mag je even een appje typen met je telefoon in je hand?',
        choices: [
          'Ja, ik sta toch stil',
          'Nee, ook stilstaand voor rood doe ik mee aan het verkeer',
          'Ja, als het licht net rood is geworden',
        ],
        answer: 1,
        explanation:
          'Ook voor een rood licht ben je aan het rijden. Je mag je telefoon dan niet vasthouden.',
        hint: 'Ben je nog aan het rijden als je even stilstaat voor rood?',
      },
      {
        key: 62,
        prompt: 'Je belt handsfree en het gesprek wordt emotioneel. Wat doe je?',
        choices: [
          'Ik beëindig het gesprek of stop op een veilige plek',
          'Ik bel door, handsfree mag immers',
          'Ik pak de telefoon om beter te horen',
        ],
        answer: 0,
        explanation:
          'Ook handsfree kan een gesprek je aandacht wegtrekken. Stop het gesprek of zet de auto eerst veilig stil.',
        hint: 'Is handsfree bellen altijd zonder risico?',
      },
      {
        key: 63,
        prompt:
          'Een passagier van vijftien jaar, 1,60 meter lang, zit achterin. Wat gebruikt deze passagier?',
        choices: ['Een kinderzitje', 'De gewone gordel', 'Niets, achterin is dat niet nodig'],
        answer: 1,
        explanation:
          'Vanaf 1,35 meter gebruik je de gewone gordel. Iedereen in de auto doet die om, ook achterin.',
        hint: 'Vanaf welke lengte is een kinderzitje niet meer nodig?',
      },
    ],
  },
]
