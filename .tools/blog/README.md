# Blog automatique

Chaque matin, `.github/workflows/blog.yml` publie les articles du jour dans `/blog/`.

Pour chaque sujet : recherche web, vérification mot à mot des citations dans les pages ouvertes,
rédaction, contrôles automatiques (`lib/controle.mjs`), relecture par un second passage, puis
mise en page. Deux corrections au plus ; un article qui ne passe pas n'est pas publié.

## Réglages : `config.json`

- `actif` : `false` met la moulinette en pause.
- `articles_par_jour` : 2 au départ. N'augmenter que si Search Console montre que les articles sont indexés
  (Google sanctionne les pages publiées en masse sans valeur pour le lecteur).
- `plafond_mensuel_usd` : arrêt automatique quand la dépense du mois atteint ce montant.

Secret requis dans GitHub (Settings, Secrets and variables, Actions) : `ANTHROPIC_API_KEY`.

## Fichiers

- `sujets.json` : la file, traitée dans l'ordre. Se complète seule sous `reserve_minimum_de_sujets`.
- `journal.json` : publications, refus avec leur raison, coût de chaque sujet.
- `articles/*.json` : contenu des articles. Corriger ici, puis `npm run rendre`.
- `anciens.json` : articles écrits à la main avant la moulinette ; leurs pages ne sont pas modifiées.

`blog/index.html`, `blog/feed.xml`, les pages d'articles et le bloc `blog` de `sitemap.xml` sont générés : ne pas les modifier à la main.
