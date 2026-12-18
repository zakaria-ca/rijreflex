import { useId, useState } from 'react'
import { Download, FolderOpen } from 'lucide-react'
import { backupText, restoreText } from './backup.js'

export function CopyResults({ progress, onImport }) {
  const [candidate, select] = useState(null)
  const [error, warn] = useState('')
  const [expanded, toggle] = useState(false)
  const [working, wait] = useState(false)
  const [status, inform] = useState('')
  const [chosen, name] = useState('')
  const id = useId()
  async function load(e) {
    warn('')
    inform('')
    select(null)
    const file = e.target.files?.[0]
    name(file?.name || '')
    if (!file) return
    if (file.size > 24576) return warn('Kies een klein voortgangsbestand van Rijreflex.')
    try {
      select(restoreText(await file.text()))
    } catch (e) {
      warn(e.message)
    }
  }
  async function apply() {
    wait(true)
    warn('')
    try {
      await onImport(candidate)
      select(null)
      toggle(false)
      inform('De kopie is verwerkt. Je bestaande lesresultaten zijn behouden.')
    } catch (e) {
      warn(e.message)
    } finally {
      wait(false)
    }
  }
  return (
    <div className="copies">
      <div className="actions">
        {progress.started != null && (
          <a
            className="link"
            href={'data:application/json;charset=utf-8,' + encodeURIComponent(backupText(progress))}
            download="rijreflex-voortgang.json"
          >
            <Download size={18} />
            Bewaar een kopie
          </a>
        )}
        <button
          className="link"
          aria-expanded={expanded}
          onClick={() => {
            toggle(!expanded)
            select(null)
            name('')
            warn('')
            inform('')
          }}
        >
          <FolderOpen size={18} />
          Kopie openen
        </button>
      </div>
      {expanded && (
        <div className="self">
          {/* The browser's own file field shows English, truncated text on small phones. */}
          <strong className="fileTitle" id={id + 'titel'}>
            Je voortgangsbestand
          </strong>
          <div className="filePick">
            <label className="btn secondary fileButton">
              <input
                type="file"
                accept=".json,application/json"
                onChange={load}
                disabled={working}
                aria-labelledby={id + 'titel ' + id + 'knop'}
                aria-describedby={id + 'naam'}
              />
              <FolderOpen size={18} aria-hidden="true" />
              <span id={id + 'knop'}>Kies een bestand</span>
            </label>
            <span id={id + 'naam'} className="fileName">
              {chosen || 'Nog geen bestand gekozen'}
            </span>
          </div>
          <p className="note">
            Kies alleen een kopie die je zelf bij Rijreflex hebt opgeslagen. Je kunt zo ook resultaten
            van de oefensite overnemen.
          </p>
          {candidate && (
            <>
              <p>
                {Object.keys(candidate.scores).length} van 8 lessen afgerond. We voegen alleen
                ontbrekende resultaten toe.
              </p>
              <button className="btn" onClick={apply} disabled={working}>
                {working ? 'Even geduld…' : 'Voortgang overnemen'}
              </button>
            </>
          )}
          {error && <p role="alert">{error}</p>}
        </div>
      )}
      {status && (
        <div className="confirmation" role="status">
          {status}
        </div>
      )}
    </div>
  )
}
