// Contrôles automatiques : tout ce qui se vérifie sans jugement.
// Un article n'est publié que si cette liste revient vide.
import { pageExiste } from "./donnees.mjs";

const INTERDITS = [
  "révolution", "révolutionn", "synergie", "disrupt", "transformation digitale", "écosystème",
  "incontournable", "game changer", "à l'ère de", "dans un monde où", "boostez", "booster",
  "nos clients", "un de nos client", "l'un de nos client", "témoignage", "leader",
];

export const normaliser = (s) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[«»“”"*]/g, " ")
    .replace(/[\u2010-\u2015]/g, "-")
    .replace(/\s+/g, " ")
    .trim();

/** Ne garde que les faits dont la citation figure vraiment dans la page ouverte. */
export function faitsVerifies(faits, pages) {
  return faits.filter((f) => {
    const page = pages.get(f.url);
    const citation = normaliser(f.citation).replace(/^[\s.…]+|[\s.…]+$/g, "");
    return Boolean(page) && citation.length >= 25 && normaliser(page).includes(citation);
  });
}

/** Numérote les sources (une par page) et y rattache les citations. */
export function construireSources(faits) {
  const sources = [];
  for (const f of faits) {
    let s = sources.find((x) => x.url === f.url);
    if (!s) sources.push((s = { url: f.url, titre: f.titre, editeur: f.editeur, extraits: [] }));
    s.extraits.push({ affirmation: f.affirmation, citation: f.citation });
  }
  return sources;
}

const textesBloc = (b) => [b.texte, ...b.elements, ...b.entetes, ...b.lignes.flat()].filter(Boolean);

/** Textes de l'article ; `exemple` vaut vrai pour les calculs présentés comme hypothèses. */
export function textes(a) {
  const t = (texte, exemple = false) => ({ texte, exemple });
  return [
    t(a.titre_seo), t(a.h1), t(a.description), t(a.chapo), t(a.reponse_courte),
    ...a.a_retenir.map((x) => t(x)),
    ...a.sections.flatMap((s) => [t(s.titre), ...s.blocs.flatMap((b) => textesBloc(b).map((x) => t(x, b.type === "exemple")))]),
    ...a.faq.flatMap((q) => [t(q.question), t(q.reponse)]),
    t(a.cta_titre), t(a.cta_texte),
  ];
}

export const nombreDeMots = (a) =>
  textes(a).reduce((n, { texte }) => n + texte.split(/\s+/).filter((m) => /[\p{L}\d]/u.test(m)).length, 0);

const chiffres = (s) => (s.normalize("NFKC").match(/\d[\d\s]*(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(/\s/g, "").replace(",", "."));
const CHIFFRE_A_SOURCER = /\d[\d\s]*(?:[.,]\d+)?\s*(?:%|€|euros?\b|milliards?\b|millions?\b|fois\b)|\bpour cent\b/i;
const SANS_REFERENCES = /\[\d+\]/g;

const motsCles = (s) => new Set(normaliser(s).split(/[^\p{L}\d]+/u).filter((m) => m.length > 3));
export function ressemblance(a, b) {
  const [x, y] = [motsCles(a), motsCles(b)];
  const communs = [...x].filter((m) => y.has(m)).length;
  return communs / (x.size + y.size - communs || 1);
}

export function controler(a, { existants }) {
  const pb = [];
  const entre = (nom, v, min, max) => (v < min || v > max) && pb.push(`${nom} : ${v}, attendu entre ${min} et ${max}.`);

  if (!/^[a-z0-9]+(?:-[a-z0-9]+){2,9}$/.test(a.slug)) pb.push(`Slug invalide : « ${a.slug} ».`);
  if (["page", "metier"].includes(a.slug) || existants.some((e) => e.slug === a.slug)) pb.push(`Slug déjà utilisé : « ${a.slug} ».`);
  const proche = existants.find((e) => ressemblance(e.titre_seo, a.titre_seo) > 0.6);
  if (proche) pb.push(`Titre trop proche d'un article existant : « ${proche.titre_seo} ».`);

  entre("Longueur du titre SEO", a.titre_seo.length, 25, 62);
  entre("Longueur de la meta description", a.description.length, 110, 160);
  entre("Nombre de mots", nombreDeMots(a), 900, 2300);
  entre("Nombre de sections", a.sections.length, 4, 8);
  entre("Nombre de questions en FAQ", a.faq.length, 3, 6);
  entre("Points à retenir", a.a_retenir.length, 3, 4);

  const blocs = a.sections.flatMap((s) => s.blocs);
  if (!blocs.some((b) => b.type === "tableau")) pb.push("Il manque un tableau utile au lecteur.");
  for (const b of blocs) {
    if (b.type === "tableau" && (b.entetes.length < 2 || !b.lignes.length || b.lignes.some((l) => l.length !== b.entetes.length)))
      pb.push(`Tableau mal formé : « ${b.entetes.join(" | ")} ».`);
    if (["liste", "etapes"].includes(b.type) && b.elements.length < 2) pb.push(`Bloc « ${b.type} » sans éléments : « ${b.texte.slice(0, 60)} ».`);
  }

  const cites = new Set();
  for (const { texte, exemple } of textes(a)) {
    if (/[—–]/.test(texte)) pb.push(`Tiret long interdit : « ${texte.slice(0, 80)} ».`);
    if (/<[a-z/]/i.test(texte)) pb.push(`Balise HTML interdite : « ${texte.slice(0, 80)} ».`);
    for (const mot of INTERDITS) if (normaliser(texte).includes(mot)) pb.push(`Expression interdite « ${mot} » : « ${texte.slice(0, 80)} ».`);
    for (const [, lien] of texte.matchAll(/\]\(([^)]*)\)/g)) if (!pageExiste(lien)) pb.push(`Lien interne inconnu : ${lien}`);
    for (const [, n] of texte.matchAll(/\[(\d+)\]/g)) {
      cites.add(+n);
      if (!a.sources[+n - 1]) pb.push(`Renvoi vers une source inexistante : [${n}].`);
    }
    if (exemple) continue;
    // Un chiffre avancé comme un fait doit porter sa source, et figurer dans l'extrait cité.
    for (const phrase of texte.split(/(?<=[.!?](?:\s?\[\d+\])*)\s+(?=[\p{Lu}*])/u)) {
      const nue = phrase.replace(SANS_REFERENCES, "");
      if (!CHIFFRE_A_SOURCER.test(nue)) continue;
      const refs = [...phrase.matchAll(/\[(\d+)\]/g)].map((m) => a.sources[+m[1] - 1]).filter(Boolean);
      if (!refs.length) {
        pb.push(`Chiffre sans source : « ${phrase.slice(0, 140)} ».`);
        continue;
      }
      const connus = new Set(refs.flatMap((s) => s.extraits.flatMap((e) => chiffres(e.citation))));
      const inconnus = [...nue.matchAll(new RegExp(CHIFFRE_A_SOURCER, "gi"))].flatMap((m) => chiffres(m[0])).filter((n) => !connus.has(n));
      if (inconnus.length) pb.push(`Chiffre absent de la source citée (${inconnus.join(", ")}) : « ${phrase.slice(0, 140)} ».`);
    }
  }
  a.sources.forEach((s, i) => !cites.has(i + 1) && pb.push(`Source [${i + 1}] jamais citée : ${s.titre}.`));
  if (new Set(a.sources.map((s) => new URL(s.url).hostname)).size < 2) pb.push("Moins de deux sites sources différents.");
  return pb;
}
