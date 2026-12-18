import { useEffect, useRef, useState } from 'react'
import { calculerTotal, formatDH, lieux, tarifs } from './offres'
import { mannequins, realisations } from './catalogue'
import SelectLuxe from './SelectLuxe'
import { defiler } from './outils'


const faq = [
  ['Combien de photos sont livrées ?', 'Le nombre de photos et le format de livraison sont précisés dans votre devis selon votre projet. Indiquez vos besoins : e-commerce, lookbook, réseaux sociaux ou campagne.'],
  ['Les retouches sont-elles incluses ?', 'Le nombre de photos retouchées et le niveau de retouche doivent être définis dans le devis avant la réservation.'],
  ['Quel est le délai de livraison ?', 'Le délai est convenu avant la séance selon le volume de photos et les retouches demandées. Signalez toute date de publication impérative.'],
  ['Peut-on ajouter maquillage et coiffure ?', 'Oui, l’option maquillage et coiffure est proposée à +1 200 DH, sous réserve de disponibilité.'],
  ['Comment organiser les changements de tenue ?', 'Prévoyez les tenues avec l’équipe avant la séance. En extérieur, un véhicule caravane peut être demandé à +1 000 DH, sous réserve de disponibilité.'],
  ['Que se passe-t-il si la séance dépasse la durée réservée ?', 'Chaque heure supplémentaire coûte 700 DH. Toute prolongation doit être validée avec l’équipe et dépend de la disponibilité du lieu et du mannequin réservé.'],
  ['Comment fonctionnent l’acompte, l’annulation et le report ?', 'Le montant de l’acompte et les conditions d’annulation ou de report sont communiqués dans le devis et doivent être acceptés avant le paiement. La demande en ligne ne confirme pas à elle seule une réservation.'],
  ['Comment sont définis les droits d’utilisation des images ?', 'Précisez les supports, le territoire et la durée d’utilisation souhaités. Les droits et éventuels frais associés sont définis dans le devis avant validation.'],
]


function dateLocale() {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

const offresPresentation = [
  {
    numero: '01',
    categorie: 'LA SÉANCE COMPLÈTE',
    titre: 'Shooting avec mannequin',
    texte: 'Associez la séance photo et la présence d’un mannequin dans une même formule. Choisissez votre lieu, votre durée et vos options.',
    prix: '3 500 DH',
    precision: 'À partir de · 4 heures en studio partenaire.',
    bouton: 'Choisir ma formule',
    type: 'avec',
    image: '/images/shooting-mannequin.jpg',
  },
  {
    numero: '02',
    categorie: 'LA PRODUCTION PHOTO',
    titre: 'Shooting sans mannequin',
    texte: 'Vous avez vos propres modèles ou souhaitez photographier vos produits ? Réservez votre séance dans le lieu de votre choix.',
    prix: '2 500 DH',
    precision: 'À partir de · 4 heures en studio partenaire.',
    bouton: 'Réserver mon shooting',
    type: 'sans',
    image: '/images/shooting-produits.jpg',
  },
  {
    numero: '03',
    categorie: 'LE CASTING',
    titre: 'Réserver un mannequin',
    texte: 'Vous disposez déjà de votre photographe et de votre équipe ? Réservez un mannequin sélectionné selon votre univers et les besoins de votre projet.',
    prix: 'Sur devis',
    precision: 'Selon le profil, la durée et l’utilisation des images.',
    bouton: 'Demander un casting',
    type: 'mannequin',
    image: '/images/casting.jpg',
  },
]
const photosLieux = { studio: '/images/studio-luxe.jpg', exterieur: '/images/exterieur-luxe.jpg', marque: '/images/marque-luxe.jpg' }

export default function ExperienceMarques() {
  const [prestation, setPrestation] = useState('avec')
  const [lieu, setLieu] = useState('studio')
  const [duree, setDuree] = useState('4')
  const [heures, setHeures] = useState('0')
  const [beaute, setBeaute] = useState(false)
  const [caravane, setCaravane] = useState(false)
  const [selection, setSelection] = useState([])
  const [filtre, setFiltre] = useState('tous')
  const [profil, setProfil] = useState(null)
  const [contact, setContact] = useState({ nom: '', entreprise: '', email: '', date: '', brief: '' })
  const [envoi, setEnvoi] = useState('')
  const dialogRef = useRef(null)
  const messageRef = useRef(null)

  useEffect(() => { setEnvoi('') }, [prestation, lieu, duree, heures, beaute, caravane, selection, contact])
  useEffect(() => {
    const dialog = dialogRef.current
    if (profil && dialog && !dialog.open) dialog.showModal()
  }, [profil])

  const estimation = calculerTotal({ prestation, lieu, duree, heures, beaute, caravane })
  const lieuTitre = lieux.find((item) => item.id === lieu).titre
  const profilsChoisis = mannequins.filter((item) => selection.includes(item.id))
  const prestations = { mannequin: 'Mannequin uniquement — sur devis', avec: 'Shooting avec mannequin', sans: 'Shooting sans mannequin' }

  function choisir(type) {
    setPrestation(type)
    if (type === 'sans') setSelection([])
    defiler('composer')
  }

  function choisirProfil(id) {
    if (prestation === 'sans') setPrestation('avec')
    setSelection((liste) => liste.includes(id) ? liste.filter((item) => item !== id) : [...liste, id])
  }

  function preparerDemande(event) {
    event.preventDefault()
    if (contact.date < dateLocale()) {
      event.currentTarget.elements.date.setCustomValidity('Choisissez une date à venir.')
      event.currentTarget.elements.date.reportValidity()
      return
    }
    const lignes = [
      'Bonjour KNZ Models, je souhaite demander une réservation.',
      `Prestation : ${prestations[prestation]}`,
      `Lieu : ${lieuTitre}`,
      `Durée souhaitée : ${duree} h`,
      `Date souhaitée : ${contact.date.split('-').reverse().join('/')}`,
      `Nom : ${contact.nom.trim()}`,
      contact.entreprise.trim() ? `Marque / entreprise : ${contact.entreprise.trim()}` : '',
      `E-mail : ${contact.email.trim()}`,
      profilsChoisis.length ? `Profils souhaités (disponibilité à confirmer) : ${profilsChoisis.map((item) => item.prenom + ' [' + item.id + ']').join(', ')}` : '',
      ...(estimation ? [
        `Formule : ${formatDH(estimation.base)}`,
        `Heures supplémentaires : ${heures} (+${formatDH(Number(heures) * 700)})`,
        `Maquillage et coiffure : ${beaute ? 'oui (+1 200 DH)' : 'non'}`,
        `Caravane : ${caravane && lieu === 'exterieur' ? 'oui (+1 000 DH)' : 'non'}`,
        `Total calculé : ${formatDH(estimation.total)}`,
      ] : ['Tarif mannequin : devis demandé selon le profil, la durée et l’utilisation des images.']),
      `Projet et utilisation des images : ${contact.brief.trim()}`,
      'Merci de confirmer les disponibilités, les prestations incluses, les droits d’utilisation et les conditions du devis et de l’acompte.',
    ].filter(Boolean)
    setEnvoi('https://wa.me/212779569828?text=' + encodeURIComponent(lignes.join('\n')))
    requestAnimationFrame(() => messageRef.current?.focus())
  }

  function demanderSujet(sujet) {
    setContact((valeur) => ({ ...valeur, brief: sujet }))
    defiler('demande-reservation')
  }

  const realisationsVisibles = filtre === 'tous' ? realisations : realisations.filter((item) => item.lieu === filtre)

  return (
    <div className="experience-marques">
      <section id="services" className="offres" aria-labelledby="titre-offres">
        <div className="offres-entete">
          <div>
            <p className="meta" data-reveal><span className="trait" />02 / VOTRE PROJET, VOTRE FORMULE</p>
            <h2 id="titre-offres" data-reveal>Une prestation adaptée<br /><em>à votre projet.</em></h2>
          </div>
          <div className="offres-manifeste" data-reveal>
            <span className="meta">VOTRE UNIVERS. NOTRE REGARD.</span>
            <p className="chapeau">Un mannequin, une séance photo ou les deux : choisissez votre formule et créons ensemble les images qui correspondent à votre marque.</p>
          </div>
        </div>

        <div className="offres-liste">
          {offresPresentation.map((offre) => (
            <article className="offre" key={offre.type} aria-labelledby={`offre-${offre.type}`}>
              <figure className="offre-photo">
                <div className="cadre" data-reveal="image"><img src={offre.image} alt="" loading="lazy" decoding="async" /></div>
                <span className="offre-numero" aria-hidden="true">{offre.numero}</span>
              </figure>
              <div className="offre-contenu" data-reveal>
                <p className="meta">{offre.categorie}</p>
                <h3 id={`offre-${offre.type}`}>{offre.titre}</h3>
                <p>{offre.texte}</p>
                <div className="offre-prix">
                  <strong>{offre.prix}</strong>
                  <small>{offre.precision}</small>
                </div>
                <button type="button" className="bouton" onClick={() => choisir(offre.type)}>{offre.bouton} <span aria-hidden="true" className="fleche">↗</span></button>
              </div>
            </article>
          ))}
        </div>
        <p className="meta offres-note">STUDIO · EXTÉRIEUR · CHEZ VOTRE MARQUE</p>
      </section>

      {mannequins.length > 0 && (
        <section id="mannequins" className="casting" aria-labelledby="titre-casting">
          <div className="casting-entete" data-reveal>
            <p className="meta"><span className="trait" />LE CASTING</p>
            <h2 id="titre-casting">Réserver <em>un mannequin</em></h2>
          </div>
          <ul className="casting-grille">
            {mannequins.map((item, index) => {
              const choisi = selection.includes(item.id)
              return (
                <li key={item.id} className={`casting-profil ${choisi ? 'est-choisi' : ''}`} style={{ '--rang': index % 4 }} data-reveal>
                  <button type="button" className="casting-ouvrir" onClick={() => setProfil(item)}>
                    <span className="cadre"><img src={item.photo} alt={item.prenom} loading="lazy" decoding="async" /></span>
                    <span className="casting-nom">{item.prenom}</span>
                    {item.taille && <span className="meta">{item.taille} cm</span>}
                  </button>
                  <button type="button" className="lien casting-choix" aria-pressed={choisi} onClick={() => choisirProfil(item.id)}>
                    {choisi ? 'Retirer de ma demande' : 'Ajouter à ma demande'}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {profil && (
        <dialog ref={dialogRef} className="lookbook" aria-labelledby="titre-lookbook" onClose={() => setProfil(null)}>
          <div className="lookbook-entete">
            <h2 id="titre-lookbook">{profil.prenom}</h2>
            {profil.taille && <span className="meta">{profil.taille} cm</span>}
            <button type="button" className="lien" onClick={() => dialogRef.current?.close()}>Fermer ✕</button>
          </div>
          <div className="lookbook-galerie">
            {[profil.photo, ...(profil.photos || [])].filter(Boolean).map((src, index) => (
              <img key={src} src={src} alt={`${profil.prenom} — photo ${index + 1}`} loading="lazy" decoding="async" />
            ))}
          </div>
          <div className="lookbook-actions">
            <button type="button" className="bouton" aria-pressed={selection.includes(profil.id)} onClick={() => choisirProfil(profil.id)}>
              {selection.includes(profil.id) ? 'Retirer de ma demande' : 'Ajouter à ma demande'}
            </button>
            {profil.book && <a className="lien" href={profil.book} target="_blank" rel="noopener noreferrer">Book ↗</a>}
          </div>
        </dialog>
      )}

      <section className="tarifs" aria-labelledby="titre-tarifs">
        <div className="tarifs-entete">
          <div>
            <p className="meta" data-reveal>LES FORMULES KNZ</p>
            <h2 id="titre-tarifs" data-reveal>Le bon cadre.<br /><em>Le bon format.</em></h2>
          </div>
          <p className="chapeau" data-reveal><span className="signature">Trois lieux, deux durées.</span><br />Choisissez le cadre de votre prochaine séance.</p>
        </div>

        <div className="tarifs-liste">
          {lieux.map((item, index) => (
            <article className="tarif" key={item.id} aria-labelledby={`tarif-${item.id}`}>
              <figure className="tarif-photo">
                <div className="cadre" data-reveal="image"><img src={photosLieux[item.id]} alt="" loading="lazy" decoding="async" /></div>
              </figure>
              <div className="tarif-titre" data-reveal>
                <p className="meta"><span>0{index + 1}</span> KNZ / SHOOTING</p>
                <h3 id={`tarif-${item.id}`}>{item.titre}</h3>
                <p>{item.description}</p>
              </div>
              <div className="tarif-table" data-reveal>
                <table>
                  <caption className="sr-seul">Tarifs shooting {item.titre.toLowerCase()}</caption>
                  <thead><tr><th scope="col">Formule</th><th scope="col">Sans mannequin</th><th scope="col">Avec mannequin</th></tr></thead>
                  <tbody>
                    {[4, 8].map((h) => (
                      <tr key={h}>
                        <th scope="row"><span className="tarif-duree">{h} h</span><small>{h === 4 ? 'Demi-journée' : 'Journée'}</small></th>
                        <td>{formatDH(tarifs[item.id][h].sans)}</td>
                        <td className="tarif-avec">{formatDH(tarifs[item.id][h].avec)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button type="button" className="lien" onClick={() => { setLieu(item.id); if (item.id !== 'exterieur') setCaravane(false); choisir('avec') }}>Composer cette séance ↗</button>
              </div>
            </article>
          ))}
        </div>

        <div className="supplements" data-reveal>
          <div className="supplements-entete">
            <span className="meta">NON INCLUS DANS LES FORMULES</span>
            <h3>Vos options.<br /><em>En supplément.</em></h3>
            <p>Les tarifs ci-dessous s’ajoutent au prix de votre formule uniquement si vous choisissez ces options ou prolongez votre séance.</p>
          </div>
          <dl>
            <div>
              <dt>Heure supplémentaire<small>Au-delà des 4 h ou 8 h réservées</small></dt>
              <dd>+700 DH<small> par heure supplémentaire</small></dd>
            </div>
            <div>
              <dt>Makeup Artiste et coiffure<small> Option à demander lors de la réservation</small></dt>
              <dd>+1 200 DH<small> en plus de votre formule</small></dd>
            </div>
            <div>
              <dt>Véhicule caravane<small> Pour les changements de tenue en extérieur</small></dt>
              <dd>+1 000 DH<small> en plus de votre formule</small></dd>
            </div>
          </dl>
          <p className="supplements-precision"><strong>Votre total = formule choisie + suppléments retenus.</strong> Les options et toute prolongation doivent être confirmées avec l’agence, selon les disponibilités.</p>
        </div>
      </section>

      {realisations.length > 0 && (
        <section className="realisations" aria-labelledby="titre-realisations">
          <div className="realisations-entete" data-reveal>
            <h2 id="titre-realisations">Réalisations</h2>
            <div className="filtres" role="group" aria-label="Filtrer par lieu">
              {[['tous', 'Tous'], ...lieux.map((item) => [item.id, item.titre])].map(([valeur, titre]) => (
                <button key={valeur} type="button" className="lien" aria-pressed={filtre === valeur} onClick={() => setFiltre(valeur)}>{titre}</button>
              ))}
            </div>
          </div>
          <ul className="realisations-grille">
            {realisationsVisibles.map((item) => (
              <li key={item.id}>
                <figure>
                  <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                  <figcaption><span>{item.titre}</span><span className="meta">{lieux.find((lieuItem) => lieuItem.id === item.lieu)?.titre}</span></figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="composer" className="composer" aria-labelledby="titre-composer">
        <div className="composer-entete">
          <p className="meta" data-reveal>03 / COMPOSEZ VOTRE SHOOTING</p>
          <h2 id="titre-composer" data-reveal>Votre séance.<br /><em>À votre mesure.</em></h2>
          <p className="chapeau" data-reveal>Choisissez votre prestation, votre lieu, votre formule et vos options. Le total se met à jour automatiquement.</p>
        </div>
        <form className="configurateur" onSubmit={preparerDemande}>
          <div className="config-champs">
            <fieldset>
              <legend><span className="meta">01</span> Votre formule</legend>
              <SelectLuxe
                label="Prestation"
                value={prestation}
                options={[
                  { value: 'mannequin', label: 'Mannequin uniquement — sur devis' },
                  { value: 'avec', label: 'Shooting avec mannequin' },
                  { value: 'sans', label: 'Shooting sans mannequin' },
                ]}
                onChange={(valeur) => {
                  setPrestation(valeur)
                  if (valeur === 'sans') setSelection([])
                }}
              />
              <div className="config-deux">
                <SelectLuxe
                  label="Lieu de la séance"
                  value={lieu}
                  options={lieux.map((item) => ({ value: item.id, label: item.titre }))}
                  onChange={(valeur) => {
                    setLieu(valeur)
                    if (valeur !== 'exterieur') setCaravane(false)
                  }}
                />
                <SelectLuxe
                  label="Durée de la séance"
                  value={duree}
                  options={[
                    { value: '4', label: 'Demi-journée · 4 heures' },
                    { value: '8', label: 'Journée · 8 heures' },
                  ]}
                  onChange={setDuree}
                />
              </div>
            </fieldset>

            {prestation !== 'mannequin' && (
              <fieldset>
                <legend><span className="meta">02</span> Vos options</legend>
                <label className="option-ligne">
                  <span>
                    <input type="checkbox" checked={beaute} onChange={(e) => setBeaute(e.target.checked)} />
                    {' '}Maquillage et coiffure
                  </span>
                  <strong>+1 200 DH</strong>
                </label>
                <label className="option-ligne">
                  <span>
                    <input
                      type="checkbox"
                      checked={caravane && lieu === 'exterieur'}
                      disabled={lieu !== 'exterieur'}
                      onChange={(e) => setCaravane(e.target.checked)}
                    />
                    {' '}Véhicule caravane
                  </span>
                  <strong>+1 000 DH</strong>
                </label>
                <p className="champ-aide">Caravane disponible uniquement pour les séances en extérieur.</p>
                <SelectLuxe
                  label="Heures supplémentaires · +700 DH / heure"
                  value={heures}
                  options={Array.from({ length: 13 }, (_, i) => ({
                    value: String(i),
                    label: i === 0 ? 'Aucune' : `${i} heure${i > 1 ? 's' : ''} supplémentaire${i > 1 ? 's' : ''}`,
                  }))}
                  onChange={setHeures}
                />
              </fieldset>
            )}

            <fieldset id="demande-reservation">
              <legend><span className="meta">03</span> Préparez votre réservation</legend>
              <div className="config-deux">
                <label>Votre nom<input required name="nom" autoComplete="name" maxLength="100" value={contact.nom} onChange={(e) => setContact({ ...contact, nom: e.target.value })} /></label>
                <label>Marque / entreprise (facultatif)<input name="entreprise" autoComplete="organization" maxLength="120" value={contact.entreprise} onChange={(e) => setContact({ ...contact, entreprise: e.target.value })} /></label>
              </div>
              <div className="config-deux">
                <label>E-mail<input required name="email" type="email" autoComplete="email" maxLength="200" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} /></label>
                <label>Date souhaitée<input required name="date" type="date" min={dateLocale()} value={contact.date} onChange={(e) => { e.target.setCustomValidity(''); setContact({ ...contact, date: e.target.value }) }} /></label>
              </div>
              <label>Décrivez votre projet<textarea required name="brief" rows="4" maxLength="2000" placeholder="Collection, lieu précis, photos attendues, supports et durée d’utilisation des images…" value={contact.brief} onChange={(e) => setContact({ ...contact, brief: e.target.value })} /></label>
            </fieldset>
          </div>

          <aside className="config-recap" aria-label="Récapitulatif de votre demande">
            <p className="meta">VOTRE SÉANCE KNZ</p>
            <h3>{prestations[prestation]}</h3>
            <p className="config-lieu">{lieuTitre} · {duree} heures</p>
            {estimation ? (
              <>
                <dl>
                  <div><dt>Formule</dt><dd>{formatDH(estimation.base)}</dd></div>
                  {Number(heures) > 0 && <div><dt>{heures} heure(s) en plus</dt><dd>{formatDH(Number(heures) * 700)}</dd></div>}
                  {beaute && <div><dt>Makeup Artiste et coiffure</dt><dd>{formatDH(1200)}</dd></div>}
                  {caravane && lieu === 'exterieur' && <div><dt>Caravane</dt><dd>{formatDH(1000)}</dd></div>}
                </dl>
                <div className="config-total" role="status" aria-live="polite" aria-atomic="true"><span className="meta">Total calculé</span><strong>{formatDH(estimation.total)}</strong></div>
              </>
            ) : (
              <div className="config-total" role="status"><span className="meta">Mannequin uniquement</span><strong>Sur devis</strong></div>
            )}
            {profilsChoisis.length > 0 && <p className="profils-recap">Profils préférés : {profilsChoisis.map((item) => item.prenom).join(', ')}. Le nombre de mannequins et leur disponibilité seront précisés dans le devis.</p>}
            <p className="champ-aide">La demande reste à confirmer selon les disponibilités. Les prestations incluses, les droits d’utilisation et les conditions de réservation sont précisés dans le devis.</p>
            <button className="bouton bouton--clair bouton--plein" type="submit">Demander une réservation <span aria-hidden="true" className="fleche">↗</span></button>
            <p className="champ-aide">Prépare un message récapitulatif à envoyer sur WhatsApp. Aucun paiement en ligne.</p>
            {envoi && (
              <div className="demande-prete" ref={messageRef} tabIndex="-1" role="status">
                <strong>Votre récapitulatif est prêt.</strong>
                <p>Ouvrez WhatsApp puis envoyez le message pour transmettre votre demande à KNZ Models.</p>
                <a className="bouton bouton--plein" href={envoi} target="_blank" rel="noopener noreferrer">Ouvrir WhatsApp ↗</a>
              </div>
            )}
          </aside>
        </form>
      </section>

      <section className="parcours" aria-labelledby="titre-parcours">
        <p className="meta" data-reveal>COMMENT RÉSERVER ?</p>
        <h2 id="titre-parcours" data-reveal>Quatre étapes.<br /><em>Un projet bien préparé.</em></h2>
        <ol className="parcours-liste">
          {[['Votre prestation', 'Choisissez le lieu, la formule et les options adaptés à votre projet.'], ['Votre date', 'Envoyez la date souhaitée, votre brief et les profils qui vous intéressent.'], ['Notre confirmation', 'Nous vérifions les disponibilités et vous adressons un devis à valider.'], ['Votre réservation', 'La réservation est confirmée après validation et versement de l’acompte convenu.']].map(([titre, texte], i) => (
            <li key={titre} data-reveal style={{ '--rang': i }}><span className="parcours-numero">0{i + 1}</span><h3>{titre}</h3><p>{texte}</p></li>
          ))}
        </ol>
      </section>

      <section className="autres" aria-labelledby="titre-autres">
        <div className="autres-entete">
          <p className="meta" data-reveal>ALLER PLUS LOIN</p>
          <h2 id="titre-autres" data-reveal>D’autres envies ?<br /><em>Construisons votre projet.</em></h2>
        </div>
        <ul className="autres-liste">
          {[['Collections au fil des mois', 'Vous souhaitez une séance chaque mois ? Échangeons sur un accompagnement régulier pour vos collections et réseaux sociaux.', 'Je souhaite étudier un abonnement mensuel pour ma marque.'], ['Vidéos & Reels', 'Parlons de vos besoins en vidéos courtes. La faisabilité et le tarif seront confirmés avec notre partenaire.', 'Je souhaite vérifier la disponibilité d’une prestation vidéo / Reels.'], ['Portraits & books personnels', 'Un portrait, un book personnel ou un book de candidature mannequin ? Présentez-nous vos attentes pour une proposition dédiée.', 'Je souhaite un shooting particulier : portrait / book personnel / book de candidature.']].map(([titre, texte, sujet], i) => (
            <li key={titre} data-reveal>
              <span className="meta">0{i + 1}</span>
              <h3>{titre}</h3>
              <p>{texte}</p>
              <button type="button" className="lien" onClick={() => demanderSujet(sujet)}>Parlons-en ↗</button>
            </li>
          ))}
        </ul>
        <blockquote className="accompagnement" data-reveal>
          <h3>Une belle séance commence par un échange.</h3>
          <p>Avant le shooting, nous préparons ensemble les tenues, les inspirations visuelles et les images souhaitées, pour une séance fidèle à votre univers.</p>
        </blockquote>
      </section>

      <section className="faq" aria-labelledby="titre-faq">
        <div className="faq-entete" data-reveal>
          <p className="meta">QUESTIONS FRÉQUENTES</p>
          <h2 id="titre-faq">Tout commence<br /><em>par un échange.</em></h2>
          <a href="https://wa.me/212779569828" target="_blank" rel="noopener noreferrer" className="lien">Nous écrire sur WhatsApp ↗</a>
        </div>
        <div className="faq-liste">
          {faq.map(([question, reponse], i) => (
            <details key={question}>
              <summary><span className="meta">{String(i + 1).padStart(2, '0')}</span><span className="faq-question">{question}</span><span className="faq-signe" aria-hidden="true" /></summary>
              <p>{reponse}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
