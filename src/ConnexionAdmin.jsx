import { useState } from 'react'
import { supabase } from './supabase'

export default function ConnexionAdmin({ onConnexion }) {
  const [chargement, setChargement] = useState(false)
  const [message, setMessage] = useState('')

  async function connecter(event) {
    event.preventDefault()
    if (chargement) return

    const formulaire = event.currentTarget
    const donnees = new FormData(formulaire)

    setChargement(true)
    setMessage('')

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: String(donnees.get('email')).trim(),
        password: String(donnees.get('password')),
      })

      if (error) {
        setMessage('Connexion refusée. Vérifiez votre e-mail et votre mot de passe.')
        return
      }

      const verification = await supabase.rpc('est_admin')

      if (verification.error || verification.data !== true) {
        await supabase.auth.signOut()
        setMessage('Ce compte ne dispose pas des droits administrateur.')
        return
      }

      formulaire.reset()
      onConnexion(data.session)
    } catch {
      setMessage('Connexion impossible. Vérifiez Internet et réessayez.')
    } finally {
      setChargement(false)
    }
  }

  return (
    <section className="page-admin connexion" aria-labelledby="titre-connexion">
      <div className="connexion-texte">
        <p className="meta"><span className="trait" />KNZ MODELS · ADMINISTRATION</p>

        <h1 id="titre-connexion" className="titre-page">
          Votre espace.
          <br />
          <em>Votre agence.</em>
        </h1>

        <p className="chapeau">
          Connectez-vous pour consulter les candidatures
          et les demandes des marques.
        </p>
      </div>

      <form className="formulaire" onSubmit={connecter} aria-busy={chargement}>
        <label>
          E-mail
          <input
            name="email"
            type="email"
            autoComplete="username"
            required
          />
        </label>

        <label>
          Mot de passe
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>

        <button
          className="bouton bouton--plein"
          type="submit"
          disabled={chargement}
        >
          {chargement ? 'Connexion en cours…' : 'Se connecter ↗'}
        </button>

        <p
          role="status"
          aria-live="polite"
          className="formulaire-message est-erreur"
        >
          {message}
        </p>
      </form>
    </section>
  )
}