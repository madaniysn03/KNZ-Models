// Petits utilitaires partagés : préférences de mouvement et défilement.

export function mouvementReduit() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function mouvement() {
  return mouvementReduit() ? 'auto' : 'smooth'
}

export function defiler(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: mouvement() })
}

// Les pages du site. L’adresse utilise la forme #/marques pour que
// le bouton « retour » du navigateur et les liens partagés fonctionnent,
// sans confondre ces routes avec les ancres internes (#composer…).
// L’administration n’a aucun lien sur le site : on y accède seulement
// en tapant /admin à la fin de l’adresse.
export const PAGES = {
  agence: 'KNZ Models — Agence de mannequins à Casablanca',
  marques: 'Pour les marques — KNZ Models',
  candidature: 'Devenir mannequin — KNZ Models',
  admin: 'Administration — KNZ Models',
}

export function pageDepuisAdresse() {
  if (/^\/admin\/?$/.test(window.location.pathname)) return 'admin'
  const route = window.location.hash.match(/^#\/([a-z]+)/)?.[1]
  return route && route !== 'admin' && PAGES[route] ? route : 'agence'
}
