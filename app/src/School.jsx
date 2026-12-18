import Explanation from './Explanation'
import { useEffect, useRef, useState } from 'react'
import { Check, X } from 'lucide-react'
import {
  lessons,
  modules,
  lessonModule,
  lessonNumber,
  nextInOrder,
  lessonHref,
  lessonFromRoute,
} from './lessons'
import { transfer } from './transfer'
import { review, generateTest, questions, byKey, lessonQuestions, lessonSize, shuffle } from './practice'
import { answerChange, nextLesson } from './progress'
import { Profile } from '@profile'
import { Topics } from './Home'
import { Media } from './Media'
import { Exam } from './Exam'
import { Signs } from './Signs'
import { examSize, examPass, examMinutes } from './exam'

const letters = ['A', 'B', 'C', 'D']
const kijkQuestions = questions.filter((q) => q.kijk)
const nbsp = '\u00a0'

function Back({ href = '#mijn', children = 'Mijn voortgang' }) {
  return (
    <a className="back link" href={href}>
      {children}
    </a>
  )
}
function Go({ href, children, onClick, alt = false, disabled }) {
  const props = {
    className: alt ? 'btn secondary' : 'btn',
    children,
  }
  return href ? (
    <a href={href} {...props} />
  ) : (
    <button type="button" onClick={onClick} disabled={disabled} {...props} />
  )
}

const resumeLabel = (draft, size) =>
  'Verder met vraag' + nbsp + (draft.length + 1) + nbsp + 'van' + nbsp + size

// Voorspel eerst: één vraag vóór de uitleg. Ook een foute gok helpt je de uitleg beter te onthouden.
function Predict({ q, guess, setGuess }) {
  const [order] = useState(() => shuffle(q.choices.map((_, i) => i)))
  const [ready, setReady] = useState(!q.kijk)
  return (
    <section className="predict" aria-labelledby="voorspel">
      <span className="overline">Stap 1 · Voorspel eerst</span>
      <h2 id="voorspel">Wat denk jij?</h2>
      <p className="muted">
        Gok gerust, ook als je het nog niet weet. Wie eerst voorspelt, onthoudt de uitleg beter. Het telt
        niet mee voor je score.
      </p>
      <p className="question">{q.prompt}</p>
      <Media q={q} checked={false} onFreeze={() => setReady(true)} />
      <div className="choices" role="radiogroup" aria-label="Jouw voorspelling">
        {order.map((i, j) => (
          <button
            type="button"
            key={i}
            role="radio"
            aria-checked={guess === i}
            className={guess === i ? 'picked' : ''}
            disabled={!ready}
            onClick={() => setGuess(i)}
          >
            <span>{letters[j]}</span>
            {q.choices[i]}
          </button>
        ))}
      </div>
      {guess != null && (
        <p className="note" aria-live="polite">
          Onthoud je keuze. Onderaan de les zie je of je gelijk had.
        </p>
      )}
    </section>
  )
}

function Lesson({ id, draft, score, start }) {
  const [unfold, reveal] = useState(false)
  const [guess, setGuess] = useState(null)
  const lesson = lessons[id]
  const module = lessonModule(id)
  const size = lessonSize(id)
  const first = lessonQuestions(id)[0]
  const fresh = !draft && score == null
  return (
    <div className="wrap section reading">
      <Back href={'#lessen/' + module.id}>{module.title}</Back>
      <article className="box lesson">
        <div className="lessonhead">
          <span className="overline">{module.title}</span>
          <div className="lessonMeta">
            {'Les' + nbsp + lessonNumber(id) + nbsp + 'van' + nbsp + lessons.length}
            {' · ' + size + nbsp + 'vragen'}
            {score != null && ' · ' + score + nbsp + 'van' + nbsp + size + nbsp + 'goed'}
          </div>
          <h1>{lesson.title}</h1>
          <p className="lead">{lesson.intro}</p>
        </div>
        {draft && (
          <div className="resume">
            <Go onClick={() => start(draft)}>{resumeLabel(draft, size)}</Go>
            <p>Je eerdere antwoorden tellen mee. Je kunt de uitleg hieronder nog eens lezen.</p>
          </div>
        )}
        {fresh && <Predict q={first} guess={guess} setGuess={setGuess} />}
        <section className="learn" aria-labelledby="uitleg">
          {fresh && <span className="overline">Stap 2 · Lees de uitleg</span>}
          <h2 id="uitleg" className={fresh ? '' : 'visually-hidden'}>
            Uitleg
          </h2>
          {lesson.sections.map(({ heading, text }, i) => (
            <div className="step" key={heading}>
              <i className="round" aria-hidden="true">
                {i + 1}
              </i>
              <div>
                <h3>{heading}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </section>
        <aside className="remember" aria-labelledby="onthoud">
          <h2 id="onthoud">Onthoud</h2>
          <ul>
            {lesson.remember.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </aside>
        {fresh && guess != null && (
          <div className={'self ' + (guess === first.answer ? 'good' : 'bad')} aria-live="polite">
            <strong>
              {guess === first.answer
                ? 'Goed voorspeld!'
                : 'Je voorspelling klopte niet. Dat is juist leerzaam.'}
            </strong>
            <p>
              Het antwoord is <b>{first.choices[first.answer]}</b>. {first.explanation}
            </p>
          </div>
        )}
        <div className="self recall">
          <h3>{fresh ? 'Stap 3 · Zeg het in je eigen woorden' : 'In je eigen woorden'}</h3>
          <p>{lesson.recall.prompt}</p>
          <label className="visually-hidden" htmlFor={'recall-' + id}>
            Jouw antwoord
          </label>
          <textarea
            id={'recall-' + id}
            rows="2"
            placeholder="Typ het kort voor jezelf. Dit wordt niet opgeslagen."
          />
          <button
            type="button"
            className="underline"
            aria-expanded={unfold}
            onClick={() => reveal(!unfold)}
          >
            {unfold ? 'Verberg voorbeeld' : 'Bekijk voorbeeldantwoord'}
          </button>
          {unfold && <p>{lesson.recall.explanation}</p>}
        </div>
        <div className="actions">
          <Go onClick={() => start(draft)}>
            {draft ? resumeLabel(draft, size) : 'Start de ' + size + ' vragen'}
          </Go>
          {nextInOrder(id) !== undefined && (
            <a className="link" href={lessonHref(nextInOrder(id))}>
              Volgende les: {lessons[nextInOrder(id)].title}
            </a>
          )}
        </div>
      </article>
    </div>
  )
}

const titles = {
  week: 'Weekcheck',
  test: 'Oefentoets',
  herhalen: 'Slim herhalen',
  fouten: 'Fouten oefenen',
  blind: 'Blinde vlekken',
  kijk: 'Kijktraining',
}

function feedbackText(correct, sure, keeps) {
  if (correct && sure) return ['Dat klopt!', null]
  if (correct)
    return [
      'Goed, maar je twijfelde',
      keeps ? 'Daarom komt deze vraag morgen nog een keer terug. Dan weet je het straks zeker.' : null,
    ]
  if (sure)
    return [
      'Blinde vlek gevonden',
      'Je wist het zeker, maar het klopt niet. Goed dat je dit nu ontdekt: zo’n fout onthoud je na de uitleg juist goed.' +
        (keeps ? ' We vragen deze vraag de komende tijd extra vaak.' : ''),
    ]
  return ['Nog niet helemaal', null]
}

function Quiz({ run, start, stop, save, today }) {
  const [pro, setPro] = useState(false)
  const [pos, move] = useState(run.draft.length)
  const [results, set] = useState(run.draft)
  const [sures, setSures] = useState([])
  const [picked, pick] = useState(null)
  // Bij een kijkvraag kies je pas als het beeld stilstaat.
  const [ready, setReady] = useState(() => !run.items[run.draft.length]?.kijk)
  const [hint, showHint] = useState(false)
  const feedback = useRef(null)
  const heading = useRef(null)
  const { items, mode, n } = run
  const q = items[pos]
  const total = items.length
  const done = pos === total
  const checked = results.length > pos
  const [order, reorder] = useState(() => shuffle((q || items[0]).choices.map((_, i) => i)))
  const correct = results.filter(Boolean).length
  const wrong = items.filter((_, i) => results[i] === false)
  const keeps = mode !== 'week'
  const title = mode === 'les' ? lessons[n].title : titles[mode]
  useEffect(() => {
    if (checked) {
      feedback.current?.focus({ preventScroll: true })
      feedback.current?.scrollIntoView({ block: 'nearest' })
    } else {
      window.scrollTo(0, 0)
      heading.current?.focus({ preventScroll: true })
    }
  }, [pos, checked])
  function check(sure) {
    if (checked || picked == null) return
    const ok = picked === q.answer
    set([...results, ok])
    const nextSures = sures.slice()
    nextSures[pos] = sure
    setSures(nextSures)
    save(answerChange(run, results, ok, today, sure))
  }
  function nextQuestion() {
    const following = items[pos + 1]
    move(pos + 1)
    pick(null)
    showHint(false)
    setReady(!following?.kijk)
    if (following) reorder(shuffle(following.choices.map((_, i) => i)))
  }

  if (done) {
    const blind = items.filter((_, i) => results[i] === false && sures[i] === true)
    const shaky = items.filter((_, i) => results[i] === true && sures[i] === false)
    const following = mode === 'les' ? nextInOrder(n) : undefined
    return (
      <div className="wrap section reading">
        <div className="box result">
          <span className="overline">{title}</span>
          <h1 ref={heading} tabIndex={-1}>
            {correct} van {total} goed
          </h1>
          <ul className="tally">
            <li className="good">
              <b>{correct}</b> goed
            </li>
            <li className="warn">
              <b>{shaky.length}</b> goed met twijfel
            </li>
            <li className="bad">
              <b>{blind.length}</b> {blind.length === 1 ? 'blinde vlek' : 'blinde vlekken'}
            </li>
          </ul>
          <p>
            {blind.length
              ? 'Een blinde vlek is een fout die je zeker wist. Die zijn het waardevolst om te oefenen: ze komen vaker terug bij slim herhalen.'
              : wrong.length
                ? 'Lees de uitleg bij je fouten nog eens en bedenk welk detail je de volgende keer helpt.'
                : 'Mooi gedaan! Probeer bij je volgende rit als passagier hardop te voorspellen wat andere weggebruikers gaan doen.'}
          </p>
          {wrong.length > 0 && (
            <h2 className="listHead">
              {wrong.length === 1 ? 'Bekijk je fout' : 'Bekijk je ' + wrong.length + ' fouten'}
            </h2>
          )}
          {wrong.map((item) => (
            <details key={item.key ?? item.prompt}>
              <summary>{item.prompt}</summary>
              <p>
                <strong>{item.choices[item.answer]}</strong> — {item.explanation}{' '}
                <a href={lessonHref(item.topic)} onClick={stop}>
                  Naar de les
                </a>
              </p>
            </details>
          ))}
          {keeps && (
            <div className="hint">
              Je herhalingen staan klaar bij Slim herhalen. Kom morgen terug: verspreid oefenen onthoud
              je het langst.
            </div>
          )}
          <div className="actions">
            {wrong.length > 0 && keeps ? (
              <Go onClick={() => start('fouten', wrong)}>Oefen je fouten tot ze zitten</Go>
            ) : following !== undefined ? (
              <Go href={lessonHref(following)}>Volgende les: {lessons[following].title}</Go>
            ) : (
              <Go href="#lessen">Bekijk het leerpad</Go>
            )}
            <a className="link" href="#mijn">
              Mijn voortgang
            </a>
          </div>
        </div>
      </div>
    )
  }

  const [label, extra] = checked
    ? feedbackText(results[pos], sures[pos], keeps && q.key !== undefined)
    : []
  return (
    <div className="wrap section quiz">
      <div className="row topLine">
        <strong>{title}</strong>
        <button type="button" className="link" onClick={stop}>
          Stoppen
        </button>
      </div>
      <div className="box">
        <div className="row">
          <strong>
            Vraag {pos + 1} van {total}
          </strong>
          <span>{correct} goed</span>
        </div>
        <progress value={pos + Number(checked)} max={total} aria-label="Voortgang" />
        <h1 ref={heading} tabIndex={-1}>
          {q.prompt}
        </h1>
        <div className={q.scene != null || q.sign || q.kijk ? 'withMedia' : ''}>
          <Media q={q} checked={checked} onFreeze={() => setReady(true)} key={'beeld' + pos} />
          <div>
            <div className="choices" role="radiogroup" aria-label="Kies je antwoord" key={pos}>
              {order.map((i, j) => (
                <button
                  type="button"
                  key={i}
                  role="radio"
                  aria-checked={picked === i}
                  disabled={checked || !ready}
                  className={
                    checked
                      ? q.answer === i
                        ? 'good'
                        : i === picked
                          ? 'bad'
                          : ''
                      : picked === i
                        ? 'picked'
                        : ''
                  }
                  onClick={() => pick(i)}
                >
                  <span>
                    {checked && q.answer === i ? (
                      <Check size={18} />
                    ) : checked && picked === i ? (
                      <X size={18} />
                    ) : (
                      letters[j]
                    )}
                  </span>
                  {q.choices[i]}
                </button>
              ))}
            </div>
            {!checked && (
              <div className="sure" role="group" aria-labelledby="zeker">
                <p id="zeker">
                  {picked == null
                    ? q.kijk && !ready
                      ? 'Kijk eerst naar de situatie.'
                      : 'Kies een antwoord. Daarna zeg je hoe zeker je bent.'
                    : 'Hoe zeker ben je?'}
                </p>
                <div className="sureButtons">
                  <button
                    type="button"
                    className="btn"
                    disabled={picked == null}
                    onClick={() => check(true)}
                  >
                    Zeker weten
                  </button>
                  <button
                    type="button"
                    className="btn tonal"
                    disabled={picked == null}
                    onClick={() => check(false)}
                  >
                    Ik twijfel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        {!checked && q.hint && mode !== 'week' && mode !== 'test' && (
          <div className="hintArea">
            <button type="button" className="link" aria-expanded={hint} onClick={() => showHint(!hint)}>
              {hint ? 'Verberg hint' : 'Geef een hint'}
            </button>
            {hint && <p className="hint">{q.hint}</p>}
          </div>
        )}
        {checked && (
          <div
            ref={feedback}
            tabIndex={-1}
            aria-labelledby="feedback-text"
            role="group"
            className="feedback"
          >
            <div
              id="feedback-text"
              className={
                'self ' + (results[pos] ? (sures[pos] ? 'good' : 'warn') : sures[pos] ? 'blind' : 'bad')
              }
            >
              <strong>{label}</strong>
              {extra && <p>{extra}</p>}
              {!results[pos] && (
                <p>
                  Het juiste antwoord is <b>{q.choices[q.answer]}</b>.
                </p>
              )}
              <p>{q.explanation}</p>
            </div>
            {mode === "les" && n === 0 && (
              <Explanation question={q} picked={picked} pro={pro} setPro={setPro} />
            )}
            <Go onClick={nextQuestion}>{pos + 1 === total ? 'Bekijk resultaat' : 'Volgende vraag'}</Go>
          </div>
        )}
      </div>
    </div>
  )
}

function agenda(next) {
  return next === null
    ? 'Je eerste herhaling staat klaar op de dag na je eerste vraag.'
    : next <= 0
      ? 'Er staan vragen voor je klaar.'
      : next === 1
        ? 'Morgen staan je volgende vragen klaar.'
        : 'Over ' + next + ' dagen staan je volgende vragen klaar.'
}

const percent = (part, whole) => Math.round((part / whole) * 100)

// Hoe goed schat je jezelf in? Vergelijk je score als je zeker was met je score als je twijfelde.
function Calibration({ conf }) {
  const [sureRight, sureWrong, doubtRight, doubtWrong] = Array.isArray(conf) ? conf : [0, 0, 0, 0]
  const sure = sureRight + sureWrong
  const doubt = doubtRight + doubtWrong
  if (sure + doubt < 5)
    return (
      <p>
        Zeg bij elke vraag of je het zeker weet of twijfelt. Na een paar vragen zie je hier hoe goed je
        jezelf inschat.
      </p>
    )
  return (
    <>
      <ul className="meter">
        {sure > 0 && (
          <li>
            <span>Als je het zeker wist</span>
            <b>{percent(sureRight, sure)}% goed</b>
            <span className="bar" aria-hidden="true">
              <i style={{ width: percent(sureRight, sure) + '%' }} />
            </span>
          </li>
        )}
        {doubt > 0 && (
          <li>
            <span>Als je twijfelde</span>
            <b>{percent(doubtRight, doubt)}% goed</b>
            <span className="bar warm" aria-hidden="true">
              <i style={{ width: percent(doubtRight, doubt) + '%' }} />
            </span>
          </li>
        )}
      </ul>
      <p>
        {sure >= 5 && percent(sureRight, sure) >= 90
          ? 'Als je zeker bent, klopt het bijna altijd. Je kent jezelf goed.'
          : 'Soms weet je iets zeker dat toch niet klopt. Juist die blinde vlekken oefen je extra.'}
      </p>
    </>
  )
}

function Dashboard({ progress, email, open, signout, today, save, profile, start }) {
  const { due, mistakes, blind, next } = review(progress.cards, today)
  const count = Object.keys(progress.scores).filter((id) => lessons[id]).length
  const remaining = progress.started == null ? null : 7 - (today - progress.started)
  const active = progress.started != null
  const n = nextLesson(progress)
  return (
    <div className="wrap section dashboard">
      <span className="overline">Mijn Rijreflex</span>
      <h1>Jouw leerpad</h1>
      <div className="grid">
        <article className="box wide path">
          <h2>
            {count} van {lessons.length} lessen gedaan
          </h2>
          <progress value={count} max={lessons.length} aria-label="Lessen gedaan" />
          <ul className="moduleBars">
            {modules.map((m) => {
              const done = m.lessons.filter((id) => progress.scores[id] != null).length
              return (
                <li key={m.id}>
                  <a href={'#lessen/' + m.id}>{m.title}</a>
                  <span>
                    {done}/{m.lessons.length}
                  </span>
                  <span className="bar" aria-hidden="true">
                    <i style={{ width: percent(done, m.lessons.length) + '%' }} />
                  </span>
                </li>
              )
            })}
          </ul>
          {n !== -1 ? (
            <div className="nextUp">
              <span>
                Les {lessonNumber(n)} · <strong>{lessons[n].title}</strong>
              </span>
              <Go href={lessonHref(n)}>
                {progress.drafts?.[n]
                  ? 'Verder met vraag ' + (progress.drafts[n].length + 1)
                  : active
                    ? 'Verder leren'
                    : 'Start de eerste les'}
              </Go>
            </div>
          ) : (
            <Go href="#lessen">Bekijk al je resultaten</Go>
          )}
        </article>
        <article className="box dark">
          <h2>Slim herhalen</h2>
          <p>
            {due.length ? due.length + (due.length === 1 ? ' vraag' : ' vragen') + ' te herhalen. ' : ''}
            {agenda(next)} {mistakes.length > 0 && 'Je kunt ook direct je fouten oefenen.'}
          </p>
          <Go href="#herhalen">Mijn herhalingen</Go>
        </article>
        <article className="box warm">
          <h2>Blinde vlekken</h2>
          <p>
            {blind.length
              ? blind.length +
                (blind.length === 1 ? ' vraag wist' : ' vragen wist') +
                ' je zeker, maar ze waren fout. Oefen ze tot ze echt zitten.'
              : 'Een blinde vlek is een fout die je zeker wist. Je hebt er nu geen. Mooi!'}
          </p>
          {blind.length > 0 && (
            <Go
              onClick={() =>
                start(
                  'blind',
                  shuffle(blind).map((k) => byKey.get(k)),
                )
              }
            >
              Oefen je blinde vlekken
            </Go>
          )}
        </article>
        <article className="box">
          <h2>Zo goed schat je jezelf in</h2>
          <Calibration conf={progress.conf} />
        </article>
        <article className="box mint">
          <h2>Kijktraining</h2>
          <p>
            {kijkQuestions.length} bewegende verkeerssituaties. Het beeld bevriest en jij voorspelt wat
            er gebeurt.
          </p>
          <Go href="#kijktraining">Naar de kijktraining</Go>
        </article>
        <article className="box">
          <h2>Oefenexamen</h2>
          <p>
            {progress.exam == null
              ? examSize + ' vragen in ' + examMinutes + ' minuten, net als bij het CBR.'
              : 'Laatste oefenexamen: ' +
                progress.exam +
                ' van ' +
                examSize +
                ' goed. ' +
                (progress.exam >= examPass ? 'Geslaagd!' : 'Nodig om te slagen: ' + examPass + '.')}
          </p>
          <Go href="#examen">Naar het oefenexamen</Go>
        </article>
        <article className="box">
          <h2>Oefentoets</h2>
          <p>
            {progress.test == null
              ? 'Tien vragen uit tien verschillende lessen, met uitleg na elke vraag.'
              : 'Laatste score op de gemengde toets: ' + progress.test + ' van 10 goed.'}
          </p>
          <a className="link" href="#oefentoets">
            Naar de oefentoets
          </a>
        </article>
        <article className="box">
          <h2>Weekcheck</h2>
          <p>
            {progress.week != null
              ? 'Je haalde ' + progress.week + ' van ' + transfer.length + ' bij de weekcheck.'
              : remaining == null
                ? 'Een week na je eerste vraag kun je acht nieuwe situaties proberen.'
                : remaining > 0
                  ? 'Over ' +
                    remaining +
                    (remaining === 1 ? ' dag' : ' dagen') +
                    ' kun je je kennis testen met acht nieuwe situaties.'
                  : 'De weekcheck is beschikbaar. Pas de regels toe in acht nieuwe situaties.'}
          </p>
          <a className="link" href="#weekcheck">
            Bekijk de weekcheck
          </a>
        </article>
      </div>
      <Profile {...{ progress, email, open, signout, active, save, profile }} />
    </div>
  )
}

function AllLessons({ progress }) {
  const count = Object.keys(progress.scores).filter((id) => lessons[id]).length
  return (
    <div className="wrap section all">
      <Back href="#home">Home</Back>
      <span className="overline">Leerpad</span>
      <h1>Alle theorielessen</h1>
      <p className="lead">
        {lessons.length} lessen in {modules.length} modules, samen {questions.length} oefenvragen. Volg
        het leerpad van boven naar beneden of kies zelf een onderwerp. Je hebt er nu {count} gedaan.
      </p>
      {modules.map((m, i) => {
        const done = m.lessons.filter((id) => progress.scores[id] != null).length
        return (
          <section key={m.id} id={'module-' + m.id} className={'module tone' + i}>
            <div className="moduleHead">
              <span className="moduleNum" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h2>{m.title}</h2>
                <p>{m.text}</p>
              </div>
              <span className="pill">
                {done}/{m.lessons.length} gedaan
              </span>
            </div>
            <Topics scores={progress.scores} drafts={progress.drafts} ids={m.lessons} />
          </section>
        )
      })}
      <div className="actions">
        <Go href="#mijn">Mijn voortgang</Go>
        <a className="link" href="#methode">
          Zo leer je met Rijreflex
        </a>
      </div>
    </div>
  )
}

function KijkPage({ start }) {
  return (
    <div className="wrap section reading">
      <Back href="#lessen/gevaar">Gevaar en zicht</Back>
      <div className="box introduction">
        <span className="overline">Kijktraining</span>
        <h1>Zie gevaar aankomen</h1>
        <p>
          Je ziet {kijkQuestions.length} bewegende verkeerssituaties van bovenaf. Op het spannendste
          moment bevriest het beeld. Jij voorspelt wat er gebeurt of wat je doet. Daarna zie je hoe het
          afloopt en waar je naar had moeten kijken.
        </p>
        <ul className="facts">
          <li>
            <b>{kijkQuestions.length}</b> situaties
          </li>
          <li>
            <b>5</b> minuten
          </li>
          <li>
            <b>1</b> vraag per situatie
          </li>
        </ul>
        <div className="hint">
          Uit onderzoek blijkt dat oefenen met voorspellen bij stilstaand beeld beginnende bestuurders
          helpt om gevaar eerder te zien. Het theorie-examen van het CBR werkt ook met zulke animaties.
        </div>
        <div className="actions">
          <Go onClick={() => start('kijk', shuffle(kijkQuestions))}>Start de kijktraining</Go>
          <a className="link" href={lessonHref(18)}>
            Eerst de les Gevaar herkennen
          </a>
        </div>
      </div>
    </div>
  )
}

const method = [
  [
    'Voorspel eerst',
    'Elke les begint met een vraag, nog vóór de uitleg. Gok gerust: ook als je het fout hebt, onthoud je de uitleg daarna beter. Je hersenen gaan dan actief op zoek naar het antwoord.',
    'Pan en Rivers (2023)',
  ],
  [
    'Haal het zelf op',
    'Je leert meer van een vraag beantwoorden dan van de tekst nog eens lezen. Daarom sluit elke les af met acht vragen en vraagt de les je om de regel in je eigen woorden te zeggen.',
    'Dunlosky e.a. (2013)',
  ],
  [
    'Zeker of twijfel',
    'Na elk antwoord zeg je of je het zeker weet. Een fout die je zeker wist, heet bij ons een blinde vlek. Zulke fouten onthoud je na uitleg juist goed, maar ze kunnen later terugkomen. Daarom oefen je ze extra.',
    'Butterfield en Metcalfe (2001), Butler e.a. (2011)',
  ],
  [
    'Gespreid herhalen',
    'Een vraag komt terug na één dag, dan na drie, zeven en veertien dagen. Bij een fout begin je weer bij één dag. Twijfelde je, dan zie je de vraag morgen nog eens.',
    'Dunlosky e.a. (2013)',
  ],
  [
    'Afwisselen',
    'De oefentoets en het oefenexamen husselen vragen uit verschillende lessen door elkaar. Zo leer je herkennen welke regel bij welke situatie hoort, net als in het echte verkeer.',
    'Dunlosky e.a. (2013)',
  ],
  [
    'Kijktraining',
    'Bewegende situaties bevriezen op het spannendste moment en jij voorspelt wat er gebeurt. Deze manier van trainen helpt beginnende bestuurders om gevaar eerder te zien.',
    'Horswill (2023), Prabhakharan e.a. (2024), Van der Kint e.a. (2024)',
  ],
]

function MethodPage() {
  return (
    <div className="wrap section reading">
      <Back href="#lessen">Alle lessen</Back>
      <div className="box introduction method">
        <span className="overline">Onze methode</span>
        <h1>Zo leer je met Rijreflex</h1>
        <p className="lead">
          Rijreflex gebruikt leertechnieken die in onderzoek steeds weer goed werken. Ze kosten soms wat
          meer moeite dan alleen lezen, maar je onthoudt de regels veel langer.
        </p>
        <ol className="methodList">
          {method.map(([title, text, source], i) => (
            <li key={title} className={'tone' + i}>
              <span className="moduleNum" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
                <small>Onderzoek: {source}</small>
              </div>
            </li>
          ))}
        </ol>
        <div className="hint">
          De lessen volgen de onderwerpen van het theorie-examen auto en het Nationaal Leerplan
          Rijopleiding. Rijreflex is onafhankelijk en maakt eigen oefenvragen, geen officiële CBR-vragen.
        </div>
        <div className="actions">
          <Go href="#lessen">Naar het leerpad</Go>
          <a className="link" href="#kijktraining">
            Probeer de kijktraining
          </a>
        </div>
      </div>
    </div>
  )
}

export function School(props) {
  const { progress, route, today, save } = props
  const [run, play] = useState(null)
  const runId = useRef(0)
  const { due, mistakes, blind, next } = review(progress.cards, today)
  function start(mode, items, n, draft = []) {
    play({
      mode,
      items,
      n,
      draft,
      score: progress.scores[n],
      attempt: progress.attempts?.[n],
      id: ++runId.current,
    })
    window.scrollTo(0, 0)
  }
  function stop() {
    play(null)
    window.scrollTo(0, 0)
  }
  if (run) return <Quiz {...props} key={run.id} run={run} start={start} stop={stop} />
  if (route === 'examen') return <Exam save={save} today={today} />
  if (route === 'borden') return <Signs />
  if (route === 'mijn') return <Dashboard {...props} start={start} />
  if (route === 'kijktraining') return <KijkPage start={start} />
  if (route === 'methode') return <MethodPage />
  if (route === 'lessen' || route.startsWith('lessen/')) return <AllLessons progress={progress} />
  const id = lessonFromRoute(route)
  if (id !== null)
    return (
      <Lesson
        key={id}
        id={id}
        draft={progress.drafts?.[id]}
        score={progress.scores[id]}
        start={(draft) => start('les', lessonQuestions(id), id, draft)}
      />
    )
  const wait = progress.started == null ? null : progress.started + 7 - today
  const known = ['herhalen', 'oefentoets', 'weekcheck'].includes(route)
  return (
    <div className="wrap section reading">
      {known ? <Back /> : <Back href="#home">Home</Back>}
      <div className="box introduction">
        {route === 'herhalen' ? (
          <>
            <span className="overline">Gespreid herhalen</span>
            <h1>Slim herhalen</h1>
            <p>
              {agenda(next)} Een goede herhaling vergroot de tussenpoos van één naar drie, zeven en
              uiteindelijk veertien dagen. Na een fout begin je weer met één dag.
            </p>
            <ul className="facts">
              <li>
                <b>{due.length}</b> klaar om te herhalen
              </li>
              <li>
                <b>{mistakes.length}</b> {mistakes.length === 1 ? 'fout' : 'fouten'}
              </li>
              <li>
                <b>{blind.length}</b> {blind.length === 1 ? 'blinde vlek' : 'blinde vlekken'}
              </li>
            </ul>
            <div className="actions">
              {due.length > 0 && (
                <Go
                  onClick={() =>
                    start(
                      'herhalen',
                      shuffle(due.slice(0, 10)).map((k) => byKey.get(k)),
                    )
                  }
                >
                  Herhaal {Math.min(10, due.length)} {due.length === 1 ? 'vraag' : 'vragen'}
                </Go>
              )}
              {blind.length > 0 && (
                <Go
                  alt
                  onClick={() =>
                    start(
                      'blind',
                      shuffle(blind).map((k) => byKey.get(k)),
                    )
                  }
                >
                  Oefen je blinde vlekken ({blind.length})
                </Go>
              )}
              {mistakes.length > 0 && (
                <Go
                  alt
                  onClick={() =>
                    start(
                      'fouten',
                      shuffle(mistakes).map((k) => byKey.get(k)),
                    )
                  }
                >
                  Oefen je fouten ({mistakes.length})
                </Go>
              )}
              {!due.length && !mistakes.length && !blind.length && <Go href="#lessen">Kies een les</Go>}
            </div>
          </>
        ) : route === 'oefentoets' ? (
          <>
            <span className="overline">Gemengd oefenen</span>
            <h1>Oefentoets</h1>
            <p>
              Wat weet je al? Oefen met tien vragen uit tien verschillende lessen. Je krijgt per vraag
              uitleg en aan het einde zie je je score. Er is geen tijdslimiet.
            </p>
            <div className="hint">
              Ongeveer 5 minuten · Eigen oefenvragen, geen officieel CBR-examen.
            </div>
            <Go
              onClick={() =>
                start(
                  'test',
                  generateTest().map((k) => byKey.get(k)),
                )
              }
            >
              Start oefentoets
            </Go>
          </>
        ) : route === 'weekcheck' ? (
          <>
            <span className="overline">Na een week</span>
            <h1>Weekcheck</h1>
            <p>
              Eén week na je eerste oefenvraag test je je kennis met {transfer.length} andere
              verkeerssituaties. Zo ontdek je welke regels je ook na een tijdje kunt toepassen.
            </p>
            {wait === null || wait > 0 ? (
              <>
                <div className="hint">
                  {wait === null
                    ? 'Beantwoord eerst een oefenvraag.'
                    : 'Nog ' + wait + (wait === 1 ? ' dag' : ' dagen') + ' tot de weekcheck.'}
                </div>
                <Go href="#lessen">Naar je lessen</Go>
              </>
            ) : (
              <Go onClick={() => start('week', shuffle(transfer.map((q, topic) => ({ ...q, topic }))))}>
                {progress.week == null ? 'Start weekcheck' : 'Doe de weekcheck opnieuw'}
              </Go>
            )}
          </>
        ) : (
          <>
            <h1>Pagina niet gevonden</h1>
            <p>
              Deze pagina bestaat niet of is verplaatst. Kies een les of ga terug naar de startpagina.
            </p>
            <div className="actions">
              <Go href="#home">Naar de startpagina</Go>
              <Go href="#lessen" alt>
                Alle lessen
              </Go>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
