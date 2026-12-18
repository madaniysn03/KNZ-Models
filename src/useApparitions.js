import { useEffect } from 'react'

// Révèle les éléments [data-reveal] lorsqu’ils entrent dans l’écran.
// Un élément dépassé par un défilement rapide est aussi révélé.
// Sans JavaScript ou avec « réduire les animations », tout reste visible.
export default function useApparitions(cle) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let restants = [...document.querySelectorAll('[data-reveal]:not(.est-visible)')]
    restants.forEach((element) => element.classList.add('reveal-pret'))

    let image = 0
    function verifier() {
      image = 0
      const limite = window.innerHeight * 0.92
      restants = restants.filter((element) => {
        if (!element.isConnected) return false
        if (element.getBoundingClientRect().top < limite) {
          element.classList.add('est-visible')
          return false
        }
        return true
      })
      if (!restants.length) window.removeEventListener('scroll', planifier)
    }

    function planifier() {
      if (!image) image = requestAnimationFrame(verifier)
    }

    // Laisse le navigateur peindre l’état initial avant la première vérification.
    const depart = requestAnimationFrame(() => requestAnimationFrame(verifier))
    window.addEventListener('scroll', planifier, { passive: true })
    window.addEventListener('resize', planifier)

    return () => {
      cancelAnimationFrame(depart)
      cancelAnimationFrame(image)
      window.removeEventListener('scroll', planifier)
      window.removeEventListener('resize', planifier)
    }
  }, [cle])
}
