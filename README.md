# Mon Launcher

Version du dépôt **1.24.0** · **191 fiches, dont 184 jeux et 7 applications** · [Ouvrir le launcher](https://launcher-applications.vercel.app/) · [La bible des jeux](docs/BIBLE_DES_JEUX.md)

## Version 1.24 — Nouveaux jeux et bible des jeux (2 janvier 2027)

Sept jeux rejoignent le catalogue et se lancent dans le navigateur : Survival From The Dead, Dead World, Sector Zero, VRmania, Space Baby in Disguise, IRON CREW et Xeno Tracker. TempoBountyHunter et RailsGirlsVSZombie ont maintenant leur bouton Jouer. TIME WARP, TCHOO TCHOO et BrokenPast sont en préparation. [Contrôle des adresses](docs/link-proof/jeux-2027-01-02.json)

[La bible des jeux](https://launcher-applications.vercel.app/bible.html) réunit le concept du launcher, ses piliers, treize familles et la boucle de jeu de chaque titre. Elle se modifie dans `docs/bible.json`. `npm run bible` régénère la page et sa [version Markdown](docs/BIBLE_DES_JEUX.md). `npm test` échoue si un jeu n’a pas de boucle ou si la bible n’est plus à jour.

Les cartes du catalogue chargent des vignettes WebP à la place des grandes illustrations. La visionneuse conserve les fichiers d’origine.

La synchronisation des publications exige un secret GitHub `VERCEL_TOKEN` autorisé sur l’équipe Vercel. En cas de refus, le journal nomme le secret à renouveler.

## Version 1.23 — Jeux et applications (26 décembre 2026)

La vue [Tous](https://launcher-applications.vercel.app/) ouvre le tiroir Jeux par défaut. Le tiroir [Applications](https://launcher-applications.vercel.app/?tiroir=applications) regroupe les outils, la console C&A et le musée Souvenirs Retrouvés. Les compteurs tiennent compte de la recherche et des filtres. Un lien de fiche ouvre directement le bon tiroir et la bonne page.

[ABYSSARIUM — Invocation](https://launcher-applications.vercel.app/?fiche=abyssarium-invocation) et [RailsGirlsVSZombie — DEAD SIEGE](https://launcher-applications.vercel.app/?fiche=rails-girls-vs-zombie) sont [en préparation](docs/link-proof/jeux-2026-12-26.json). Le bouton Jouer attend une adresse publique vérifiée.

Les [six accès Vercel contrôlés](docs/link-proof/lancements-2026-12-26.json) ouvrent Death Stranding 2D, Échos de la Grève, Xeno Trials, Gears of War Combats, le laboratoire V8 de Halo Combats et The Tower Descent. Les téléchargements restent accessibles sur chaque fiche. THE EYES et Dossier Curien restent disponibles par téléchargement pour Windows et Godot respectivement.

## Version 1.22 — Galeries et archives visuelles (15 décembre 2026)

[The Interview](https://launcher-applications.vercel.app/?fiche=the-interview) et [TempoBountyHunter](https://launcher-applications.vercel.app/?fiche=tempo-bounty-hunter) rejoignent les jeux en préparation. Le catalogue attend une version publique vérifiée avant de proposer « Jouer ». [Malaise Party](https://malaise-party.vercel.app/) utilise maintenant son adresse publique. [Contrôle des accès](docs/link-proof/catalogue-coverage-2026-12-15.json)

Les [103 fiches révisées](docs/CATALOGUE_EDITORIAL_2026-12-15.json) conservent leurs identifiants. Le catalogue présente 25 couvertures nouvelles ou remplacées et 60 vues supplémentaires issues de 13 jeux. Les [sources et empreintes des images](assets/native-covers.json) distinguent les captures en jeu, les menus et les vues de référence. Les deux jeux annoncés ont des titres typographiques en attendant leurs premières captures.

Dans le menu latéral, active **Mode édition** puis ouvre **[Archives visuelles · Dev](https://launcher-applications.vercel.app/dev.html)**. Les 487 visuels archivés couvrent 144 fiches. Recherche un jeu, filtre les visuels par type et ouvre une image pour la voir en entier. Les flèches du clavier permettent de feuilleter la sélection. Le mode édition masque les archives dans le catalogue courant. Comme le reste du site statique, les fichiers de cette page sont publics.

## Version 1.21 — Jeux de combat (3 décembre 2026)

Xeno Trials, Échos de la Grève et Dossier Curien ont chacun leur propre fiche, avec l’édition téléchargeable et le chemin de lancement. Le paquet Godot du manoir et l’anthologie Curien Linda / EX sont proposés séparément. Les kits de Xeno Trials, d’Échos et de Death Stranding 2D se lancent avec Python 3.8 ou plus récent. Ils conservent les ressources d’origine à mesure que le joueur découvre les scènes. Leur guide précise comment installer la révision complète hors ligne. Les fiches de The PIT et d’Armax Relay Clash indiquent comment ouvrir le duel dans le jeu hôte. [Rayon Combat & versus](https://launcher-applications.vercel.app/?collection=Jeux&genre=Combat+%26+versus) · [Sources et éditions](docs/link-proof/combat-2026-12-03.json)

Gears of War Combats et Halo Combats peuvent être lancés dans le navigateur et téléchargés pour jouer hors ligne. Les filtres de disponibilité se combinent avec le genre, l’univers et la recherche, et leurs compteurs suivent la sélection. Neuf couvertures et 37 vues légendées présentent les personnages, décors, menus et duels des versions documentées. [Provenance des galeries](docs/media-proof/combat-gallery-2026-12-03.json)

## Version 1.20 — Illustrations et genres de jeu (2 décembre 2026)

Les 159 jeux indiquent leur genre précis dès la grille. La recherche reconnaît les sous-genres et les modes, et chaque fiche possède un lien direct. L’audit éditorial documente les 22 descriptions et accroches révisées. [Sources des fiches](docs/CATALOGUE_EDITORIAL_2026-12-02.json)

Cinquante-cinq fiches reçoivent une nouvelle couverture. La version du launcher compte 103 couvertures avec provenance. Stargate Chevron présente une illustration de concept de l’arène d’Abydos. La visionneuse conserve le cadrage des images, leurs légendes et leurs sources. [Manifeste des images](assets/native-covers.json)

Neuf vues documentées complètent les fiches d’Aliens: Survivor, de THE EYES et de The Tower Descent. Chaque scène porte sa légende et sa source.

Aliens: Survivor et The Tower Descent proposent le jeu dans le navigateur et un téléchargement secondaire. [Aliens: Survivor](https://launcher-applications.vercel.app/?fiche=aliens-survivor) · [The Tower Descent](https://launcher-applications.vercel.app/?fiche=the-tower-descent)

## Version 1.19 — Catalogue par genre et par univers (1er décembre 2026)

Les 182 dépôts et 172 projets Vercel recensés ont été comparés au catalogue. Douze fiches rejoignent le launcher.

| Accès | Titres |
| --- | --- |
| Jouer dans le navigateur | Infernal Versus, CQC Versus Legacy, Matrix — Protocole de combat, Arènes immunitaires, Half-Life Resonance — Boss Battle |
| Télécharger le prototype navigateur | Gears of War Combats, Halo Combats, Aliens: Survivor, Death Stranding 2D |
| Télécharger pour Windows | THE EYES, The Tower Descent |
| En préparation | Stargate Chevron |

L’accueil permet de combiner collection, genre, univers, disponibilité et recherche. Le rayon **Combat & versus** regroupe les jeux de duel. La grille affiche 24 fiches par page, et son adresse conserve la sélection. The PIT, Xeno Trials et Armax Relay Clash se retrouvent également par leur nom dans la recherche.

Les **51 couvertures** utilisent des images des projets, des captures ou des compositions de leurs propres sprites et décors. Le [manifeste de provenance](assets/native-covers.json) associe chaque fichier à sa source et à son empreinte. Le visuel de Stargate Chevron porte le nom de SG2D, le jeu dont provient l’illustration. Les fonds, personnages et captures des fan-games conservent la direction artistique de leurs auteurs. La fidélité exacte à chaque œuvre de licence reste une appréciation distincte.

## Version 1.18 — Jeux Vercel reliés (16 novembre 2026)

**Angel of the Dead** et **ORDRE DE CENDRE — ImperiumMarch** rejoignent le catalogue. Les cinq jeux auparavant distribués localement disposent maintenant d’un lien Vercel public vérifié : DIVA PULSE, Dernière Ligne, Fallout Mistral, Parallaxe et Massilia Cyberpunk. La fiche historique de Ragtime Rumble retrouve son édition originale, distincte de Complete Tour.

Le contrôle rapproche **169 projets existants et 853 alias**, puis le nouveau projet Angel, avec les fiches du launcher. Les huit destinations ajoutées ou corrigées correspondent à un déploiement de production READY, au bon dépôt et à une réponse HTTP200 identifiée. Les sites non ludiques, laboratoires et doubles publications restent distingués des jeux.

Les 158 fiches antérieures, leurs médias et leurs preuves de capture restent conservés. Les deux nouveaux jeux ont un bouton Jouer actif et une mention Visuels à venir, sans fausse capture. La migration met à jour les anciennes adresses en gardant les favoris et les noms personnalisés. Cache PWA v34.

Voir la [preuve des raccordements](docs/link-proof/vercel-catalogue-2026-11-16.json) et le [bilan de version](docs/RELEASE_1.18.0_2026-11-16.md).

## Version 1.17 — Illustrations et récits des jeux (13 novembre 2026)

**27 illustrations générées depuis les vues natives** complètent les 18 jeux retrouvés et les neuf anciennes présentations masquées en attente de revue. Chaque image conserve le style de ses références : pixels, silhouettes 2D, géométrie low-poly, figurines ou interface du jeu. Les captures originales sont conservées ; une illustration générée n’est jamais présentée comme une capture de gameplay.

Les [revues individuelles](docs/illustration-reviews/) enregistrent les prompts, références, SHA et différences. Un [second passage de revue par un agent distinct](docs/ILLUSTRATION_REVIEW_2026-11-13.json) a comparé les 27 images à leurs références. Les recompositions, détails régénérés et microtextes ne sont pas certifiés identiques pixel pour pixel ou canoniques. Le [manifeste dédié](assets/illustration-manifest.json) n’affiche que les illustrations acceptées. Les crédits cartographiques de Massilia restent visibles dans la fiche et la vitrine.

Les textes sont corrigés sur **118 fiches** : 99 du catalogue récent et 19 du catalogue historique intégré. Les descriptions et accroches parlent des lieux, des actions et des enjeux attestés. Les paragraphes de QA, versions, installation, code et certification sont conservés dans les [documents de revue](docs/DIEGETIC_COPY_REVIEW_2026-11-13.md) et les métadonnées de suivi, sans encombrer les descriptions destinées au joueur.

Les jeux web proposent **Jouer**. Une source GitHub n’est plus proposée comme installation ou comme jeu web. Les cinq fiches **DIVA PULSE, Dernière Ligne, Fallout Mistral, Parallaxe et Massilia Cyberpunk** restent dans le filtre **À confirmer**, avec bouton désactivé, tant qu’une véritable adresse de lancement web n’est pas vérifiée. La recherche a couvert 164 projets, 857 alias et 30 variantes de nom ; les domaines homonymes d’autres produits ne sont pas associés à ces jeux. [Preuves de recherche Vercel](docs/VERCEL_LAUNCH_DISCOVERY_2026-11-13.md).

Les galeries natives, favoris, couvertures personnalisées et archives sont préservés. Les illustrations sont chargées depuis leur manifeste vérifié ; une attribution stockée dans le navigateur ne suffit pas à faire approuver une image. Le mode édition expose les informations de provenance et reste sans authentification serveur. Cache PWA **shell v33 / médias v4**.

```sh
npm test
npm run test:browser
npm run links:check
```

La publication utilise le SHA vérifié et son déploiement READY, indiqués dans la PR de livraison. Les **655 captures historiques** non révisées restent suivies dans la matrice ; cette vague ne les requalifie pas automatiquement.

---

## Version 1.16 — Galeries restantes et fiches à jour (9 novembre 2026)

Cette vague ajoute **30 captures natives dans 6 galeries**, avec un écran d’entrée et un aperçu par jeu :

- **DIGITAL CIRCUS — ENCORE** — [preuve native](docs/media-proof/digital-circus-local-070-2026-11-09.json), version 0.7.0.
- **SILENT HILL — HALO OF FLESH** — [preuve native](docs/media-proof/silent-hill-local-070-2026-11-09.json), version 0.7.0.
- **FALLOUT MARSEILLE — MISTRAL** — [preuve native](docs/media-proof/fallout-mistral-local-050-2026-11-09.json), version 0.50.0.
- **MASSILIA CYBERPUNK — MARSEILLE AUGMENTÉE** — [preuve native](docs/media-proof/massilia-cyberpunk-local-076-2026-11-09.json), version 0.76.0.
- **DON’T LOOK WHEN THEY SAY « SOLEIL »** — [preuve native](docs/media-proof/soleil-restored-local-2026-11-09.json), version Collection restaurée août 2026.
- **Maid Café Simulator Deluxe** — [preuve native](docs/media-proof/maid-cafe-restored-local-2026-11-09.json), version Collection restaurée août 2026.

Les captures sont prises dans les moteurs réels. Les sources exactes, versions, scènes, cadrages et empreintes sont enregistrés dans les preuves. Les mini-jeux SOLEIL et Maid Café conservent leur interface 2D minimaliste ; aucun faux écran titre ou décor ne leur est ajouté. Les captures exécutées localement restent identifiées comme telles. Lorsque le jeu n’existe qu’en HTML public autonome, le snapshot exact et son SHA remplacent une révision Git qui n’existe pas.

Le total devient **135 captures documentées dans 27 galeries**. Les 18 fiches retrouvées ont désormais cinq captures chacune. Les **655 captures historiques** restantes attendent une comparaison aux builds actuels. La matrice suit l’origine et la fraîcheur des images sans annoncer une fidélité canonique 1:1 globale. [Matrice média](docs/MEDIA_FIDELITY_MATRIX_2026-11-01.json).

**AVP Blood Arena** ouvre désormais son prototype web public : huit ressources correspondent au commit déployé, et un vrai déplacement a été vérifié dans Chromium. Sa galerie locale antérieure conserve sa preuve d’origine. **Chrono Recoil** décrit la production **1.6.0**, confirmée par son manifeste. **Massilia Cyberpunk** est recapturé depuis sa distribution locale actuelle, sans lui inventer un hébergement. Le [recoupement de 175 dépôts et 162 projets Vercel](docs/CATALOGUE_AUDIT_2026-11-09.md) conserve les 158 fiches : les bases documentaires ne sont pas ajoutées comme jeux autonomes.

Le launcher distingue maintenant **Présentation personnalisée** et **Aperçu personnalisé** des médias natifs officiels. Une couverture conservée dans le navigateur ne reçoit plus la provenance d’une autre image. Les légendes des mini-jeux décrivent une interface native lorsqu’aucun écran titre séparé n’existe. Le cache PWA passe à **shell v32 / médias v3**, avec conservation des favoris et des personnalisations.

Le [diagnostic des 158 destinations](docs/link-proof/live-links-2026-11-09.json) relève **152 sites accessibles, un téléchargement confirmé, un accès Vercel protégé et quatre pages GitHub à revérifier après des délais ou erreurs réseau temporaires**, sans lien explicitement cassé. Les cinq distributions locales restent référencées. Une réponse HTTP n’atteste pas l’intégralité du gameplay. La version publique dépend du dernier déploiement Vercel READY ; le statut de publication et son SHA figurent dans la PR de livraison.

```sh
npm test
npm run test:browser  # Chromium installé, Node.js 22 ou supérieur
npm run links:check
```

L’audit vérifie les fichiers, versions, sources et SHA ; le test navigateur couvre notamment les galeries, les visuels personnalisés, le cache, les migrations, les favoris et le mobile. Les sorties restent dans `.reports/`. Le mode édition et les archives restent publics, sans authentification administrateur serveur.

---

## Version 1.15 — Catalogue et galeries actualisés (2 novembre 2026)

**AVP Blood Arena — Relance technique 0.1.0** est ajouté comme prototype à télécharger : aucun déploiement Vercel n’existe, et les anciennes versions 0.30/0.36 ne sont pas restaurées. **SOMA//MASSILIA** est corrigé de 0.1.0 à **0.6.0**, confirmé par les sources et son manifeste public. Les 140 fiches historiques sont conservées, avec **18 jeux retrouvés** au total, dont **six distributions locales**. [Sources et couverture des 174 dépôts](docs/CATALOGUE_AUDIT_2026-11-02.md).

Ce lot apporte **20 nouvelles captures natives dans 4 galeries**, avec un écran réel et un aperçu par jeu :

- **RIFTCASTERS 3D — MODERN SKIES** : [preuve native](docs/media-proof/riftcasters-anglers-local-860-2026-11-02.json) ; version 8.6.0.
- **DIVA PULSE — Studio de rythme** : [preuve native](docs/media-proof/diva-pulse-local-v37-2026-11-02.json) ; version 37.0.0.
- **PARALLAXE — PROTOCOLE 9** : [preuve native](docs/media-proof/parallaxe-local-041-2026-11-02.json) ; version 0.4.1.
- **AVP BLOOD ARENA — RELANCE TECHNIQUE** : [preuve native](docs/media-proof/avp-blood-arena-local-010-2026-11-02.json) ; version 0.1.0.

Ces captures proviennent des sources exactes exécutées localement, sans génération d’illustration. DIVA PULSE montre notamment une démonstration en **Autoplay assisté**, pas une performance manuelle. Leurs limites, versions et SHA sont enregistrés dans chaque preuve. Les vues locales d’un jeu web sont distinguées d’une capture de production.

Le suivi totalise **105 captures documentées dans 21 galeries**. **655 captures historiques** attendent encore une comparaison au build et **6 jeux retrouvés** attendent leur première galerie (30 emplacements). Les visuels natifs prouvent le rendu observé, sans certification globale de fidélité canonique 1:1. Les anciennes images sont conservées. [Matrice média](docs/MEDIA_FIDELITY_MATRIX_2026-11-01.json).

Les légendes de Resident Evil B.O.W. Protocol, Reclaimed et des autres galeries ne reprennent plus les mentions propres au terminal Codec ou à la simulation GPS d’un autre jeu. Le cache PWA **shell v31 / médias v2** recharge le catalogue et revalide les images mises à jour. Les favoris et personnalisations sont conservés lors de la migration du catalogue enregistré.

Le [contrôle réel des 158 destinations](docs/link-proof/live-links-2026-11-02.json) relève **151 sites accessibles, six dépôts de téléchargement, un accès Vercel protégé** et aucun lien cassé. Une réponse HTTP ne garantit pas la version du jeu ni sa jouabilité complète. Malaise Party affiche sa connexion requise ; les jeux locaux ouvrent **Fichiers et installation**.

Pour vérifier le lot :

```sh
npm test
npm run test:browser  # Chromium installé, Node.js 22 ou supérieur
npm run links:check
```

Le test navigateur sert automatiquement le site en local et contrôle les fiches, les commandes de galerie, le cache PWA, la migration des anciennes données, les favoris, les archives et le mobile. Les rapports et captures de test restent dans `.reports/`. La CI exécute l’audit, les tests de destinations et ce parcours navigateur.

**Limite maintenue :** le mode édition n’est pas une authentification admin ; le dépôt et ses archives restent publics. La PR conserve les travaux non terminés dans ses rapports. La publication Vercel doit être reliée au SHA vérifié, indépendamment de l’état de fusion de la PR.

## Version 1.14 — Première réconciliation (1er novembre 2026)

La branche précédente réunissait 157 fiches dont 144 jeux : 17 jeux retrouvés ajoutés aux 140 fiches historiques, sans suppression. Dix productions web, cinq éditions locales et deux mini-jeux d’anthologies ont été distingués. Le dernier état de cette vague documentait 85 captures dans 17 galeries. [Inventaire des découvertes](docs/RECOVERED_GAMES_2026-11-01.md) · [audit des distributions locales](docs/GITHUB_ONLY_GAMES_AUDIT_2026-11-01.md).

---

## Version 1.13 — Actualisation des fiches et séparation des archives (1er novembre 2026)

Cette mise à jour conserve les **140 fiches existantes** et leur historique. Trois adresses publiques ont été **rétablies après vérification du véritable jeu** (Brèche Multiverselle, Vortex Command et PREDATOR: HIVE WARRIORS). L'alias d'équipe de Malaise Party demande une connexion Vercel : ce jeu est désormais indiqué comme protégé, sans prétendre qu'un HTTP 200 signifie qu'il est accessible. Douze descriptions et accroches gagnent en précision diégétique d'après leurs sources GitHub. [Preuves des destinations et de la redirection SSO](docs/LINK_IDENTITY_SSO_2026-11-01.md).

Les **112 illustrations précédentes** ne sont plus chargées ni listées par les galeries publiques : `assets/app-gallery.json` ne conserve que les captures et `assets/app-gallery-admin.json` indexe les anciens visuels, consultables depuis le mode édition local. **Attention : le mode édition n'est pas authentifié, et les fichiers ainsi que le dépôt demeurent publics.** Une véritable exclusivité administrateur nécessitera une authentification et un stockage privé des originaux.

Une [matrice de revue des 157 fiches et galeries](docs/MEDIA_FIDELITY_MATRIX_2026-11-01.json) distingue **non revu**, **à refaire** et **accepté** sans certifier le 1:1 sans preuve. **45 captures sur les 700 historiques** ont été renouvelées sur **neuf galeries originales**, et **dix captures supplémentaires** proviennent de deux nouvelles fiches (DEADLINE et B.O.W. Protocol), soit **55 captures vérifiées au total** (TRIARCHE, DEADWALL, Yautja: Apex Hunt, MOUSTIQUE, WORLD HIVE WARS, Shadow Codec Ops, CainOS, AVP HUNT // HIVE TCG et Vortex Command). Les **655 autres** attendent encore une revue. Les neuf anciennes séries historiques et leurs neuf aperçus ont été archivés ; aucune image d'archive n'a été effacée. Les sources et preuves sont rassemblées dans [l'audit](docs/LAUNCHER_FIDELITY_AUDIT_2026-11-01.md). Les illustrations promotionnelles non vérifiées ne sont pas déclarées « fidèles 1:1 ».

La [réconciliation exhaustive des 172 dépôts GitHub et 162 projets Vercel](docs/GITHUB_ONLY_GAMES_AUDIT_2026-11-01.md) a réintégré **15 jeux auparavant omis** dans une première vague : dix titres web ou réintégrations déployées, plus **cinq éditions à télécharger sur GitHub**. Deux mini-jeux des anthologies d’août ont ensuite été ajoutés séparément (DIVA PULSE, Dernière Ligne, Fallout Marseille — MISTRAL, PARALLAXE — Protocole 9 et Massilia Cyberpunk). Les fiches locales affichent **Fichiers et installation** au lieu de « Ouvrir », et aucun média n'est inventé. Les projets vides, les DLC privés et les environnements de test restent recensés hors du rayon Jeux.

La [correspondance des 13 productions prioritaires avec leur SHA et leur statut](docs/PRODUCTION_DEPLOYMENTS_2026-11-01.md) distingue les builds réellement publiés des sources plus récentes. Les captures MOUSTIQUE comprennent **une vue de vol libre jouable et quatre cadrages de QA du moteur WebGL2**, explicitement étiquetés. WORLD HIVE WARS présente les cinq écrans de campagne `map / colony / defense / squad / codex` depuis une nouvelle partie en **simulation privée**, sans adresse GPS ni sauvegarde préfabriquée ; ce sont des interfaces réelles, pas des combats CONTACT. Shadow Codec Ops présente un tableau natif de **31 missions Side Ops**, et non une scène de combat artificielle : le rendu Phaser headless n'était pas représentatif. CainOS a été photographié après sa calibration réelle, puis Encore montre ses neuf modes, ses 14 combattants, ses douze arènes et une arène de combat correctement cadrée. Les previews et les illustrations ne remplacent jamais une démonstration de l'interface réelle.

Pour contrôler les **157 destinations** (sites publics, dépôts à télécharger et accès SSO) sans modifier les alias à l'aveugle :

    npm run links:check

Le contrôle HTTP est également prévu quotidiennement via GitHub Actions et conserve un rapport en artefact. Il ne certifie pas à lui seul que le lien pointe sur le dernier contenu fonctionnel.

---

## Version 1.12 — Six créations sortent des archives

SCP Foundation: Site Director — Deep Protocol, SOMA//MASSILIA, AVP: HUNT // HIVE TCG, ECHObound, DEADWALL et AZIZ — LA LUMIÈRE DORT rejoignent le launcher après leur séparation en dépôts GitHub et productions Vercel dédiés.

Chaque fiche réunit une présentation originale générée par OpenAI, un aperçu distinct et cinq captures du vrai jeu. Lorsque l’API image_gen ne fournit pas d’identifiant de génération, la provenance associe explicitement le thread Codex source au SHA-256 du fichier local au lieu d’inventer un identifiant.

Le launcher compte désormais **140 applications**, **127 jeux**, **140 aperçus**, **140 présentations OpenAI**, **700 captures de galerie** et **1 092 médias uniques** au total.

---

## Version 1.11 — Quatre archives deviennent quatre mondes jouables

ECHO RIFT, OMBRE//GEEK, SON OF A…! — Legacy Forge et VEILBOUND — Les Visages du Monde Brisé rejoignent le launcher après leur séparation en dépôts GitHub et productions Vercel dédiés.

Chaque fiche réunit une présentation originale générée par OpenAI avec sa provenance vérifiable, un aperçu et cinq captures du vrai jeu. Les liens publics ont été contrôlés individuellement, notamment les alias spécifiques d’Echo Rift et de Veilbound.

Le launcher compte désormais **134 applications**, **121 jeux**, **134 aperçus**, **134 présentations OpenAI**, **670 captures de galerie** et **1 050 médias uniques** au total.

---


## Version 1.10 — Quatre créations retrouvent leur vitrine

Jingle Duel, BLACK CASE — Inventory Protocol, VITRINE//VERSE et PIP : Le Trésor des Huit Pattes rejoignent le launcher après leur séparation en projets dédiés.

Chaque fiche réunit une présentation originale générée par OpenAI avec sa provenance vérifiable, un aperçu distinct et cinq captures du vrai jeu. Les publications pointent vers leurs productions Vercel respectives.

Le launcher compte désormais **130 applications**, **117 jeux**, **130 aperçus**, **130 présentations OpenAI**, **650 captures de galerie** et **1 022 médias uniques** au total.

---

## Version 1.9 — Treize jeux disponibles

La vague du 25 août 2026 sépare dans leurs propres dépôts et déploiements sept créations récentes : Backrooms — Liminal Escape, MALAISE PARTY, NEON//CLASH, PLANCK, Nexus of Torment, RIFF//RUSH et SPERM RUSH: Genesis Grand Prix.

Elle ajoute au launcher sept jeux jusque-là absents — les quatre premiers ci-dessus, The House of the Dead 2.5D, GEARSTORM Boss Circuit et ALIENS: Tantalus Frontier — puis publie les six entrées encore marquées en préparation : INTRAVORE, Nexus of Torment, JAWA: The Duskmen, Mecha Overdrive, SPERM RUSH et RIFF//RUSH. L’identifiant historique \`spermatozoid-kart-omega\` est conservé pour ne pas casser les médias et favoris existants, tandis que la fiche affiche le titre canonique SPERM RUSH: Genesis Grand Prix.

Le launcher compte désormais **126 applications**, **113 jeux**, **126 aperçus**, **126 présentations OpenAI** et **630 captures de galerie**.

---


## Version 1.7

La version 1.7 conserve les illustrations OpenAI comme présentations principales et remet à disposition **112 anciens visuels** dans les galeries, sous le libellé **Illustration précédente**. Ces fichiers historiques résident dans `assets/presentations/previous/` et sont référencés par la propriété `previousPresentation` de `assets/app-gallery.json`.

Sept applications n’ont pas d’illustration précédente, car leur visuel OpenAI était déjà leur première présentation : Élyra — Le Grand Pas, INTRAVORE, Nexus of Torment, JAWA: THE DUSKMEN, Mecha Overdrive, Spermatozoid Kart Omega et RIFF//RUSH.

## Version 1.4

La version 1.4 ajoute quatre fonctions de pilotage :

- des filtres de disponibilité **Tous**, **Disponible**, **En préparation** et **Nouveauté** (45 derniers jours), combinables avec la recherche, les catégories, les genres et les tags ;
- un journal visible des versions, alimenté par `assets/catalogue-updates.js` ;
- un tableau de santé qui contrôle les liens publics et les médias du catalogue, avec actualisation manuelle ;
- une synchronisation GitHub/Vercel des jeux en préparation, exécutée automatiquement toutes les six heures ou manuellement, puis proposée exclusivement par pull request.

## Fonctionnalités

- catalogue visuel avec recherche tolérante aux accents, catégories et tags ;
- navigation Jeux à deux niveaux : **Jeux originaux** ou **Fan games**, puis huit genres ;
- franchise ou jeu de base indiqué pour chaque fan-game ;
- états de publication explicites `upcoming` et `published`, avec date d’ajout ISO ;
- favoris, tri par nom ou popularité, sélection aléatoire et mode vitrine ;
- mode édition pour les personnalisations locales ;
- migration des champs officiels de publication sans écraser les autres personnalisations enregistrées ;
- navigation clavier, raccourci `Ctrl+K`, états accessibles et mise en page responsive ;
- installation PWA légère, shell hors ligne et cache progressif des médias consultés.

Les personnalisations restent dans le `localStorage` du navigateur. Elles ne modifient pas automatiquement le catalogue suivi dans Git.

## Organisation des jeux

Chaque jeu est classé sous `Jeux → Jeux originaux` ou `Jeux → Fan games`, puis dans un genre principal : Action & tir, Combat & versus, Stratégie & tactique, Gestion & simulation, Survie & horreur, RPG & progression, Rythme & arcade, Aventure & exploration ou Puzzle & cartes.

Les fan-games conservent leur franchise ou jeu de base dans `baseGame`, afin que ce rattachement soit visible et recherchable. AnotherDay’Z est explicitement un jeu original.

## Lancer localement

Depuis la racine du dépôt :

    py -m http.server 8000 --bind 127.0.0.1

Puis ouvrir `http://127.0.0.1:8000`.

## Vérifier le projet

    npm test

L’audit valide la syntaxe, les identifiants et URL, la taxonomie, les états de publication, les dates d’ajout, le journal SemVer, tous les aperçus et présentations, les 112 illustrations précédentes, les galeries et les fichiers retirés de la vitrine, les icônes, le manifeste, le service worker et le contrat de synchronisation. Il contrôle aussi que chaque ancien visuel est unique, lisible et différent de la présentation OpenAI active, que les vingt-huit applications créées sans illustration antérieure sont explicitement identifiées, que le compte média est cohérent et que le shell PWA reste inférieur à 5 Mo.

Pour simuler la détection sans écrire :

    npm run sync:check

Pour appliquer localement les promotions vérifiées :

    npm run sync:upcoming

## Synchronisation des jeux en préparation

La liste blanche se trouve dans `assets/upcoming-games.json`. Chaque entrée déclare un identifiant de catalogue, les dépôts GitHub autorisés, les projets Vercel autorisés et les URL publiques candidates.

La synchronisation est **fail-closed** : elle ne publie rien si une preuve manque. Une promotion exige simultanément :

- un dépôt GitHub existant, non archivé, appartenant au propriétaire configuré et possédant un commit sur sa branche par défaut ;
- un projet Vercel réellement lié à ce même dépôt et au même identifiant de dépôt ;
- un déploiement de production `READY`, promu et doté d’un alias ;
- une URL HTTPS candidate qui répond correctement ;
- une modification limitée aux champs `link`, `status` et `releaseState` de l’entrée déjà autorisée et au lien `productionLink` correspondant dans la matrice média.

Si les jetons ou identifiants requis sont absents, le script ignore la synchronisation sans modifier le catalogue. Un dépôt ou déploiement absent laisse le jeu en `upcoming`. Le workflow n’écrit jamais directement sur `main` : après audit, il crée ou actualise une pull request dédiée.

### Configuration GitHub Actions requise

- secret `VERCEL_TOKEN` : jeton Vercel autorisé à lire les projets et déploiements ;
- secret facultatif `CATALOG_GITHUB_TOKEN` : jeton GitHub de lecture des dépôts suivis ; à défaut, `GITHUB_TOKEN` est utilisé ;
- variable `VERCEL_TEAM_ID` : identifiant d’équipe Vercel ;
- variable `CATALOG_GITHUB_OWNER` : propriétaire GitHub attendu.

Le fichier `assets/upcoming-games.json` fournit également des valeurs par défaut contrôlées pour le propriétaire et l’équipe. Les secrets ne doivent jamais être ajoutés au dépôt.

## Ajouter une application au catalogue partagé

1. Ajouter son objet dans `starterApps` dans `index.html`, ou dans `assets/recent-games.js`, avec un `id` unique.
2. Renseigner `releaseState` (`upcoming` ou `published`) et `addedAt` au format ISO. Une entrée `published` doit avoir un lien ; une entrée `upcoming` ne doit pas en inventer.
3. Pour un jeu, renseigner `gameKind`, l’un des neuf genres et, pour un fan-game, `baseGame`.
4. Privilégier les visuels du jeu. Documenter la couverture et les scènes dans `assets/native-covers.json` avec leurs légendes, leurs sources et leur SHA-256. En l’absence de visuel, indiquer `mediaPendingReview` et conserver une galerie vide.
5. Conserver les vues de la galerie courante dans `assets/app-gallery.json`. Ranger les éléments retirés dans `retired` et garder le titre dans `titles` de `assets/app-gallery-admin.json`. Lors du remplacement d’un fichier, copier son original sous `assets/archives/<version>/` avant tout écrasement. Mettre à jour la matrice média.
6. Ajouter le symbole `icon-<id>` dans `assets/app-icons.svg` ou un monogramme pour une nouvelle découverte.
7. Ajouter la version correspondante à `assets/catalogue-updates.js`, dans l’ordre décroissant des dates.
8. Incrémenter `CACHE_NAME` dans `sw.js` si le shell change, puis exécuter `npm test` et vérifier le rendu desktop/mobile.

Le mode édition sert uniquement aux personnalisations locales. Une entrée publique doit être ajoutée au dépôt et validée par la pull request.
