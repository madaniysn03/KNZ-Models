import { useEffect, useId, useRef, useState } from 'react'

export default function SelectLuxe({
  label,
  value,
  options,
  onChange,
}) {
  const id = useId()
  const racine = useRef(null)
  const bouton = useRef(null)
  const [ouvert, setOuvert] = useState(false)
  const [actif, setActif] = useState(0)

  const indexSelection = options.findIndex(
    (option) => String(option.value) === String(value)
  )

  const selection = options[indexSelection]

  useEffect(() => {
    function fermer(event) {
      if (!racine.current?.contains(event.target)) {
        setOuvert(false)
      }
    }

    document.addEventListener('pointerdown', fermer)

    return () => {
      document.removeEventListener('pointerdown', fermer)
    }
  }, [])

  useEffect(() => {
    if (!ouvert) return

    racine.current
      ?.querySelector(`[data-index="${actif}"]`)
      ?.scrollIntoView({ block: 'nearest' })
  }, [actif, ouvert])

  function ouvrir() {
    setActif(Math.max(0, indexSelection))
    setOuvert(true)
  }

  function choisir(index) {
    if (!options[index]) return

    onChange(String(options[index].value))
    setOuvert(false)
    bouton.current?.focus()
  }

  function clavier(event) {
    const touche = event.key

    if (touche === 'Tab') {
      setOuvert(false)
      return
    }

    if (touche === 'Escape') {
      event.preventDefault()
      setOuvert(false)
      return
    }

    if (touche === 'Enter' || touche === ' ') {
      event.preventDefault()

      if (ouvert) choisir(actif)
      else ouvrir()

      return
    }

    if (touche === 'ArrowDown' || touche === 'ArrowUp') {
      event.preventDefault()

      if (!ouvert) {
        ouvrir()
      } else {
        const direction = touche === 'ArrowDown' ? 1 : -1

        setActif((index) =>
          (index + direction + options.length) % options.length
        )
      }

      return
    }

    if (touche === 'Home' || touche === 'End') {
      event.preventDefault()
      setOuvert(true)
      setActif(touche === 'Home' ? 0 : options.length - 1)
      return
    }

    if (
      touche.length === 1 &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      const index = options.findIndex((option) =>
        option.label.toLocaleLowerCase('fr').startsWith(
          touche.toLocaleLowerCase('fr')
        )
      )

      if (index >= 0) {
        event.preventDefault()
        setOuvert(true)
        setActif(index)
      }
    }
  }

  return (
    <div
      ref={racine}
      className={`select-luxe select-atelier ${
        ouvert ? 'est-ouvert' : ''
      }`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOuvert(false)
        }
      }}
    >
      <label id={`${id}-label`} htmlFor={`${id}-bouton`}>
        {label}
      </label>

      <button
        ref={bouton}
        id={`${id}-bouton`}
        type="button"
        className="select-atelier-trigger"
        role="combobox"
        aria-expanded={ouvert}
        aria-haspopup="listbox"
        aria-controls={`${id}-liste`}
        aria-labelledby={`${id}-label ${id}-valeur`}
        aria-activedescendant={
          ouvert ? `${id}-option-${actif}` : undefined
        }
        onClick={() => {
          if (ouvert) setOuvert(false)
          else ouvrir()
        }}
        onKeyDown={clavier}
      >
        <span className="select-atelier-valeur">
          <small>VOTRE CHOIX</small>

          <span id={`${id}-valeur`}>
            {selection?.label || 'Sélectionner'}
          </span>
        </span>

        <span className="select-atelier-fleche" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </span>
      </button>

      <div
        className="select-atelier-popover"
        inert={!ouvert}
        aria-hidden={!ouvert}
      >
        <div className="select-atelier-entete" aria-hidden="true">
          <span>{label}</span>
          <span>KNZ / SÉLECTION</span>
        </div>

        <ul
          id={`${id}-liste`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="select-atelier-options"
        >
          {options.map((option, index) => {
            const choisi = String(option.value) === String(value)

            return (
              <li
                key={option.value}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={choisi}
                data-index={index}
                className={[
                  'select-atelier-option',
                  actif === index ? 'est-active' : '',
                  choisi ? 'est-choisie' : '',
                ].join(' ')}
                style={{ '--rang': Math.min(index, 5) }}
                onPointerMove={() => setActif(index)}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => choisir(index)}
              >
                <span className="select-atelier-numero" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="select-atelier-texte">
                  {option.label}
                </span>

                <span className="select-atelier-point" aria-hidden="true" />
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}