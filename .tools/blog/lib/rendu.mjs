// Gabarits HTML du blog : article, sommaire paginé, pages métier, flux RSS, sitemap.
import fs from "node:fs";
import path from "node:path";
import { RACINE, SITE } from "./chemins.mjs";
import { imageMetier, lireAnciens, lireArticles, plusRecentDabord } from "./donnees.mjs";
import { nombreDeMots } from "./controle.mjs";

const PAR_PAGE = 24;
const MIN_POUR_PAGE_METIER = 3;
const V_CSS = 2;
const IMAGE_DEFAUT = "assets/hero-photo.jpg";

const ech = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Espaces insécables de la typographie française. */
const typo = (s) => s.replace(/ (?=[:;?!%€»])/g, "\u00a0").replace(/« /g, "«\u00a0").replace(/(\d) (?=\d{3}\b|h\b)/g, "$1\u00a0").replace(/(\d\u00a0h) (?=\d)/g, "$1\u00a0");
const jsonLd = (o) => `<script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", ...o }).replace(/</g, "\\u003c")}\n</script>`;
const dateLongue = (d) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d)).replace(/^1 /, "1er ");
const ancre = (s) => brut(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const minutes = (a) => a.minutes ?? Math.max(3, Math.round(nombreDeMots(a) / 220));
const etiquette = (a) => a.metier_label ?? a.etiquette;
const image = (a) => a.image ?? (a.metier ? imageMetier(a.metier) : null);

/** Texte sans aucune mise en forme (méta, données structurées, ancres). */
const brut = (s) => s.replace(/\s*\[\d+\]/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*+/g, "");

/** Mise en forme permise : **gras**, *italique*, [n], [texte](/lien/). */
const riche = (s, racine) =>
  ech(typo(s))
    .replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, (_, t, l) => `<a href="${racine}${l.slice(1)}">${t}</a>`)
    .replace(/\s*\[(\d+)\]/g, '<sup class="renvoi"><a href="#source-$1" aria-label="Source $1">$1</a></sup>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");

const FLECHE = '<span class="btn-icon" aria-hidden="true"><svg><use href="#arr"/></svg></span>';
const POLICES = "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,500;1,300;1,400&family=Plus+Jakarta+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap";

function page({ racine, titre, description, titrePartage = titre, descriptionPartage = description, chemin, type = "website", img = IMAGE_DEFAUT, tete = "", fil, corps, script = "" }) {
  const url = SITE + chemin;
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${ech(titre)}</title>
<meta name="description" content="${ech(description)}" />
<link rel="canonical" href="${url}" />
<meta name="robots" content="index,follow,max-image-preview:large" />
<meta property="og:type" content="${type}" />
<meta property="og:locale" content="fr_FR" />
<meta property="og:site_name" content="Kolya" />
<meta property="og:title" content="${ech(titrePartage)}" />
<meta property="og:description" content="${ech(descriptionPartage)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${SITE}/${img}" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" type="image/png" href="${racine}assets/kolya-mark.png" />
<link rel="alternate" type="application/rss+xml" title="Blog Kolya" href="${SITE}/blog/feed.xml" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="${ech(POLICES)}" />
<link rel="stylesheet" href="${racine}assets/kolya.css?v=9" />
<link rel="stylesheet" href="${racine}assets/blog.css?v=${V_CSS}" />
${jsonLd({
  "@type": "BreadcrumbList",
  itemListElement: fil.map((f, i) => ({ "@type": "ListItem", position: i + 1, name: f.nom, ...(f.chemin && { item: SITE + f.chemin }) })),
})}
${tete}</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="arr" viewBox="0 0 14 14"><path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/></symbol>
  <symbol id="check" viewBox="0 0 16 16"><path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></symbol>
</svg>
<nav class="nav" id="nav" aria-label="Navigation principale">
  <div class="nav-inner">
    <a href="${racine}" class="brand" aria-label="Accueil Kolya"><img src="${racine}assets/kolya-logo.png" width="800" height="273" alt="Kolya · Agence d'intégration IA" /></a>
    <div class="nav-min">
      <a href="${racine}">Accueil</a>
      <a href="${racine}#services">Services</a>
      <a href="${racine}#cas">Cas d'usage</a>
      <a href="${racine}#methode">Méthode</a>
      <a href="${racine}blog/" class="active">Blog</a>
    </div>
    <a href="${racine}audit-ia-gratuit/" class="btn btn-lime btn-sm nav-cta" aria-label="Réserver l'audit IA gratuit"><span class="btn-label">Audit gratuit</span>${FLECHE}</a>
  </div>
</nav>
<nav class="breadcrumb" aria-label="Fil d'Ariane">
  <div class="wrap">
    <ol>
      ${fil.map((f) => (f.chemin ? `<li><a href="${racine}${f.chemin.slice(1)}">${ech(f.nom)}</a></li>` : `<li aria-current="page">${ech(f.court ?? f.nom)}</li>`)).join("\n      ")}
    </ol>
  </div>
</nav>
<main>
${corps}
</main>
<footer class="footer">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <div class="foot-brand"><img src="${racine}assets/kolya-logo-white.png" width="800" height="339" alt="Kolya · Agence d'intégration IA" loading="lazy" /></div>
        <p class="foot-blurb">Agence d'intégration IA pour les entreprises, à Paris et partout en France. Des solutions simples, des résultats concrets.</p>
      </div>
      <div class="foot-col"><h6>Agence</h6><ul><li><a href="${racine}">Accueil</a></li><li><a href="${racine}#services">Services</a></li><li><a href="${racine}#methode">Méthode</a></li><li><a href="${racine}#resultats">Résultats</a></li></ul></div>
      <div class="foot-col"><h6>Pages clés</h6><ul><li><a href="${racine}agence-ia-paris/">Agence IA à Paris</a></li><li><a href="${racine}agence-ia-pme/">Agence IA en France</a></li><li><a href="${racine}metiers/">Tous les métiers</a></li><li><a href="${racine}blog/">Blog</a></li></ul></div>
      <div class="foot-col"><h6>Contact</h6><ul><li><a href="${racine}audit-ia-gratuit/">Réserver un audit</a></li><li><a href="https://www.linkedin.com/company/kolyaparis/" target="_blank" rel="noopener">LinkedIn ↗</a></li></ul></div>
    </div>
    <div class="foot-word serif">Kolya<span class="dot">.</span></div>
    <div class="foot-meta"><div>© ${new Date().getFullYear()} Kolya · Des solutions simples. Des résultats concrets.</div></div>
  </div>
</footer>
<script>
(function(){const n=document.getElementById('nav');const o=()=>n.classList.toggle('scrolled',window.scrollY>16);window.addEventListener('scroll',o,{passive:true});o()})();
${script}</script>
</body>
</html>
`;
}

/* --- Article -------------------------------------------------------- */

function rendreBloc(b, racine) {
  const r = (s) => riche(s, racine);
  const intro = b.texte ? `<p>${r(b.texte)}</p>` : "";
  const lis = b.elements.map((e) => `<li>${r(e)}</li>`).join("");
  switch (b.type) {
    case "paragraphe":
      return intro;
    case "liste":
      return `${intro}<ul>${lis}</ul>`;
    case "etapes":
      return `${intro}<ol>${lis}</ol>`;
    // Captures : elements = chemins des images, entetes = textes alternatifs, texte = légende.
    case "image":
      return `<figure class="capture${b.elements.length > 1 ? " duo" : ""}"><div>${b.elements.map((src, i) => {
        const [l, h] = b.lignes[i];
        return `<a href="${racine}${ech(src)}"><img src="${racine}${ech(src)}" width="${ech(l)}" height="${ech(h)}" alt="${ech(typo(b.entetes[i]))}" loading="lazy" /></a>`;
      }).join("")}</div><figcaption>${r(b.texte)}</figcaption></figure>`;
    case "exemple":
      return `<aside class="exemple"><span class="mono">Exemple de calcul · hypothèses à remplacer par les vôtres</span>${intro}${lis ? `<ul>${lis}</ul>` : ""}</aside>`;
    case "tableau":
      return `${intro}<div class="tableau" tabindex="0" role="region" aria-label="${ech(b.entetes.join(", "))}"><table><thead><tr>${b.entetes.map((e) => `<th scope="col">${r(e)}</th>`).join("")}</tr></thead><tbody>${b.lignes
        .map((l) => `<tr>${l.map((c, i) => (i ? `<td>${r(c)}</td>` : `<th scope="row">${r(c)}</th>`)).join("")}</tr>`)
        .join("")}</tbody></table></div>`;
    default:
      throw new Error(`Type de bloc inconnu : ${b.type}`);
  }
}

function formulaire(a, racine) {
  return `<section id="audit" class="cta">
  <div class="wrap">
    <div class="cta-card">
      <div class="deco"></div>
      <div class="inner">
        <span class="eyebrow on-lime label">Audit gratuit · 45 minutes</span>
        <h2>${riche(a.cta_titre, racine)}</h2>
        <p class="cta-lede">${riche(a.cta_texte, racine)}</p>
        <div class="contact-error" id="contact-error" role="alert">Une erreur est survenue. Vérifiez vos informations et réessayez.</div>
        <div class="contact-form-wrap" id="contact-form-wrap">
          <form class="contact-form" action="${racine}contact.php" method="POST">
            <div class="row-2">
              <div class="field"><label for="f-name">Nom</label><input id="f-name" name="name" type="text" required maxlength="100" autocomplete="name" placeholder="Camille Durand" /></div>
              <div class="field"><label for="f-company">Entreprise <span class="opt">(optionnel)</span></label><input id="f-company" name="company" type="text" maxlength="120" autocomplete="organization" placeholder="Votre entreprise" /></div>
            </div>
            <div class="row-2">
              <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" required maxlength="200" autocomplete="email" placeholder="vous@votre-entreprise.fr" /></div>
              <div class="field"><label for="f-phone">Téléphone <span class="opt">(optionnel)</span></label><input id="f-phone" name="phone" type="tel" maxlength="40" autocomplete="tel" placeholder="01 23 45 67 89" /></div>
            </div>
            <input type="hidden" name="sector" value="${ech(`blog-${a.metier}`.slice(0, 64))}" />
            <div class="field"><label for="f-message">Votre situation en quelques lignes</label><textarea id="f-message" name="message" required maxlength="5000" placeholder="Votre activité, la taille de l'équipe, ce qui vous fait perdre du temps"></textarea></div>
            <div class="field-pot" aria-hidden="true"><label for="f-website">Ne pas remplir ce champ.</label><input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off" /></div>
            <div class="submit-row">
              <button type="submit" class="btn btn-dark"><span>Demander mon audit</span>${FLECHE}</button>
              <p class="small">Réponse sous 24h ouvrées, sans engagement.</p>
            </div>
          </form>
        </div>
        <div class="contact-thanks" id="contact-thanks" role="status" aria-live="polite">
          <div class="check"><svg viewBox="0 0 16 16" aria-hidden="true"><use href="#check"/></svg></div>
          <h3>Message <em>bien reçu.</em></h3>
          <p>On revient vers vous sous 24h ouvrées avec une proposition de créneau.</p>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

const SCRIPT_FORMULAIRE = `(function(){const s=new URLSearchParams(location.search).get('sent');if(s===null)return;const w=document.getElementById('contact-form-wrap'),t=document.getElementById('contact-thanks'),e=document.getElementById('contact-error');if(s==='1'){w.classList.add('hide');t.classList.add('show');history.replaceState({},'',location.pathname)}else{e.classList.add('show')}setTimeout(()=>(s==='1'?t:e).scrollIntoView({behavior:'instant',block:'start'}),80)})();
`;

function voisins(a, tous) {
  const autres = tous.filter((x) => x.slug !== a.slug);
  const meme = autres.filter((x) => x.metier && x.metier === a.metier);
  return [...meme, ...autres.filter((x) => !meme.includes(x))].slice(0, 3);
}

export function rendreArticle(a, tous, pagesMetier) {
  const racine = "../../";
  const chemin = `/blog/${a.slug}/`;
  const r = (s) => riche(s, racine);
  const img = image(a);
  const sections = a.sections.map((s) => ({ ...s, id: ancre(s.titre) }));
  const pageMetier = fs.existsSync(path.join(RACINE, "metiers", a.metier, "index.html"));
  const kolya = { "@type": "Organization", name: "Kolya", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}/assets/kolya-logo.png` } };

  const tete = `${jsonLd({
    "@type": "BlogPosting",
    headline: brut(a.h1),
    description: a.description,
    datePublished: a.publie_le,
    dateModified: a.modifie_le ?? a.publie_le,
    inLanguage: "fr-FR",
    image: `${SITE}/${img ?? IMAGE_DEFAUT}`,
    author: kolya,
    publisher: kolya,
    mainEntityOfPage: SITE + chemin,
    citation: a.sources.map((s) => s.url),
  })}
${jsonLd({ "@type": "FAQPage", mainEntity: a.faq.map((q) => ({ "@type": "Question", name: brut(q.question), acceptedAnswer: { "@type": "Answer", text: brut(q.reponse) } })) })}
`;

  const corps = `<header class="article-tete">
  <div class="wrap">
    <span class="eyebrow"><span class="dot"></span>${ech(a.metier_label)} · ${minutes(a)} min de lecture</span>
    <h1>${r(a.h1)}</h1>
    <p class="lede">${r(a.chapo)}</p>
    <p class="mono article-date">Publié le <time datetime="${a.publie_le}">${dateLongue(a.publie_le)}</time>${a.modifie_le ? ` · Mis à jour le <time datetime="${a.modifie_le}">${dateLongue(a.modifie_le)}</time>` : ""} · Kolya</p>
    ${img ? `<div class="article-photo"><img src="${racine}${img}" alt="" fetchpriority="high" /></div>` : ""}
  </div>
</header>
<div class="wrap article-grille">
  <aside class="article-cote">
    <div class="side-panel">
      <h2>Dans cet article</h2>
      <ul>
        ${sections.map((s) => `<li><a href="#${s.id}">${ech(typo(brut(s.titre)))}</a></li>`).join("\n        ")}
        <li><a href="#questions">Questions fréquentes</a></li>
      </ul>
      <a href="#audit" class="btn btn-dark btn-sm"><span>En parler avec nous</span>${FLECHE}</a>
    </div>
  </aside>
  <article class="prose">
    <div class="essentiel">
      <h2>En bref</h2>
      <p>${r(a.reponse_courte)}</p>
      <ul>${a.a_retenir.map((x) => `<li>${r(x)}</li>`).join("")}</ul>
    </div>
    ${sections.map((s) => `<h2 id="${s.id}">${r(s.titre)}</h2>\n    ${s.blocs.map((b) => rendreBloc(b, racine)).join("\n    ")}`).join("\n    ")}
    <h2 id="questions">Questions fréquentes</h2>
    <div class="faq-list">
      ${a.faq.map((q) => `<details class="faq-item"><summary>${r(q.question)}</summary><div class="faq-body"><p>${r(q.reponse)}</p></div></details>`).join("\n      ")}
    </div>
    <section class="sources" aria-labelledby="titre-sources">
      <h2 id="titre-sources">Sources</h2>
      <ol>
        ${a.sources.map((s, i) => `<li id="source-${i + 1}">${ech(s.editeur)}, <a href="${ech(s.url)}" target="_blank" rel="noopener">${ech(s.titre)}</a></li>`).join("\n        ")}
      </ol>
      <p>Article préparé avec l'aide de l'intelligence artificielle à partir des sources ci-dessus, et publié sous la responsabilité de Kolya. Une erreur ? <a href="mailto:contact@kolya.fr">Écrivez-nous</a>, nous corrigeons.</p>
    </section>
  </article>
</div>
${formulaire(a, racine)}
<section class="a-lire">
  <div class="wrap">
    <h2>À lire <em>ensuite</em></h2>
    <ul class="cartes">
      ${voisins(a, tous).map((x) => carte(x, racine)).join("\n      ")}
    </ul>
    <p class="a-lire-liens">${[
      pageMetier && `<a href="${racine}metiers/${a.metier}/">Ce que Kolya fait pour ce métier : ${ech(a.metier_label.toLowerCase())}</a>`,
      pagesMetier.has(a.metier) && `<a href="${racine}blog/metier/${a.metier}/">Tous les articles ${ech(a.metier_label.toLowerCase().replace(/\bia\b/g, "IA"))}</a>`,
      `<a href="${racine}blog/">Tout le blog</a>`,
    ].filter(Boolean).join("")}</p>
  </div>
</section>`;

  return page({
    racine, chemin, corps, tete, type: "article",
    titre: `${a.titre_seo} | Kolya`,
    description: a.description_google ?? a.description,
    descriptionPartage: a.description,
    img: img ?? IMAGE_DEFAUT,
    fil: [{ nom: "Accueil", chemin: "/" }, { nom: "Blog", chemin: "/blog/" }, { nom: brut(a.h1), court: a.metier_label }],
    script: SCRIPT_FORMULAIRE,
  });
}

/* --- Listes --------------------------------------------------------- */

function carte(a, racine, vedette = false) {
  const img = image(a);
  return `<li${vedette ? ' class="vedette"' : ""}><a class="carte" href="${racine}blog/${a.slug}/">
        <span class="carte-visuel">${img ? `<img src="${racine}${img}" alt="" width="1376" height="768"${vedette ? "" : ' loading="lazy"'} />` : `<span class="carte-mot" aria-hidden="true">${ech(etiquette(a))}</span>`}</span>
        <span class="carte-texte"><span class="mono">${ech(etiquette(a))} · ${minutes(a)} min</span><span class="carte-titre">${ech(typo(brut(a.h1 ?? a.titre_seo)))}</span><span class="carte-desc">${ech(typo(a.description))}</span><time class="mono" datetime="${a.publie_le}">${dateLongue(a.publie_le)}</time></span>
      </a></li>`;
}

function liste({ racine, chemin, articles, titre, titrePartage, h1, lede, eyebrow, description, descriptionPartage, fil, metiers, actif, pagination = "", vedette }) {
  const filtres = metiers.length
    ? `<nav class="filtres" aria-label="Articles par métier"><a href="${racine}blog/"${actif ? "" : ' aria-current="page"'}>Tous</a>${metiers
        .map((m) => `<a href="${racine}blog/metier/${m.slug}/"${m.slug === actif ? ' aria-current="page"' : ""}>${ech(m.label)}</a>`)
        .join("")}</nav>`
    : "";
  return page({
    racine, chemin, titre, titrePartage, description, descriptionPartage, fil,
    tete: `${jsonLd({ "@type": "CollectionPage", name: titre, url: SITE + chemin, inLanguage: "fr-FR", mainEntity: { "@type": "ItemList", itemListElement: articles.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/blog/${a.slug}/` })) } })}\n`,
    corps: `<header class="liste-tete">
  <div class="wrap">
    <span class="eyebrow"><span class="dot"></span>${ech(eyebrow)}</span>
    <h1>${h1}</h1>
    <p class="lede">${ech(lede)}</p>
    ${filtres}
  </div>
</header>
<section class="liste" aria-label="Articles">
  <div class="wrap">
    <ul class="cartes">
      ${articles.map((a, i) => carte(a, racine, vedette && i === 0)).join("\n      ")}
    </ul>
    ${pagination}
  </div>
</section>`,
  });
}

/* --- Écriture ------------------------------------------------------- */

const ecrire = (chemin, contenu) => {
  const f = path.join(RACINE, chemin);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, contenu);
};

const rss = (articles) => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Blog Kolya</title><link>${SITE}/blog/</link><language>fr</language>
<description>L'IA expliquée métier par métier, pour les dirigeants.</description>
${articles.slice(0, 30).map((a) => `<item><title>${ech(a.titre_seo)}</title><link>${SITE}/blog/${a.slug}/</link><guid>${SITE}/blog/${a.slug}/</guid><pubDate>${new Date(a.publie_le).toUTCString()}</pubDate><description>${ech(a.description)}</description></item>`).join("\n")}
</channel></rss>
`;

function majSitemap(entrees) {
  const f = path.join(RACINE, "sitemap.xml");
  const xml = fs.readFileSync(f, "utf8");
  const motif = /  <!-- blog:debut -->[\s\S]*?<!-- blog:fin -->/;
  if (!motif.test(xml)) throw new Error("Repères blog:debut / blog:fin absents de sitemap.xml.");
  const lignes = entrees.map((e) => `  <url><loc>${SITE}${e.chemin}</loc><lastmod>${e.date}</lastmod></url>`).join("\n");
  fs.writeFileSync(f, xml.replace(motif, () => `  <!-- blog:debut -->\n${lignes}\n  <!-- blog:fin -->`));
}

export function rendreTout() {
  const articles = lireArticles();
  const tous = [...articles, ...lireAnciens()].sort(plusRecentDabord);

  const parMetier = Map.groupBy(tous.filter((a) => a.metier), (a) => a.metier);
  const metiers = [...parMetier]
    .filter(([, l]) => l.length >= MIN_POUR_PAGE_METIER)
    .map(([slug, l]) => ({ slug, label: l[0].metier_label, articles: l }))
    .sort((a, b) => a.label.localeCompare(b.label, "fr"));
  const pagesMetier = new Set(metiers.map((m) => m.slug));

  for (const a of articles) ecrire(`blog/${a.slug}/index.html`, rendreArticle(a, tous, pagesMetier));

  const nbPages = Math.ceil(tous.length / PAR_PAGE);
  for (let n = 1; n <= nbPages; n++) {
    const racine = n === 1 ? "../" : "../../../";
    const lien = (k) => `${racine}blog/${k === 1 ? "" : `page/${k}/`}`;
    ecrire(n === 1 ? "blog/index.html" : `blog/page/${n}/index.html`, liste({
      racine, metiers, vedette: n === 1,
      chemin: n === 1 ? "/blog/" : `/blog/page/${n}/`,
      articles: tous.slice((n - 1) * PAR_PAGE, n * PAR_PAGE),
      titre: `L'IA dans les PME, métier par métier${n > 1 ? `, page ${n}` : ""} | Blog Kolya`,
      titrePartage: `L'IA en entreprise, métier par métier${n > 1 ? `, page ${n}` : ""} | Blog Kolya`,
      description: `Articles concrets et sourcés sur l'IA en TPE et PME : un métier, un problème du quotidien, une solution réaliste.${n > 1 ? ` Page ${n}.` : ""}`,
      descriptionPartage: `Articles concrets et sourcés : un métier, un problème du quotidien, une solution réaliste.${n > 1 ? ` Page ${n}.` : ""}`,
      eyebrow: "Blog · L'IA par métier",
      h1: "Un métier, un problème, <em>une réponse.</em>",
      lede: "Ce que l'IA change vraiment dans une entreprise, ce qu'elle ne règle pas, et par où commencer. Avec les sources.",
      fil: [{ nom: "Accueil", chemin: "/" }, { nom: "Blog" }],
      pagination: nbPages > 1
        ? `<nav class="pagination" aria-label="Pages">${Array.from({ length: nbPages }, (_, i) => `<a href="${lien(i + 1)}"${i + 1 === n ? ' aria-current="page"' : ""}>${i + 1}</a>`).join("")}</nav>`
        : "",
    }));
  }

  for (const m of metiers) {
    ecrire(`blog/metier/${m.slug}/index.html`, liste({
      racine: "../../../", metiers, actif: m.slug, articles: m.articles,
      chemin: `/blog/metier/${m.slug}/`,
      titre: `${/\bIA\b/.test(m.label) ? m.label : `${m.label} et IA`} : tous nos articles | Blog Kolya`,
      description: `${m.label} : les problèmes du quotidien que l'IA aide à régler, avec les sources, les limites et par où commencer.`,
      eyebrow: `Blog · ${m.label}`,
      h1: `${ech(m.label)} : <em>l'IA au concret.</em>`,
      lede: "Les problèmes du quotidien, ce que l'IA y change, et ce qu'elle ne règle pas.",
      fil: [{ nom: "Accueil", chemin: "/" }, { nom: "Blog", chemin: "/blog/" }, { nom: m.label }],
    }));
  }

  ecrire("blog/feed.xml", rss(tous));
  majSitemap([
    { chemin: "/blog/", date: tous[0].publie_le },
    ...metiers.map((m) => ({ chemin: `/blog/metier/${m.slug}/`, date: m.articles[0].publie_le })),
    ...tous.map((a) => ({ chemin: `/blog/${a.slug}/`, date: a.modifie_le ?? a.publie_le })),
  ]);
  return articles.length;
}
