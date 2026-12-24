// Dernier contrôle et publication. Lancé par .github/workflows/blog.yml, sans IA.
// Un article écarté n'est pas une panne : la raison va au journal et le script se termine normalement.
//   node publier.mjs <dossier>      → publie les propositions qui passent tous les contrôles
//   node publier.mjs --verifier     → rouvre les sources des articles en ligne, sans rien écrire
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { controler } from "./lib/controle.mjs";
import {
  aujourdhui, ecrireArticle, ecrireJournal, ecrireSujets, idSujet, lireAnciens, lireArticles,
  lireConfig, lireJournal, lireSujets, sujetsRestants,
} from "./lib/donnees.mjs";
import { defautsDeForme, nettoyer, sujetValide } from "./lib/forme.mjs";
import { verifierSources } from "./lib/pages.mjs";
import { rendreTout } from "./lib/rendu.mjs";

const FICHIER_SUJETS = "nouveaux-sujets.json";
const NOUVEAUX_SUJETS_MAX = 40;

const alerte = (niveau, message) => console.log(`::${niveau}::${message.replace(/\s*\n\s*/g, " ")}`);

/** Tout ce qui empêche de publier cet article, sources rouvertes comprises. */
export async function examiner(proposition, { existants, sujets, lire }) {
  const forme = defautsDeForme(proposition);
  if (forme.length) return { problemes: forme, illisibles: [] };
  if (!sujets.some((s) => idSujet(s) === idSujet(proposition))) return { problemes: ["Sujet absent de la file ou déjà traité."], illisibles: [] };
  const problemes = controler(proposition, { existants });
  const sources = await verifierSources(proposition.sources, lire);
  return { problemes: [...problemes, ...sources.problemes], illisibles: sources.illisibles };
}

async function publier(dossier) {
  const config = lireConfig();
  if (!config.actif) return alerte("notice", "Blog en pause (config.json, actif = false).");
  const date = aujourdhui();
  const journal = lireJournal();
  const sujets = lireSujets();
  const lireJson = (f) => JSON.parse(fs.readFileSync(path.join(dossier, f), "utf8"));
  const fichiers = fs.readdirSync(dossier).filter((f) => f.endsWith(".json")).sort();

  for (const f of fichiers.filter((f) => f !== FICHIER_SUJETS)) {
    if (journal.filter((l) => l.date === date && l.statut === "publié" && l.empreinte).length >= config.articles_par_jour) {
      alerte("notice", `Rythme du jour atteint : ${f} n'est pas publié.`);
      break;
    }
    // Une même version n'est examinée qu'une fois ; une version corrigée peut être renvoyée.
    const empreinte = createHash("sha256").update(fs.readFileSync(path.join(dossier, f))).digest("hex").slice(0, 16);
    if (journal.some((l) => l.empreinte === empreinte)) continue;

    let proposition = null;
    try {
      proposition = lireJson(f);
    } catch {
      // Écarté plus bas, comme toute proposition mal formée.
    }
    const { problemes, illisibles } = await examiner(proposition, {
      existants: [...lireArticles(), ...lireAnciens()],
      sujets: sujetsRestants(sujets, journal),
    });
    const sujet = typeof proposition?.requete === "string" ? idSujet(proposition) : f;
    if (problemes.length) {
      journal.push({ date, sujet, statut: "écarté", raison: problemes.join(" / "), ...(illisibles.length && { illisibles }), empreinte });
      alerte("warning", `Article écarté (${f}) : ${problemes.join(" / ")}`);
    } else {
      ecrireArticle({ ...nettoyer(proposition), publie_le: date });
      journal.push({ date, sujet, statut: "publié", slug: proposition.slug, empreinte });
      alerte("notice", `Publié : /blog/${proposition.slug}/`);
    }
  }

  if (fichiers.includes(FICHIER_SUJETS)) {
    const connus = new Set(sujets.map(idSujet));
    const nouveaux = lireJson(FICHIER_SUJETS)
      .filter((s) => sujetValide(s) && !connus.has(idSujet(s)) && connus.add(idSujet(s)))
      .slice(0, NOUVEAUX_SUJETS_MAX)
      .map(({ metier, metier_label, probleme, requete }) => ({ metier, metier_label, probleme, requete }));
    if (nouveaux.length) ecrireSujets([...sujets, ...nouveaux]);
  }
  ecrireJournal(journal);
  rendreTout();
}

async function verifier() {
  for (const a of lireArticles()) {
    const { problemes } = await verifierSources(a.sources);
    for (const p of problemes) alerte("error", `${a.slug} : ${p}`);
    if (problemes.length) process.exitCode = 1;
    else alerte("notice", `${a.slug} : ${a.sources.length} sources rouvertes, toutes les citations y figurent.`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const cible = process.argv[2];
  if (!cible) throw new Error("Usage : node publier.mjs <dossier> | --verifier");
  await (cible === "--verifier" ? verifier() : publier(cible));
}
