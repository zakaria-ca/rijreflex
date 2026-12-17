import { useState } from 'react'
import { UserRound, LogOut } from 'lucide-react'
import { CopyResults } from './Backup'
import { importProgress } from './backup.js'
import { chatGPTSignOutPath } from './sites-auth.js'

export function Profile({ profile, open, progress, active, save, signout }) {
  const [notice, report] = useState('')
  const [error, warn] = useState('')
  const [working, wait] = useState(false)
  const { viewer, localGuest, removeLocal, unsubscribe, saving } = profile
  async function restore(incoming) {
    const success = await save((current) => importProgress(current, incoming))
    if (success === false)
      throw Error('Opslaan is niet bevestigd. Controleer je verbinding en probeer opnieuw.')
  }
  async function addGuest() {
    warn('')
    wait(true)
    try {
      await restore(localGuest)
      const removed = await removeLocal(localGuest)
      report(
        removed
          ? 'Je gastresultaten zijn toegevoegd. Je bestaande lesresultaten zijn behouden.'
          : 'Je resultaten zijn toegevoegd. De gastkopie is intussen gewijzigd en blijft op dit apparaat staan.',
      )
    } catch (e) {
      warn(e.message)
    } finally {
      wait(false)
    }
  }
  return (
    <section className="box account">
      <h3>
        <UserRound />
        {viewer ? 'Je account' : 'Je oefent als gast'}
      </h3>
      {viewer ? (
        <>
          <p>
            Je bent ingelogd met ChatGPT
            {viewer.email && (
              <>
                {' '}
                als <strong>{viewer.email}</strong>
              </>
            )}
            . Gebruik op je andere apparaat hetzelfde account.
          </p>
          <p className="note" role="status">
            {saving}
          </p>
          {localGuest && (
            <div className="self">
              <strong>Heb je hier al geoefend?</strong>
              <p>
                Er staan gastresultaten op dit apparaat. Neem ze alleen over als ze van jou zijn. Wat je
                al in je account hebt afgerond blijft behouden.
              </p>
              <button className="btn" disabled={working} onClick={addGuest}>
                Mijn gastresultaten overnemen
              </button>
            </div>
          )}
          {notice && (
            <p className="confirmation" role="status">
              {notice}
            </p>
          )}
          {viewer.subscribed && (
            <p>
              Je staat op de wachtlijst voor Rijreflex Compleet.{' '}
              <button className="underline" onClick={() => unsubscribe().catch((e) => warn(e.message))}>
                Afmelden voor de wachtlijst
              </button>
            </p>
          )}
        </>
      ) : (
        <>
          <p>
            Je antwoorden staan alleen in deze browser. Log in om verder te leren op je andere apparaten.
          </p>
          <a className="btn" href="#inloggen">
            Inloggen
          </a>
        </>
      )}
      <CopyResults progress={progress} onImport={restore} />
      <div className="actions">
        {viewer ? (
          <>
            <a className="link" href={chatGPTSignOutPath()} target="_top" onClick={signout}>
              <LogOut size={18} />
              Uitloggen
            </a>
            <button className="minor underline" onClick={() => open('delete')}>
              Mijn gegevens verwijderen
            </button>
          </>
        ) : (
          active && (
            <button className="minor underline" onClick={() => open('clear')}>
              Voortgang wissen
            </button>
          )
        )}
      </div>
      {error && <p role="alert">{error}</p>}
    </section>
  )
}
