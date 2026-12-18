// Verkeersborden voor de naslagpagina. Elk bord heeft een tekening (zie Signs.jsx),
// een naam en een korte uitleg. De codes volgen het RVV 1990, waar die bekend zijn.
export const signGroups = [
  {
    id: 'voorrang',
    title: 'Voorrang',
    intro: 'Deze borden bepalen wie er eerst mag. Ze gaan boven de regel "rechts gaat voor".',
    signs: [
      {
        art: 'priorityRoad',
        code: 'B1',
        name: 'Voorrangsweg',
        text: 'Je rijdt op een voorrangsweg. Op de volgende kruispunten heb je voorrang op verkeer van links en rechts.',
      },
      {
        art: 'priorityEnd',
        code: 'B2',
        name: 'Einde voorrangsweg',
        text: 'Vanaf hier geldt de voorrang niet meer. Let op de borden en regels bij het volgende kruispunt.',
      },
      {
        art: 'priorityCross',
        code: 'B3',
        name: 'Voorrangskruispunt',
        text: 'Je hebt voorrang op het eerstvolgende kruispunt. Blijf toch opletten of anderen ook echt wachten.',
      },
      {
        art: 'yield',
        code: 'B6',
        name: 'Voorrang verlenen',
        text: 'Geef voorrang aan bestuurders op de kruisende weg, van links én van rechts. Vaak staan er ook haaientanden.',
      },
      {
        art: 'stop',
        code: 'B7',
        name: 'Stop',
        text: 'Stop altijd volledig bij de stopstreep, ook als de weg vrij lijkt. Geef daarna voorrang aan alle bestuurders.',
      },
    ],
  },
  {
    id: 'verbod',
    title: 'Verbodsborden',
    intro: 'Een rode rand betekent: dit mag niet. Een bord met grijze strepen heft het verbod weer op.',
    signs: [
      {
        art: 'closed',
        code: 'C1',
        name: 'Gesloten in beide richtingen',
        text: 'Voor alle voertuigen gesloten, in beide richtingen. Voetgangers mogen er wel langs.',
      },
      {
        art: 'noEntry',
        code: 'C2',
        name: 'Inrijden verboden',
        text: 'Je mag deze weg niet inrijden. Vaak is het de uitgang van een straat met eenrichtingsverkeer.',
      },
      {
        art: 'speed50',
        code: 'A1',
        name: 'Maximumsnelheid',
        text: 'Je mag hier niet harder rijden dan het getal op het bord, in kilometers per uur.',
      },
      {
        art: 'speedEnd',
        code: 'A2',
        name: 'Einde maximumsnelheid',
        text: 'De aangegeven snelheid geldt niet meer. Vanaf hier geldt weer de algemene maximumsnelheid voor deze weg.',
      },
      {
        art: 'zone30',
        name: 'Zone 30',
        text: 'In het hele gebied achter dit bord geldt 30 km/u, op alle wegen. Dat blijft zo tot je het bord ‘einde zone’ passeert.',
      },
      {
        art: 'noOvertaking',
        code: 'F1',
        name: 'Inhaalverbod',
        text: 'Motorvoertuigen mogen elkaar hier niet inhalen. Het verbod geldt tot het bord dat het einde ervan aangeeft.',
      },
      {
        art: 'noParking',
        code: 'E1',
        name: 'Parkeerverbod',
        text: 'Je mag hier niet parkeren. Stoppen om direct in of uit te stappen of te laden en lossen mag wel.',
      },
      {
        art: 'noStopping',
        code: 'E2',
        name: 'Stopverbod',
        text: 'Je mag hier helemaal niet stilstaan, ook niet even om iemand te laten uitstappen.',
      },
    ],
  },
  {
    id: 'gebod',
    title: 'Gebodsborden',
    intro: 'Een blauw rond bord vertelt je wat je moet doen.',
    signs: [
      {
        art: 'keepRight',
        code: 'D2',
        name: 'Rechts aanhouden',
        text: 'Rijd rechts langs het obstakel of de vluchtheuvel. Links langs rijden mag niet.',
      },
      {
        art: 'ahead',
        code: 'D4',
        name: 'Verplichte rijrichting',
        text: 'Je moet de richting van de pijl volgen. Hier is dat rechtdoor.',
      },
      {
        art: 'roundabout',
        code: 'D1',
        name: 'Rotonde',
        text: 'Hier is een rotonde. Rijd rond in de richting van de pijlen. Haaientanden en borden bepalen wie er voorrang heeft.',
      },
    ],
  },
  {
    id: 'waarschuwing',
    title: 'Waarschuwingsborden',
    intro: 'Een driehoek met een rode rand waarschuwt je voor gevaar verderop. Pas je snelheid aan.',
    signs: [
      {
        art: 'danger',
        name: 'Gevaar',
        text: 'Let op: verderop is een gevaarlijke situatie. Een onderbord vertelt vaak wat er aan de hand is.',
      },
      {
        art: 'lights',
        name: 'Verkeerslichten',
        text: 'Verderop staan verkeerslichten. Houd er rekening mee dat je moet stoppen.',
      },
    ],
  },
  {
    id: 'informatie',
    title: 'Informatieborden',
    intro: 'Een blauw vierkant bord geeft informatie over de weg of de omgeving.',
    signs: [
      {
        art: 'parking',
        code: 'E4',
        name: 'Parkeergelegenheid',
        text: 'Hier mag je parkeren. Een onderbord kan regels geven, zoals tijden of een parkeerschijf.',
      },
      {
        art: 'motorway',
        code: 'G1',
        name: 'Autosnelweg',
        text: 'Hier begint een autosnelweg. Alleen motorvoertuigen die harder dan 60 km/u kunnen en mogen rijden, mogen erop.',
      },
      {
        art: 'deadEnd',
        code: 'L8',
        name: 'Doodlopende weg',
        text: 'Deze weg loopt dood. Je kunt er niet doorheen rijden en moet straks keren.',
      },
    ],
  },
]

export const signCount = signGroups.reduce((n, g) => n + g.signs.length, 0)
