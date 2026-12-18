import { mouvement } from './outils'

// Pied de page « colophon » : comme la page de crédits d’un magazine.
export default function PiedDePage({ naviguer }) {
  function lien(destination, titre) {
    return (
      <a href={destination === 'agence' ? '#/' : `#/${destination}`} onClick={(event) => { event.preventDefault(); naviguer(destination) }}>
        {titre}
      </a>
    )
  }

  return (
    <footer className="pied colophon">
      <div className="colophon-tete">
        <p className="meta">CASABLANCA · TALENTS · PRODUCTION</p>
        <h2>Une rencontre. <em>Un nouveau projet.</em></h2>
      </div>

      <a className="colophon-email" href="mailto:knzmodelagency@hotmail.com">
        <span className="meta">01 · Par e-mail</span>
        <span className="colophon-adresse">knzmodelagency@hotmail.com</span>
        <span className="meta colophon-action">Écrivez-nous <span aria-hidden="true">↗</span></span>
      </a>

      <div className="colophon-colonnes">
        <div>
          <h3 className="meta">L’agence</h3>
          <p>KNZ Models<br />Casablanca, Maroc</p>
          <button className="lien" type="button" onClick={() => naviguer('marques')}>
            Parlons ensemble ↗
          </button>
        </div>

        <div>
          <h3 className="meta">Contact</h3>
          <a className="colophon-contact" href="https://wa.me/212779569828" target="_blank" rel="noopener noreferrer">
            <small>02 · Sur WhatsApp</small>
            <span>07 79 56 98 28 — Discutons ↗</span>
          </a>
          <a className="colophon-contact" href="https://www.instagram.com/knzmodelagency/" target="_blank" rel="noopener noreferrer">
            <small>03 · Sur Instagram</small>
            <span>@knzmodelagency — Suivez l’agence ↗</span>
          </a>
        </div>

        <nav aria-label="Navigation de pied de page">
          <h3 className="meta">Index</h3>
          {lien('agence', 'L’agence')}
          {lien('marques', 'Pour les marques')}
          {lien('candidature', 'Devenir mannequin')}
          {lien('admin', 'Administration')}
        </nav>

        <div>
          <h3 className="meta">Édition</h3>
          <p className="colophon-copyright">© {new Date().getFullYear()} KNZ Models</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: mouvement() })}>
            Retour en haut ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
