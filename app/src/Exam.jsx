import { useEffect, useRef, useState } from 'react'
import { generateExam, scoreExam, clock, examSize, examMinutes, examPass, examKijk } from './exam'
import { examChange } from './progress'
import { lessonHref, lessons } from './lessons'
import { Media } from './Media'

const letters = ['A', 'B', 'C']

export function Exam({ save, today }) {
  const [exam, setExam] = useState(null)
  const [done, finish] = useState(null)
  if (done) return <ExamResult {...done} again={() => (finish(null), setExam(generateExam()))} />
  if (exam)
    return (
      <ExamRun
        items={exam}
        stop={() => setExam(null)}
        submit={(answers, left) => {
          // De uitslag gaat naar Mijn voortgang en je fouten komen terug bij slim herhalen.
          save?.(examChange(exam, answers, scoreExam(exam, answers).correct, today))
          finish({ items: exam, answers, left })
          setExam(null)
          window.scrollTo(0, 0)
        }}
      />
    )
  return (
    <div className="wrap section reading">
      <a className="back link" href="#home">
        Home
      </a>
      <div className="box introduction">
        <span className="overline">Oefenexamen</span>
        <h1>Oefen zoals op het examen</h1>
        <p>
          Je krijgt {examSize} vragen uit alle {lessons.length} lessen en {examMinutes} minuten de tijd.
          Daar zitten {examKijk} bewegende verkeerssituaties bij. Je ziet pas aan het einde welke
          antwoorden goed waren. Je kunt tussendoor terug naar een vraag om je antwoord te veranderen.
        </p>
        <ul className="facts">
          <li>
            <b>{examSize}</b> vragen
          </li>
          <li>
            <b>{examMinutes}</b> minuten
          </li>
          <li>
            <b>{examPass}</b> goed om te slagen
          </li>
        </ul>
        <div className="hint">
          Net als het theorie-examen auto van het CBR sinds april 2025: {examSize} vragen, {examMinutes}{' '}
          minuten en {examPass} goed om te slagen. De vragen zijn eigen oefenvragen van Rijreflex, geen
          officiële CBR-vragen. Je uitslag zie je terug bij Mijn voortgang.
        </div>
        <div className="actions">
          <button className="btn" onClick={() => (setExam(generateExam()), window.scrollTo(0, 0))}>
            Start oefenexamen
          </button>
          <a className="link" href="#oefentoets">
            Liever eerst de oefentoets
          </a>
        </div>
      </div>
    </div>
  )
}

function ExamRun({ items, submit, stop }) {
  const [answers, setAnswers] = useState(() => items.map(() => null))
  const [pos, move] = useState(0)
  // Bij een bewegende situatie kies je pas als het beeld stilstaat.
  const [ready, setReady] = useState(() => !items[0].kijk)
  const [left, tick] = useState(examMinutes * 60)
  const end = useRef(Date.now() + examMinutes * 60 * 1000)
  const heading = useRef(null)
  const latest = useRef(answers)
  latest.current = answers
  useEffect(() => {
    const timer = setInterval(() => {
      const s = Math.round((end.current - Date.now()) / 1000)
      tick(s)
      if (s <= 0) {
        clearInterval(timer)
        submit(latest.current, 0)
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [pos])
  const q = items[pos]
  const open = answers.filter((a) => a === null).length
  function go(i) {
    move(i)
    setReady(!items[i].kijk || answers[i] !== null)
  }
  function choose(i) {
    const next = answers.slice()
    next[pos] = i
    setAnswers(next)
  }
  function hand() {
    if (open && !confirmSubmit(open)) return
    submit(answers, left)
  }
  return (
    <div className="wrap section quiz exam">
      <div className="row topLine">
        <strong>Oefenexamen</strong>
        <span className={'timer' + (left <= 60 ? ' low' : '')} role="timer" aria-label="Resterende tijd">
          {clock(left)}
        </span>
      </div>
      <div className="box">
        <div className="row">
          <strong>
            Vraag {pos + 1} van {items.length}
          </strong>
          <span>{items.length - open} beantwoord</span>
        </div>
        <progress value={items.length - open} max={items.length} aria-label="Beantwoord" />
        <h1 ref={heading} tabIndex={-1}>
          {q.prompt}
        </h1>
        <div className={q.scene != null || q.sign || q.kijk ? 'withMedia' : ''}>
          <Media
            q={q}
            checked={false}
            replay={false}
            onFreeze={() => setReady(true)}
            key={'beeld' + pos}
          />
          <div className="choices" role="radiogroup" aria-label="Kies je antwoord" key={'keuzes' + pos}>
            {q.order.map((i, j) => (
              <button
                type="button"
                key={i}
                role="radio"
                aria-checked={answers[pos] === i}
                className={answers[pos] === i ? 'picked' : ''}
                disabled={!ready}
                onClick={() => choose(i)}
              >
                <span>{letters[j]}</span>
                {q.choices[i]}
              </button>
            ))}
          </div>
        </div>
        <div className="examNav">
          <button
            type="button"
            className="btn secondary"
            disabled={pos === 0}
            onClick={() => go(pos - 1)}
          >
            Vorige
          </button>
          {pos + 1 < items.length ? (
            <button type="button" className="btn blue" onClick={() => go(pos + 1)}>
              Volgende
            </button>
          ) : (
            <button className="btn" onClick={hand}>
              Inleveren
            </button>
          )}
        </div>
      </div>
      <div className="box overview">
        <div className="row">
          <strong>Overzicht</strong>
          <button className="link" onClick={hand}>
            Inleveren
          </button>
        </div>
        <ol className="dots">
          {items.map((_, i) => (
            <li key={i}>
              <button
                className={(answers[i] !== null ? 'filled' : '') + (i === pos ? ' here' : '')}
                aria-current={i === pos ? 'step' : undefined}
                aria-label={'Vraag ' + (i + 1) + (answers[i] !== null ? ', beantwoord' : ', open')}
                onClick={() => go(i)}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
        <button className="link stopExam" onClick={stop}>
          Stoppen zonder uitslag
        </button>
      </div>
    </div>
  )
}

function confirmSubmit(open) {
  return window.confirm(
    open === 1
      ? 'Je hebt nog 1 vraag open. Wil je toch inleveren?'
      : 'Je hebt nog ' + open + ' vragen open. Wil je toch inleveren?',
  )
}

function ExamResult({ items, answers, left, again }) {
  const { correct, total, passed, modules } = scoreExam(items, answers)
  const heading = useRef(null)
  useEffect(() => heading.current?.focus({ preventScroll: true }), [])
  const wrong = items.map((q, i) => [q, answers[i]]).filter(([q, a]) => a !== q.answer)
  return (
    <div className="wrap section reading">
      <div className={'box result examResult ' + (passed ? 'passed' : 'failed')}>
        <span className="overline">Uitslag oefenexamen</span>
        <h1 ref={heading} tabIndex={-1}>
          {passed ? 'Geslaagd!' : 'Nog niet geslaagd'}
        </h1>
        <p className="scoreLine">
          <b>
            {correct} van {total}
          </b>{' '}
          goed · nodig: {examPass}
          {left === 0 ? ' · de tijd was om' : ' · tijd over: ' + clock(left)}
        </p>
        <h2 className="listHead">Per module</h2>
        <ul className="topicScores">
          {modules
            .filter((t) => t.total)
            .map((t) => (
              <li key={t.title}>
                <span>{t.title}</span>
                <span>
                  {t.correct}/{t.total}
                </span>
                <span className="bar" aria-hidden="true">
                  <i style={{ width: (t.correct / t.total) * 100 + '%' }} />
                </span>
              </li>
            ))}
        </ul>
        {wrong.length > 0 && (
          <h2 className="listHead">
            {wrong.length === 1 ? 'Bekijk je fout' : 'Bekijk je ' + wrong.length + ' fouten'}
          </h2>
        )}
        {wrong.map(([q, a]) => (
          <details key={q.id}>
            <summary>{q.prompt}</summary>
            <p>
              {a === null ? 'Niet beantwoord. ' : 'Jij koos: ' + q.choices[a] + '. '}
              Goed is: <strong>{q.choices[q.answer]}</strong> — {q.explanation}{' '}
              <a href={lessonHref(q.topic)}>Naar de les</a>
            </p>
          </details>
        ))}
        <div className="actions">
          <button className="btn" onClick={again}>
            Nieuw oefenexamen
          </button>
          <a className="link" href="#lessen">
            Naar de lessen
          </a>
        </div>
      </div>
    </div>
  )
}
