# Kolya CareLoop — Évaluation du concept et construction du business model

**Marché : France · Date d'analyse : septembre 2026 · Statut du produit : page de présentation uniquement**

Ce document est une évaluation critique, pas une validation. Il est organisé en trois registres explicites :

- **[FAIT]** — donnée sourcée et vérifiable (source citée en fin de document)
- **[HYP]** — hypothèse de travail, non validée, à tester
- **[RECO]** — recommandation, opinion argumentée

---

## 0. Verdict en une page

**Le concept tient. Le business model proposé, non — pas sous cette forme.**

Trois constats chiffrés bloquent le modèle tel qu'il est décrit :

**1. Deux des trois lignes de revenus sont des erreurs d'arrondi.**
À 15 € par chiot, la totalité du marché du chiot de race français (205 994 inscriptions au LOF en 2024) représente **3,1 M€ de plafond théorique absolu**, sur un marché en recul de −11 % puis −10,2 % sur deux ans. **[FAIT]** Pour un éleveur médian produisant ~8 chiots/an, cela fait **120 €/an de chiffre d'affaires pour Kolya** — inférieur au coût d'acquisition et de support de ce même éleveur. Côté éducateur, 10 % sur une première réservation (~65 €) = **6,50 € par client apporté** ; même en apportant 20 clients par an, cela fait 130 €/an. Ce ne sont pas des lignes de revenus, ce sont des lignes de coût déguisées.

**2. La ligne principale (149 €/mois vétérinaire) affronte un concurrent gratuit, structurellement subventionné.**
SantéVet, leader de l'assurance santé animale en France (~189 000 contrats, 69 M€ de CA), a racheté Vetolib et propose aux cliniques **la prise de rendez-vous en ligne, la messagerie instantanée, le partage de documents et l'espace de suivi client gratuitement, sans abonnement ni engagement** — seuls les SMS sont facturés 0,09 € HT. **[FAIT]** Vetup propose VetoGo à 10 € HT/mois. **[FAIT]** Vendre 149 €/mois un produit décrit comme « conseils, rappels, messages de suivi et tableau de bord » revient à vendre 1 788 €/an ce qu'un assureur offre à 0 € pour capter des contrats. Ce n'est pas une bataille de fonctionnalités, c'est une asymétrie de modèle économique.

**3. Le volet « recommandations de produits » monétisé par commission est déontologiquement bloqué côté vétérinaire.**
Le Code de déontologie vétérinaire interdit le compérage (« tout compérage entre vétérinaires, entre vétérinaires et pharmaciens ou toute autre personne est interdit ») et pose que l'exercice vétérinaire est civil et **ne peut être assimilé à une activité commerciale** (CRPM art. R.242-33). La rémunération du vétérinaire ne peut dépendre de critères compromettant son indépendance (R.242-49). **[FAIT]** Une commission perçue sur des recommandations présentées comme « validées par le vétérinaire » est le cas d'école de ce que ces textes visent.

**Ce qui est réel dans le concept :** le moment de la cession du chiot est un carrefour de valeur mal exploité, avec une **obligation légale datée** (certificat d'engagement et de connaissance, cession impossible moins de 7 jours après sa remise, loi n° 2021-1539) **[FAIT]** et un enjeu économique majeur pour trois industries qui paient déjà cher pour y être (assurance, petfood, plans de prévention).

**Ce qu'il faut faire :** arrêter de concevoir une plateforme à trois faces. Vendre **un programme, à un seul client, avec un ROI mesurable**, et vendre un **service payant avant de construire un logiciel**.

---

## 1. Quel problème résout-on, pour qui, et qui paie ?

### Le test appliqué à chaque acteur

| Acteur | Douleur réelle | Intensité | Budget existant | Fréquence de paiement plausible |
|---|---|---|---|---|
| **Clinique vétérinaire** | Charge administrative, temps ASV, no-shows, perte de la cohorte chiot | Forte | Oui (logiciel métier, marketing) | Mensuelle |
| **Éleveur** | Conformité légale de la cession, SAV post-adoption, réputation | Moyenne à forte | Faible à nul | Ponctuelle |
| **Éducateur canin** | Acquisition client, no-shows, suivi entre séances | Forte | Quasi nul | Aucune |
| **Propriétaire** | Angoisse des premiers mois, information contradictoire | Forte | Oui, mais pour du service, pas du logiciel | Aucune sur une app |

### Clinique vétérinaire — le seul acteur avec un budget

**[FAIT]** 64 % des vétérinaires interrogés en 2025 estiment que la charge administrative a doublé ces dernières années ; plus de 50 % du travail administratif n'est pas facturé. La démographie est tendue (déserts vétérinaires, saturation des cliniques canines), et le temps médical est sacrifié à la gestion d'appels non critiques.

**[HYP]** Le problème que CareLoop peut réellement résoudre pour une clinique n'est **pas** « envoyer des conseils » — c'est **capter et retenir la cohorte chiot**. Un chiot correctement pris en charge sur ses 12 premiers mois représente entre 350 € et 600 € de CA clinique (primo-vaccination, rappels, antiparasitaires, stérilisation, alimentation), puis 10 à 14 ans de récurrence. Un chiot perdu au profit d'une autre clinique est perdu pour une décennie.

C'est une douleur de **développement commercial**, pas d'outillage. Elle se vend sur une autre ligne budgétaire, à un autre interlocuteur (le titulaire ou le directeur de groupe, pas l'ASV), et elle supporte un prix plus élevé — à condition d'être démontrée.

### Éleveur — une douleur réelle, mais sans budget

**[FAIT]** Depuis le 1er octobre 2022, tout cédant d'un chien, chat, lapin ou furet doit s'assurer que l'acquéreur a signé le **certificat d'engagement et de connaissance**, et **la cession ne peut intervenir moins de sept jours après sa remise** (loi n° 2021-1539). S'y ajoutent l'identification I-CAD avant 8 semaines et l'enregistrement sous 8 jours, le certificat vétérinaire, l'attestation de cession, le document d'information, la déclaration LOF.

C'est une contrainte pénible, datée, répétée à chaque chiot, avec un enjeu de preuve. C'est le seul « hair on fire problem » du triangle.

**Mais :** **[FAIT]** la Société Centrale Canine recense environ 114 225 éleveurs, dont seulement **500 à 800 professionnels** exploitant de vraies structures. Le marché est atomisé à l'extrême, majoritairement composé d'amateurs et de particuliers en dérogation. La capacité et la propension à payer d'un abonnement logiciel y sont très faibles — et **[FAIT]** des concurrents (Breedy, Kookie Breeder, Webreed, Hunimalis, SoftBree) occupent déjà le terrain, dont au moins un gratuit à ce jour et proposant déjà un « dossier d'adoption » avec accès en ligne pour l'adoptant.

### Éducateur canin — un utilisateur, pas un client

**[FAIT]** ~3 305 éducateurs canins recensés en annuaire ; ~28 % des propriétaires de chiens ont déjà fait appel à un éducateur. Métier peu capitalisé, souvent en micro-entreprise, dont le premier réflexe face à un coût variable est de le contourner.

### Propriétaire — la valeur est là, l'argent n'y est pas

Un accès gratuit est la bonne décision. **[RECO]** Mais il faut assumer que cela signifie : **le propriétaire n'est pas le client, il est le produit de la relation** — ce qui déplace la question sur « qui paie pour l'accéder ? » et fait apparaître les vrais payeurs potentiels ci-dessous.

### Les payeurs qu'on n'a pas listés — et qui, eux, ont un budget

**[FAIT]** Le marché français de l'assurance santé animale pèse ~600 M€ de primes en 2025, croît de ~8 %/an, avec un taux d'équipement d'environ **7 % des chiens** contre 25 % au Royaume-Uni et 91 % en Suède. Le coût d'acquisition d'un contrat y est élevé et le moment de l'adoption du chiot est **la** fenêtre de souscription.

**[FAIT]** Royal Canin remet déjà un « kit croissance » à chaque chiot au départ de l'élevage et opère deux plateformes dédiées (MonEspaceEleveur, MonEspaceVeto). L'industrie du petfood occupe ce moment depuis trente ans, gratuitement.

**[FAIT]** Les plans de prévention/santé (SantéVet Prevention Care, Club Santé Animale, Plan Santé Vétérinaire, dispositifs poussés par MSD Santé Animale) existent déjà en France : soins préventifs mensualisés, 20 à 35 €/mois environ, vendus par la clinique.

**[RECO]** Ces trois acteurs sont, dans l'ordre, les payeurs les plus plausibles d'un flux qualifié de nouveaux chiots. **Mais** monétiser de l'apport en assurance suppose un statut d'intermédiaire (immatriculation ORIAS, devoir de conseil DDA) — voir §7. C'est une option sérieuse, pas un raccourci.

---

## 2. Faut-il réunir les trois professions dès le départ ?

**Non. Catégoriquement non.**

Ce qui est décrit est une place de marché à trois faces (éleveur → propriétaire ← vétérinaire ← éducateur) lancée sans qu'aucune face n'existe. C'est trois problèmes de démarrage à froid simultanés, et le pilote envisagé — 3 éleveurs, 2 éducateurs, 1 clinique — ne produira **aucun effet de réseau** : à cette densité, ce sont six déploiements manuels, pas un réseau. Un adoptant qui arriverait chez un éleveur non partenaire, ou qui choisirait une autre clinique, sort du système.

**[RECO] La séquence :**

**Premier client (celui qui paie) : la clinique vétérinaire.** C'est le seul acteur avec un budget logiciel existant, un décideur identifiable, une base client captive et une douleur quantifiable en euros.

**Canal d'acquisition (celui qui ne paie pas) : l'éleveur.** Il est en amont du flux, il détient le moment, et il a une obligation légale à laquelle on peut adosser un outil. **[RECO] Il doit être gratuit, définitivement et explicitement.** Un éleveur gratuit qui envoie 15 chiots/an vers une clinique partenaire vaut infiniment plus que 225 € de facturation annuelle.

**Troisième temps : l'éducateur.** Pas au lancement. Il entre comme **contenu et service à la carte** dans le parcours (« école du chiot ») quand la densité propriétaire existe. Jamais comme ligne de revenu par commission (voir §4).

**Un point aveugle à corriger.** **[FAIT]** La consolidation du marché vétérinaire français est massive : une dizaine de groupes (IVC Evidensia avec plus de 280 établissements, Sevetys, Mon Véto, VetPartners, Anicura, Univet, Argos), et les projections situent à **environ 50 % la part des vétérinaires canins rattachés à un groupe fin 2025**. **[RECO]** Un contrat-cadre avec un groupe vaut 30 à 280 sites. Pour une agence sans capital, c'est probablement le seul chemin vers une taille intéressante. Le pilote indépendant sert alors de **preuve à vendre au groupe**, pas de modèle de croissance.

---

## 3. Quel modèle économique ?

### Évaluation des cinq options

| Modèle | Verdict | Raison |
|---|---|---|
| **Abonnement SaaS (clinique)** | **Retenu** | Seule ligne avec un ARPU viable et un payeur budgété. Mais le prix et le discours doivent changer. |
| **Paiement par animal (éleveur)** | **Écarté** | 120 €/an par éleveur médian, plafond marché 3,1 M€, marché en décroissance, friction de facturation à chaque chiot. |
| **Commission (éducateur)** | **Écarté** | 6,50 € par apport. Crée mécaniquement l'incitation au contournement (§4). Complexité juridique et de flux financiers sans contrepartie. |
| **Place de marché de mise en relation** | **Écarté au lancement** | Suppose une base propriétaire, donc un CAC B2C, donc du capital. Kolya n'en a pas et n'en a pas besoin. |
| **Combinaison progressive** | **Retenu, en trois temps** | Voir ci-dessous. |

### **[RECO]** Le modèle proposé

**Phase 1 (M0–M6) — Service payant, pas de produit.**
Vendre un **pilote « Premiers mois du chiot » à 2 500 € HT sur 90 jours** à 2-3 cliniques. Livré avec des outils existants (formulaires, e-mail/SMS transactionnel, WhatsApp Business, documents générés, page web par chiot). Zéro ligne de code produit. C'est du revenu d'agence, immédiat, qui finance la validation.

**Phase 2 (M4–M12) — Abonnement clinique, une seule ligne de revenu.**
**199 € HT/mois + 990 € de mise en place.** Éleveur gratuit. Éducateur gratuit. Propriétaire gratuit.

*Pourquoi 199 € et pas 149 € :* parce que 149 € positionne le produit comme un outil de communication client — segment où le prix de référence du marché est **zéro** (Vetolib) ou 10 €/mois (VetoGo). À 199 €, on ne vend plus un outil, on vend **un dispositif de recrutement et de rétention de la cohorte chiot**, avec un objectif de CA clinique chiffré. C'est un autre budget, un autre interlocuteur, une autre conversation. Le prix bas ne protège de rien face à un concurrent gratuit ; il détruit seulement la marge et le positionnement.

*Pourquoi 990 € et pas 490 € :* la mise en place inclut l'appariement avec le logiciel métier, la reprise des contenus de la clinique, la validation vétérinaire des messages, et le recrutement des éleveurs du bassin. C'est 1,5 à 2 jours de travail réel. **[RECO]** Facturer 490 € un travail de 2 jours installe une économie perdante dès le premier client.

**Phase 3 (M12+) — Monétisation de la valeur créée, une fois la base établie.**
Trois pistes, par ordre de faisabilité :
1. **Part sur les plans de prévention** vendus via le parcours (le plan est un produit de la clinique, Kolya en est l'outil de souscription et de gestion) — modèle SaaS + succès, sans contournement possible.
2. **Sponsoring / co-branding du kit de départ** par un industriel petfood ou un assureur, **sans recommandation nominative portée par le vétérinaire** (§7).
3. **Contrats-cadres groupes** à tarif dégressif (129 €/site au-delà de 20 sites).

**[RECO] Ne jamais mettre en place de commission sur la mise en relation.** C'est la décision structurante de tout ce document, et elle règle simultanément les questions 3, 4 et 7.

---

## 4. Contournement, valeur durable, et refus de l'enfermement

### La vérité de départ

**On ne peut pas empêcher le contournement, et il ne faut pas essayer.** La relation propriétaire ↔ éducateur, ou propriétaire ↔ vétérinaire, est locale, physique et répétée. Tout dispositif visant à la capter sera perçu comme prédateur par des professions qui se méfient déjà des plateformes.

**Le vrai risque n'est d'ailleurs pas le contournement — c'est l'insignifiance.** À 6,50 € de commission, personne ne se donne la peine de contourner ; personne ne se donne la peine de payer non plus.

### **[RECO]** Ce qui retient réellement, par ordre d'efficacité

**1. Supprimer l'incitation.** Un abonnement est structurellement à l'épreuve du contournement : le professionnel paie pour un outil qu'il utilise, pas pour un client qu'on lui envoie. Il n'a aucune raison de dissimuler une transaction. **C'est la réponse principale.**

**2. Le coût de reconstitution des données.** Ce qui retient un éleveur au bout de 18 mois, ce n'est pas un contrat, c'est son registre : les certificats d'engagement horodatés, les preuves de remise, les dossiers de cession, l'historique des portées, les coordonnées de 120 adoptants. Reconstituer cela à la main est impensable. **La conformité est le meilleur verrou, parce qu'il est légitime.**

**3. La preuve légale.** Un registre horodaté de remise des certificats d'engagement, opposable en cas de litige (vice rédhibitoire, contrôle DDPP), a une valeur que ni un tableur ni un concurrent gratuit n'offrent.

**4. La continuité pour le propriétaire.** Le dossier de l'animal suit l'animal, pas le professionnel. Un propriétaire qui déménage garde son espace ; les professionnels s'y branchent. C'est le seul effet de réseau réel du concept — mais il n'apparaît qu'à une densité qu'on n'aura pas avant 24 mois. **[HYP]** À vérifier, pas à présupposer.

### **[RECO]** Ne pas enfermer — et le dire

Le RGPD impose de toute façon la portabilité (art. 20). **Autant en faire un argument commercial :**
- **Aucune exclusivité.** Un vétérinaire peut travailler avec les éleveurs qu'il veut, et réciproquement.
- **Export intégral en un clic**, à tout moment, dans un format ouvert.
- **Aucune période d'engagement au-delà du mois** après les 3 premiers mois.
- **Kolya ne démarche jamais les clients de ses clients.** À écrire dans le contrat.

Face à des professions échaudées par les logiciels métier propriétaires et par les plateformes, c'est un différenciateur commercial, pas une concession.

---

## 5. Le parcours concret et ses métriques

### « Les 100 premiers jours » — de la réservation du chiot au 3e mois

| Jour | Acteur | Ce qui se passe | Indicateur mesurable | Cible pilote |
|---|---|---|---|---|
| **J-10** | Éleveur | Ouverture du dossier chiot ; envoi du **certificat d'engagement et de connaissance** à signer (obligation légale, délai de 7 jours) | % de certificats remis via Kolya · délai moyen de retour signé | ≥80 % · <48 h |
| **J-3** | Éleveur | Le dossier se complète : I-CAD, certificat vétérinaire, attestation de cession, document d'information, carnet de santé | % de dossiers complets à la cession | ≥90 % |
| **J0** | Éleveur → Propriétaire | Remise. Le propriétaire active son espace (QR code sur le dossier papier) | **% d'adoptants activés sous 48 h** | **≥60 %** |
| **J+1** | Kolya | Message de bienvenue + les 5 gestes de la première semaine, validés par le vétérinaire partenaire | Taux d'ouverture | ≥65 % |
| **J+3** | Kolya → Clinique | Proposition de la primo-consultation, créneaux réels de la clinique | **% de RDV pris sous 10 jours** | **≥50 %** |
| **J+8 à J+15** | Clinique | Consultation chiot, vaccination, bilan | **% des chiots du bassin vus en clinique partenaire** | ≥40 % |
| **J+15** | Clinique | Proposition du plan de prévention (soins mensualisés) | **Taux de souscription** | ≥25 % des chiots vus |
| **J+21** | Éducateur | École du chiot / 1re séance de socialisation | % de chiots inscrits | ≥20 % |
| **J+30** | Kolya | Rappel 2e injection + antiparasitaire ; 3 exercices de l'éducateur | Taux de complétion des rappels | ≥60 % |
| **J+60** | Kolya | Point socialisation, alimentation, propreté ; question ouverte redirigée vers la clinique | Nb de questions redirigées vers la clinique | — |
| **J+90** | Clinique | Bilan des 3 mois + jalon stérilisation | **% de chiots revenus en clinique** | **≥70 %** |

### Les bénéfices mesurables, par acteur

**Clinique — les trois seuls chiffres qui décident du renouvellement :**
- **CA incrémental par chiot sur 90 jours** (cible : ≥120 € vs. cohorte témoin). C'est la métrique du contrat.
- **Taux de rétention à J+90** de la cohorte chiot (cible : ≥70 %).
- **Temps ASV libéré** sur les appels de premier niveau (cible : ≥2 h/semaine, mesuré par auto-déclaration hebdomadaire).

**Éleveur :**
- Temps administratif par cession (cible : −30 min).
- Taux de conformité documentaire (cible : 100 % des dossiers complets et horodatés).
- Sollicitations post-vente reçues par l'éleveur (cible : −40 % — c'est son vrai gain, il ne le sait pas encore).

**Éducateur :**
- Nombre de premières séances issues du parcours.
- Taux de réalisation des exercices entre deux séances.

**Propriétaire :**
- NPS à J+90 (cible : ≥50).
- Taux de complétion du parcours (cible : ≥40 %).

**[RECO]** Mesurer contre une **cohorte témoin** : les chiots de la même clinique arrivés hors parcours sur la même période. Sans témoin, tous les chiffres ci-dessus sont invendables — un vétérinaire ne signera pas sur « +120 € par chiot » si on ne lui montre pas le contrefactuel.

---

## 6. Concurrents et solutions de remplacement en France

### **[FAIT]** Le paysage réel

**1. Le statu quo — le concurrent n° 1.** Le carnet de santé papier, le SMS manuel de l'ASV, le kit Royal Canin, la fiche conseil photocopiée. Gratuit, connu, « ça marche ». Toute vente se fait d'abord contre lui.

**2. Vetolib (groupe SantéVet) — le tueur de prix.** RDV en ligne personnalisable, agendas partagés multi-praticiens et multi-sites, messagerie instantanée, partage de comptes rendus, documents et photos d'animaux hospitalisés, espace de suivi client, rappels SMS. **Gratuit pour le vétérinaire comme pour le client, sans abonnement ni engagement, SMS à 0,09 € HT.** SantéVet a annoncé investir 50 M€ pour construire « le Doctolib des animaux ». C'est le fait concurrentiel le plus important du dossier.

**3. Les logiciels métier.** Marché atomisé : Vétocom, Bourgelat (MustInfo), Vetup, AssistoVet, DrVeto, LogPhi, GMVet, Vetowin, Epivet. La presse professionnelle qualifie explicitement ce marché d'atomisé et difficile à naviguer. **[RECO] L'intégration à ces logiciels est le principal obstacle technique du projet, et il est largement sous-estimé.** Sans elle, il faut ressaisir les données — ce qu'aucune ASV ne fera durablement.

**4. Les outils de RDV et de communication.** VetoGo (Vetup) à 10 € HT/mois, gratuit pour les abonnés Vetup Premium ; MonRendezVousVeto (compatible Vetup, DrVeto, LogPhi, AssistoVet, GMVet, Vetowin, Epivet, Vétocom) ; Captainvet, Vetclic, Vetoconsult, Vetoson.

**5. L'industrie du petfood.** Royal Canin remet un kit croissance à chaque chiot au départ de l'élevage, et opère MonEspaceEleveur et MonEspaceVeto. Purina, Hill's et MSD Santé Animale poussent des dispositifs équivalents. **Ils occupent déjà le moment de la remise, gratuitement, avec une force commerciale terrain.**

**6. Les plans de prévention.** SantéVet Prevention Care, Club Santé Animale, Plan Santé Vétérinaire, dispositifs MSD. 20-35 €/mois environ. **C'est à la fois un concurrent et le meilleur candidat à la monétisation de la phase 3.**

**7. Les logiciels éleveurs.** Breedy (gratuit à ce jour, avec dossier d'adoption et accès en ligne pour l'adoptant — **exactement la fonctionnalité présentée comme différenciante**), Kookie Breeder, Webreed, Hunimalis, SoftBree. **[FAIT] Kookie couvre déjà élevage + pension + éducateur canin** : l'idée que « personne ne relie ces métiers » est partiellement fausse.

**8. Les carnets de santé numériques grand public.** Zoovet, CarnetVet, Moncarnetveto — gratuits, côté propriétaire.

### **[RECO]** Pourquoi un professionnel choisirait Kolya — les deux seuls angles défendables

Il n'y en a pas trois. Il y en a deux, et ils doivent être tenus sans compromis :

**a) L'orchestration inter-professionnelle du moment de l'adoption.** Aucun des acteurs ci-dessus ne relie l'éleveur, la clinique et l'éducateur autour d'un même chiot avec une continuité documentaire et un parcours daté. Vetolib s'arrête à la porte de la clinique. Breedy s'arrête à la porte de l'élevage. Royal Canin vend des croquettes. **C'est un vrai espace — mais il est étroit et il faut le prouver sur le terrain, pas dans un deck.**

**b) L'indépendance.** Vetolib est financé par un assureur, MonEspaceVeto par un fabricant d'aliments. **[RECO] Kolya peut être le seul dispositif qui n'appartient ni à un assureur ni à un industriel.** Pour une profession attachée à son indépendance et encadrée par un code de déontologie qui l'exige, c'est un argument de vente réel — à condition de ne pas le détruire soi-même en prenant des commissions (§7).

---

## 7. Points réglementaires et déontologiques

Cette section est celle qui peut annuler le business model. **[RECO] Faire valider par un avocat en droit des professions réglementées avant toute signature. Budget : 3 000 à 5 000 €.**

### A. Déontologie vétérinaire — **bloquant sur le modèle de commission** **[FAIT]**

- **CRPM art. R.242-33** : l'exercice vétérinaire est une activité libérale réglementée de nature civile, qui **ne peut être assimilée à une activité commerciale ni exercée comme telle** (al. XVIII). **Tout compérage entre vétérinaires, entre vétérinaires et pharmaciens ou toute autre personne est interdit.**
- **CRPM art. R.242-49** : la rémunération du vétérinaire ne peut dépendre de critères compromettant son indépendance ou la qualité de ses actes ; les honoraires sont déterminés avec tact et mesure.
- **CRPM art. R.242-35** : la communication du vétérinaire est encadrée ; elle doit respecter les dispositions du Code de la santé publique sur la publicité des médicaments vétérinaires. Le Code en vigueur (édition 2015, refondue 2022) autorise le vétérinaire à communiquer sous conditions, mais **interdit la communication de nature commerciale : pas de promotion, pas de remise commerciale sur les actes ou les produits.** Le vétérinaire exerçant en clinique est responsable des actions publicitaires contraires à la déontologie, y compris celles de tiers agissant pour son compte.

**Conséquences opérationnelles :**
1. **Écarter toute commission versée à un vétérinaire, ou perçue par Kolya sur une recommandation portée par un vétérinaire.**
2. Les « recommandations de produits » ne peuvent pas être des placements payés présentés comme validés médicalement. Une **liste de conseils rédigée et validée par le praticien, sans contrepartie financière d'un fournisseur**, est en revanche du conseil professionnel normal.
3. Un sponsoring industriel du kit de départ doit être **identifié comme tel, séparé du contenu médical, et sans mention nominative dans la parole du vétérinaire**.
4. **[RECO]** Faire relire les gabarits de messages par le Conseil régional de l'Ordre du département pilote. C'est gratuit, cela lève l'objection principale des prospects, et cela devient un argument commercial.

### B. Exercice illégal de la médecine vétérinaire **[FAIT / à vérifier]**

Le diagnostic et la prescription sont réservés aux vétérinaires (CRPM art. L.243-1 et suivants). **[RECO]** Conséquences :
- Aucun conseil de santé **individualisé** ne peut être délivré par l'éleveur, l'éducateur ou par l'IA sans validation vétérinaire nominative et traçable.
- Le contenu doit rester **générique et éducatif** par défaut, et basculer en « demandez à votre vétérinaire » dès qu'il touche un symptôme.
- **[HYP à vérifier avec un avocat]** : le statut d'un contenu généré par IA puis validé par un praticien identifié — qui engage sa responsabilité professionnelle. Prévoir : traçabilité de la validation, versionnage, et vérification de la couverture RCP du vétérinaire.

### C. Commissions et flux financiers (côté éducateur) **[à vérifier]**

Si la commission était maintenue — ce que ce document déconseille :
- L'apport d'affaires vers un éducateur canin (profession non réglementée par un ordre) est licite, mais nécessite un contrat d'apporteur d'affaires écrit, un traitement TVA clair, et une facturation propre.
- **[HYP à vérifier]** Si Kolya **encaisse pour le compte de l'éducateur**, cela relève de l'encaissement pour compte de tiers (DSP2) : soit passer par un prestataire agréé en mode plateforme (Stripe Connect, Mangopay), soit ne jamais toucher les fonds.

### D. Assurance — **si la piste de monétisation est retenue** **[à vérifier]**

Tout apport rémunéré de prospects vers un assureur relève de l'**intermédiation en assurance** : immatriculation **ORIAS**, statut (MIA, mandataire ou courtier), capacité professionnelle, RC pro spécifique, devoir de conseil au titre de la directive DDA, obligations d'information précontractuelle. **[RECO] C'est un projet à part entière. Ne pas l'engager avant d'avoir validé la phase 1.**

### E. Données personnelles **[à vérifier / partiellement établi]**

- Les données de l'**animal** ne sont pas des données personnelles ; les données du **propriétaire** le sont pleinement.
- **[RECO]** Trancher tôt et par écrit la qualification des rôles : Kolya est-il **sous-traitant** de chaque professionnel, ou **responsable conjoint** ? Le partage éleveur → vétérinaire → éducateur suppose une base légale explicite. **Le consentement granulaire du propriétaire, par destinataire, est la seule base solide** — et il doit être révocable.
- Nécessaires : registre des traitements, DPA avec chaque professionnel, politique de confidentialité, durées de conservation, procédure d'exercice des droits, hébergement UE.
- **[HYP à confirmer]** : l'hébergement de données de santé animale ne devrait pas relever de la certification HDS (réservée aux données de santé humaine) — à faire confirmer.
- Prospection par SMS/e-mail vers le propriétaire : consentement préalable (art. L.34-5 CPCE), lien de désinscription, expéditeur identifiable.

### F. Conformité de la cession (opportunité produit) **[FAIT]**

Loi n° 2021-1539 du 30 novembre 2021 : certificat d'engagement et de connaissance obligatoire depuis le 1er octobre 2022 pour chien, chat, lapin et furet ; **la cession ne peut intervenir moins de sept jours après sa remise**. Identification I-CAD obligatoire avant 8 semaines, enregistrement sous 8 jours ; les éleveurs doivent transmettre à l'I-CAD leurs effectifs et capacités d'hébergement. Vente en animalerie interdite depuis janvier 2024.
**[HYP à vérifier]** : valeur probante d'une signature électronique du certificat (niveau eIDAS requis), et modalités d'archivage opposable.

### G. **[à vérifier]** Divers

- **AI Act** : un assistant de contenu non médical relève a priori des obligations de transparence (risque limité) — à confirmer, notamment si le contenu touche à la santé.
- **Médicaments vétérinaires** : ne pas s'approcher de la vente ou de la promotion de médicaments — régime spécifique (CSP art. R.5141-82 et s.).

---

## 8. La version minimale pour tester la volonté de payer

**[RECO] Ne construisez rien. Vendez d'abord.**

L'erreur la plus coûteuse serait de développer une plateforme à trois faces pendant quatre mois pour découvrir qu'un vétérinaire répond « on a déjà Vetolib, et c'est gratuit ».

### Le MVP « concierge » — 3 semaines de mise en place, zéro produit

**Ce qu'on vend :** un **pilote « Premiers mois du chiot », 90 jours, 2 500 € HT**, facturé à la clinique (50 % à la signature). Pas un logiciel : un dispositif opéré par Kolya, avec engagement de résultat mesuré.

**Comment c'est livré, sans développement :**
| Brique | Outil |
|---|---|
| Dossier chiot & registre de conformité | Base de données no-code (Airtable / Notion) |
| Espace propriétaire | Une page web statique par chiot, générée, accessible par QR code — pas de compte, pas d'app |
| Messages datés | E-mail + SMS transactionnel programmés (Brevo / Twilio) |
| Conversation | WhatsApp Business de la clinique |
| Certificat d'engagement | PDF pré-rempli + signature électronique simple |
| Personnalisation IA | Génération assistée des contenus, **relus et validés par le vétérinaire avant envoi** — la boucle humaine est le produit, pas un défaut |
| Tableau de bord | Un rapport hebdomadaire de 1 page, envoyé le lundi |

**Ce qu'on n'inclut surtout pas :** application mobile, comptes propriétaires, intégration au logiciel métier, réservation d'éducateur, paiement en ligne, marketplace.

**Le seul test qui compte :** la clinique a-t-elle **payé avant** de voir le produit ? Puis : **renouvelle-t-elle à 199 €/mois sans remise** au bout de 90 jours ?

**[RECO]** Une vente ferme avant construction vaut plus que cent entretiens de découverte. Si trois cliniques refusent de payer 2 500 € pour un dispositif opéré à la main, aucune ne paiera 149 €/mois pour un logiciel.

---

## 9. Prévisionnel 12 mois — trois scénarios

### Hypothèses communes **[HYP]**

- Structure : le fondateur + ressources ponctuelles. Kolya est une agence : le développement est soit externalisé, soit du temps facturable non facturé.
- **La rémunération du fondateur est isolée sur une ligne séparée** (48 000 €/an, soit ~4 000 €/mois de coût complet). Selon qu'elle est prélevée ou non, la lecture du cash change du tout au tout. Les deux sont données.
- Juridique et conformité : 5 300 € (CGU/CGV, DPA, politique de confidentialité, revue déontologique, RC pro).
- Infrastructure et outils : 250 à 450 €/mois.
- Cycle de vente clinique : 6 à 10 semaines. Taux de conversion démo → signature : 15-20 %.
- Attrition : 25 % sur 12 mois (élevée, cohérente avec un produit jeune face à une alternative gratuite).
- Prix panier moyen éleveur : ~8 chiots/an (205 994 chiots LOF pour ~25 000 éleveurs actifs estimés).

### Scénario A — « Hypothèses initiales appliquées telles quelles » · probabilité ~50 %

*4 mois de développement, puis vente à 149 €/mois + 490 €, éleveur à 15 €/chiot, éducateur à 10 %.*

| Poste | 12 mois |
|---|---|
| Cliniques signées / actives à M12 | 8 / 6 |
| Mises en place (8 × 490 €) | 3 920 € |
| Abonnements (≈38 mois-clients × 149 €) | 5 662 € |
| Éleveurs (10 actifs, ~8 chiots/an, montée en charge) | 400 € |
| Éducateurs (4 actifs × ~8 apports × 6,50 €) | 200 € |
| **CA total** | **10 182 €** |
| Développement (dev freelance mi-temps 6 mois + design) | −25 600 € |
| Infrastructure | −3 400 € |
| Juridique & conformité | −5 300 € |
| Acquisition (salons, prospection, contenu) | −4 000 € |
| Support | −3 000 € |
| **Total coûts hors rémunération** | **−41 300 €** |
| **Cash net hors rémunération fondateur** | **−31 118 €** |
| **Cash net avec rémunération (48 000 €)** | **−79 118 €** |
| **MRR de sortie** | **≈ 1 050 €** (ARR 12,6 k€) |

*Lecture : le scénario le plus probable si rien ne change. Les lignes éleveur et éducateur cumulées représentent **5,9 % du CA** — pour ~40 % de la complexité produit, juridique et commerciale. C'est la démonstration chiffrée qu'il faut les sortir du modèle de revenus.*

### Scénario B — « Recentré, service d'abord » · probabilité ~35 %

*Aucun développement spéculatif. Pilotes payants dès M1. Un seul payeur : la clinique, à 199 €/mois + 990 €. Éleveur et éducateur gratuits.*

| Poste | 12 mois |
|---|---|
| Pilotes 90 jours (4 × 2 500 €) | 10 000 € |
| Mises en place (9 × 990 €) | 8 910 € |
| Abonnements (≈55 mois-clients × 199 €) | 10 945 € |
| Éleveurs / éducateurs (gratuits, canal) | 0 € |
| **CA total** | **29 855 €** |
| Développement (différé, partiel, M6-M12) | −12 300 € |
| Infrastructure | −3 000 € |
| Juridique & conformité | −5 300 € |
| Acquisition | −6 000 € |
| Alternant (M5-M12) | −7 200 € |
| **Total coûts hors rémunération** | **−33 800 €** |
| **Cash net hors rémunération fondateur** | **−3 945 €** |
| **Cash net avec rémunération (48 000 €)** | **−51 945 €** |
| **MRR de sortie** | **≈ 2 786 €** (14 cliniques actives, ARR 33 k€) |

*Lecture : quasi à l'équilibre en cash hors rémunération. **C'est le seul scénario finançable sans levée de fonds**, et le seul compatible avec un modèle d'agence. Il produit trois fois le CA du scénario A avec moins de risque.*

### Scénario C — « Accord de distribution » · probabilité ~15 %

*Scénario B + signature d'un contrat-cadre avec un groupe de cliniques (25 sites) à partir de M9, et un accord de sponsoring industriel.*

| Poste | 12 mois |
|---|---|
| Pilotes | 5 000 € |
| Indépendants (10 cliniques : mises en place + abonnements) | 18 900 € |
| Contrat-cadre groupe (setup 9 000 € + 4 mois × 25 × 129 €) | 21 900 € |
| Sponsoring industriel (kit de départ co-brandé) | 15 000 € |
| **CA total** | **60 800 €** |
| Développement accéléré | −30 000 € |
| Infrastructure | −5 000 € |
| Juridique & conformité (contrat-cadre, sponsoring) | −8 000 € |
| Acquisition | −9 000 € |
| Alternant + chargé de déploiement mi-temps | −14 000 € |
| **Total coûts hors rémunération** | **−66 000 €** |
| **Cash net hors rémunération fondateur** | **−5 200 €** |
| **Cash net avec rémunération (48 000 €)** | **−53 200 €** |
| **MRR de sortie** | **≈ 5 215 €** (ARR 63 k€) |

*Lecture : même le meilleur scénario ne génère pas de cash en année 1 — la croissance consomme la marge. **Le vrai enseignement du scénario C n'est pas le CA, c'est le MRR de sortie** : 5 215 €/mois est la première base qui rend une année 2 à 200-250 k€ d'ARR crédible.*

### La comparaison qu'il faut faire, et qu'on évite en général

| | Scénario A | Scénario B | Scénario C | **3 projets d'agence Kolya** |
|---|---|---|---|---|
| CA 12 mois | 10 k€ | 30 k€ | 61 k€ | **~60 k€** |
| Cash net (hors rému) | −31 k€ | −4 k€ | −5 k€ | **+30 à 40 k€** |
| Risque | Élevé | Modéré | Élevé | Faible |
| Actif créé | Faible | Réel | Réel | Aucun |

**[RECO]** CareLoop n'a de sens que si l'objectif est de **construire un actif récurrent revendable**, avec une trajectoire crédible vers 400-500 k€ d'ARR à 36 mois — ce qui suppose le canal « groupes ». Si l'objectif est le revenu à 12 mois, l'agence est objectivement meilleure. **Il faut trancher cette question avant d'écrire une ligne de code**, parce qu'elle détermine si l'on accepte de perdre de l'argent pendant 18 mois.

---

## 10. Le pilote de 90 jours

### Périmètre

**1 clinique vétérinaire + 2 éleveurs + 1 éducateur, dans un rayon de 30 km. 40 à 60 chiots maximum.**

Pas trois cliniques : une seule, engagée, dont le titulaire est le champion du projet. Deux éleveurs suffisent — il faut du volume de chiots, pas du volume de partenaires.

**[RECO] La clinique paie 2 500 € HT avant le démarrage.** Un pilote gratuit ne mesure rien : il mesure la politesse.

### Calendrier

| Semaines | Objet |
|---|---|
| **S1-S2** | Contrat clinique signé et payé. Revue déontologique des gabarits de messages (soumission CROV). Recrutement des 2 éleveurs et de l'éducateur. |
| **S3** | Montage des outils no-code. Rédaction et **validation vétérinaire** des 14 messages du parcours. Définition de la cohorte témoin. |
| **S4-S11** | Exploitation. Point hebdomadaire de 20 min avec la clinique. Rapport du lundi. |
| **S12** | Bilan chiffré vs. cohorte témoin. **Entretien de renouvellement à 199 €/mois, sans remise.** |

### Les indicateurs, par ordre d'importance décroissante

**Niveau 1 — la décision (3 indicateurs)**
1. **La clinique renouvelle-t-elle à 199 €/mois, sans remise, sans conditions ?** — binaire.
2. **CA incrémental par chiot à J+90 vs. cohorte témoin** — cible ≥120 €.
3. **Taux d'activation de l'espace propriétaire sous 48 h** — cible ≥60 %. C'est le pari central du produit : si le propriétaire n'active pas, rien de ce qui suit n'existe.

**Niveau 2 — le mécanisme (5 indicateurs)**
4. % de RDV de primo-consultation pris sous 10 jours — cible ≥50 %
5. Taux de rétention de la cohorte chiot à J+90 — cible ≥70 %
6. Taux de souscription au plan de prévention — cible ≥25 % des chiots vus
7. % de certificats d'engagement remis via Kolya — cible ≥80 %
8. Temps ASV libéré (auto-déclaré, hebdomadaire) — cible ≥2 h/semaine

**Niveau 3 — le signal faible qui vaut de l'or**
9. **Un éleveur non sollicité demande-t-il à étendre le dispositif à toutes ses portées ?**
10. **Un professionnel parle-t-il de Kolya à un confrère sans qu'on le lui demande ?**

### Critères de décision à J+90

**POURSUIVRE — investir dans le développement**
- La clinique renouvelle à 199 €/mois **sans remise** ✓
- Activation propriétaire ≥60 % ✓
- ≥25 chiots effectivement suivis sur le parcours complet ✓
- ≥1 éleveur demande spontanément l'extension ✓
- Aucune objection déontologique bloquante du CROV ✓

*→ Alors : développer la v1, viser 10 cliniques payantes en 6 mois, et ouvrir la conversation avec un groupe.*

**MODIFIER — le produit est bon, le payeur n'est pas le bon**
- Activation propriétaire ≥60 % **mais** la clinique ne renouvelle pas
- Ou : forte adoption éleveur, faible adoption clinique

*→ Le signal est que la valeur créée n'est pas captée par celui qui devrait payer. Deux pivots à tester dans les 60 jours suivants : (a) vendre le dispositif comme **outil de souscription et de gestion de plans de prévention**, rémunéré au succès sur des plans à 25 €/mois ; (b) tester le payeur **assureur ou industriel** — en engageant alors le chantier ORIAS (§7.D).*

**ARRÊTER — ou remettre le projet en sommeil**
- Activation propriétaire <35 % — le propriétaire ne veut pas d'un espace de plus
- **Ou** : la clinique répond « on fait déjà ça avec Vetolib » et ne perçoit aucun delta
- **Ou** : aucun éleveur ne pousse le dossier de manière autonome au bout de 8 semaines
- **Ou** : le CROV signale un risque déontologique sur le cœur du dispositif

*→ Alors : arrêter. Réinvestir les 25-30 jours de temps fondateur dans l'agence, où ils produisent 20-30 k€ de marge. **Écrire ce critère maintenant, tant qu'il ne coûte rien de le respecter.***

### Budget du pilote

| Poste | Montant |
|---|---|
| Outils no-code, SMS, API | 600 € |
| Revue juridique et déontologique préalable | 2 500 € |
| Design des supports (dossier chiot, QR, page) | 800 € |
| Impression des dossiers physiques (60 ex.) | 400 € |
| **Total** | **4 300 €** |
| **Recette pilote (2 cliniques × 2 500 €)** | **5 000 €** |
| **Marge cash** | **+700 €** |
| *Temps fondateur (non valorisé ici)* | *~25 jours* |

**Le pilote s'autofinance.** C'est le principal argument en faveur de cette approche.

---

## Recommandation finale

### Quel produit vendre en premier

**Un programme, pas un logiciel : « Les premiers mois du chiot ».**
Ni une plateforme à trois faces, ni un outil de communication client. Un dispositif qui prend en charge la cohorte chiot d'une clinique, de la cession chez l'éleveur au bilan des trois mois, avec un résultat chiffré et une cohorte témoin.

### À qui

**À une clinique vétérinaire canine indépendante, de 2 à 5 vétérinaires, dans une zone où l'on peut recruter deux éleveurs actifs.** L'interlocuteur est le titulaire ou l'associé responsable du développement — pas l'ASV.

**L'éleveur est le canal, pas le client : gratuit, définitivement.** L'éducateur entre en phase 3, comme service, jamais comme source de commission.

**Le vrai objectif commercial à 12 mois n'est pas 50 cliniques indépendantes — c'est un contrat-cadre avec un groupe.** Environ la moitié des vétérinaires canins français exercent désormais en groupe. Les cliniques indépendantes du pilote servent à fabriquer la preuve qui ouvre cette porte.

### À quel prix

| | Prix | Justification |
|---|---|---|
| **Pilote 90 jours** | **2 500 € HT**, payé d'avance | Teste la volonté de payer avant tout développement |
| **Abonnement** | **199 € HT/mois** | À 149 €, on se compare à Vetolib (gratuit) ; à 199 € avec un ROI démontré, on se compare à un budget de développement commercial |
| **Mise en place** | **990 € HT** | 1,5 à 2 jours de travail réel : appariement, contenus, validation vétérinaire, recrutement des éleveurs |
| **Éleveur** | **0 €** | Canal d'acquisition. 120 €/an de facturation ne paieraient pas son support |
| **Éducateur** | **0 €** | Une commission de 6,50 € ne finance rien et compromet le positionnement |
| **Propriétaire** | **0 €** | Correct |
| **Contrat-cadre groupe** | **129 € HT/site/mois** au-delà de 20 sites | Le seul chemin vers une taille intéressante |

### Quelle expérience lancer avant d'investir davantage

**Un pilote de 90 jours, payé, opéré à la main, sur un seul bassin, avec une cohorte témoin.**
Budget : 4 300 €, autofinancé par 5 000 € de recette. Aucune ligne de code produit. Un critère de renouvellement binaire : **199 €/mois, sans remise.**

**Et une décision à prendre avant même de commencer :** CareLoop est-il un actif que vous acceptez de financer à perte pendant 18 mois, ou un revenu attendu à 12 mois ? Dans le second cas, les chiffres du §9 sont sans appel — trois projets d'agence rapportent davantage, plus vite, sans risque. **CareLoop ne mérite l'investissement que sous la première hypothèse. C'est une question de stratégie d'entreprise, pas de produit.**

---

## Sources

**Marché et démographie**
- [Atlas démographique 2024 — Ordre national des vétérinaires](https://www.veterinaire.fr/communications/actualites/atlas-demographique-2024)
- [Étude de marché des cliniques vétérinaires en France — Propulse by CA](https://propulsebyca.fr/idees-business/veterinaire/etude-marche) (~6 600 cliniques et cabinets)
- [Baromètre Facco 2025 : 79 millions d'animaux de compagnie — Le Point Vétérinaire](https://www.lepointveterinaire.fr/actualites/actualites-professionnelles/barometre-facco-2025-79-millions-d-animaux-de-compagnie-en-france.html) (9,7 M chiens, 16,7 M chats)
- [Statistiques LOF 2024 — Société Centrale Canine](https://www.centrale-canine.fr/sites/default/files/2025-01/Statistiques%20LOF%202024_0.pdf) (205 994 chiots inscrits)
- [Chiots de race en baisse — Fonds Saint-Bernard](https://www.fonds-saint-bernard.com/chien/actualite/1729-chiots-de-race-en-baisse-vers-une-adoption-plus-responsable-des-animaux-de-compagnie) (−11 % en 2023, −10,2 % en 2024)
- [I-CAD : bilan des identifications 2024 — La Dépêche Vétérinaire](https://www.depecheveterinaire.com/i-cad-la-dynamique-des-nouvelles-identifications-s-est-stabilisee-en-2024_67974F82396AA768.html) (713 812 chiens identifiés en 2024)
- [Élevages de chiens en France — Modèles de Business Plan](https://modelesdebusinessplan.com/blogs/infos/chiffres-elevages-canins) (114 225 éleveurs recensés SCC, 500 à 800 professionnels)
- [Le marché de l'éducation canine en France — Modèles de Business Plan](https://modelesdebusinessplan.com/blogs/infos/marche-education-canine) (~3 305 éducateurs, 28 % de recours)
- [50 % des vétérinaires canins pourraient travailler dans un groupe fin 2025 — La Dépêche Vétérinaire](https://www.depecheveterinaire.com/50-des-veterinaires-canins-pourraient-travailler-dans-un-groupe-fin-2025-projette-phylum_679E5587396AA768.html)
- [Le marché des soins vétérinaires : une consolidation qui s'accélère — Vertone](https://vertone.com/insights/le-marche-des-soins-veterinaires-une-consolidation-qui-saccelere/)
- [Charge administrative vétérinaire — co.vet](https://co.vet/fr/post/charge-administrative-veterinaire/) (64 % constatent un doublement)

**Concurrence**
- [SantéVet rachète vetolib.vet — Le Point Vétérinaire](https://www.lepointveterinaire.fr/actualites/actualites-professionnelles/santevet-rachete-vetolib-vet-service-de-rdv-en-ligne.html) (gratuit, SMS 0,09 € HT)
- [SantéVet investit 50 M€ pour créer « le Doctolib pour animaux » — Lyon Entreprises](https://www.lyon-entreprises.com/actualites/article/santevet-investit-50-millions-deuros-pour-developper-le-doctolib-pour-animaux)
- [VetoGo — Vetup News](https://news.vetup.com/vetogo-prise-de-rendez-vous-en-ligne-pour-clinique-veterinaire/) (10 € HT/mois)
- [La difficulté de choisir un logiciel dans un marché atomisé — La Semaine Vétérinaire n° 2044, 2024](https://www.lepointveterinaire.fr/publications/la-semaine-veterinaire/article/n-2044/la-difficulte-de-choisir-un-logiciel-dans-un-marche-atomise.html)
- [MonRendezVousVeto — compatibilités logiciels métier](https://pro.monrendezvousveto.fr/rendez-vous-en-ligne)
- [Espace Partenaire Royal Canin — MonEspaceEleveur / MonEspaceVeto](https://www.royalcanin.com/fr/about-us/espace-partenaire)
- [Royal Canin fidélise via les éleveurs — e-marketing.fr](https://www.e-marketing.fr/Marketing-Direct/Article/Royal-Canin-fidelise-via-les-eleveurs-15891-1.htm) (kit croissance)
- [Breedy — gestion d'élevage, dossiers d'adoption](https://www.breedy.app/) · [Tarifs](https://www.breedy.app/tarifs)
- [Kookie Breeder — élevage, pension, éducateur canin](https://www.kookie.pet/)
- [Plans de prévention — SantéVet](https://www.santevet.com/articles/plans-de-prevention-santevet-vous-aide-a-les-installer) · [Club Santé Animale](https://www.clubsanteanimale.fr/) · [Plan Santé Vétérinaire](https://plansante-veterinaire.fr/)
- [Les plans de santé : un projet d'équipe — MSD Santé Animale France](https://www.msd-sante-animale.fr/infos-institutionnelles/plans-de-sante-recentrer-soin-animal/)
- [Zoovet, carnet de santé numérique](https://www.zoovet.fr/) · [CarnetVet](https://carnetvet.fr/) · [Moncarnetveto](https://moncarnetveto.fr/)

**Réglementaire**
- [Code de déontologie vétérinaire, édition 2022 (PDF) — Ordre national des vétérinaires](https://www.veterinaire.fr/system/files/files/2023-03/CNO%20VETOS%20-%20Code%20deontologie%20%20V1.pdf)
- [Section 2 : Code de déontologie vétérinaire, art. R.242-32 à R.242-84 — Légifrance](https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006168195)
- [Art. R.242-33 à R.242-42 — Légifrance](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006071367/LEGISCTA000006183978/)
- [R.242-33 alinéa XVIII, commenté — Ordre national des vétérinaires](https://www.veterinaire.fr/la-profession-veterinaire/la-reglementation-professionnelle/le-code-de-deontologie-commente/sous-section-2-dispositions-applicables-tous-les-veterinaires/paragraphe-1er-devoirs-generaux-du-veterinaire/article-r242-33/r242-33-alinea-xviii)
- [La communication du vétérinaire — fiche professionnelle, Ordre national des vétérinaires](https://www.veterinaire.fr/je-suis-veterinaire/mon-exercice-professionnel/les-fiches-professionnelles/la-communication-du-veterinaire)
- [LOI n° 2021-1539 du 30 novembre 2021 — Légifrance](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000044387560) · [Article 1](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000044387565)
- [Obligations réglementaires — élevage de chiens et de chats, services de l'État](https://www.tarn.gouv.fr/Services-de-l-Etat/Emploi-travail-solidarites-et-protection-des-populations/Sante.-Protection-Animales-et-Environnement/Sante-et-protection-animales/ANIMAUX-DE-COMPAGNIE/Obligations-reglementaires-pour-les-activites-liees-aux-animaux-de-compagnie/Elevage-de-chiens-et-de-chats)
- [Publicité des médicaments vétérinaires, art. R.5141-82 et s. — Légifrance](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072665/LEGISCTA000006190725/)

**Assurance**
- [Baromètre 2026 de l'assurance animaux — HelloSafe](https://hellosafe.fr/assurance-animaux/marche) (~600 M€ de primes, ~7 % des chiens assurés)
- [Assurance santé animale : la France à la traîne — L'Essentiel de l'Éco](https://lessentieldeleco.fr/2175-assurance-sante-animale-la-france-a-la-traine-malgre-un-marche-en-plein-boom/)

---

*Les données de marché ont été collectées par recherche web en septembre 2026. Les points marqués **[à vérifier]** au §7 doivent faire l'objet d'une validation par un avocat en droit des professions réglementées avant tout engagement contractuel.*
