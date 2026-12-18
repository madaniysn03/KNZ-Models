export async function envoyerDossier(formulaire, type) {
  const url = import.meta.env.VITE_SUPABASE_URL
  const cle = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

  if (!url || !cle) {
    throw new Error(
      'Configuration manquante : vérifiez le fichier .env.local.'
    )
  }

  const donnees = new FormData(formulaire)
  donnees.set('type', type)

  const reponse = await fetch(
    `${url.replace(/\/+$/, '')}/functions/v1/recevoir-dossier`,
    {
      method: 'POST',
      headers: {
        apikey: cle,
      },
      body: donnees,
    }
  )

  const resultat = await reponse.json().catch(() => null)

  if (!reponse.ok) {
    throw new Error(
      resultat?.error ||
      resultat?.message ||
      `L’envoi a échoué (${reponse.status}).`
    )
  }

  if (!resultat?.reference) {
    throw new Error(
      'La réception du dossier n’a pas été confirmée.'
    )
  }

  return resultat.reference
}