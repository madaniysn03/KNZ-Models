import { useEffect, useRef, useState } from 'react'

export default function SonCartes() {
  const [actif, setActif] = useState(false)
  const [erreur, setErreur] = useState('')
  const audioRef = useRef(null)
  const dernierSon = useRef(0)

  useEffect(() => {
    return () => {
      audioRef.current?.close()
      audioRef.current = null
    }
  }, [])

  async function basculerSon() {
    if (actif) {
      setActif(false)
      return
    }

    const Audio = window.AudioContext || window.webkitAudioContext

    if (!Audio) {
      setErreur('Le son n’est pas disponible dans ce navigateur.')
      return
    }

    try {
      if (!audioRef.current) {
        audioRef.current = new Audio()
      }

      await audioRef.current.resume()
      setErreur('')
      setActif(true)
    } catch {
      setErreur('Le son n’a pas pu être activé.')
    }
  }

  useEffect(() => {
    if (!actif) return

    const section = document.getElementById('services')
    if (!section) return

    function jouerSon(event) {
      if (event.pointerType !== 'mouse') return

      const carte = event.target.closest?.('.offre3d-scene')
      if (!carte || !section.contains(carte)) return

      // Ne joue qu’à l’entrée sur une nouvelle carte.
      if (
        event.relatedTarget instanceof Node &&
        carte.contains(event.relatedTarget)
      ) {
        return
      }

      const maintenant = performance.now()
      if (maintenant - dernierSon.current < 180) return
      dernierSon.current = maintenant

      const audio = audioRef.current
      if (!audio || audio.state !== 'running') return

      const cadre = carte.getBoundingClientRect()
      const centre = cadre.left + cadre.width / 2
      const position = (centre / window.innerWidth - 0.5) * 4

      const note = audio.createOscillator()
      const volume = audio.createGain()
      const espace = audio.createPanner()

      espace.panningModel = 'HRTF'
      espace.distanceModel = 'inverse'
      espace.positionX.value = position
      espace.positionY.value = 0
      espace.positionZ.value = -1

      const debut = audio.currentTime

      note.type = 'sine'
      note.frequency.setValueAtTime(660, debut)
      note.frequency.exponentialRampToValueAtTime(
        440,
        debut + 0.18
      )

      volume.gain.setValueAtTime(0, debut)
      volume.gain.linearRampToValueAtTime(0.025, debut + 0.02)
      volume.gain.exponentialRampToValueAtTime(
        0.0001,
        debut + 0.22
      )

      note.connect(volume)
      volume.connect(espace)
      espace.connect(audio.destination)

      note.start(debut)
      note.stop(debut + 0.24)

      note.onended = () => {
        note.disconnect()
        volume.disconnect()
        espace.disconnect()
      }
    }

    section.addEventListener('pointerover', jouerSon)

    return () => {
      section.removeEventListener('pointerover', jouerSon)
    }
  }, [actif])

  return (
    <div className="commande-son">
      <button
        type="button"
        aria-pressed={actif}
        onClick={basculerSon}
      >
        {actif ? 'Désactiver le son spatial' : 'Activer le son spatial'}
      </button>

      {erreur && <p role="status">{erreur}</p>}
    </div>
  )
}