import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";

const RACINE = process.cwd();
const SRC = join(RACINE, "src");
const APP = join(SRC, "app");
const PUBLIC = join(RACINE, "public");

function lireFichiers(dossier) {
  const resultat = [];
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) {
      resultat.push(...lireFichiers(chemin));
    } else if ([".ts", ".tsx", ".js", ".jsx"].includes(extname(chemin))) {
      resultat.push(chemin);
    }
  }
  return resultat;
}

// Une route existe si src/app/<route>/page.tsx existe.
// Les dossiers entre parenthèses, comme (auth), ne comptent pas dans l'URL.
function routeExiste(dossier, segments) {
  if (segments.length === 0 && existsSync(join(dossier, "page.tsx"))) return true;
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (!statSync(chemin).isDirectory()) continue;
    if (nom.startsWith("(") && routeExiste(chemin, segments)) return true;
    if (segments.length > 0 && nom === segments[0] && routeExiste(chemin, segments.slice(1))) {
      return true;
    }
  }
  return false;
}

const problemes = [];
const REGEX_IMAGE = /["'`](\/images\/[^"'`$]+)["'`]/g;
const REGEX_LIEN = /(?:href=|push\(|replace\()\s*\{?\s*["'](\/[^"'#?]*)["']/g;

for (const fichier of lireFichiers(SRC)) {
  const texte = readFileSync(fichier, "utf8");
  const nomCourt = relative(RACINE, fichier);

  for (const [, chemin] of texte.matchAll(REGEX_IMAGE)) {
    if (!existsSync(join(PUBLIC, chemin))) {
      problemes.push(`Image absente : public${chemin}   (utilisée dans ${nomCourt})`);
    }
  }

  for (const [, lien] of texte.matchAll(REGEX_LIEN)) {
    if (lien.startsWith("//") || lien.includes("[")) continue;
    const segments = lien.split("/").filter(Boolean);
    if (!routeExiste(APP, segments)) {
      problemes.push(`Page absente : ${lien}   (lien dans ${nomCourt})`);
    }
  }
}

const uniques = [...new Set(problemes)];
if (uniques.length === 0) {
  console.log("✓ Vérification : toutes les images et pages liées existent.");
} else {
  console.log(`\n⚠ ${uniques.length} problème(s) qui produiront un 404 :\n`);
  for (const p of uniques) console.log("  - " + p);
  console.log("");
}
