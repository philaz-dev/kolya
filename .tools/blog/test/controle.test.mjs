import assert from "node:assert/strict";
import test from "node:test";
import { controler } from "../lib/controle.mjs";
import { idSujet, lireArticles, sujetsRestants } from "../lib/donnees.mjs";
import { defautsDeForme } from "../lib/forme.mjs";
import { contient, texteHtml, verifierSources } from "../lib/pages.mjs";
import { examiner } from "../publier.mjs";

const modele = () => structuredClone(lireArticles().find((a) => a.slug === "no-show-restaurant-tables-vides"));
const avec = (modif) => {
  const a = modele();
  modif(a);
  return controler(a, { existants: [] }).join("\n");
};

test("les articles publiés passent tous les contrôles", () => {
  const tous = lireArticles();
  for (const a of tous) assert.deepEqual(controler(a, { existants: tous.filter((x) => x !== a) }), [], a.slug);
});

test("un chiffre sans source ou absent de la source est refusé", () => {
  assert.match(avec((a) => (a.sections[0].blocs[0].texte += " Cela concerne 45 % des salles.")), /Chiffre sans source/);
  assert.match(avec((a) => (a.sections[0].blocs[0].texte += " Cela concerne 45 % des salles [1].")), /absent de la source citée \(45\)/);
});

test("clients inventés, liens cassés, tirets longs et doublons sont refusés", () => {
  assert.match(avec((a) => (a.chapo += " Un de nos clients a tout réglé.")), /Expression interdite/);
  assert.match(avec((a) => (a.chapo += " Voir [ici](/metiers/inconnu/).")), /Lien interne inconnu/);
  assert.match(avec((a) => (a.chapo += " Simple — et rapide.")), /Tiret long/);
  assert.match(controler(modele(), { existants: [{ slug: "autre", titre_seo: modele().titre_seo }] }).join(), /trop proche/);
});

test("une citation se retrouve malgré le balisage, pas si elle est reformulée", () => {
  const page = texteHtml("<style>.x{}</style><p>En France, on estime que <b>10&nbsp;%</b> des r&eacute;servations ne sont pas respect&#233;es, selon l&rsquo;INSEE.</p>");
  assert.ok(contient(page, "on estime que 10 % des réservations ne sont pas respectées, selon l'INSEE"));
  assert.ok(!contient(page, "on estime que 20 % des réservations ne sont pas respectées"));
  assert.ok(!contient("la hausse atteint 1,5 % en un an", "la hausse atteint 15 % en un an"));
  assert.ok(!contient(page, "10 %"), "une citation trop courte ne prouve rien");
});

test("une source illisible ou une citation absente bloque", async () => {
  const sources = [
    { url: "https://a.fr/", extraits: [{ citation: "une citation bien présente" }, { citation: "une citation inventée ici" }] },
    { url: "https://b.fr/", extraits: [{ citation: "peu importe ce qu'elle dit" }] },
  ];
  const lire = async (url) => {
    if (url.includes("b.fr")) throw new Error("réponse 403");
    return "Voici une citation bien présente.";
  };
  const { problemes, illisibles } = await verifierSources(sources, lire);
  assert.equal(problemes.length, 2);
  assert.deepEqual(illisibles, ["b.fr"]);
});

test("seul un article complet, sur un sujet de la file et aux sources confirmées est publiable", async () => {
  const a = modele();
  const lire = async (url) => a.sources.find((s) => s.url === url).extraits.map((e) => e.citation).join(" ");
  const contexte = { existants: [], sujets: [{ metier: a.metier, requete: a.requete }], lire };
  assert.deepEqual((await examiner(a, contexte)).problemes, []);
  assert.match((await examiner(a, { ...contexte, sujets: [] })).problemes.join(), /Sujet absent/);
  assert.match((await examiner(a, { ...contexte, lire: async () => "autre page" })).problemes.join(), /Citation absente/);
  assert.match((await examiner({ ...a, faq: "x" }, contexte)).problemes.join(), /mal formé : faq/);
  assert.match(defautsDeForme({ ...a, sources: [{ ...a.sources[0], url: "javascript:alert(1)" }] }).join(), /sources/);
});

test("un sujet publié, ou écarté deux fois, sort de la file", () => {
  const s = { metier: "garage", requete: "Test" };
  const ligne = (statut) => ({ sujet: idSujet(s), statut });
  assert.equal(sujetsRestants([s], [ligne("écarté")]).length, 1);
  assert.equal(sujetsRestants([s], [ligne("écarté"), ligne("écarté")]).length, 0);
  assert.equal(sujetsRestants([s], [ligne("publié")]).length, 0);
});
