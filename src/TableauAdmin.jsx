import { useEffect, useState } from 'react'
import { supabase } from './supabase'

const statuts = {
  candidatures: [
    ['a_examiner', 'À examiner'],
    ['preselectionne', 'Présélectionné'],
    ['accepte', 'Accepté'],
    ['refuse', 'Refusé'],
  ],
  demandes_marques: [
    ['nouveau', 'Nouveau'],
    ['en_cours', 'En cours'],
    ['termine', 'Terminé'],
    ['archive', 'Archivé'],
  ],
}

export default function TableauAdmin({ onDeconnexion }) {
  const [table, setTable] = useState('candidatures')
  const [page, setPage] = useState(0)
  const [dossiers, setDossiers] = useState([])
  const [chargement, setChargement] = useState(true)
  const [message, setMessage] = useState('')
  const [modification, setModification] = useState(null)
  const [photos, setPhotos] = useState(null)
  const [chargementPhotos, setChargementPhotos] = useState(false)
  const [actualisation, setActualisation] = useState(0)

  useEffect(() => {
    let actif = true

    async function charger() {
      setChargement(true)
      setMessage('')
      setDossiers([])
      setPhotos(null)

      try {
        const { data, error } = await supabase
          .from(table)
          .select('*')
          .order('created_at', { ascending: false })
          .order('id', { ascending: false })
          .range(page * 20, page * 20 + 19)

        if (!actif) return

        if (error) {
          setMessage('Impossible de charger les dossiers.')
        } else {
          setDossiers(data || [])
        }
      } catch {
        if (actif) setMessage('Connexion impossible. Réessayez.')
      } finally {
        if (actif) setChargement(false)
      }
    }

    charger()
    return () => { actif = false }
  }, [table, page, actualisation])

  function changerTable(nouvelleTable) {
    setDossiers([])
    setPhotos(null)
    setMessage('')
    setChargement(true)
    setPage(0)
    setTable(nouvelleTable)
  }

  async function changerStatut(id, statut) {
    setModification(id)
    setMessage('')

    try {
      const { data, error } = await supabase
        .from(table)
        .update({ statut })
        .eq('id', id)
        .select('id, statut')
        .single()

      if (error || !data) {
        setMessage('Le changement de statut n’a pas été confirmé.')
        return
      }

      setDossiers((anciens) =>
        anciens.map((dossier) =>
          dossier.id === id
            ? { ...dossier, statut: data.statut }
            : dossier
        )
      )
    } catch {
      setMessage('Connexion impossible. Réessayez.')
    } finally {
      setModification(null)
    }
  }

  async function afficherPhotos(dossier) {
    setPhotos(null)
    setChargementPhotos(true)
    setMessage('')

    try {
      const fichiers = [
        ['Portrait', dossier.portrait_path],
        ['Profil', dossier.profil_path],
        ['En pied', dossier.pied_path],
      ]

      const resultats = await Promise.all(
        fichiers.map(async ([titre, chemin]) => {
          const { data, error } = await supabase.storage
            .from('candidatures-photos')
            .createSignedUrl(chemin, 600)

          if (error || !data?.signedUrl) {
            throw new Error('Photos indisponibles.')
          }

          return { titre, url: data.signedUrl }
        })
      )

      setPhotos({ nom: dossier.nom, fichiers: resultats })
    } catch {
      setMessage('Impossible d’ouvrir les photos privées.')
    } finally {
      setChargementPhotos(false)
    }
  }

  async function deconnecter() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      setMessage('Déconnexion impossible. Réessayez.')
      return
    }

    setDossiers([])
    setPhotos(null)
    onDeconnexion()
  }

  return (
    <section className="page-admin tableau" aria-labelledby="titre-tableau">
      <div className="tableau-entete">
        <div>
          <p className="meta"><span className="trait" />KNZ MODELS · ESPACE PRIVÉ</p>
          <h2 id="titre-tableau">Gestion des <em>dossiers.</em></h2>
        </div>

        <div className="tableau-actions">
          <div className="onglets" role="group" aria-label="Type de dossiers">
            <button
              type="button"
              aria-pressed={table === 'candidatures'}
              onClick={() => changerTable('candidatures')}
              disabled={table === 'candidatures' || modification !== null}
            >
              Candidatures
            </button>

            <button
              type="button"
              aria-pressed={table === 'demandes_marques'}
              onClick={() => changerTable('demandes_marques')}
              disabled={table === 'demandes_marques' || modification !== null}
            >
              Demandes des marques
            </button>
          </div>

          <button
            type="button"
            className="lien"
            disabled={chargement || modification !== null}
            onClick={() => setActualisation((valeur) => valeur + 1)}
          >
            Actualiser
          </button>

          <button type="button" className="lien" onClick={deconnecter}>
            Se déconnecter
          </button>
        </div>
      </div>

      <h3 className="tableau-titre">
        {table === 'candidatures'
          ? 'Candidatures mannequins'
          : 'Demandes des marques'}
      </h3>

      <p role="status" aria-live="polite" className="formulaire-message est-erreur">
        {message}
      </p>

      {chargement && <p className="meta">Chargement des dossiers…</p>}

      {!chargement && dossiers.length === 0 && !message && (
        <p className="tableau-vide">Aucun dossier sur cette page.</p>
      )}

      <ol className="dossiers">
        {dossiers.map((dossier) => (
          <li key={dossier.id} className="dossier">
            <div className="dossier-identite">
              <h3>{dossier.entreprise || dossier.nom}</h3>
              {dossier.entreprise && <p>Contact : {dossier.nom}</p>}
              <p><a href={`mailto:${dossier.email}`}>{dossier.email}</a></p>
              <p className="meta">Reçu le {new Date(dossier.created_at).toLocaleString('fr-FR')}</p>
            </div>

            <div className="dossier-detail">
              {table === 'candidatures' ? (
                <>
                  <p>{dossier.ville} · {dossier.taille} cm</p>
                  <button
                    type="button"
                    className="lien"
                    disabled={chargementPhotos}
                    onClick={() => afficherPhotos(dossier)}
                  >
                    {chargementPhotos
                      ? 'Chargement des photos…'
                      : 'Consulter les trois photos ↗'}
                  </button>
                </>
              ) : (
                <>
                  <p><strong>{dossier.prestation}</strong></p>
                  <p className="dossier-brief">{dossier.brief}</p>
                </>
              )}
            </div>

            <label className="dossier-statut">
              Statut
              <select
                value={dossier.statut}
                disabled={modification !== null}
                onChange={(event) =>
                  changerStatut(dossier.id, event.target.value)
                }
              >
                {statuts[table].map(([valeur, titre]) => (
                  <option key={valeur} value={valeur}>{titre}</option>
                ))}
              </select>
              {modification === dossier.id && <span className="meta">Enregistrement…</span>}
            </label>
          </li>
        ))}
      </ol>

      <div className="pagination">
        <button
          type="button"
          className="lien"
          disabled={page === 0 || chargement || modification !== null}
          onClick={() => setPage((valeur) => valeur - 1)}
        >
          ← Précédent
        </button>

        <span className="meta">Page {page + 1}</span>

        <button
          type="button"
          className="lien"
          disabled={
            dossiers.length < 20 || chargement || modification !== null
          }
          onClick={() => setPage((valeur) => valeur + 1)}
        >
          Suivant →
        </button>
      </div>

      {photos && (
        <aside className="photos-privees" aria-label={`Photos de ${photos.nom}`}>
          <h3>Photos de {photos.nom}</h3>
          <p className="meta">Liens privés temporaires, valables 10 minutes.</p>

          <div className="photos-privees-grille">
            {photos.fichiers.map((photo) => (
              <a
                key={photo.titre}
                href={photo.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={photo.url}
                  alt={`${photo.titre} de ${photos.nom}`}
                />
                <p className="meta">{photo.titre} ↗</p>
              </a>
            ))}
          </div>

          <button type="button" className="lien" onClick={() => setPhotos(null)}>
            Fermer les photos
          </button>
        </aside>
      )}
    </section>
  )
}
