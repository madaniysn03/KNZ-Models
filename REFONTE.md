# KNZ Models — Refonte UI/UX

Refonte complète de l'expérience. Le contenu, les images, la vidéo, les formulaires et la logique métier n'ont pas changé.
L'ancienne version est sauvegardée dans `.sauvegarde-avant-refonte/` (sources et `index.html`).

---

## 1. Audit de départ

| Point | Constat |
|---|---|
| Stack | React 19 + Vite 8, une seule page à état (`useState('agence')`), Supabase (auth, tables, stockage, fonction `recevoir-dossier`). |
| Pages | Accueil, Pour les marques, Devenir mannequin, Administration (connexion + tableau de bord). |
| Adresse | La page n'apparaissait pas dans l'adresse : le bouton « retour » ne marchait pas et on ne pouvait pas partager le lien d'une page. |
| CSS | 7 811 lignes de surcharges successives, Arial et Georgia, styles en ligne dans les formulaires et l'admin. |
| Esthétique | Cartes arrondies avec ombres, menu en pilule, cartes 3D inclinables, « flash photo » plein écran, grilles de trois cartes répétées. Le résultat ressemblait à un modèle de site générique. |
| Photographie | Les photos étaient traitées comme des vignettes dans des cartes. `rejoindre-knz.jpg` et `footer-shooting.jpg` n'étaient affichées nulle part. |
| Bundle | 498 ko de JS : Supabase était chargé pour tous les visiteurs alors que seule l'admin l'utilise. |
| Divers | `lang="en"` sur un site en français, favicon `/favicon.svg` absent, `SonCartes.jsx` et `FormulaireMarque.jsx` non utilisés. |

## 2. Direction créative : « la planche-contact »

Les photos de l'agence montrent surtout l'envers du décor : cyclorama blanc, boîtes à lumière, coulisses de défilé. Le site reprend ce langage, celui du **studio photo et de la planche-contact d'un photographe**.

- **Le papier et l'encre** : blanc de studio chaud et noir profond. Le bordeaux historique de KNZ est gardé comme seul accent (focus, éléments sélectionnés, mentions).
- **La typographie fait la mise en page** : très grands titres en serif condensée, alternance romain / italique, petites capitales espacées pour les métadonnées, comme les légendes d'un magazine.
- **La photo est le sujet** : plein écran, écrans partagés avec photo collante, bande de tirages numérotés (« KNZ 01A »), titres qui traversent l'image.
- **Aucun gadget** : pas de dégradé décoratif, de glassmorphism, de pilule, d'ombre ni de carte 3D. Les seuls voiles sombres servent à la lisibilité sur la vidéo.

Références étudiées : IMG Models (grille stricte, index en capitales) et The Society (noir, menu plein écran). Les principes adaptés sont l'index éditorial plein écran, les listes typographiques à filets et la photo plein cadre.

## 3. Design system

Les variables sont dans `src/index.css`, les composants dans `src/App.css`.

| Domaine | Règle |
|---|---|
| Couleurs | `--papier #f3f0ea`, `--papier-2 #e8e3d9`, `--encre #111110`, `--encre-2 #3a3833` (texte, AAA), `--gris #66625a` (méta, AA), `--bordeaux #6e2337` (accent seul) |
| Polices | **Instrument Serif** (titres, chiffres, citations) et **Inter Tight** variable (texte, interface). Elles sont auto-hébergées via `@fontsource`, sans requête vers Google. |
| Échelle | `--t-mega` (jusqu'à 12rem), `--t-display`, `--t-h2`, `--t-h3`, `--t-chapeau` en `clamp()` fluide. Méta : 0,6875rem, capitales, interlettrage 0,16em. |
| Grille | 12 colonnes. `--marge` de 20 à 64 px, `--gouttiere` de 14 à 28 px, `--section` de 96 à 200 px. Compositions asymétriques (7/5, 6/5, décalages de colonnes). |
| Boutons | Rectangles nets en capitales : `.bouton` (encre), `.bouton--clair` (sur fond sombre), `.bouton--plein` (pleine largeur). Au survol, le fond s'inverse et la flèche se décale. |
| Liens | `.lien` : capitales soulignées d'un filet qui se rétracte au survol. `aria-pressed` passe le lien en bordeaux. |
| Images | `.cadre` masque l'image. Ratios 3/4, 4/5 et 3/5 ; la planche garde les ratios d'origine. |
| Champs | Une simple ligne sous le champ. Cases à cocher carrées. Liste déroulante sur mesure (`SelectLuxe`) restylée. |
| Mouvement | Courbe unique `--ease` (sortie longue « cinéma »). Textes : fondu et montée de 28 px. Images : dévoilement par masque `clip-path` avec un léger dézoom. Titres : chaque ligne sort de son masque. Changements de page : View Transitions natives. Parallaxe du film pilotée par le défilement CSS natif, sans aucun détournement du défilement. |
| Accessibilité | Lien d'évitement, focus visible, menu en `dialog` modal (piège de focus, Échap, retour du focus), bouton lecture / pause de la vidéo (WCAG 2.2.2), cibles de 44 px minimum, focus déplacé sur `main` à chaque changement de page, `prefers-reduced-motion` respecté partout. |

## 4. Principales décisions par page

**Navigation**
- En-tête minimal : logo, trois liens, « Casablanca, Maroc » et Menu.
- L'en-tête est transparent et en blanc sur le film d'accueil, puis devient papier au défilement.
- Le menu plein écran est un index numéroté en serif géante ; la photo associée change au survol.
- L’administration n’apparaît nulle part dans la navigation ; elle s’ouvre uniquement via l’adresse `/admin`.
- Les URL `#/marques` et `#/candidature` font fonctionner le bouton retour et le partage de lien. Le titre de l'onglet suit la page.
- L'administration n'a **aucun lien** sur le site : on y accède uniquement en ajoutant `/admin` à l'adresse (page non indexée, `noindex`).

**Accueil**
1. Film plein écran, titre en quatre lignes en bas à gauche, introduction et appel à l'action à droite, barre de légendes en pied de section.
2. « 01 / L'agence » : le titre traverse la photo en mode « différence » (lisible sur le clair comme sur le sombre), avec un texte en colonne étroite décalée.
3. Les supports (E-commerce, Réseaux sociaux, Lookbooks, Campagnes) en une ligne typographique pleine largeur.
4. Planche-contact : huit photos dans leurs proportions d'origine, défilement horizontal natif avec boutons ← →, les autres images s'estompent au survol.
5. Deux écrans partagés : photo collante et texte qui défile. Le second, sur fond encre, est inversé.
6. Pied de page « colophon de magazine » (choisi parmi 5 propositions) : l’e-mail en très grand italique, puis quatre colonnes L’agence, Contact, Index et Édition sur un filet.

**Pour les marques**
- Les trois offres deviennent des doubles pages alternées, avec un grand chiffre italique qui chevauche la photo, au lieu de trois cartes 3D.
- Les tarifs forment une liste de prix de magazine : vignette, titre, tableau 4 h / 8 h.
- Les suppléments sont présentés en liste à filets.
- Configurateur à gauche, « ticket » de production noir et collant à droite.
- Le parcours de réservation suit une frise de quatre grands chiffres.
- « Aller plus loin » devient une liste éditoriale sur fond encre.
- FAQ en accordéon numéroté, avec un en-tête collant.

**Devenir mannequin**
- Colonne gauche collante : titre, photo, conseils.
- Formulaire sur deux colonnes à droite, avec une zone de dépôt de photos.

**Administration**
- Même langage visuel.
- Onglets segmentés et dossiers en lignes.
- Les styles en ligne sont remplacés par des classes.

**Casting et réalisations**
`catalogue.js` est vide aujourd'hui. Le code prévoyait déjà la sélection de profils, le filtre et le dialogue. J'ai construit l'affichage correspondant, qui **n'apparaît que lorsque les listes sont remplies** :
- **Casting** : grille de portraits en quinconce, dialogue « lookbook » plein écran, ajout du profil à la demande WhatsApp.
- **Réalisations** : galerie filtrable par lieu.

## 5. Vérification de la préservation du contenu

- Un script a comparé les **309 phrases visibles** de l'ancienne version au nouveau code. Toutes sont présentes. Les seuls écarts sont typographiques : « 01 · Votre formule » devient un numéro stylé suivi de « Votre formule », et les flèches ↗ sont dans un `<span>`.
- Les 11 images et la vidéo sont utilisées, y compris les deux images auparavant invisibles.
- Logo, e-mail, WhatsApp, Instagram, prix, FAQ et mentions légales des formulaires sont inchangés.
- Aucune image, aucun mannequin, client, chiffre ni témoignage n'a été ajouté.
- Les seuls textes ajoutés sont fonctionnels :
  - les textes alternatifs des photos ;
  - « KNZ / PLANCHE · 08 IMAGES » et les numéros de tirage ;
  - « Pause / Lecture » ;
  - « Ajouter à ma demande », dans le casting qui ne s'affiche qu'avec des données.

## 6. Tests et contrôle qualité

Tests faits dans le navigateur intégré, sur un écran de bureau de 1440 × 900 et sur mobile (375 × 812).

| Test | Résultat |
|---|---|
| Accueil, Marques, Candidature, Admin en bureau et en mobile | Revus en captures, compositions corrigées pendant les itérations. |
| Débordement horizontal en mobile | Aucun (vérifié élément par élément). |
| Configurateur | Extérieur + maquillage + caravane = 4 500 + 1 200 + 1 000 = **6 700 DH**. Message WhatsApp identique à l'original. |
| Liste déroulante sur mesure | Ouverture, sélection et mise à jour du total. |
| Menu plein écran | Focus sur le premier lien, Échap ferme et rend le focus au bouton, navigation par lien. |
| Historique | Le bouton retour restaure la bonne page. Les transitions interrompues sont gérées sans erreur. |
| Admin à la demande | La page se charge et le formulaire de connexion s'affiche. |
| Console | Aucune erreur sur la version finale. |
| `oxlint` | 2 avertissements, tous deux dans du code d'origine : `setEnvoi('')` dans un effet, `new Date()` dans le pied de page. |
| `npm run build` | OK. JS public de **498 à 278 ko** (85 ko gzip). Supabase est isolé dans un fichier chargé seulement par l'admin. |

**Non testé :**
- L'envoi réel d'une candidature et la connexion admin, pour ne pas créer de dossier ni saisir d'identifiants sur votre Supabase de production. Le code de ces fonctions n'a pas été modifié, seul leur balisage l'a été.
- Safari et Firefox réels, qui n'ont pas été testés.

## 7. Fichiers modifiés

| Fichier | Changement |
|---|---|
| `index.html` | `lang="fr"`, favicon existant, `theme-color`, préchargement de l'affiche vidéo, viewport `viewport-fit=cover`. Méta-description inchangée. |
| `package.json` / `package-lock.json` | Ajout de `@fontsource/instrument-serif` et `@fontsource-variable/inter-tight`. |
| `src/main.jsx` | Import des polices. |
| `src/index.css` | Réécrit : variables du design system et base. |
| `src/App.css` | Réécrit : environ 2 950 lignes structurées en 10 parties au lieu de 7 811 lignes de surcharges. |
| `src/App.jsx` | Réécrit : routage par l'adresse, View Transitions, titre de l'onglet, admin chargée à la demande. |
| `src/Entete.jsx` | **Nouveau** : en-tête et menu plein écran. |
| `src/Accueil.jsx` | **Nouveau** : page d'accueil et planche-contact. |
| `src/PiedDePage.jsx` | **Nouveau.** |
| `src/outils.js` | **Nouveau** : défilement, mouvement réduit, routes. |
| `src/useApparitions.js` | **Nouveau** : révélations au défilement. |
| `src/VideoAccueil.jsx` | Bouton lecture / pause personnalisé, vidéo plein écran. |
| `src/ExperienceMarques.jsx` | Nouveau balisage, casting et réalisations conditionnels. Inclinaison 3D retirée, calculs inchangés. |
| `src/FormulaireCandidature.jsx`, `FormulaireMarque.jsx`, `ConnexionAdmin.jsx`, `TableauAdmin.jsx` | Styles en ligne remplacés par des classes. Logique inchangée. |
| Inchangés | `offres.js`, `catalogue.js`, `envoyerDossier.js`, `supabase.js`, `SelectLuxe.jsx`, `SonCartes.jsx`, `public/`. |
| `.claude/launch.json` | Configuration du serveur de dev pour l'aperçu (Node 22). |

## 8. Limites restantes

- **Node 20.13 est trop ancien pour Vite 8**, qui demande 20.19 ou plus. Lancez le projet avec Node 22 (`~/.nvm/versions/node/v22.23.1`).
- Les `node_modules` ont été réinstallés : ceux d'origine venaient d'une autre machine, sans le binaire macOS de Rolldown.
- Les images ne sont pas encore servies en WebP / AVIF avec `srcset` : les fichiers d'origine (55 à 260 ko) sont servis tels quels. Générer des variantes ferait gagner du temps de chargement sans remplacer les originaux.
- `agence-studio.png` est en réalité un JPEG. Il s'affiche correctement, mais l'extension est trompeuse.
- Le catalogue des mannequins et des réalisations est vide. Les sections prêtes s'afficheront dès que `src/catalogue.js` sera rempli.
- Le mode « différence » des titres posés sur les photos dépend du rendu `mix-blend-mode` ; il est supporté par tous les navigateurs récents.
