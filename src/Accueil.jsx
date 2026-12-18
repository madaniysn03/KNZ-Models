import { useRef } from 'react'
import VideoAccueil from './VideoAccueil'
import { defiler } from './outils'

function Fleche() {
  return <span aria-hidden="true" className="fleche">↗</span>
}

// Planche-contact : toutes les photographies de l’agence, dans leur
// cadrage d’origine, comme une bande de tirages à parcourir.
const planche = [
  ['/images/casting.jpg', 'Mannequin en tailleur noir lors d’un casting en studio', 1005, 1766],
  ['/images/exterieur-luxe.jpg', 'Mannequin en veste de cuir dans la rue, lumière naturelle', 736, 1100],
  ['/images/studio-luxe.jpg', 'Mannequin en blanc au centre d’un grand studio photo', 736, 981],
  ['/images/shooting-mannequin.jpg', 'Mannequin assise sur un tabouret sous un projecteur, en noir et blanc', 1200, 1800],
  ['/images/footer-shooting.jpg', 'Défilé de mode vu depuis le premier rang', 736, 1308],
  ['/images/marque-luxe.jpg', 'Habillage d’un mannequin en coulisses avant la séance', 736, 981],
  ['/images/shooting-produits.jpg', 'Studio vide préparé pour une séance photo', 736, 1055],
  ['/images/hero.jpg', 'Plateau photo équipé de parapluies et de projecteurs', 736, 981],
]

function PlancheContact() {
  const bande = useRef(null)

  function decaler(sens) {
    const element = bande.current
    if (!element) return
    const pas = element.querySelector('figure')?.getBoundingClientRect().width || 320
    element.scrollBy({ left: sens * (pas + 16), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <section className="planche" aria-label="Images de l’agence">
      <div className="planche-entete">
        <span className="meta">KNZ / PLANCHE</span>
        <span className="meta planche-compte">{String(planche.length).padStart(2, '0')} IMAGES</span>
        <div className="planche-commandes">
          <button type="button" onClick={() => decaler(-1)} aria-label="Images précédentes">←</button>
          <button type="button" onClick={() => decaler(1)} aria-label="Images suivantes">→</button>
        </div>
      </div>
      <div className="planche-bande" ref={bande} tabIndex="0" aria-label="Défiler les images horizontalement">
        {planche.map(([src, alt, largeur, hauteur], index) => (
          <figure key={src} style={{ '--ratio': `${largeur} / ${hauteur}` }}>
            <img src={src} alt={alt} width={largeur} height={hauteur} loading="lazy" decoding="async" />
            <figcaption className="meta"><span>KNZ</span><span>{String(index + 1).padStart(2, '0')}A</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default function Accueil({ naviguer }) {
  return (
    <div className="accueil">
      <section className="hero" aria-labelledby="titre-accueil">
        <figure className="hero-film">
          <VideoAccueil />
          <span className="hero-voile" aria-hidden="true" />
        </figure>

        <div className="hero-haut">
          <p className="meta hero-surtitre">KNZ MODELS — AGENCE DE MANNEQUINS & SHOOTINGS À CASABLANCA</p>
          <p className="meta hero-film-entete"><span>KNZ / EN MOUVEMENT</span><span aria-hidden="true">↗</span></p>
        </div>

        <div className="hero-corps">
          <h1 id="titre-accueil" className="hero-titre">
            <span className="ligne"><span>Des talents qui</span></span>
            <span className="ligne"><span>incarnent votre marque.</span></span>
            <span className="ligne"><em>Des images qui révèlent</em></span>
            <span className="ligne"><em>son identité.</em></span>
          </h1>
          <div className="hero-intro">
            <p>KNZ Models accompagne les marques, créateurs et entreprises dans la réalisation de leurs projets photo, en associant sélection de mannequins et coordination de shootings.</p>
            <button type="button" className="bouton bouton--clair" onClick={() => naviguer('marques')}>Parlons de votre projet <Fleche /></button>
          </div>
        </div>

        <div className="hero-bas meta">
          <a href="#vision" onClick={(event) => { event.preventDefault(); defiler('vision') }}>DÉCOUVRIR KNZ <span aria-hidden="true">↓</span></a>
          <span className="hero-legende"><span>LES COULISSES DE L’IMAGE</span><span aria-hidden="true"> — </span><span>CASABLANCA</span></span>
          <span>CASTING · STUDIO · LIFESTYLE</span>
        </div>
        <span className="hero-signature" aria-hidden="true">votre identité, en images.</span>
      </section>

      <section id="vision" className="vision" aria-labelledby="titre-vision">
        <p className="meta vision-index" data-reveal><span className="trait" />01 / L’AGENCE</p>
        <h2 id="titre-vision" className="vision-titre" data-reveal>Votre vision.<br />Nos talents.<br /><em>Un projet construit ensemble.</em></h2>

        <figure className="vision-photo">
          <div className="cadre" data-reveal="image">
            <img src="/images/agence-studio.png" alt="Les coulisses d’une production en studio" width="1200" height="1600" loading="lazy" decoding="async" />
          </div>
          <figcaption className="meta">LE TALENT RENCONTRE L’IMAGE</figcaption>
          <span className="signature vision-signature" aria-hidden="true">Behind the image.</span>
        </figure>

        <div className="vision-texte">
          <p className="chapeau" data-reveal>Chaque marque possède son univers.<br />Notre rôle : lui donner une présence.</p>
          <p data-reveal>Notre rôle est de trouver les profils qui lui correspondent et de réunir les bonnes conditions pour le mettre en images : une collection à présenter, un produit à valoriser ou une campagne à imaginer.</p>
          <p data-reveal>Du casting à l’organisation du shooting, nous construisons avec vous une prestation adaptée à votre identité, à vos objectifs et à vos supports de communication : e-commerce, réseaux sociaux, lookbooks et campagnes publicitaires.</p>
          <p data-reveal><strong>En studio partenaire, en extérieur ou directement dans vos locaux</strong>, nous donnons vie à vos projets avec une attention portée au choix des talents, à la préparation et à la cohérence visuelle.</p>
          <div data-reveal><button type="button" className="bouton" onClick={() => naviguer('marques')}>Parlons de votre projet <Fleche /></button></div>
        </div>
      </section>

      <ul className="supports" aria-label="Supports">
        {['E-commerce', 'Réseaux sociaux', 'Lookbooks', 'Campagnes'].map((support, index) => (
          <li key={support} data-reveal style={{ '--rang': index }}>{support}</li>
        ))}
      </ul>

      <PlancheContact />

      <section className="passerelle" aria-labelledby="titre-passerelle">
        <figure className="passerelle-photo">
          <div className="cadre" data-reveal="image">
            <img src="/images/shooting-mannequin.jpg" alt="Mannequin assise sous un projecteur pendant une séance en studio" width="1200" height="1800" loading="lazy" decoding="async" />
          </div>
        </figure>

        <div className="passerelle-texte">
          <p className="meta" data-reveal><span className="trait" />L’ESPACE DES MARQUES</p>
          <h2 id="titre-passerelle" data-reveal>Votre prochaine campagne<br /><em>commence par une rencontre.</em></h2>
          <p className="passerelle-description" data-reveal>Vous êtes une marque, un créateur ou une entreprise ? Trouvez les talents et la formule de shooting qui donneront vie à votre univers.</p>

          <div className="index-liste" data-reveal>
            <p className="meta">VOTRE PROJET, VOTRE FORMAT</p>
            <ol>
              <li><span>01</span><p>Shooting avec mannequin</p></li>
              <li><span>02</span><p>Shooting sans mannequin</p></li>
              <li><span>03</span><p>Casting & réservation de mannequins</p></li>
            </ol>
            <p className="note">Découvrez les formules, estimez votre budget et préparez votre demande.</p>
          </div>

          <div data-reveal><button type="button" className="bouton" onClick={() => naviguer('marques')}>Découvrir nos prestations <Fleche /></button></div>
        </div>
      </section>

      <section className="passerelle passerelle--talents" aria-labelledby="titre-candidature">
        <div className="passerelle-texte">
          <p className="meta" data-reveal><span className="trait" />REJOINDRE KNZ MODELS</p>
          <h2 id="titre-candidature" data-reveal>Une personnalité.<br /><em>Peut-être notre prochaine rencontre.</em></h2>
          <p className="passerelle-description" data-reveal>Vous souhaitez devenir mannequin ou donner une nouvelle direction à votre parcours ? Présentez-nous votre profil. Débutant ou expérimenté, votre candidature commence ici.</p>

          <div className="index-liste" data-reveal>
            <p className="meta">FAITES LE PREMIER PAS</p>
            <ol>
              <li><span>01</span><p>Présentez votre profil et votre expérience.</p></li>
              <li><span>02</span><p>Ajoutez au minimum trois photos récentes.</p></li>
              <li><span>03</span><p>Envoyez votre candidature à notre équipe.</p></li>
            </ol>
            <p className="note">Un book professionnel n’est pas nécessaire. Des photos simples, sans filtre, suffisent. Chaque candidature est étudiée avant toute éventuelle prise de contact.</p>
          </div>

          <div data-reveal><button type="button" className="bouton bouton--clair" onClick={() => naviguer('candidature')}>Présenter ma candidature <Fleche /></button></div>
        </div>

        <figure className="passerelle-photo">
          <div className="cadre" data-reveal="image">
            <img src="/images/rejoindre-knz.jpg" alt="Grand studio photo pendant une production, vu en plongée" width="1152" height="2048" loading="lazy" decoding="async" />
          </div>
        </figure>
      </section>
    </div>
  )
}
