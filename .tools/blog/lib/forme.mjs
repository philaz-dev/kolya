// Forme attendue d'une proposition d'article (voir CONSIGNES.md).
const TYPES_DE_BLOC = ["paragraphe", "liste", "etapes", "tableau", "exemple"];

const texte = (v) => typeof v === "string";
const liste = (de) => (v) => Array.isArray(v) && v.every(de);
const objet = (champs) => (v) =>
  Boolean(v) && typeof v === "object" && Object.entries(champs).every(([nom, valide]) => valide(v[nom]));

const extrait = objet({ affirmation: texte, citation: texte });
const bloc = objet({
  type: (v) => TYPES_DE_BLOC.includes(v),
  texte,
  elements: liste(texte),
  entetes: liste(texte),
  lignes: liste(liste(texte)),
});

const CHAMPS = {
  slug: texte,
  metier: texte,
  metier_label: texte,
  requete: texte,
  titre_seo: texte,
  h1: texte,
  description: texte,
  chapo: texte,
  reponse_courte: texte,
  a_retenir: liste(texte),
  sections: liste(objet({ titre: texte, blocs: liste(bloc) })),
  faq: liste(objet({ question: texte, reponse: texte })),
  cta_titre: texte,
  cta_texte: texte,
  sources: liste(
    objet({
      url: (v) => texte(v) && URL.canParse(v) && new URL(v).protocol === "https:",
      titre: texte,
      editeur: texte,
      extraits: (v) => liste(extrait)(v) && v.length > 0,
    }),
  ),
};

const FACULTATIFS = { description_google: texte };

/** Liste des champs absents ou mal formés ; vide si la proposition est exploitable. */
export function defautsDeForme(a) {
  if (!a || typeof a !== "object") return ["Le fichier ne contient pas un article."];
  return [...Object.entries(CHAMPS), ...Object.entries(FACULTATIFS).filter(([nom]) => nom in a)]
    .filter(([nom, valide]) => !valide(a[nom]))
    .map(([nom]) => `Champ absent ou mal formé : ${nom}.`);
}

/** Ne garde que les champs connus : rien d'autre n'entre dans le site. */
export const nettoyer = (a) => Object.fromEntries(
  [...Object.keys(CHAMPS), ...Object.keys(FACULTATIFS).filter((nom) => nom in a)].map((nom) => [nom, a[nom]]),
);

const SUJET = objet({ metier: (v) => /^[a-z0-9-]+$/.test(v), metier_label: texte, probleme: texte, requete: texte });
export const sujetValide = (s) => SUJET(s);
