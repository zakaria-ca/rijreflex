import { useState } from 'react'
import { UserRound, LogOut } from 'lucide-react'
export function Profile({ email, open, signout, active }) {
  const [error, fail] = useState('')
  return (
    <div className="box account">
      <h3>
        <UserRound />
        {email ? 'Je account' : 'Je oefent als gast'}
      </h3>
      {email ? (
        <>
          <p>Ingelogd als {email}. Je voortgang wordt opgeslagen in je account.</p>
          <div className="actions">
            <button className="link" onClick={() => signout().catch((e) => fail(e.message))}>
              <LogOut size={20} />
              Uitloggen
            </button>
            <button className="minor underline" onClick={() => open('delete')}>
              Account verwijderen
            </button>
          </div>
          {error && <p role="alert">{error}</p>}
        </>
      ) : (
        <>
          <p>
            Je resultaten staan alleen in deze browser. Met een gratis account neem je ze mee naar een
            ander apparaat.
          </p>
          <div className="actions">
            <a className="btn" href="#registreren">
              Account maken
            </a>
            <a className="link" href="#inloggen">
              Inloggen
            </a>
            {active && (
              <button className="minor underline" onClick={() => open('clear')}>
                Voortgang wissen
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
