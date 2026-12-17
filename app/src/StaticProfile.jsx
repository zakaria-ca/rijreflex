import { UserRound } from 'lucide-react'
import { schoolUrl } from './edition.js'
import { CopyResults } from './Backup'
import { importProgress } from './backup.js'
export function Profile({ active, open, progress, save }) {
  return (
    <div className="box account">
      <h3>
        <UserRound />
        Je oefent als gast
      </h3>
      <p>
        Je resultaten staan alleen in deze browser. Bewaar een kopie om op een ander apparaat verder te
        gaan.
      </p>
      {schoolUrl && (
        <p>
          In de <a href={schoolUrl + '#inloggen'}>leeromgeving met inloggen</a> kun je je kopie via Mijn
          voortgang openen. Daarna kun je op elk apparaat verder met hetzelfde account.
        </p>
      )}
      <CopyResults
        progress={progress}
        onImport={async (incoming) => {
          if ((await save((latest) => importProgress(latest, incoming))) === false)
            throw Error('Je voortgang is gewijzigd. Open de kopie opnieuw.')
        }}
      />
      {active && (
        <div className="actions">
          <button className="minor underline" onClick={() => open('clear')}>
            Voortgang wissen
          </button>
        </div>
      )}
    </div>
  )
}
