// Lance le site en local avec une seule commande : `npm start`.
// Fonctionne à l’identique sur Windows, macOS et Linux.
//
// 1. Vérifie la version de Node (Vite 8 demande 20.19 ou plus).
// 2. Installe les dépendances si besoin, ou les réinstalle si elles
//    viennent d’un autre système (binaire natif de Rolldown manquant).
// 3. Signale l’absence de .env.local (Supabase).
// 4. Démarre le serveur de développement Vite.
//    Les arguments sont transmis : `npm start -- --port 3000`.

import { spawn, spawnSync } from 'node:child_process'
import { existsSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const racine = join(dirname(fileURLToPath(import.meta.url)), '..')
const windows = process.platform === 'win32'

function etape(message) {
  console.log(`\n▸ ${message}`)
}

// 1. Version de Node
const [majeur, mineur] = process.versions.node.split('.').map(Number)
if (majeur < 20 || (majeur === 20 && mineur < 19)) {
  console.error(
    `\n✖ Node ${process.versions.node} est trop ancien. Installez Node 22 LTS depuis https://nodejs.org puis relancez « npm start ».\n`,
  )
  process.exit(1)
}

// 2. Dépendances
function dependancesUtilisables() {
  if (!existsSync(join(racine, 'node_modules', 'vite'))) return false
  // Le binaire natif de Rolldown dépend du système : on vérifie qu’il se charge.
  const essai = spawnSync(
    process.execPath,
    ['-e', "import('rolldown').then(() => process.exit(0), () => process.exit(1))"],
    { cwd: racine },
  )
  return essai.status === 0
}

if (!dependancesUtilisables()) {
  if (existsSync(join(racine, 'node_modules'))) {
    etape('Dépendances incomplètes ou installées sur un autre système : réinstallation…')
    rmSync(join(racine, 'node_modules'), { recursive: true, force: true })
  } else {
    etape('Première installation des dépendances…')
  }
  const installation = spawnSync('npm', ['ci', '--no-audit', '--no-fund'], {
    cwd: racine,
    stdio: 'inherit',
    shell: windows,
  })
  if (installation.status !== 0) {
    console.error('\n✖ L’installation des dépendances a échoué. Vérifiez votre connexion Internet puis relancez « npm start ».\n')
    process.exit(installation.status || 1)
  }
}

// 3. Configuration Supabase
if (!existsSync(join(racine, '.env.local'))) {
  console.warn(
    '\n⚠ Fichier .env.local absent : le site s’affichera, mais les candidatures et l’administration ne fonctionneront pas.\n  Créez-le à la racine avec VITE_SUPABASE_URL et VITE_SUPABASE_PUBLISHABLE_KEY (voir le README).',
  )
}

// 4. Serveur de développement
etape('Démarrage du site… (Ctrl + C pour arrêter)')
const serveur = spawn(
  process.execPath,
  [join(racine, 'node_modules', 'vite', 'bin', 'vite.js'), ...process.argv.slice(2)],
  { cwd: racine, stdio: 'inherit' },
)
serveur.on('exit', (code) => process.exit(code ?? 0))
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => serveur.kill(signal))
}
