// Aide à la rédaction, utilisée par la tâche programmée (voir CONSIGNES.md).
//   node preparer.mjs                     → les sujets du jour et ce qu'il faut savoir pour les traiter
//   node preparer.mjs controler <fichier> → les problèmes d'une proposition, à corriger
import fs from "node:fs";
import { controler } from "./lib/controle.mjs";
import {
  aujourdhui, idSujet, lireAnciens, lireArticles, lireConfig, lireJournal, lireSujets, pagesInternes, sujetsRestants,
} from "./lib/donnees.mjs";
import { defautsDeForme } from "./lib/forme.mjs";

const [commande, fichier] = process.argv.slice(2);
const articles = lireArticles();
const existants = [...articles, ...lireAnciens()];

if (commande === "controler") {
  const a = JSON.parse(fs.readFileSync(fichier, "utf8"));
  const forme = defautsDeForme(a);
  const problemes = forme.length ? forme : controler(a, { existants });
  console.log(problemes.length ? `À corriger :\n- ${problemes.join("\n- ")}` : "Aucun problème.");
  process.exitCode = problemes.length ? 1 : 0;
} else {
  const config = lireConfig();
  const journal = lireJournal();
  const restants = sujetsRestants(lireSujets(), journal);
  const publiesCeJour = journal.filter((l) => l.date === aujourdhui() && l.statut === "publié" && l.empreinte).length;
  const aEcrire = config.actif ? Math.max(0, config.articles_par_jour - publiesCeJour) : 0;
  console.log(JSON.stringify({
    date: aujourdhui(),
    articles_a_ecrire: aEcrire,
    sujets: restants.slice(0, aEcrire).map((s) => ({
      ...s,
      refus_precedents: journal.filter((l) => l.statut === "écarté" && l.sujet === idSujet(s)).map((l) => l.raison),
    })),
    sites_illisibles_a_eviter: [...new Set(journal.flatMap((l) => l.illisibles ?? []))],
    nouveaux_sujets_a_proposer: aEcrire && restants.length - aEcrire < config.reserve_minimum_de_sujets ? 40 : 0,
    liens_internes_autorises: pagesInternes(articles),
    titres_deja_publies: existants.map((a) => a.titre_seo),
  }, null, 2));
}
