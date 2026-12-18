# KNZ Models

Site de l’agence de mannequins et de production KNZ Models, à Casablanca.
React 19 + Vite 8, données et administration sur Supabase, hébergé sur Netlify.

## Lancer le projet (Windows ou Mac)

Une seule commande, identique sur les deux systèmes :

```bash
npm start
```

Puis ouvrez **http://localhost:5173**. `Ctrl + C` arrête le serveur.

`npm start` s’occupe de tout : il vérifie la version de Node, installe les
dépendances au premier lancement (ou les réinstalle si le dossier
`node_modules` vient d’un autre ordinateur), signale si `.env.local` manque,
puis démarre le site.

Avant le tout premier lancement, il faut seulement les étapes ci-dessous.

### 1. Installer les outils (une seule fois)

- **Node.js 22 LTS** : https://nodejs.org (Vite 8 demande Node 20.19 ou plus).
- **Git** : https://git-scm.com (inclus sur Mac avec les outils Xcode).

Vérifiez dans un terminal (PowerShell sur Windows, Terminal sur Mac) :

```bash
node -v
```

Le résultat doit commencer par `v22` (ou au moins `v20.19`).

### 2. Récupérer le projet

```bash
git clone https://github.com/madaniysn03/KNZ-Models.git
```

```bash
cd KNZ-Models
```

### 3. Ajouter la configuration Supabase

Le fichier `.env.local` n’est volontairement pas sur GitHub. Créez-le à la
racine du projet :

```
VITE_SUPABASE_URL=votre_url_supabase
VITE_SUPABASE_PUBLISHABLE_KEY=votre_cle_publishable
```

Sans ce fichier, le site s’affiche, mais l’envoi des candidatures et la
connexion à l’administration échouent.

### 4. Lancer

```bash
npm start
```

## Problèmes fréquents sous Windows

- **« l’exécution de scripts est désactivée sur ce système »** dans PowerShell :
  lancez une fois la commande suivante, puis réessayez.

  ```bash
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
  ```

  Ou utilisez l’invite de commandes (`cmd`) à la place de PowerShell.
- **Ne copiez pas `node_modules`** d’un Mac vers un PC (ni l’inverse) : ce
  dossier contient des fichiers propres à chaque système. `npm start` le
  détecte et le réinstalle de lui-même.

## Pages du site

| Adresse | Page |
| --- | --- |
| `/` | Accueil |
| `/#/marques` | Pour les marques (configurateur de shooting) |
| `/#/candidature` | Devenir mannequin |
| `/admin` | Administration — aucun lien sur le site, accès uniquement par l’adresse |

## Autres commandes

| Commande | Rôle |
| --- | --- |
| `npm start` | Prépare et lance le site en local (recommandé) |
| `npm run dev` | Lance seulement le serveur Vite |
| `npm run build` | Construit la version de production dans `dist/` |
| `npm run preview` | Affiche la version construite sur http://localhost:4173 |
| `npm run lint` | Vérifie le code avec oxlint |

Pour changer de port : `npm start -- --port 3000`.

## Mise en ligne

Le site est déployé par Netlify depuis la branche `main` de GitHub (réglages
dans `netlify.toml`). Chaque `git push` sur `main` met le site à jour.
Les deux variables `VITE_SUPABASE_URL` et `VITE_SUPABASE_PUBLISHABLE_KEY`
doivent être renseignées dans Netlify (Site configuration → Environment
variables).

La refonte graphique est documentée dans [REFONTE.md](REFONTE.md).
