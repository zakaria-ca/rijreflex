import basis from './leerstof/basis.js'
import kruispunten from './leerstof/kruispunten.js'
import wegen from './leerstof/wegen.js'
import gevaar from './leerstof/gevaar.js'
import bestuurder from './leerstof/bestuurder.js'
import techniek from './leerstof/techniek.js'

// Elke les heeft een vast id. Opgeslagen scores en concepten verwijzen naar dat id,
// dus een les verplaatsen in het leerpad kan, een id hergebruiken nooit.
export const lessons = [...basis, ...kruispunten, ...wegen, ...gevaar, ...bestuurder, ...techniek].sort(
  (a, b) => a.id - b.id,
)
lessons.forEach((lesson, i) => {
  if (lesson.id !== i) throw Error('Les ' + i + ' ontbreekt of staat dubbel.')
})

// Het leerpad volgt het Nationaal Leerplan Rijopleiding: eerst de basisregels, dan de weg op,
// daarna gevaar, de bestuurder zelf en de auto.
export const modules = [
  {
    id: 'kruispunten',
    title: 'Voorrang en kruispunten',
    text: 'Wie mag er eerst? Van gelijkwaardige kruispunten tot rotondes en hulpdiensten.',
    lessons: [0, 1, 8, 9, 13],
  },
  {
    id: 'borden',
    title: 'Borden en markeringen',
    text: 'Lees in één oogopslag wat borden, lichten en strepen van je vragen.',
    lessons: [2, 11, 10],
  },
  {
    id: 'onderweg',
    title: 'Onderweg',
    text: 'Snelheid, rijstroken, inhalen, de snelweg, de stad, het spoor en parkeren.',
    lessons: [12, 3, 4, 15, 14, 16, 5],
  },
  {
    id: 'gevaar',
    title: 'Gevaar en zicht',
    text: 'Zie gevaar aankomen bij kwetsbare weggebruikers, slecht zicht en slecht weer.',
    lessons: [17, 18, 6, 20],
  },
  {
    id: 'bestuurder',
    title: 'Jij achter het stuur',
    text: 'Afleiding, alcohol, vermoeidheid en de regels voor je rijbewijs.',
    lessons: [7, 19, 21],
  },
  {
    id: 'auto',
    title: 'Auto, pech en milieu',
    text: 'Rijhulpsystemen, aanhangers, pech, ongevallen en zuinig rijden.',
    lessons: [22, 23, 24, 25],
  },
]

export const order = modules.flatMap((m) => m.lessons)
if (order.length !== lessons.length || new Set(order).size !== lessons.length)
  throw Error('Het leerpad moet elke les precies één keer bevatten.')

const moduleOf = new Map(modules.flatMap((m) => m.lessons.map((id) => [id, m])))
export const lessonModule = (id) => moduleOf.get(id)
// Lesnummer zoals de leerling het ziet: de plek in het leerpad.
export const lessonNumber = (id) => order.indexOf(id) + 1
export const nextInOrder = (id) => order[order.indexOf(id) + 1]
export const lessonHref = (id) => '#les/' + lessons[id].slug

// Oude links (#les/1 tot en met #les/8) blijven naar dezelfde les gaan.
export function lessonFromRoute(route) {
  const match = /^les\/([a-z0-9-]+)$/.exec(route)
  if (!match) return null
  if (/^[1-8]$/.test(match[1])) return Number(match[1]) - 1
  const lesson = lessons.find((l) => l.slug === match[1])
  return lesson ? lesson.id : null
}

// Het deel van de pagina waar een route naartoe scrolt. Zonder doel begint de pagina bovenaan.
export function anchor(route) {
  if (['vragen', 'pakketten'].includes(route)) return route
  const [page, id] = route.split('/')
  if (page === 'lessen' && modules.some((m) => m.id === id)) return 'module-' + id
  return null
}
