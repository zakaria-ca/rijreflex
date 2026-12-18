// Kijktraining: bewegende verkeerssituaties die op het spannendste moment bevriezen.
// Je voorspelt wat er gebeurt, daarna speelt de situatie verder en zie je de kijkpunten.
// Zo werkt ook de Nederlandse kijktraining uit het onderzoek van Van der Kint en anderen.
//
// Tijden zijn in seconden. Een pad is een lijst van [tijd, x, y, draaiing]. Tussen twee
// punten bewegen we in een rechte lijn. Vóór het eerste punt is een figuur nog niet te zien.
// Draaiing: 0 is naar boven, 90 naar rechts, 180 naar beneden, -90 naar links.

const parked = (x, color = '#9aa3b2') => ({ type: 'car', color, path: [[0, x, 198, 90]] })

export const kijkScenes = {
  bal: {
    layout: 'straat',
    freeze: 1.8,
    end: 6.4,
    label:
      'Je rijdt naar rechts door een woonstraat. Rechts staan geparkeerde auto’s. Tussen twee auto’s rolt een bal de straat op.',
    outcome: 'Er rent een kind achter de bal aan. Omdat je al remde, sta je op tijd stil.',
    actors: [
      parked(120),
      parked(200, '#e5e7eb'),
      parked(296, '#4b5563'),
      parked(414, '#c7d2fe'),
      parked(494),
      {
        type: 'ball',
        path: [
          [0.9, 355, 214, 0],
          [1.8, 355, 182, 0],
          [2.6, 353, 140, 0],
          [3.4, 351, 100, 0],
          [4.2, 350, 90, 0],
        ],
      },
      {
        type: 'child',
        path: [
          [2.2, 355, 232, 0],
          [2.8, 355, 200, 0],
          [3.5, 352, 146, 0],
          [4.3, 350, 96, 0],
          [5.2, 350, 70, 0],
        ],
      },
      {
        type: 'car',
        me: true,
        path: [
          [0, -40, 160, 90],
          [1.8, 176, 160, 90],
          [2.6, 246, 160, 90],
          [3.4, 274, 160, 90],
          [5.2, 274, 160, 90],
          [6.4, 620, 160, 90],
        ],
      },
    ],
    points: [{ x: 355, y: 196, r: 30, label: 'Bal en kind', place: 'below' }],
  },
  portier: {
    layout: 'straat',
    freeze: 1.5,
    end: 5.8,
    label:
      'Je rijdt naar rechts. Rechts voor je staat een geparkeerde auto met de remlichten aan. Er zit iemand achter het stuur.',
    outcome: 'Het portier gaat open. Je hield ruimte en reed langzamer, dus je kunt veilig passeren.',
    actors: [
      parked(110),
      parked(210, '#e5e7eb'),
      {
        type: 'car',
        color: '#4b5563',
        person: true,
        brake: [[0, 1]],
        door: [
          [0, 0],
          [2.0, 0],
          [2.5, 45],
          [4.6, 45],
          [5.2, 0],
        ],
        path: [[0, 330, 198, 90]],
      },
      parked(456, '#c7d2fe'),
      {
        type: 'car',
        me: true,
        path: [
          [0, -40, 160, 90],
          [1.5, 140, 160, 90],
          [2.4, 220, 150, 90],
          [3.2, 290, 136, 90],
          [4.2, 400, 136, 90],
          [5.0, 480, 156, 90],
          [5.8, 620, 160, 90],
        ],
      },
    ],
    points: [{ x: 322, y: 176, r: 28, label: 'Portier', place: 'below' }],
  },
  bus: {
    layout: 'straat',
    stop: 456,
    freeze: 1.6,
    end: 6.0,
    label: 'Je rijdt naar rechts. Rechts voor je staat een bus stil bij een halte.',
    outcome: 'Vlak voor de bus steekt iemand over. Omdat je langzaam reed, kun je stoppen.',
    actors: [
      parked(120, '#e5e7eb'),
      { type: 'bus', path: [[0, 380, 196, 90]] },
      {
        type: 'walker',
        path: [
          [2.1, 452, 230, 0],
          [2.6, 452, 204, 0],
          [3.6, 452, 140, 0],
          [4.6, 452, 84, 0],
          [5.2, 452, 66, 0],
        ],
      },
      {
        type: 'car',
        me: true,
        path: [
          [0, -40, 158, 90],
          [1.6, 150, 158, 90],
          [2.6, 250, 158, 90],
          [3.2, 300, 158, 90],
          [4.8, 300, 158, 90],
          [6.0, 620, 158, 90],
        ],
      },
    ],
    points: [{ x: 452, y: 200, r: 28, label: 'Voor de bus', place: 'below' }],
  },
  fietser: {
    layout: 'straat',
    side: 452,
    freeze: 1.6,
    end: 5.6,
    label:
      'Je rijdt naar rechts. Voor je fietst iemand aan de rechterkant. Links verderop is een zijstraat. De fietser kijkt over de linkerschouder.',
    outcome:
      'De fietser steekt over naar de zijstraat. Je hield afstand, dus je hoeft alleen even in te houden.',
    actors: [
      {
        type: 'cyclist',
        look: [0.8, 1.9],
        path: [
          [0, 170, 172, 90],
          [1.6, 250, 172, 90],
          [2.3, 300, 166, 75],
          [3.0, 350, 150, 45],
          [3.6, 398, 126, 25],
          [4.2, 446, 98, 10],
          [5.0, 466, 26, 0],
        ],
      },
      {
        type: 'car',
        me: true,
        path: [
          [0, -60, 160, 90],
          [1.6, 110, 160, 90],
          [2.6, 170, 160, 90],
          [3.6, 200, 160, 90],
          [4.4, 250, 160, 90],
          [5.6, 620, 160, 90],
        ],
      },
    ],
    points: [{ x: 250, y: 172, r: 28, label: 'Kijkt achterom', place: 'below' }],
  },
  rechts: {
    layout: 'kruispunt',
    freeze: 1.4,
    end: 5.4,
    label:
      'Je rijdt naar boven naar een gelijkwaardig kruispunt zonder borden. Rechts van het kruispunt staat een hoge heg, waardoor je de weg naar rechts niet goed ziet.',
    outcome: 'Van rechts komt een auto. Omdat je langzaam naderde, kun je hem voor laten gaan.',
    actors: [
      {
        type: 'car',
        color: '#ffb020',
        path: [
          [1.5, 620, 94, -90],
          [2.4, 470, 94, -90],
          [3.6, 250, 94, -90],
          [4.8, 40, 94, -90],
          [5.4, -60, 94, -90],
        ],
      },
      {
        type: 'car',
        me: true,
        path: [
          [0, 308, 306, 0],
          [1.4, 308, 252, 0],
          [2.2, 308, 222, 0],
          [2.8, 308, 214, 0],
          [4.2, 308, 214, 0],
          [5.4, 308, -50, 0],
        ],
      },
    ],
    points: [
      { x: 430, y: 94, r: 30, label: 'Verkeer van rechts' },
      { x: 430, y: 212, r: 26, label: 'Heg' },
    ],
  },
  invoegen: {
    layout: 'snelweg',
    merge: true,
    freeze: 1.5,
    end: 4.8,
    label:
      'Je rijdt naar rechts op de rechterrijstrook van de snelweg. Links is de rijstrook vrij. Op de invoegstrook rechts van je rijdt een gele auto.',
    outcome: 'Je gaat op tijd naar links. De invoeger kan rustig invoegen.',
    actors: [
      {
        type: 'car',
        color: '#ffb020',
        path: [
          [0, -120, 167, 90],
          [1.5, 150, 167, 90],
          [2.4, 300, 167, 90],
          [3.2, 400, 150, 90],
          [3.8, 470, 122, 90],
          [4.8, 600, 120, 90],
        ],
      },
      {
        type: 'car',
        me: true,
        path: [
          [0, -40, 120, 90],
          [1.5, 170, 120, 90],
          [2.2, 250, 108, 90],
          [2.9, 330, 74, 90],
          [4.8, 620, 72, 90],
        ],
      },
    ],
    points: [
      { x: 150, y: 167, r: 30, label: 'Invoeger' },
      { x: 250, y: 72, r: 26, label: 'Ruimte links' },
    ],
  },
  zebra: {
    layout: 'straat',
    zebra: 380,
    freeze: 1.4,
    end: 5.6,
    label:
      'Je rijdt naar rechts naar een zebrapad. Op de stoep rechts loopt een voetganger snel naar het zebrapad.',
    outcome: 'De voetganger steekt over. Je stopt rustig voor het zebrapad.',
    actors: [
      {
        type: 'walker',
        path: [
          [0, 250, 226, 90],
          [1.4, 330, 226, 90],
          [2.0, 372, 224, 60],
          [2.4, 380, 210, 0],
          [3.6, 382, 140, 0],
          [4.6, 384, 84, 0],
          [5.2, 384, 60, 0],
        ],
      },
      {
        type: 'car',
        me: true,
        path: [
          [0, -40, 160, 90],
          [1.4, 170, 160, 90],
          [2.2, 250, 160, 90],
          [2.8, 290, 160, 90],
          [3.4, 300, 160, 90],
          [4.2, 300, 160, 90],
          [5.6, 620, 160, 90],
        ],
      },
    ],
    points: [{ x: 336, y: 226, r: 28, label: 'Voetganger', place: 'left' }],
  },
  remlichten: {
    layout: 'snelweg',
    freeze: 1.4,
    end: 5.0,
    label:
      'Je rijdt naar rechts op de rechterrijstrook van de snelweg. Voor je rijden twee auto’s, links naast hen nog een. Hun remlichten gaan aan.',
    outcome: 'Het verkeer voor je staat ineens stil. Omdat je meteen remde, sta je op tijd stil.',
    actors: [
      {
        type: 'car',
        color: '#ffb020',
        brake: [
          [0, 0],
          [1.1, 1],
        ],
        path: [
          [0, 250, 120, 90],
          [1.2, 370, 120, 90],
          [2.2, 420, 120, 90],
          [3.0, 436, 120, 90],
          [5.0, 436, 120, 90],
        ],
      },
      {
        type: 'car',
        color: '#e5e7eb',
        brake: [
          [0, 0],
          [1.0, 1],
        ],
        path: [
          [0, 360, 120, 90],
          [1.2, 480, 120, 90],
          [2.2, 520, 120, 90],
          [3.0, 534, 120, 90],
          [5.0, 534, 120, 90],
        ],
      },
      {
        type: 'car',
        color: '#34d399',
        brake: [
          [0, 0],
          [1.1, 1],
        ],
        path: [
          [0, 300, 72, 90],
          [1.2, 420, 72, 90],
          [2.2, 470, 72, 90],
          [3.0, 488, 72, 90],
          [5.0, 488, 72, 90],
        ],
      },
      {
        type: 'car',
        me: true,
        path: [
          [0, 40, 120, 90],
          [1.4, 180, 120, 90],
          [2.4, 280, 120, 90],
          [3.2, 320, 120, 90],
          [4.0, 336, 120, 90],
          [5.0, 336, 120, 90],
        ],
      },
    ],
    points: [{ x: 400, y: 120, r: 30, label: 'Remlichten', place: 'below' }],
  },
}

// Positie op tijdstip t. Geeft null als het figuur nog niet in beeld is.
export function at(path, t) {
  if (t < path[0][0]) return null
  for (let i = 1; i < path.length; i++) {
    const [t1, x1, y1, r1] = path[i]
    const [t0, x0, y0, r0] = path[i - 1]
    if (t <= t1) {
      const f = t1 === t0 ? 1 : (t - t0) / (t1 - t0)
      return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, r0 + (r1 - r0) * f]
    }
  }
  return path.at(-1).slice(1)
}

// Een waarde die in stappen verandert, zoals remlichten aan of uit, of die meeloopt, zoals een portier.
export function value(steps, t, smooth = false) {
  if (!steps) return 0
  let current = 0
  for (let i = 0; i < steps.length; i++) {
    const [time, v] = steps[i]
    if (t < time) {
      if (!smooth || i === 0) return current
      const [t0, v0] = steps[i - 1]
      return v0 + ((v - v0) * (t - t0)) / (time - t0)
    }
    current = v
  }
  return current
}
