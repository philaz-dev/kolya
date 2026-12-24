# Blog automatique

Aucune clé ni API payante. Deux étapes chaque matin :

1. **Rédaction.** Une tâche programmée Claude, comprise dans l'abonnement, suit `CONSIGNES.md` et pousse ses articles dans une branche `claude/blog-AAAA-MM-JJ`.
2. **Contrôle et publication.** `.github/workflows/blog.yml` rouvre chaque source, vérifie les citations mot à mot, rejoue les contrôles, puis publie sur `main`. Un article qui ne passe pas n'est pas publié.

## Réglages : `config.json`

- `actif` : `false` met le blog en pause.
- `articles_par_jour` : 2 au départ, appliqué aussi à la publication. N'augmenter que si Search Console montre que les articles sont indexés
  (Google sanctionne les pages publiées en masse sans valeur pour le lecteur).
- `reserve_minimum_de_sujets` : en dessous, la tâche propose de nouveaux sujets.

## Fichiers

- `sujets.json` : la file, traitée dans l'ordre.
- `journal.json` : publications et refus, avec leur raison.
- `articles/*.json` : contenu des articles. Corriger ici, puis `npm run rendre`.
- `anciens.json` : articles écrits à la main avant l'automatisation ; leurs pages ne sont pas modifiées.

`node publier.mjs --verifier` rouvre les sources de tous les articles en ligne.

`blog/index.html`, `blog/feed.xml`, les pages d'articles et le bloc `blog` de `sitemap.xml` sont générés : ne pas les modifier à la main.
