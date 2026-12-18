import { examples } from './demo.js'

// Alleen een weergavekeuze in deze les. Dit verleent geen abonnementsrechten.
export default function Explanation({ question, picked, pro, setPro }) {
  const example = examples.get(question.key)
  if (!example || !example[picked]) return null
  return (
    <section className="depth" aria-label="Uitlegniveau">
      <div className="depth-switch">
        <button type="button" aria-pressed={!pro} onClick={() => setPro(false)}>Basis</button>
        <button type="button" aria-pressed={pro} onClick={() => setPro(true)}>Pro-demo</button>
      </div>
      <div aria-live="polite">
        {pro ? (
          <>
            <strong>{picked === question.answer ? 'Waarom je keuze klopt' : 'Waar gaat het mis?'}</strong>
            <p>{example[picked]}</p>
            <p><b>Voor onderweg</b> · {example[3]}</p>
            <small>Demo van AI-uitleg · Vooraf geschreven, zonder AI-verbinding.</small>
          </>
        ) : <p>Met Basis krijg je de uitleg hierboven. Probeer de Pro-demo voor extra uitleg bij jouw keuze in deze les.</p>}
      </div>
    </section>
  )
}
