import { useEffect, useState, useRef } from 'react'
import {
  Check,
  Clock3,
  Brain,
  CalendarCheck,
  Lightbulb,
  RotateCcw,
  BookOpen,
  ClipboardCheck,
  ListChecks,
  X,
} from 'lucide-react'
import { lessons } from './lessons'
import { recall, transfer } from './transfer'
import { review, generateTest, questions, shuffle } from './practice'
import { answerChange, nextLesson } from './progress'
import { Profile } from '@profile'
import { Topics } from './Home'
import { Sign } from './Art'
import Scene from './Scene'
import { hints } from './hints'

function Back({ href = '#mijn', children = 'Mijn voortgang' }) {
  return (
    <a className="back link" href={href}>
      {children}
    </a>
  )
}
function Go({ href, children, onClick, alt = false }) {
  const props = {
    className: alt ? 'btn secondary' : 'btn',
    children,
  }
  return href ? <a href={href} {...props} /> : <button onClick={onClick} {...props} />
}

const resumeLabel = (draft) => 'Verder met vraag\u00a0' + (draft.length + 1) + '\u00a0van\u00a04'

function Lesson({ n, start, draft }) {
  const [unfold, reveal] = useState(false)
  const lesson = lessons[n]
  return (
    <div className="wrap section reading">
      <Back href="#lessen">Alle lessen</Back>
      <div className="box">
        <div className={'lessonhead color' + n}>
          <Sign n={n} />
          <div>{'Les\u00a0' + (n + 1) + '\u00a0van\u00a08 · 4\u00a0vragen'}</div>
          <h1>{lesson.title}</h1>
          <p>{lesson.intro}</p>
        </div>
        {draft && (
          <div className="resume">
            <Go onClick={() => start(draft)}>{resumeLabel(draft)}</Go>
            <p>Je eerdere antwoorden tellen mee. Je kunt de uitleg hieronder nog eens lezen.</p>
          </div>
        )}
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
        <div className="self">
          <h3>
            <Lightbulb /> In je eigen woorden
          </h3>
          <p>{recall[n].prompt}</p>
          <button className="underline" aria-expanded={unfold} onClick={() => reveal(!unfold)}>
            {unfold ? 'Verberg voorbeeld' : 'Bekijk voorbeeldantwoord'}
          </button>
          {unfold && <p>{recall[n].explanation}</p>}
        </div>
        <Go onClick={() => start(draft)}>{draft ? resumeLabel(draft) : 'Start de vragen'}</Go>
      </div>
    </div>
  )
}

function Quiz({ run, start, stop, save, today }) {
  const [pos, move] = useState(run.draft.length)
  const [results, set] = useState(run.draft)
  const [picked, pick] = useState(null)
  const [hint, showHint] = useState(false)
  const [order, reorder] = useState(() => shuffle([0, 1, 2]))
  const feedback = useRef(null)
  const heading = useRef(null)
  const { items, mode, n } = run
  const q = items[pos],
    total = items.length,
    done = pos === total
  const checked = results.length > pos
  const correct = results.filter(Boolean).length
  const wrong = items.filter((_, i) => !results[i])
  const title =
    mode === 'les'
      ? lessons[n].title
      : mode === 'week'
        ? 'Weekcheck'
        : mode === 'test'
          ? 'Oefentoets'
          : 'Herhaling'
  useEffect(() => {
    if (checked) {
      feedback.current?.focus({ preventScroll: true })
      feedback.current?.scrollIntoView({ block: 'nearest' })
    } else {
      window.scrollTo(0, 0)
      heading.current?.focus({ preventScroll: true })
    }
  }, [pos, checked])
  function choose(i) {
    if (checked) return
    const ok = i === q.answer
    set([...results, ok])
    save(answerChange(run, results, ok, today))
  }
  if (done)
    return (
      <div className="wrap section reading">
        <div className="box result">
          <i className="round">
            <ListChecks />
          </i>
          <p>{title}</p>
          <h1 ref={heading} tabIndex={-1}>
            {correct} van {total} goed
          </h1>
          <p>
            {wrong.length
              ? 'Lees de uitleg nog eens en bedenk welk detail je de volgende keer helpt.'
              : 'Mooi gedaan! Probeer bij de volgende rit als passagier hardop te voorspellen wat andere weggebruikers gaan doen.'}
          </p>
          {wrong.length > 0 && (
            <h2 className="listHead">
              {wrong.length === 1 ? 'Bekijk je fout' : 'Bekijk je ' + wrong.length + ' fouten'}
            </h2>
          )}
          {wrong.map((item) => (
            <details key={item.prompt}>
              <summary>{item.prompt}</summary>
              <p>
                <strong>{item.choices[item.answer]}</strong> — {item.explanation}{' '}
                <a href={'#les/' + (item.topic + 1)} onClick={stop}>
                  Naar de les
                </a>
              </p>
            </details>
          ))}
          {mode !== 'week' && (
            <div className="hint">
              <CalendarCheck />
              Je herhalingen staan in Mijn voortgang. Kom ook morgen terug om te oefenen.
            </div>
          )}
          <div className="actions">
            {wrong.length > 0 && mode !== 'week' ? (
              <Go onClick={() => start('fouten', wrong)}>Oefen je fouten</Go>
            ) : mode === 'les' && n < 7 ? (
              <Go href={'#les/' + (n + 2)}>Volgende les</Go>
            ) : (
              <Go href="#lessen">Bekijk de lessen</Go>
            )}
            <a className="link" href="#mijn">
              Mijn voortgang
            </a>
          </div>
        </div>
      </div>
    )
  return (
    <div className="wrap section quiz">
      <div className="row topLine">
        <strong>{title}</strong>
        <button className="link" onClick={stop}>
          Stoppen <X size={19} />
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
        <div className={q.scene != null ? 'withScene' : ''}>
          {q.scene != null && (
            <div className="scene">
              <Scene index={q.scene} revealed={checked} />
            </div>
          )}
          <div className="choices" role="group" aria-label="Kies je antwoord" key={pos}>
            {order.map((i, j) => (
              <button
                key={i}
                disabled={checked}
                className={checked ? (q.answer === i ? 'good' : i === picked ? 'bad' : '') : ''}
                onClick={() => {
                  pick(i)
                  choose(i)
                }}
              >
                <span>
                  {checked && q.answer === i ? (
                    <Check size={18} />
                  ) : checked && picked === i ? (
                    <X size={18} />
                  ) : (
                    ['A', 'B', 'C'][j]
                  )}
                </span>
                {q.choices[i]}
              </button>
            ))}
          </div>
        </div>
        {!checked && mode !== 'week' && mode !== 'test' && (
          <div className="hintArea">
            <button className="link" aria-expanded={hint} onClick={() => showHint(!hint)}>
              <Lightbulb size={19} />
              {hint ? 'Verberg hint' : 'Geef een hint'}
            </button>
            {hint && <p className="hint">{hints[q.key]}</p>}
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
            <div id="feedback-text" className={'self ' + (results[pos] ? 'good' : 'bad')}>
              <strong>{results[pos] ? 'Dat klopt!' : 'Nog niet helemaal'}</strong>
              {!results[pos] && (
                <p>
                  Het juiste antwoord is <b>{q.choices[q.answer]}</b>.
                </p>
              )}
              <p>{q.explanation}</p>
            </div>
            <Go
              onClick={() => {
                move(pos + 1)
                showHint(false)
                reorder(shuffle([0, 1, 2]))
              }}
            >
              {pos + 1 === total ? 'Bekijk resultaat' : 'Volgende vraag'}
            </Go>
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

function Dashboard({ progress, email, open, signout, today, save, profile }) {
  const { due, mistakes, next } = review(progress.cards, today)

  const count = Object.keys(progress.scores).length
  const remaining = progress.started == null ? null : 7 - (today - progress.started)
  const active = progress.started != null
  const n = nextLesson(progress)
  return (
    <div className="wrap section dashboard">
      <h1>Mijn Rijreflex</h1>
      <div className="grid">
        <article className="box wide">
          <h3>
            <BookOpen /> Jouw lessen
          </h3>
          <p>{count} van 8 lessen afgerond</p>
          <progress value={count} max="8" aria-label="Lessen afgerond" />
          {n !== -1 ? (
            <>
              <strong>
                Les {n + 1} · {lessons[n].title}
              </strong>
              <Go href={'#les/' + (n + 1)}>
                {progress.drafts?.[n]
                  ? 'Verder met vraag ' + (progress.drafts[n].length + 1)
                  : active
                    ? 'Verder leren'
                    : 'Start de eerste les'}
              </Go>
            </>
          ) : (
            <Go href="#lessen">Bekijk al je resultaten</Go>
          )}
        </article>
        <article className="box dark">
          <h3>
            <RotateCcw /> Slim herhalen
          </h3>
          <p>
            {due.length ? due.length + (due.length === 1 ? ' vraag' : ' vragen') + ' te herhalen. ' : ''}
            {agenda(next)} {mistakes.length > 0 && 'Je kunt ook direct je fouten oefenen.'}
          </p>
          <Go href="#herhalen">Mijn herhalingen</Go>
        </article>
        <article className="box">
          <h3>
            <ClipboardCheck /> Oefentoets
          </h3>
          <p>
            {progress.test == null
              ? 'Test wat je kent met tien vragen uit verschillende lessen.'
              : 'Laatste score op de gemengde toets: ' + progress.test + ' van 10 goed.'}
          </p>
          <Go href="#oefentoets">Naar de oefentoets</Go>
        </article>
        <article className="box">
          <h3>
            <CalendarCheck /> Weekcheck
          </h3>
          <p>
            {progress.week != null
              ? 'Je haalde ' + progress.week + ' van 8 bij de weekcheck.'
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

export function School(props) {
  const { progress, route, today } = props
  const [run, play] = useState(null)
  const runId = useRef(0)
  const { due, mistakes, next } = review(progress.cards, today)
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
  if (route === 'mijn') return <Dashboard {...props} />
  if (route === 'lessen')
    return (
      <div className="wrap section all">
        <Back href="#home">Home</Back>
        <h1>Alle theorielessen</h1>
        <p>Kies een onderwerp en oefen met vier vragen per les.</p>
        <Topics scores={progress.scores} all />
        <Go href="#mijn">Mijn voortgang</Go>
      </div>
    )
  if (/^les\/[1-8]$/.test(route)) {
    const n = Number(route.split('/')[1]) - 1
    return (
      <Lesson
        n={n}
        draft={progress.drafts?.[n]}
        start={(draft) =>
          start(
            'les',
            questions.filter((q) => q.topic === n),
            n,
            draft,
          )
        }
      />
    )
  }
  const wait = progress.started == null ? null : progress.started + 7 - today
  const known = ['herhalen', 'oefentoets', 'weekcheck'].includes(route)
  return (
    <div className="wrap section reading">
      {known ? <Back /> : <Back href="#home">Home</Back>}
      <div className="box introduction">
        {route === 'herhalen' ? (
          <>
            <i className="round">
              <RotateCcw />
            </i>
            <h1>Slim herhalen</h1>
            <p>
              {agenda(next)} Een goede herhaling vergroot de tussenpoos van één naar drie, zeven en
              uiteindelijk veertien dagen. Na een fout begin je weer met één dag.
            </p>
            {due.length > 0 && (
              <Go
                onClick={() =>
                  start(
                    'herhalen',
                    shuffle(due.slice(0, 10)).map((k) => questions[k]),
                  )
                }
              >
                Herhaal {Math.min(10, due.length)} {due.length === 1 ? 'vraag' : 'vragen'}
              </Go>
            )}
            {mistakes.length > 0 && (
              <Go
                alt
                onClick={() =>
                  start(
                    'fouten',
                    shuffle(mistakes).map((k) => questions[k]),
                  )
                }
              >
                Oefen je fouten ({mistakes.length})
              </Go>
            )}
            {!due.length && !mistakes.length && <Go href="#lessen">Kies een les</Go>}
          </>
        ) : route === 'oefentoets' ? (
          <>
            <i className="round">
              <ClipboardCheck />
            </i>
            <h1>Oefentoets</h1>
            <p>
              Wat weet je al? Oefen met tien vragen uit alle acht lessen. Je krijgt per vraag uitleg en
              aan het einde zie je je score. Er is geen tijdslimiet.
            </p>
            <div className="hint">
              <Clock3 />
              Ongeveer 5 minuten · Eigen oefenvragen, geen officieel CBR-examen.
            </div>
            <Go
              onClick={() =>
                start(
                  'test',
                  generateTest().map((k) => questions[k]),
                )
              }
            >
              Start oefentoets
            </Go>
          </>
        ) : route === 'weekcheck' ? (
          <>
            <i className="round">
              <Brain />
            </i>
            <h1>Weekcheck</h1>
            <p>
              Eén week na je eerste oefenvraag test je je kennis met acht andere verkeerssituaties. Zo
              ontdek je welke regels je ook na een tijdje kunt toepassen.
            </p>
            {wait === null || wait > 0 ? (
              <>
                <div className="hint">
                  <CalendarCheck />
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
