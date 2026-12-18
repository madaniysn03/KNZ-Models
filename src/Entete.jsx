import { useEffect, useRef, useState } from 'react'

const liens = [
  ['agence', 'Accueil', '/images/hero.jpg'],
  ['marques', 'Pour les marques', '/images/shooting-mannequin.jpg'],
  ['candidature', 'Devenir mannequin', '/images/rejoindre-knz.jpg'],
  ['admin', 'Administration', '/images/studio-luxe.jpg'],
]

export default function Entete({ page, naviguer }) {
  const [menuOuvert, setMenuOuvert] = useState(false)
  const [defile, setDefile] = useState(false)
  const [apercu, setApercu] = useState(0)
  const boutonMenu = useRef(null)
  const panneau = useRef(null)

  useEffect(() => {
    const surveiller = () => setDefile(window.scrollY > 24)
    surveiller()
    window.addEventListener('scroll', surveiller, { passive: true })
    return () => window.removeEventListener('scroll', surveiller)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-est-ouvert', menuOuvert)
    if (menuOuvert) {
      requestAnimationFrame(() => panneau.current?.querySelector('a, button')?.focus())
    }
  }, [menuOuvert])

  function ouvrir() {
    setApercu(Math.max(0, liens.findIndex(([id]) => id === page)))
    setMenuOuvert(true)
  }

  function fermer(rendreFocus = true) {
    setMenuOuvert(false)
    if (rendreFocus) boutonMenu.current?.focus()
  }

  function aller(destination) {
    setMenuOuvert(false)
    naviguer(destination)
  }

  // Garde le focus clavier à l’intérieur du menu plein écran.
  function clavier(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      fermer()
      return
    }
    if (event.key !== 'Tab') return
    const focusables = [...event.currentTarget.querySelectorAll('a[href], button:not([disabled])')]
    const premier = focusables[0]
    const dernier = focusables[focusables.length - 1]
    if (event.shiftKey && document.activeElement === premier) {
      event.preventDefault()
      dernier.focus()
    } else if (!event.shiftKey && document.activeElement === dernier) {
      event.preventDefault()
      premier.focus()
    }
  }

  const surImage = page === 'agence' && !defile && !menuOuvert

  return (
    <header className={`entete ${surImage ? 'entete--sur-image' : ''} ${defile ? 'entete--defile' : ''} ${menuOuvert ? 'entete--menu' : ''}`}>
      <div className="entete-barre">
        <a
          href="#/"
          className="entete-logo"
          onClick={(event) => { event.preventDefault(); aller('agence') }}
          aria-label="KNZ Models — Accueil"
        >
          <img src="/images/logo-knz.png" alt="KNZ Models" width="1774" height="887" />
        </a>

        <nav className="entete-liens" aria-label="Navigation principale">
          {liens.slice(0, 3).map(([destination, titre]) => (
            <a
              key={destination}
              href={destination === 'agence' ? '#/' : `#/${destination}`}
              aria-current={page === destination ? 'page' : undefined}
              onClick={(event) => { event.preventDefault(); aller(destination) }}
            >
              {titre}
            </a>
          ))}
        </nav>

        <span className="entete-lieu meta" aria-hidden={menuOuvert}>
          <span className="entete-point" aria-hidden="true" />
          CASABLANCA, MAROC
        </span>

        <button
          ref={boutonMenu}
          type="button"
          className="entete-menu"
          aria-expanded={menuOuvert}
          aria-controls="menu-principal"
          onClick={() => (menuOuvert ? fermer() : ouvrir())}
        >
          <span>{menuOuvert ? 'Fermer' : 'Menu'}</span>
          <span className={`entete-traits ${menuOuvert ? 'est-ouvert' : ''}`} aria-hidden="true"><span /><span /></span>
        </button>
      </div>

      <div
        id="menu-principal"
        ref={panneau}
        className={`menu-plein ${menuOuvert ? 'est-ouvert' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!menuOuvert}
        onKeyDown={clavier}
      >
        <nav className="menu-plein-liens" aria-label="Menu principal">
          <ol>
            {liens.map(([destination, titre], index) => (
              <li key={destination} style={{ '--rang': index }}>
                <a
                  href={destination === 'agence' ? '#/' : `#/${destination}`}
                  aria-current={page === destination ? 'page' : undefined}
                  className={destination === 'admin' ? 'menu-plein-discret' : ''}
                  onPointerEnter={() => setApercu(index)}
                  onFocus={() => setApercu(index)}
                  onClick={(event) => { event.preventDefault(); aller(destination) }}
                >
                  <span className="meta" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <span className="menu-plein-titre">{titre}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <figure className="menu-plein-photo" aria-hidden="true">
          {liens.map(([destination, , image], index) => (
            <img key={destination} src={image} alt="" loading="lazy" className={apercu === index ? 'est-active' : ''} />
          ))}
        </figure>

        <div className="menu-plein-contact">
          <p className="meta">CASABLANCA, MAROC</p>
          <a href="mailto:knzmodelagency@hotmail.com">knzmodelagency@hotmail.com</a>
          <a href="https://wa.me/212779569828" target="_blank" rel="noopener noreferrer">WhatsApp · 07 79 56 98 28</a>
          <a href="https://www.instagram.com/knzmodelagency/" target="_blank" rel="noopener noreferrer">Instagram · @knzmodelagency</a>
        </div>
      </div>
    </header>
  )
}
