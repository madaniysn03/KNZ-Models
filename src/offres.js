export const lieux = [
  { id: 'studio', titre: 'En studio', description: 'Une séance dans notre studio partenaire.' },
  { id: 'exterieur', titre: 'En extérieur', description: 'Pour vos projets street, mode et lifestyle, sur le lieu convenu.' },
  { id: 'marque', titre: 'Chez votre marque', description: 'Dans votre boutique, votre showroom ou vos locaux.' },
]

export const tarifs = {
  studio: { 4: { sans: 2500, avec: 3500 }, 8: { sans: 3500, avec: 4750 } },
  exterieur: { 4: { sans: 3500, avec: 4500 }, 8: { sans: 4500, avec: 5550 } },
  marque: { 4: { sans: 3500, avec: 4500 }, 8: { sans: 4500, avec: 5550 } },
}

export const formatDH = (montant) => new Intl.NumberFormat('fr-MA', { maximumFractionDigits: 0 }).format(montant) + ' DH'

export function calculerTotal({ prestation, lieu, duree, heures = 0, beaute = false, caravane = false }) {
  if (prestation === 'mannequin') return null
  if (!['avec', 'sans'].includes(prestation) || !tarifs[lieu]?.[duree]) throw new Error('Formule invalide')
  const nombreHeures = Number(heures)
  if (!Number.isInteger(nombreHeures) || nombreHeures < 0 || nombreHeures > 12) throw new Error('Durée supplémentaire invalide')
  const base = tarifs[lieu][duree][prestation]
  const supplements = nombreHeures * 700 + (beaute ? 1200 : 0) + (caravane && lieu === 'exterieur' ? 1000 : 0)
  return { base, supplements, total: base + supplements }
}
