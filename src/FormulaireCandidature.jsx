import { useState } from 'react'
import { envoyerDossier } from './envoyerDossier'

export default function FormulaireCandidature() {
  const [envoi, setEnvoi] = useState(false)
  const [message, setMessage] = useState('')
  const [succes, setSucces] = useState(false)
  const [nombrePhotos, setNombrePhotos] = useState(0)

  function verifierPhotos(photos) {
    if (photos.length < 3) {
      return 'Veuillez sélectionner au minimum 3 photos.'
    }

    if (photos.length > 6) {
      return 'Veuillez sélectionner au maximum 6 photos.'
    }

    for (const photo of photos) {
      if (!(photo instanceof File) || photo.size === 0) {
        return 'Une photo est vide ou non valide.'
      }

      if (photo.size > 4_000_000) {
        return 'Chaque photo doit faire au maximum 4 MB.'
      }

      if (
        !['image/jpeg', 'image/png', 'image/webp'].includes(
          photo.type
        )
      ) {
        return 'Formats autorisés : JPG, PNG et WebP.'
      }
    }

    return ''
  }

  function choisirPhotos(event) {
    const photos = Array.from(event.target.files || [])
    const erreur = verifierPhotos(photos)

    setNombrePhotos(photos.length)
    setSucces(false)
    setMessage(erreur)

    event.target.setCustomValidity(erreur)
  }

  async function soumettre(event) {
    event.preventDefault()
    if (envoi) return

    const formulaire = event.currentTarget
    const donnees = new FormData(formulaire)
    const erreurPhotos = verifierPhotos(
      donnees.getAll('photos')
    )

    setMessage('')
    setSucces(false)

    if (erreurPhotos) {
      setMessage(erreurPhotos)
      return
    }

    setEnvoi(true)

    try {
      const reference = await envoyerDossier(
        formulaire,
        'candidature'
      )

      formulaire.reset()
      setNombrePhotos(0)
      setSucces(true)
      setMessage(
        `Votre candidature a bien été enregistrée. Référence : ${reference}`
      )
    } catch (erreur) {
      setMessage(
        erreur instanceof TypeError
          ? 'Connexion impossible. Vérifiez Internet et réessayez.'
          : erreur instanceof Error
            ? erreur.message
            : 'Une erreur est survenue. Veuillez réessayer.'
      )
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <form className="formulaire" onSubmit={soumettre} aria-busy={envoi}>
      <label>
        Prénom et nom *
        <input
          name="nom"
          autoComplete="name"
          maxLength={150}
          required
        />
      </label>

      <label>
        Âge *
        <input
          name="age"
          type="number"
          min={1}
          max={120}
          step={1}
          placeholder="Votre âge "
          required
        />
      </label>

      <label>
        Numéro WhatsApp *
        <input
          name="whatsapp"
          type="tel"
          autoComplete="tel"
          maxLength={30}
          placeholder="Exemple : +212 6 12 34 56 78"
          required
        />
      </label>

      <label>
        Compte Instagram (facultatif)
        <input
          name="instagram"
          type="text"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={150}
          placeholder="@votrecompte"
        />
      </label>

      <label>
        Ville de résidence *
        <input
          name="ville"
          autoComplete="address-level2"
          maxLength={150}
          required
        />
      </label>

      <label>
        Taille en cm *
        <input
          name="taille"
          type="number"
          min={80}
          max={250}
          step={1}
          placeholder="Exemple : 175"
          required
        />
      </label>

      <label>
        Taille de vêtements *
        <select
          name="taille_vetement"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Choisissez votre taille
          </option>

          {['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'].map(
            (taille) => (
              <option key={taille} value={taille}>
                {taille}
              </option>
            )
          )}
        </select>
      </label>

      <label>
        Expérience *
        <select
          name="experience"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Choisissez votre niveau
          </option>

          <option value="debutant">
            Débutant — aucune expérience
          </option>

          <option value="premieres_experiences">
            Quelques shootings ou premières expériences
          </option>

          <option value="experimente">
            Mannequin expérimenté
          </option>
        </select>
      </label>

      <label>
        Votre parcours ou vos motivations (facultatif)
        <textarea
          name="experience_details"
          rows={4}
          maxLength={2000}
          placeholder="Présentez vos expériences, vos collaborations ou votre envie de devenir mannequin…"
        />
      </label>

      <label className="champ-fichier">
        Ajoutez vos photos — de 3 à 6 photos *
        <input
          name="photos"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          required
          aria-describedby="conseils-photos nombre-photos"
          onChange={choisirPhotos}
        />
      </label>

      <p
        id="nombre-photos"
        className="champ-compte"
        aria-live="polite"
      >
        {nombrePhotos > 0
          ? `${nombrePhotos} photo${nombrePhotos > 1 ? 's' : ''} sélectionnée${nombrePhotos > 1 ? 's' : ''}`
          : 'Sélectionnez entre 3 et 6 photos en une seule fois.'}
      </p>

      <p
        id="conseils-photos"
        className="champ-aide"
      >
        Sur ordinateur, maintenez Ctrl pour sélectionner
        plusieurs photos. Formats JPG, PNG ou WebP,
        4 MB maximum par photo. Choisissez des photos
        récentes, sans filtre ni retouche.
        Aucune photo dénudée n’est demandée.
      </p>

      <label className="consentement">
        <input
          name="consentement"
          type="checkbox"
          required
        />

        <span>
          J’accepte que KNZ Models utilise mes informations
          et mes photos pour examiner ma candidature et me
          recontacter. Cet accord n’autorise pas leur
          publication sur le site.
        </span>
      </label>

      <div hidden>
        <input
          name="website_check"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        className="bouton bouton--plein"
        type="submit"
        disabled={envoi}
      >
        {envoi
          ? 'Envoi en cours…'
          : 'Envoyer ma candidature ↗'}
      </button>

      <p
        role="status"
        aria-live="polite"
        className={`formulaire-message ${succes ? 'est-succes' : 'est-erreur'}`}
      >
        {message}
      </p>

      <p className="formulaire-mention">
        L’envoi d’une candidature ne garantit pas une
        représentation par l’agence. Votre profil n’est
        pas publié automatiquement.
      </p>
    </form>
  )
}