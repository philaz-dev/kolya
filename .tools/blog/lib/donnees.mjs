import fs from "node:fs";
import path from "node:path";
import { OUTILS, RACINE } from "./chemins.mjs";

const lire = (f) => JSON.parse(fs.readFileSync(path.join(OUTILS, f), "utf8"));
const ecrire = (f, v) => fs.writeFileSync(path.join(OUTILS, f), JSON.stringify(v, null, 2) + "\n");

export const lireConfig = () => lire("config.json");
export const lireSujets = () => lire("sujets.json");
export const ecrireSujets = (v) => ecrire("sujets.json", v);
export const lireJournal = () => lire("journal.json");
export const ecrireJournal = (v) => ecrire("journal.json", v);
export const lireAnciens = () => lire("anciens.json");
export const ecrireArticle = (a) => ecrire(`articles/${a.slug}.json`, a);

/** Articles produits par la moulinette, du plus récent au plus ancien. */
export function lireArticles() {
  return fs
    .readdirSync(path.join(OUTILS, "articles"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => lire(`articles/${f}`))
    .sort(plusRecentDabord);
}

export const plusRecentDabord = (a, b) =>
  b.publie_le.localeCompare(a.publie_le) || a.slug.localeCompare(b.slug);

export const idSujet = (s) => `${s.metier}|${s.requete.toLowerCase().trim()}`;

/** Métiers sans photo à eux, servis par une photo du site qui leur convient. */
const PHOTOS_VOISINES = {
  architecte: "assets/hero-geometre.jpg",
  "coach-sportif": "assets/hero-salles-de-sport.jpg",
  fleuriste: "assets/carre/levier-automatisation.webp",
  menuisier: "assets/hero-artisans.jpg",
  "projet-ia": "assets/carre/levier-operations.webp",
  "relation-client": "assets/carre/levier-relation-client.webp",
};

/** Photo du métier : la sienne si elle existe, sinon une photo voisine. */
export function imageMetier(metier) {
  const f = `assets/hero-${metier}.jpg`;
  return fs.existsSync(path.join(RACINE, f)) ? f : PHOTOS_VOISINES[metier] ?? null;
}

/** Vrai si le chemin interne (/metiers/garage/) correspond à une page du site. */
export function pageExiste(chemin) {
  const propre = chemin.split("#")[0];
  if (!/^\/(?:[a-z0-9-]+\/)*$/.test(propre)) return false;
  return fs.existsSync(path.join(RACINE, propre, "index.html"));
}

/** Pages du site vers lesquelles un article peut renvoyer. */
export function pagesInternes(articles) {
  const metiers = fs
    .readdirSync(path.join(RACINE, "metiers"), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => `/metiers/${d.name}/`);
  const fixes = ["/agence-ia-pme/", "/audit-ia-gratuit/", "/calculateur-roi-ia/", "/formation-ia-pme/", "/cas-clients/"];
  return [...fixes, ...metiers, ...lireAnciens().map((a) => `/blog/${a.slug}/`), ...articles.map((a) => `/blog/${a.slug}/`)];
}

const ESSAIS_MAX = 2;

/** Sujets de la file ni publiés, ni écartés deux fois. */
export function sujetsRestants(sujets, journal) {
  const publies = new Set(journal.filter((l) => l.statut === "publié").map((l) => l.sujet));
  const echecs = (id) => journal.filter((l) => l.sujet === id && l.statut === "écarté").length;
  return sujets.filter((s) => !publies.has(idSujet(s)) && echecs(idSujet(s)) < ESSAIS_MAX);
}

export const aujourdhui = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
