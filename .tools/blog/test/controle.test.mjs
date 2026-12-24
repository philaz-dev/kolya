import assert from "node:assert/strict";
import test from "node:test";
import { construireSources, controler, faitsVerifies } from "../lib/controle.mjs";
import { lireArticles } from "../lib/donnees.mjs";
import { produire } from "../generer.mjs";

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

const PAGE_A = "Texte. En France, on estime que 10 % des réservations ne sont pas respectées, selon la profession.";
const PAGE_B = "Les arrhes sont un moyen de dédit permettant au client de renoncer à la réservation.";
const faits = [
  { affirmation: "a", citation: "on estime que 10 % des réservations ne sont pas respectées", url: "https://a.fr/", titre: "A", editeur: "A" },
  { affirmation: "b", citation: "Les arrhes sont un moyen de dédit permettant au client", url: "https://b.fr/", titre: "B", editeur: "B" },
  { affirmation: "inventé", citation: "la moitié des restaurants ferment à cause des absents", url: "https://a.fr/", titre: "A", editeur: "A" },
  { affirmation: "page jamais ouverte", citation: "une citation assez longue pour passer le seuil", url: "https://c.fr/", titre: "C", editeur: "C" },
];
const pages = new Map([["https://a.fr/", PAGE_A], ["https://b.fr/", PAGE_B]]);

test("une citation absente de la page ouverte est jetée", () => {
  assert.deepEqual(faitsVerifies(faits, pages).map((f) => f.affirmation), ["a", "b"]);
  assert.equal(construireSources(faitsVerifies(faits, pages)).length, 2);
});

test("un article refusé par le relecteur n'est jamais produit", async () => {
  const { sources, metier, metier_label, requete, publie_le, ...redaction } = modele();
  const redacteur = {
    rechercher: async () => ({ angle: "x", pages: new Map(sources.map((s) => [s.url, s.extraits.map((e) => e.citation).join(" ")])), faits: sources.flatMap((s) => s.extraits.map((e) => ({ ...e, url: s.url, titre: s.titre, editeur: s.editeur }))) }),
    rediger: async () => redaction,
    relire: async () => ({ publiable: false, problemes: ["affirmation non soutenue"] }),
  };
  const entree = { sujet: { metier, metier_label, requete }, redacteur, existants: [], liens: [], date: publie_le };
  await assert.rejects(produire(entree), /affirmation non soutenue/);
  redacteur.relire = async () => ({ publiable: true, problemes: [] });
  assert.equal((await produire(entree)).slug, redaction.slug);
});
