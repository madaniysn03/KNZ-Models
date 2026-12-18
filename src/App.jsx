import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import './App.css'
import Entete from './Entete'
import Accueil from './Accueil'
import PiedDePage from './PiedDePage'
import FormulaireCandidature from './FormulaireCandidature'
import ExperienceMarques from './ExperienceMarques'
import useApparitions from './useApparitions'
import { PAGES, mouvementReduit, pageDepuisAdresse } from './outils'

// L’administration (et le client Supabase) n’est chargée que si on l’ouvre.
const ConnexionAdmin = lazy(() => import('./ConnexionAdmin'))
const TableauAdmin = lazy(() => import('./TableauAdmin'))

export default function App() {
  const [page, setPage] = useState(pageDepuisAdresse)
  const [sessionAdmin, setSessionAdmin] = useState(null)
  const contenuRef = useRef(null)
  const premierRendu = useRef(true)

  useApparitions(page)

  useEffect(() => {
    document.title = PAGES[page]
    // La page d’administration ne doit pas être indexée par les moteurs de recherche.
    let robots = document.querySelector('meta[name="robots"]')
    if (page === 'admin') {
      if (!robots) {
        robots = document.createElement('meta')
        robots.name = 'robots'
        document.head.append(robots)
      }
      robots.content = 'noindex, nofollow'
    } else {
      robots?.remove()
    }
    if (premierRendu.current) {
      premierRendu.current = false
      return
    }
    // Annonce le changement de page aux lecteurs d’écran.
    contenuRef.current?.focus({ preventScroll: true })
  }, [page])

  // Change de page avec une transition native quand le navigateur la propose.
  const afficher = useCallback((destination) => {
    const appliquer = () => {
      flushSync(() => setPage(destination))
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    if (document.startViewTransition && !mouvementReduit()) {
      const transition = document.startViewTransition(appliquer)
      // Une transition interrompue par une navigation rapide n’est pas une erreur.
      transition.ready.catch(() => {})
      transition.finished.catch(() => {})
    } else {
      appliquer()
    }
  }, [])

  const pageActuelle = useRef(page)
  useEffect(() => { pageActuelle.current = page }, [page])

  useEffect(() => {
    function surHistorique() {
      if (window.location.hash && !window.location.hash.startsWith('#/')) return
      const destination = pageDepuisAdresse()
      if (destination !== pageActuelle.current) afficher(destination)
    }
    window.addEventListener('popstate', surHistorique)
    return () => window.removeEventListener('popstate', surHistorique)
  }, [afficher])

  const naviguer = useCallback((destination) => {
    const adresse = destination === 'agence' ? '/' : destination === 'admin' ? '/admin' : `/#/${destination}`
    if (destination !== page) window.history.pushState(null, '', adresse)
    afficher(destination)
  }, [afficher, page])

  return (
    <div className={`knz-site vue-${page}`}>
      <a
        href="#contenu"
        className="evitement"
        onClick={(event) => { event.preventDefault(); contenuRef.current?.focus() }}
      >
        Aller au contenu
      </a>

      <Entete page={page} naviguer={naviguer} />

      <main id="contenu" ref={contenuRef} key={page} tabIndex="-1">
        {page === 'agence' && <Accueil naviguer={naviguer} />}

        {page === 'marques' && (
          <div className="page-marques">
            <section className="ouverture ouverture--marques" aria-labelledby="titre-marques">
              <div className="ouverture-texte">
                <p className="meta" data-reveal><span className="trait" />POUR LES MARQUES</p>
                <h1 id="titre-marques" className="titre-page"><span className="ligne"><span>Votre vision.</span></span><span className="ligne"><em>Notre énergie.</em></span></h1>
                <p className="chapeau" data-reveal>Du mannequin seul à la séance complète, composez votre projet et préparez votre demande de réservation.</p>
              </div>
              <figure className="ouverture-photo">
                <div className="cadre" data-reveal="image"><img src="/images/agence-studio.png" alt="Les coulisses d’une production en studio" width="1200" height="1600" fetchPriority="high" /></div>
              </figure>
            </section>
            <ExperienceMarques />
          </div>
        )}

        {page === 'candidature' && (
          <section className="page-candidature" aria-labelledby="titre-rejoindre">
            <div className="candidature-colonne">
              <p className="meta"><span className="trait" />REJOINDRE KNZ MODELS</p>
              <h1 id="titre-rejoindre" className="titre-page"><span className="ligne"><span>Soyez vous.</span></span><span className="ligne"><em>Faites le pas.</em></span></h1>
              <p className="chapeau">Débutant ou expérimenté, présentez-nous votre profil. Un book professionnel n’est pas nécessaire.</p>
              <figure className="candidature-photo">
                <img src="/images/exterieur-luxe.jpg" alt="Mannequin en veste de cuir dans la rue, lumière naturelle" width="736" height="1100" />
              </figure>
              <div className="conseil">
                <h3>Vos photos, simplement.</h3>
                <p>Un portrait de face, une photo de profil et une photo en pied. Lumière naturelle, tenue simple, sans filtre. Aucune photo dénudée n’est demandée.</p>
              </div>
            </div>
            <div className="candidature-formulaire">
              <FormulaireCandidature />
            </div>
          </section>
        )}

        {page === 'admin' && (
          <Suspense fallback={<p className="page-admin meta">Chargement…</p>}>
            {sessionAdmin
              ? <TableauAdmin onDeconnexion={() => setSessionAdmin(null)} />
              : <ConnexionAdmin onConnexion={(session) => setSessionAdmin(session)} />}
          </Suspense>
        )}
      </main>

      <PiedDePage naviguer={naviguer} />
    </div>
  )
}
