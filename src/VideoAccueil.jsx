import { useEffect, useRef, useState } from 'react'

// Film d’ouverture plein écran. Lecture automatique, muette, en boucle,
// avec un bouton lecture / pause toujours accessible (WCAG 2.2.2).
export default function VideoAccueil() {
  const videoRef = useRef(null)
  const [enLecture, setEnLecture] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')

    function appliquerPreference() {
      if (preference.matches) {
        video.pause()
      } else {
        video.play().catch(() => {
          // Le visiteur peut lancer la vidéo avec le bouton.
        })
      }
    }

    const lecture = () => setEnLecture(true)
    const pause = () => setEnLecture(false)
    video.addEventListener('play', lecture)
    video.addEventListener('pause', pause)

    appliquerPreference()
    preference.addEventListener('change', appliquerPreference)

    return () => {
      preference.removeEventListener('change', appliquerPreference)
      video.removeEventListener('play', lecture)
      video.removeEventListener('pause', pause)
      video.pause()
    }
  }, [])

  function basculer() {
    const video = videoRef.current
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className="video-accueil">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/hero.jpg"
        aria-label="Coulisses d’un shooting KNZ Models"
      >
        <source
          src="/videos/shooting-knz.mp4"
          type="video/mp4"
        />
        Votre navigateur ne prend pas en charge cette vidéo.
      </video>

      <button
        type="button"
        className="video-commande meta"
        onClick={basculer}
      >
        <span className={`video-icone ${enLecture ? '' : 'est-en-pause'}`} aria-hidden="true" />
        {enLecture ? 'Pause' : 'Lecture'}
        <span className="sr-seul"> de la vidéo</span>
      </button>
    </div>
  )
}
