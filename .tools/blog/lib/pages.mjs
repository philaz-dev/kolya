// Ouvre les pages sources et y cherche les citations, mot pour mot.
import { execFileSync } from "node:child_process";
import { normaliser } from "./controle.mjs";

const ENTITES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "'", lsquo: "'", laquo: "«", raquo: "»", hellip: "…", euro: "€", ndash: "-", mdash: "-", oelig: "œ", OElig: "Œ" };
const ACCENTS = { acute: "\u0301", grave: "\u0300", circ: "\u0302", uml: "\u0308", cedil: "\u0327", tilde: "\u0303" };

export const texteHtml = (html) =>
  html
    .replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&([a-z])(acute|grave|circ|uml|cedil|tilde);/gi, (_, l, a) => (l + ACCENTS[a.toLowerCase()]).normalize("NFC"))
    .replace(/&([a-z]+);/gi, (tout, nom) => ENTITES[nom] ?? tout);

// Espaces, tirets et guillemets varient entre le HTML et le texte lu : seuls les lettres et les nombres comptent.
const compacter = (s) => normaliser(s).replace(/(?<!\d)[.,]|[.,](?!\d)|[^\p{L}\d%€.,]/gu, "");

export function contient(page, citation) {
  const c = compacter(citation);
  return c.length >= 14 && compacter(page).includes(c);
}

/** Texte d'une page web ou d'un PDF. Lève une erreur si la page ne s'ouvre pas. */
export async function lirePage(url) {
  const reponse = await fetch(url, {
    signal: AbortSignal.timeout(30_000),
    headers: { "user-agent": "Mozilla/5.0 (compatible; verification-de-citations)", "accept-language": "fr-FR,fr;q=0.9" },
  });
  if (!reponse.ok) throw new Error(`réponse ${reponse.status}`);
  const contenu = Buffer.from(await reponse.arrayBuffer());
  if (contenu.subarray(0, 5).toString() === "%PDF-")
    return execFileSync("pdftotext", ["-", "-"], { input: contenu, encoding: "utf8", maxBuffer: 50e6 });
  const jeu = /charset=["']?([\w-]+)/i.exec(reponse.headers.get("content-type") ?? "")?.[1]
    ?? /<meta[^>]+charset=["']?([\w-]+)/i.exec(contenu.subarray(0, 2048).toString("latin1"))?.[1]
    ?? "utf-8";
  return texteHtml(new TextDecoder(jeu).decode(contenu));
}

/** Problèmes trouvés en rouvrant chaque source. Une page illisible bloque la publication, comme une citation absente. */
export async function verifierSources(sources, lire = lirePage) {
  const problemes = [];
  const illisibles = [];
  for (const s of sources) {
    let page;
    try {
      page = await lire(s.url);
    } catch (e) {
      illisibles.push(new URL(s.url).hostname);
      problemes.push(`Page source illisible (${e.message}) : ${s.url}`);
      continue;
    }
    for (const { citation } of s.extraits)
      if (!contient(page, citation)) problemes.push(`Citation absente de ${s.url} : « ${citation.slice(0, 120)} ».`);
  }
  return { problemes, illisibles };
}
