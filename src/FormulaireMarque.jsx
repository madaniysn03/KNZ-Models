import { useState } from 'react'
import { envoyerDossier } from './envoyerDossier'

export default function FormulaireMarque() {
  const [envoi, setEnvoi] = useState(false)
  const [message, setMessage] = useState('')
  const [succes, setSucces] = useState(false)

  async function soumettre(event) {
    event.preventDefault()
    if (envoi) return

    const formulaire = event.currentTarget

    setEnvoi(true)
    setMessage('')
    setSucces(false)

    try {
      const reference = await envoyerDossier(formulaire, 'marque')

      setSucces(true)
      setMessage(
        `Votre demande a bien été enregistrée. Référence : ${reference}`
      )
      formulaire.reset()
    } catch (erreur) {
      setMessage(
        erreur instanceof TypeError
          ? 'Connexion impossible. Vérifiez Internet et réessayez.'
          : erreur.message
      )
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <form className="formulaire" onSubmit={soumettre} aria-busy={envoi}>
      <label>
        Marque / entreprise *
        <input
          name="entreprise"
          autoComplete="organization"
          maxLength={200}
          required
        />
      </label>

      <label>
        Votre nom *
        <input
          name="nom"
          autoComplete="name"
          maxLength={150}
          required
        />
      </label>

      <label>
        E-mail professionnel *
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </label>

      <label>
        Votre besoin *
        <select name="prestation" defaultValue="" required>
          <option value="" disabled>
            Choisir une prestation
          </option>
          <option>Casting / mannequins</option>
          <option>Shooting en studio partenaire</option>
          <option>Shooting en extérieur</option>
          <option>Shooting chez la marque</option>
        </select>
      </label>

      <label>
        Parlez-nous de votre projet *
        <textarea
          name="brief"
          rows={4}
          maxLength={5000}
          placeholder="Votre univers, la date, le lieu, les livrables…"
          required
        />
      </label>

      <label className="consentement">
        <input
          type="checkbox"
          name="consentement"
          required
        />
        <span>J’accepte que KNZ Models utilise ces informations
        pour traiter ma demande et me recontacter.</span>
      </label>

      <div hidden>
        <input
          name="website_check"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button className="bouton" type="submit" disabled={envoi}>
        {envoi ? 'Envoi en cours…' : 'Envoyer mon projet ↗'}
      </button>

      <p
        role="status"
        aria-live="polite"
        className={`formulaire-message ${succes ? 'est-succes' : 'est-erreur'}`}
      >
        {message}
      </p>
    </form>
  )
}