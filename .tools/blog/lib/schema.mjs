import { z } from "zod";

// Sortie de l'étape « recherche » : des faits, chacun appuyé par une citation
// recopiée mot pour mot depuis une page réellement ouverte.
export const Recherche = z.object({
  angle: z.string().describe("L'angle retenu, en une phrase : ce que cet article apprend au dirigeant qu'il ne trouve pas ailleurs."),
  faits: z.array(
    z.object({
      affirmation: z.string().describe("Le fait, reformulé en une phrase."),
      citation: z.string().describe("Extrait recopié EXACTEMENT depuis la page ouverte, 8 à 40 mots, chiffres compris."),
      url: z.string().describe("URL de la page ouverte avec web_fetch."),
      titre: z.string().describe("Titre de la page."),
      editeur: z.string().describe("Organisme ou média qui publie la page."),
    }),
  ),
});

export const Bloc = z.object({
  type: z.enum(["paragraphe", "liste", "etapes", "tableau", "exemple"]),
  texte: z.string().describe("Texte du paragraphe ou de l'exemple ; phrase d'introduction (ou vide) pour les autres types."),
  elements: z.array(z.string()).describe("Lignes d'une liste, d'étapes ou d'un exemple. Vide sinon."),
  entetes: z.array(z.string()).describe("En-têtes de colonnes d'un tableau. Vide sinon."),
  lignes: z.array(z.array(z.string())).describe("Lignes d'un tableau, même nombre de cellules que les en-têtes. Vide sinon."),
});

export const Redaction = z.object({
  slug: z.string().describe("Minuscules, chiffres et tirets, 3 à 8 mots, sans année."),
  titre_seo: z.string().describe("Balise title, 60 caractères au plus, sans le nom Kolya."),
  h1: z.string().describe("Titre affiché. Un fragment peut être en *italique*."),
  description: z.string().describe("Meta description, 120 à 155 caractères."),
  chapo: z.string().describe("Deux ou trois phrases d'accroche, sans chiffre."),
  reponse_courte: z.string().describe("Réponse directe à la question du lecteur, 40 à 70 mots, compréhensible seule."),
  a_retenir: z.array(z.string()).describe("3 ou 4 points."),
  sections: z.array(z.object({ titre: z.string(), blocs: z.array(Bloc) })),
  faq: z.array(z.object({ question: z.string(), reponse: z.string() })),
  cta_titre: z.string().describe("Question courte adressée au lecteur, liée à son problème."),
  cta_texte: z.string().describe("Une ou deux phrases qui proposent l'audit gratuit de 45 minutes."),
});

export const Relecture = z.object({
  publiable: z.boolean(),
  problemes: z.array(z.string()).describe("Chaque problème, avec la phrase visée et la correction attendue. Vide si publiable."),
});

export const Sujets = z.object({
  sujets: z.array(
    z.object({
      metier: z.string().describe("Slug du métier, minuscules et tirets."),
      metier_label: z.string().describe("Nom du métier au singulier, tel qu'affiché."),
      probleme: z.string().describe("Problème précis du quotidien, tel que le dirigeant le formule."),
      requete: z.string().describe("Ce qu'il taperait dans Google."),
    }),
  ),
});
