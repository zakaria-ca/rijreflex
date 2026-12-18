import { useRef, useEffect } from 'react'
import { X } from 'lucide-react'
import { lessonHref, order } from './lessons'
export function Dialog({ type, close, save }) {
  const ref = useRef()
  useEffect(() => {
    const d = ref.current
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="dialogBody">
        <button className="close" aria-label="Sluiten" onClick={close}>
          <X />
        </button>
        {type === 'uitleg' ? (
          <>
            <h2 id="modalTitle">Zo werkt Rijreflex</h2>
            {[
              [
                'Voorspel en leer',
                'Elke les begint met één vraag: voorspel wat goed is. Lees daarna de korte uitleg en zeg de regel in je eigen woorden.',
              ],
              [
                'Oefen met zekerheid',
                'Beantwoord acht vragen en zeg bij elke vraag of je het zeker weet. Een fout die je zeker wist, is een blinde vlek. Die oefen je extra.',
              ],
              [
                'Herhaal en train je blik',
                'Vragen komen terug na 1, 3, 7 en 14 dagen. Met de kijktraining en het oefenexamen test je jezelf zoals bij het CBR.',
              ],
            ].map(([title, text], i) => (
              <div className="step" key={title}>
                <i className="round" aria-hidden="true">
                  {i + 1}
                </i>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </div>
            ))}
            <a className="btn" href={lessonHref(order[0])} onClick={close}>
              Start gratis proefles
            </a>
          </>
        ) : type === 'clear' ? (
          <>
            <h2 id="modalTitle">Opnieuw beginnen?</h2>
            <p>Al je gastresultaten en herhalingen in deze browser worden verwijderd.</p>
            <button
              className="btn danger"
              onClick={() => {
                save({ scores: {}, cards: {}, started: null, test: null, week: null, lastLesson: null })
                close()
              }}
            >
              Voortgang wissen
            </button>
          </>
        ) : null}
      </div>
    </dialog>
  )
}

export function Policy({ route }) {
  return (
    <div className="section wrap reading">
      <div className="box prose">
        {route === 'privacy' ? (
          <>
            {' '}
            <h1>Privacy</h1>
            <p>
              Deze oefenversie slaat je antwoorden en resultaten alleen in je eigen browser op. Als je
              browsergegevens wist, verdwijnt ook je voortgang. De hostingdienst verwerkt technische
              informatie om de pagina te tonen en de toegang te beveiligen.
            </p>
            <p>
              Een gedownloade kopie bevat alleen je lesresultaten en herhalingen. Bewaar die zelf op een
              veilige plek. Je kunt je resultaten in de browser wissen via{' '}
              <a href="#mijn">Mijn voortgang</a>.
            </p>
          </>
        ) : (
          <>
            <h1>Gebruiks&shy;voorwaarden</h1>
            <p>
              Je kunt deze oefencursus gratis gebruiken voor persoonlijke studie. De lessen en
              zelfgeschreven oefenvragen behandelen een selectie van de Nederlandse verkeersregels voor
              rijbewijs B. Ze vervangen geen volledige voorbereiding op het CBR-examen of praktijklessen.
              Controleer de actualiteit met je instructeur en gebruik de cursus alleen buiten het
              verkeer.
            </p>
            <p>Bij een overstap naar de aparte leeromgeving gelden de voorwaarden die je daar vindt.</p>
          </>
        )}
        <a className="link" href="#home">
          Terug naar Rijreflex
        </a>
      </div>
    </div>
  )
}
