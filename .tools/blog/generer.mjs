// Moulinette du blog : choisit les sujets du jour, cherche les sources, rédige,
// contrôle, fait relire, puis écrit les pages. Lancée par .github/workflows/blog.yml.
//   node generer.mjs          → nombre d'articles de config.json
//   node generer.mjs 1        → un seul article
import { pathToFileURL } from "node:url";
import Anthropic from "@anthropic-ai/sdk";
import { controler, construireSources, faitsVerifies } from "./lib/controle.mjs";
import { BudgetAtteint, creerRedacteur } from "./lib/claude.mjs";
import {
  ecrireArticle, ecrireJournal, ecrireSujets, idSujet, lireAnciens, lireArticles,
  lireConfig, lireJournal, lireSujets, pagesInternes,
} from "./lib/donnees.mjs";
import { rendreTout } from "./lib/rendu.mjs";

const CORRECTIONS_MAX = 2;
const ESSAIS_MAX = 2;

/** Produit un article prêt à publier, ou lève une erreur qui dit pourquoi il est écarté. */
export async function produire({ sujet, redacteur, existants, liens, date }) {
  const { angle, faits, pages } = await redacteur.rechercher(sujet, date.slice(0, 4));
  const sources = construireSources(faitsVerifies(faits, pages));
  if (sources.length < 2) throw new Error(`Sources insuffisantes : ${sources.length} page(s) vérifiée(s) sur ${faits.length} fait(s).`);

  let brouillon, corrections;
  for (let i = 0; i <= CORRECTIONS_MAX; i++) {
    const redaction = await redacteur.rediger({
      sujet, angle, sources, liens, corrections, brouillon,
      titresExistants: existants.map((e) => e.titre_seo),
    });
    const article = { ...redaction, metier: sujet.metier, metier_label: sujet.metier_label, requete: sujet.requete, publie_le: date, sources };
    corrections = controler(article, { existants });
    if (!corrections.length) {
      const avis = await redacteur.relire({ sujet, article, sources });
      if (avis.publiable) return article;
      corrections = avis.problemes.length ? avis.problemes : ["Le relecteur juge l'article non publiable sans préciser : le rendre plus concret et plus proche des sources."];
    }
    brouillon = redaction;
  }
  throw new Error(`Écarté après ${CORRECTIONS_MAX} corrections : ${corrections.join(" / ")}`);
}

const alerte = (niveau, message) => console.log(`::${niveau}::${message.replace(/\s*\n\s*/g, " ")}`);

async function principal() {
  const config = lireConfig();
  const demande = process.argv[2] ? Number(process.argv[2]) : config.articles_par_jour;
  if (!Number.isInteger(demande) || demande < 1 || demande > 10) throw new Error("Nombre d'articles attendu : de 1 à 10.");
  if (!config.actif && !process.argv[2]) return alerte("notice", "Moulinette en pause (config.json, actif = false).");
  if (!process.env.ANTHROPIC_API_KEY) return alerte("warning", "Secret ANTHROPIC_API_KEY absent du dépôt GitHub : aucun article généré.");

  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
  const journal = lireJournal();
  const sujets = lireSujets();
  const deja = journal.filter((l) => l.date.startsWith(date.slice(0, 7))).reduce((t, l) => t + l.cout_usd, 0);
  const redacteur = creerRedacteur({ modele: config.modele, budgetRestant: config.plafond_mensuel_usd - deja });
  let facture = 0;
  const noter = (ligne) => {
    journal.push({ date, ...ligne, cout_usd: +(redacteur.depense - facture).toFixed(4) });
    facture = redacteur.depense;
    ecrireJournal(journal);
  };

  const publies = new Set(journal.filter((l) => l.statut === "publié").map((l) => l.sujet));
  const echecs = (id) => journal.filter((l) => l.sujet === id && l.statut === "écarté").length;
  const restants = () => sujets.filter((s) => !publies.has(idSujet(s)) && echecs(idSujet(s)) < ESSAIS_MAX);

  let faits = 0;
  const tentes = new Set();
  // Un sujet de secours par article demandé, pour tenir le rythme si l'un est écarté.
  while (faits < demande && tentes.size < demande * 2) {
    const sujet = restants().find((s) => !tentes.has(idSujet(s)));
    if (!sujet) break;
    const id = idSujet(sujet);
    tentes.add(id);
    const articles = lireArticles();
    try {
      const article = await produire({
        sujet, redacteur, date,
        existants: [...articles, ...lireAnciens()],
        liens: pagesInternes(articles),
      });
      ecrireArticle(article);
      rendreTout();
      publies.add(id);
      noter({ sujet: id, statut: "publié", slug: article.slug });
      faits++;
      console.log(`Publié : /blog/${article.slug}/`);
    } catch (e) {
      if (e instanceof BudgetAtteint) {
        noter({ sujet: id, statut: "interrompu", raison: e.message });
        alerte("warning", `Plafond de ${config.plafond_mensuel_usd} $ atteint pour ce mois : la moulinette s'arrête.`);
        break;
      }
      if (e instanceof Anthropic.APIError) {
        // Panne ou clé refusée : le sujet n'y est pour rien, il reste dans la file.
        noter({ sujet: id, statut: "erreur technique", raison: `${e.status ?? "réseau"} ${e.name}` });
        alerte("error", `API Claude indisponible (${e.status ?? "réseau"} ${e.name}) : arrêt pour aujourd'hui.`);
        break;
      }
      noter({ sujet: id, statut: "écarté", raison: e.message });
      alerte("warning", `Sujet écarté (${sujet.requete}) : ${e.message}`);
    }
  }

  if (faits && restants().length < config.reserve_minimum_de_sujets) {
    try {
      const metiers = [...new Set(sujets.map((s) => s.metier))];
      const connus = new Set(sujets.map(idSujet));
      const nouveaux = (await redacteur.proposerSujets({ connus: sujets, metiers, nombre: 40 }))
        .filter((s) => /^[a-z0-9-]+$/.test(s.metier) && !connus.has(idSujet(s)) && connus.add(idSujet(s)));
      ecrireSujets([...sujets, ...nouveaux]);
      noter({ sujet: "réserve", statut: "sujets ajoutés", raison: `${nouveaux.length} sujets` });
    } catch (e) {
      noter({ sujet: "réserve", statut: "échec", raison: e.message });
      alerte("warning", `Réserve de sujets non complétée : ${e.message}`);
    }
  }

  console.log(`${faits} article(s) publié(s) sur ${demande}, ${redacteur.depense.toFixed(2)} $ dépensés.`);
  if (!faits && !(redacteur.depense === 0 && deja >= config.plafond_mensuel_usd)) process.exitCode = 1;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await principal();
