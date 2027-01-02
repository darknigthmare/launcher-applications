<!-- Fichier généré par « npm run bible ». Modifier docs/bible.json ou le catalogue. -->
# La bible des jeux

184 jeux, dont 6 en préparation. Version à parcourir : [https://launcher-applications.vercel.app/bible.html](https://launcher-applications.vercel.app/bible.html)

## Concept

Mon Launcher est une étagère. Chaque jeu y tient en une idée que tu comprends en une phrase et que tu peux essayer tout de suite, le plus souvent dans ton navigateur.

Les genres changent d’une fiche à l’autre, mais un goût revient : une règle simple qui se retourne contre toi. Un miroir te protège tant que tu le regardes. Un escargot ne s’arrête jamais. Un train approche pendant que tu cherches un boulon.

## Piliers

- **Une règle forte par jeu.** Le joueur sait dès la première minute ce qui rend ce jeu différent des autres. Les modes et les contenus viennent ensuite.
- **On joue avant de lire.** Un bouton Jouer mène à une partie, pas à une page d’attente. Un jeu sans adresse publique vérifiée reste annoncé « en préparation ».
- **Chaque choix se paie.** Bruit, batterie, chaleur, place dans le sac, souffle : une ressource limitée donne son poids à la décision.
- **L’ambiance fait partie de la règle.** La lumière, le son et la musique servent à jouer. Ils préviennent, mentent ou donnent la cadence.
- **Des hommages nommés.** Un fan game cite l’univers dont il s’inspire. Un jeu original ne prétend pas appartenir à une licence.

## Ajouter un jeu

1. Écris sa fiche dans `assets/recent-games.js` : une accroche, une description au tutoiement, un style de jeu en moins de 100 caractères. Nomme l’univers d’origine pour un fan game.
2. Ouvre l’adresse publique dans un navigateur avant de renseigner `link`. Sans adresse vérifiée, garde `releaseState: "upcoming"` et un lien vide.
3. Ajoute sa boucle en trois temps dans `docs/bible.json` : ce que le joueur prépare, ce qu’il fait, ce qui change ensuite. Range-le dans une famille seulement s’il en partage l’idée.
4. Prends la couverture et les scènes dans le jeu lui-même et déclare-les dans `assets/native-covers.json`.
5. Lance `npm run bible`, puis `npm test` et `npm run test:browser`.

## Familles

Une famille réunit des jeux qui partagent une idée. Leurs histoires restent indépendantes.

### Marseille, demain

La ville et ses environs servent de terrain à trois avenirs : sous surveillance, sous le Mistral ou sous les pas des morts.

MASSILIA CYBERPUNK — MARSEILLE AUGMENTÉE · SOMA//MASSILIA — La Chair sous Licence · FALLOUT MARSEILLE — MISTRAL · Survival From The Dead — Massilia · Dead World — Le Bruit des vivants

### Ruches et chasseurs

Le même détecteur, trois points de vue : celui qui fuit, celui qui traque et la ruche elle-même.

MU/TH/UR 6000 · Hive Ascension · HIVE ASCENSION — Campagne de la Ruche · WORLD HIVE WARS · ALIENS: TANTALUS FRONTIER · Aliens: Survivor · XENO//TRACE — Hive Signal · Xeno Tracker — Poste central · Xeno Trials — Terminal MIRE · AVP: HUNT // HIVE TCG · AVP BLOOD ARENA — RELANCE TECHNIQUE · Yautja : La Longue Chasse · Yautja: Apex Hunt · PREDATOR: HIVE WARRIORS · The PIT

### Après la contagion

Tenir un refuge, un convoi ou une route. La nuit revient toujours, et les réserves baissent.

Dead Ground: Satellite Survival · DEADWALL — La Dernière Enceinte · AnotherDay'Z · DERNIÈRE LIGNE — ZÉRO REPLI · DEADLINE — OUTBREAK · RECLAIMED — AFTER DARK · CARRION WALK — La Faim des Rues · RailsGirlsVSZombie — DEAD SIEGE · Survival From The Dead — Massilia · Dead World — Le Bruit des vivants · The House of the Dead 2.5D · Dossier Curien — Le dossier du manoir · Red Queen Hive OS · RESIDENT EVIL — B.O.W. PROTOCOL · Sector Zero — Laser Survival Protocol

### La musique commande

Le morceau dessine le niveau, règle les tirs ou retient la créature. Perdre le rythme a toujours un prix.

Ragtime Rumble — Édition originale · RAGTIME RUMBLE — COMPLETE TOUR · Miyabi Rhythm · HELLSYNC: CHOIRBREACH · ECHO//DRIVE · PULSE//RAIL · HARMONIC TERRAFORM · RIFF//RUSH — Les Routes du Fracas · Chrono Recoil · ECHO//WEAVE 2.0 · CHORD OF DREAD · NOCTURNE: Dead Frequency · NOCTURNE SIGNAL · FEATHER BEAT — Parade nuptiale · DIVA PULSE — Studio de rythme · Jingle Duel · ECHO RIFT

### Le réel se décale

Quelque chose cloche dans l’image. Il faut le voir à temps, puis décider quoi en faire.

DERRIÈRE LE TAIN · L’ENVERS — Service de nuit · DEAD FEED — Le flux vous regarde · HOLLOWBROOK — LE DERNIER ÉPISODE · ARCADE NULL — High Score Protocol · PARALLAXE — PROTOCOLE 9 · VOIE 13 — Péage de nuit · Le Rocher qui te connaît · The Interview · KIDZ-TV: AFTER HOURS — v2.1.0 · UMBRA — Les Heures Noires · SPIRALIS — Prototype Codex · Backrooms — Liminal Escape · Echo Forest

### Bouge, fige-toi

La présence réagit à un geste, à un bruit ou à un regard. Le bon réflexe d’hier peut devenir une faute.

SOLEIL MORT · DON’T LOOK WHEN THEY SAY « SOLEIL » · THE EYES · S.N.A.I.L. - La Dette Immortelle · LE REGISTRE CREUX — Les Épreuves du Solde · Sector Zero — Laser Survival Protocol · SNAKE // NO SIGNAL · TETRACRYPT: THE WELL

### Équipages d’acier

Une machine lourde, des postes à tenir et une route à ouvrir. La chaleur et le carburant comptent autant que le tir.

IRON CREW — Simulateur de blindés · Iron Tempest · STEEL STRIDE: Walker Front · ORDRE DE CENDRE — ImperiumMarch · DUSTLINE: LAST CONVOY · Strike Command: Desert Thunder 2.5D — Version 3.0 · AnotherDay'Z · RailsGirlsVSZombie — DEAD SIEGE · MECHA OVERDRIVE — Circuit Zero · GEARSTORM Boss Circuit

### Petites créatures, grands mondes

Vu d’en bas, un salon devient un continent et un organisme, un champ de bataille.

PIP : Le Trésor des Huit Pattes · MOUSTIQUE: THE VIDEO GAME · Space Baby in Disguise · Ému Simulator — La Longue Marche · Terra Testudo — Les Mondes-Dos · CatRPG — Les Neuf Royaumes · Cellules au travail — Alerte Immunitaire · Cells at Work! — Arènes immunitaires · SPERM RUSH: Genesis Grand Prix · Échelle Cosmique — Évolution Totale · Le Vide doit manger · OCTO//ARSENAL · La Rivière des Absents · Petits Poissons: RED TIDE

### Ouvrir, ranger, collectionner

Le plaisir de tenir l’objet, de lui trouver une place et d’y revenir.

VITRINE//VERSE · CROQ’COLLECT — Le trésor au fond du paquet · GameVault Room 3D · RETRO//ROOM — Prototype Codex 0.1 · VRmania — Tokyo Arcade · Fossil Frontier · GenomeScan: BioArena · OMBRE//GEEK · BLACK CASE — Inventory Protocol · Bounce Arena — Édition fan originale · YU-GI-OH! — HOLOGRAM DUEL 2.5D · Yu-Gi-Oh! 2.5D — Parcours solo

### Derrière le comptoir

Une commande arrive, le temps passe. Sers, répare ou confine avant la suivante.

La Petite Fiole · Chroma Forge · Moonlit Maid Café Simulator · Maid Café Simulator Deluxe · Hearts & Horns — Le Maid-Bar de Minuit · Hellbound Hotel Manager · SCP Foundation: Site Director — Deep Protocol · Aperture Enrichment OS · Combine Administrator Simulator · JAWA: THE DUSKMEN · LAZARUS // ASSEMBLY · ABYSSARIUM — Invocation

### À travers les époques

Le passé n’est pas un décor : on y cherche une preuve, une pièce détachée ou une erreur à corriger.

TempoBountyHunter · TIME WARP — Echoes of Evolution · Chrono Recoil · Yomi no Kage - L'Ombre du Shogun · Shadow Codec Ops · SON OF A…! — Legacy Forge · AZIZ — LA LUMIÈRE DORT · BrokenPast — Subject 666

### Âmes et dettes

Des morts réclament leur dû. Négocier, libérer ou condamner change la fin.

VESPER//RITE — Les Dettes de la Maison-Creuse · L’Envers du Salut · NEON DESCENT: 03:33 · BrokenPast — Subject 666 · SOMA//MASSILIA — La Chair sous Licence · BLACK GOSPEL: THE NINTH CADAVER · SUTURE NOIRE — Les Héritiers du Gouffre · NEXUS OF TORMENT — Liturgie nerveuse · La Rivière des Absents

### L’arène

Deux adversaires, une distance à lire, puis le bon moment pour répondre.

MEME BATTLE — Internet Legends · DIGITAL CIRCUS — ENCORE · SILENT HILL — HALO OF FLESH · Hellbound — Infernal Versus · CQC Versus Legacy · Matrix — Protocole de combat · Half-Life Resonance — Boss Battle · Stargate Chevron · Xeno Trials — Terminal MIRE · Dossier Curien — Le dossier du manoir · Échos de la Grève · The PIT · Armax Relay Clash — Les Dettes de Nacre · Gears of War Combats · Halo Combats · NEON//CLASH: ARENA PROTOCOL

## Jeux par genre

### Action & tir (32)

| Jeu | Style | Univers | Boucle |
| --- | --- | --- | --- |
| [KAIJU // RUPTURE](https://launcher-applications.vercel.app/?fiche=kaiju-rupture) | Destruction urbaine en 3D | Original | Entre dans un quartier → Renverse les bâtiments → Tiens tête à l’armée et aux titans rivaux |
| [Jurassic Arsenal](https://launcher-applications.vercel.app/?fiche=jurassic-arsenal) | Roguelite de tir en arène 3D | Original | Choisis un prédateur libre → Survis à la vague → Adapte mutations et arsenal jusqu’à l’Apex |
| [TRIARCHE : Ciel Rouge](https://launcher-applications.vercel.app/?fiche=triarche-ciel-rouge) | Action et survie asymétriques | Original | Choisis l’envahisseur ou la résistance → Mène l’opération dans la ville → Renforce ton camp pour la suivante |
| [Yautja : La Longue Chasse](https://launcher-applications.vercel.app/?fiche=yautja-la-longue-chasse) | Action et chasse en 2D | Predator | Choisis un contrat à bord → Traque ta proie sur la planète → Retrouve les traces du clan pour sa Chronique |
| [Yomi no Kage - L'Ombre du Shogun](https://launcher-applications.vercel.app/?fiche=yomi-no-kage) | Action-horreur en 2D et FPS rétro | Original | Franchis le niveau au katana → Passe en vue subjective dans les lieux contaminés → Suis la faille vers une autre époque |
| [Iron Tempest](https://launcher-applications.vercel.app/?fiche=iron-tempest) | Combat de méchas et chasse aux titans | Original | Déploie tes trois équipiers → Brise les plaques du Titan en surveillant la chaleur → Rejoins l’extraction |
| [Cellules au travail — Alerte Immunitaire](https://launcher-applications.vercel.app/?fiche=cells-at-work-immune-alert) | Action coopérative | Cells at Work! | Livre l’oxygène → Élimine les pathogènes → Colmate la blessure avec tes alliés |
| [OCTO//ARSENAL](https://launcher-applications.vercel.app/?fiche=octo-arsenal) | Roguelite de tir en arène | Original | Affronte la vague avec huit armes → Choisis une mutation → Ouvre la route du boss abyssal |
| [PREDATOR: HIVE WARRIORS](https://launcher-applications.vercel.app/?fiche=yautja-hive-warriors) | Musou coopératif en 3D | Alien vs. Predator | Équipe ton chasseur à la forge → Fends la horde, seul ou à deux → Ouvre le territoire suivant |
| [Yautja: Apex Hunt](https://launcher-applications.vercel.app/?fiche=yautja-apex-hunt) | Chasse et traque en 3D | Predator | Remplis un paquetage trop petit → Traque proies et rivaux → Regagne le vaisseau pour exposer le trophée |
| [DUSTLINE: LAST CONVOY](https://launcher-applications.vercel.app/?fiche=dustline-last-convoy) | Action et conduite de convoi | Original | Choisis ton véhicule → Maintiens le convoi en mouvement → Repousse l’abordage jusqu’à Haven |
| [FRACTAL CHAOS — Recursive Rift](https://launcher-applications.vercel.app/?fiche=fractal-chaos-recursive-rift) | Roguelite d’action à armes fractales | Original | Matérialise une courbe → Place les ennemis dans son tracé → Combine une autre fractale |
| [Chrono Recoil](https://launcher-applications.vercel.app/?fiche=chrono-recoil) | Tir rythmique à rebours | Original | Lis la trajectoire à rebours → Récupère les projectiles → Rembobine pour corriger l’erreur |
| [Eclipse Frontline: Afterfall](https://launcher-applications.vercel.app/?fiche=eclipse-frontline-afterfall) | Survivor-like en vue du dessus | Original | Trouve une trajectoire → Laisse tirer tes armes → Déclenche ta compétence et prépare l’incursion |
| [STEEL STRIDE: Walker Front](https://launcher-applications.vercel.app/?fiche=steel-stride-walker-front) | Tir tactique à deux sticks | Original | Équipe le marcheur au garage → Pilote et vise séparément → Remplis l’objectif et adapte le châssis |
| [Tiffany : Les Portes du Pixelverse — Édition Omniverse](https://launcher-applications.vercel.app/?fiche=tiffany-pixelverse-omniverse) | Plateforme et action en 2D | 40 franchises du jeu vidéo | Franchis un portail → Récupère armes et reliques → Bats le boss qui garde la sortie |
| [RIFT//TITAN: PROTOCOL](https://launcher-applications.vercel.app/?fiche=rift-titan-protocol) | Rail shooter en 3D | Original | Suis le rail → Intercepte les projectiles → Grimpe sur Asterion |
| [NEON DESCENT: 03:33](https://launcher-applications.vercel.app/?fiche=neon-descent) | FPS de survie en arène | Original | Brise la vague → Absous ou condamne le vaincu → Descends vers le Directeur |
| [MOUSTIQUE: THE VIDEO GAME](https://launcher-applications.vercel.app/?fiche=moustique-the-video-game) | Vol et infiltration en 3D | Original | Repère une ouverture → Approche sans être vu → Pique et échappe-toi |
| [MANGA//BREAK — Le Dernier Brouillon](https://launcher-applications.vercel.app/?fiche=manga-break-le-dernier-brouillon) | Action en 2D dans les cases d’un manga | Original | Combats dans les cases → Dépense l’encre en techniques → Choisis la suite du récit |
| [Strike Command: Desert Thunder 2.5D — Version 3.0](https://launcher-applications.vercel.app/?fiche=strike-command-desert-thunder) | Action tactique en hélicoptère | Original | Prépare l’opération sur la carte → Frappe, secours et récupère au treuil → Ravitaille avant la panne |
| [INTRAVAULT // Titan Harvest](https://launcher-applications.vercel.app/?fiche=intravore) | FPS de chasse biomécanique en solo | Original | Escalade la carapace → Ouvre un passage vers l’organe → Choisis le sort du titan |
| [The House of the Dead 2.5D](https://launcher-applications.vercel.app/?fiche=the-house-of-the-dead-25d) | Rail shooter horrifique en 2,5D | The House of the Dead | Vise ce qui surgit → Épargne et protège les survivants → Gagne le passage suivant |
| [GEARSTORM Boss Circuit](https://launcher-applications.vercel.app/?fiche=gearstorm-boss-circuit) | Boss rush de méchas en 2D | Original | Lis la phase de la machine → Adapte ta forme → Romps sa défense |
| [RIFTCASTERS 3D — CONVERGENCE](https://launcher-applications.vercel.app/?fiche=riftcasters-3d) | Roguelite de combat magique en arène 3D | Original | Choisis un arcaniste → Ferme une faille et améliore ta voie → Extrais-toi ou affronte le Tyran |
| [DEADLINE — OUTBREAK](https://launcher-applications.vercel.app/?fiche=deadline-outbreak) | Tir de survie à trois voies | Original | Compare les calculs des portiques → Change de voie → Garde assez de recrues pour le Gardien |
| [DERNIÈRE LIGNE — ZÉRO REPLI](https://launcher-applications.vercel.app/?fiche=derniere-ligne-zero-repli) | Tir de défense et gestion du ravitaillement | Original | Répartis le budget de jour → Tiens la route de nuit → Compte ce qu’il reste à l’aube |
| [ORDRE DE CENDRE — ImperiumMarch](https://launcher-applications.vercel.app/?fiche=imperium-march) | Action tactique aux commandes d’un marcheur | Original | Reçois l’ordre → Cale tes appuis et ta ligne de tir → Porte ses conséquences à la mission suivante |
| [Angel of the Dead](https://launcher-applications.vercel.app/?fiche=angel-of-the-dead) | Enquête et infiltration en vue subjective | Original | Découvre un nom et un visage → Agis par le Nécrologe → Échappe aux recherches |
| [Half-Life Resonance — Boss Battle](https://launcher-applications.vercel.app/?fiche=resonance-boss-battle) | Action en arène et boss rush | Half-Life | Choisis pilote et équipement → Comprends l’objectif du boss → Exploite-le avant la prochaine rencontre |
| [TempoBountyHunter](https://launcher-applications.vercel.app/?fiche=tempo-bounty-hunter) | FPS de chasse aux primes entre deux époques | Original | Suis la balise → Change d’époque pour retrouver la trace → Capture la cible vivante |
| [RailsGirlsVSZombie — DEAD SIEGE](https://launcher-applications.vercel.app/?fiche=rails-girls-vs-zombie) | Tir sur rails et défense de base | Original | Fais glisser la tourelle → Répare le réseau à la nuit → Déclenche Judgment et fais face au réveil |

### Combat & versus (17)

| Jeu | Style | Univers | Boucle |
| --- | --- | --- | --- |
| [MEME BATTLE — Internet Legends](https://launcher-applications.vercel.app/?fiche=meme-battle-internet-legends) | Combat arcade en 2D | Mèmes historiques d’Internet | Choisis ta légende → Charge la viralité par tes combos → Déclenche le super |
| [NEON//CLASH: ARENA PROTOCOL](https://launcher-applications.vercel.app/?fiche=neon-clash-arena-protocol) | Combat d’arcade en arène | Original | Attaque pour marquer → Garde pour réduire la pression → Bats ton score au chronomètre |
| [RESIDENT EVIL — B.O.W. PROTOCOL](https://launcher-applications.vercel.app/?fiche=resident-evil-bow-protocol) | Duels de créatures B.O.W. | Resident Evil | Choisis deux créatures → Étudie leurs techniques → Lance la confrontation |
| [DIGITAL CIRCUS — ENCORE](https://launcher-applications.vercel.app/?fiche=digital-circus-encore) | Combat en duel en 2D | The Amazing Digital Circus | Choisis artiste, tenue et décor → Répète au laboratoire → Monte sur scène en duel ou en tournoi |
| [SILENT HILL — HALO OF FLESH](https://launcher-applications.vercel.app/?fiche=silent-hill-halo-of-flesh) | Combat horrifique en 2D | Silent Hill | Choisis ton personnage → Travaille ses mouvements → Affronte la figure de l’Autre Monde |
| [Gears of War Combats](https://launcher-applications.vercel.app/?fiche=gear-of-wars-combats) | Combat en 2D et affrontements de boss | Gears of War | Garde, esquive et tire → Cale la recharge active → Passe au boss suivant |
| [Halo Combats](https://launcher-applications.vercel.app/?fiche=halo-combats) | Combat en 2D et assaut de boss | Halo | Trouve ta portée → Gagne le duel contre l’Élite → Monte sur le Scarab et brise son noyau |
| [Hellbound — Infernal Versus](https://launcher-applications.vercel.app/?fiche=infernal-versus) | Combat en duel en 2D | Hazbin Hotel / Helluva Boss | Choisis ton combattant → Trouve ses techniques → Gagne le duel dans la Pentagram Arena |
| [CQC Versus Legacy](https://launcher-applications.vercel.app/?fiche=cqc-versus-legacy) | Combat rapproché en duel 2D | Metal Gear | Choisis l’agent et sa période → Lis la spécialité de l’adversaire → Poursuis les chroniques |
| [Matrix — Protocole de combat](https://launcher-applications.vercel.app/?fiche=matrix-protocole-de-combat) | Combat en 2D et duels en relais | Matrix | Charge une simulation → Combats et passe le relais → Sauve un itinéraire de la purge |
| [Cells at Work! — Arènes immunitaires](https://launcher-applications.vercel.app/?fiche=arenes-immunitaires) | Combat en 2D et tournoi local | Cells at Work! | Choisis ta cellule → Confirme tes coups et gère l’ATP → Avance dans l’histoire ou le tournoi |
| [Stargate Chevron](https://launcher-applications.vercel.app/?fiche=stargate-chevron) | Combat en 2D et tournoi | Stargate | Choisis le style de Carter ou de Teal’c → Travaille sur le mannequin → Rejoins la finale à huit |
| [Xeno Trials — Terminal MIRE](https://launcher-applications.vercel.app/?fiche=xeno-trials) | Combat en 2D, hordes et opérations | Alien | Choisis ton spécimen → Combats haut, bas et garde de l’endurance → Ouvre les simulations Arbiter |
| [Dossier Curien — Le dossier du manoir](https://launcher-applications.vercel.app/?fiche=dossier-curien) | Combat en duel 2D | The House of the Dead | Choisis agent ou créature → Compte tes cartouches et ta distance → Termine l’histoire en trois combats |
| [Échos de la Grève](https://launcher-applications.vercel.app/?fiche=echos-de-la-greve) | Combat en duel 2D et boss rush | Death Stranding | Choisis un porteur et ses outils → Impose ta distance → Traverse Les Nœuds rompus |
| [The PIT](https://launcher-applications.vercel.app/?fiche=the-pit) | Combat de profil en duel et parcours arcade | Predator | Choisis ton chasseur → Joue de l’allonge et de la projection → Remporte les huit rencontres |
| [Armax Relay Clash — Les Dettes de Nacre](https://launcher-applications.vercel.app/?fiche=armax-relay-clash) | Duel en 2D contre l’IA | Mass Effect | Cède du terrain → Observe la garde → Riposte au bon pas |

### Stratégie & tactique (9)

| Jeu | Style | Univers | Boucle |
| --- | --- | --- | --- |
| [Shadow Codec Ops](https://launcher-applications.vercel.app/?fiche=shadow-codec-ops) | Infiltration tactique en 2D | Metal Gear Solid | Observe les patrouilles → Passe par leurs angles morts → Accomplis la mission avec l’aide du Codec |
| [SG2D: Legacy Command](https://launcher-applications.vercel.app/?fiche=sg2d-expedition) | Expédition tactique en 2,5D | Original | Prépare l’équipe et compose l’adresse → Défends la balise sur place → Trouve le retour et soigne la fatigue |
| [Vortex Command](https://launcher-applications.vercel.app/?fiche=vortex-command) | Stratégie en temps réel et défense urbaine | Original | Répartis les unités entre convois et dépôts → Évacue les districts → Adapte tes plans au kaiju qui apprend |
| [XION // Operator Node](https://launcher-applications.vercel.app/?fiche=xion-operator-node) | Infiltration et gestion d’équipage | Matrix | Repère les lignes de sortie → Traverse le Voile sans croiser les Arbitres → Atteins le téléphone et protège l’équipage |
| [Infernal City: Valkyrie Sweeper](https://launcher-applications.vercel.app/?fiche=valkyrie-sweeper-dark-siege) | Défense de citadelle et combats automatiques | Original | Poste Valkyries et pièges → Laisse la vague approcher → Déclenche l’Overdrive au bon moment |
| [WORLD HIVE WARS](https://launcher-applications.vercel.app/?fiche=world-hive-wars) | Stratégie de campagne et tactique d’escouade | Alien | Vérifie les signaux → Prépare ressources et spécialistes → Ouvre l’opération CONTACT |
| [ASTRAL DOMINION](https://launcher-applications.vercel.app/?fiche=astral-dominion) | Stratégie spatiale et conquête planétaire | Original | Développe systèmes et recherche → Arme et approvisionne la flotte → Conquiers ou négocie, province par province |
| [PLANCK: ANTIMATTER DOMINION](https://launcher-applications.vercel.app/?fiche=planck-antimatter-dominion) | Stratégie de conquête spatiale | Original | Extrais l’antimatière → Renforce tes secteurs → Réponds au tour de l’intelligence rivale |
| [AVP BLOOD ARENA — RELANCE TECHNIQUE](https://launcher-applications.vercel.app/?fiche=avp-blood-arena) | Sport tactique au tour par tour | Alien vs. Predator | Récupère le Nexus → Dépense les points d’action → Protège le porteur jusqu’au but |

### Gestion & simulation (23)

| Jeu | Style | Univers | Boucle |
| --- | --- | --- | --- |
| [La Petite Fiole](https://launcher-applications.vercel.app/?fiche=la-petite-fiole) | Gestion d’un atelier d’apothicaire | Original | Choisis une commande au registre → Broie, sèche et brasse → Teste la potion, puis livre-la |
| [MU/TH/UR 6000](https://launcher-applications.vercel.app/?fiche=xenomorph-tamagotchi) | Gestion de colonie et recherche | Alien | Choisis ton affectation → Répartis les moyens de la colonie → Surveille le spécimen et poursuis la recherche |
| [Aperture Enrichment OS](https://launcher-applications.vercel.app/?fiche=apertire-enrichment-os) | Simulation de laboratoire | Portal | Modifie la géométrie d’une chambre → Lance la simulation → Lis les diagnostics avant le prochain essai |
| [Red Queen Hive OS](https://launcher-applications.vercel.app/?fiche=umbrella-hive-manager) | Gestion et confinement souterrain | Resident Evil | Choisis la ville qui cache la Ruche → Répartis le budget entre laboratoires et confinement → Contiens la fuite avant la surface |
| [Hellbound Hotel Manager](https://launcher-applications.vercel.app/?fiche=hellbound-hotel-manager) | Gestion hôtelière | Hazbin Hotel | Accueille les clients et leurs contrats → Organise les séjours → Garde l’hôtel ouvert malgré les dangers |
| [Combine Administrator Simulator](https://launcher-applications.vercel.app/?fiche=combine-administrator-simulator) | Gestion de cité et décisions | Half-Life | Reçois les quotas du matin → Dépense tes ordres limités → Fais face à Xen et au réseau Lambda |
| [Fossil Frontier](https://launcher-applications.vercel.app/?fiche=fossil-frontier) | Fouilles et gestion de musée | Original | Finance une expédition → Dégage les os et rapporte-les au laboratoire → Restaure, publie et expose |
| [SCP Foundation: Site Director — Deep Protocol](https://launcher-applications.vercel.app/?fiche=scp-foundation-site-director) | Construction et gestion de site | SCP Foundation | Creuse et recrute sous terre → Répartis les ressources entre secteurs → Contiens la crise sans alerter les voisins |
| [DEADWALL — La Dernière Enceinte](https://launcher-applications.vercel.app/?fiche=deadwall-last-enclosure) | Survie, construction et défense de colonie | Original | Fouille les routes et les bâtiments → Installe et répare l’enceinte → Tiens face à la horde |
| [VITRINE//VERSE](https://launcher-applications.vercel.app/?fiche=vitrineverse) | Collection et décoration en 2D | Original | Choisis objets et étagères → Organise la collection → Accueille les visiteurs et gagne du prestige |
| [LAZARUS // ASSEMBLY](https://launcher-applications.vercel.app/?fiche=lazarus-assembly) | Simulation de création et de soin d’un revenant | Original | Assemble les modules → Réanime et soigne → Éduque le revenant sous le regard de la ville |
| [Ému Simulator — La Longue Marche](https://launcher-applications.vercel.app/?fiche=emu-simulator-la-longue-marche) | Survie animalière en vue du dessus | Original | Cherche l’eau → Construis le nid et protège les œufs → Guide les petits au sanctuaire |
| [Hearts & Horns — Le Maid-Bar de Minuit](https://launcher-applications.vercel.app/?fiche=hearts-and-horns-maid-bar) | Gestion de bar et visual novel romantique | Original | Assure le service → Réussis les mini-jeux → Fais connaissance avec les héroïnes |
| [Le Vide doit manger](https://launcher-applications.vercel.app/?fiche=le-vide-doit-manger) | Jeu incrémental de collection | Original | Trouve un objet → Donne-le au Vide → Retrouve-le dans son catalogue translucide |
| [VOIE 13 — Péage de nuit](https://launcher-applications.vercel.app/?fiche=voie-13-peage-de-nuit) | Simulation d’inspection horrifique | Original | Contrôle le véhicule → Cherche le détail qui cloche → Ouvre, refuse ou verrouille |
| [RETRO//ROOM — Prototype Codex 0.1](https://launcher-applications.vercel.app/?fiche=retro-room-prototype) | Exploration d’une collection rétro en 3D | Original | Choisis un boîtier → Insère le jeu dans la bonne console → Allume et joue devant le téléviseur |
| [Moonlit Maid Café Simulator](https://launcher-applications.vercel.app/?fiche=moonlit-maid-cafe-simulator) | Gestion et service de café | Original | Lis la commande → Prépare et sers à temps → Réinvestis la recette |
| [GameVault Room 3D](https://launcher-applications.vercel.app/?fiche=gamevault-room-3d) | Simulation de salle de collection | Original | Choisis un jeu en rayon → Examine boîtier, fascicule et support → Organise la salle et monte en rang |
| [Terra Testudo — Les Mondes-Dos](https://launcher-applications.vercel.app/?fiche=terra-testudo-les-mondes-dos) | Construction et défense de ville mobile | Original | Bâtis sur la carapace → Nourris la tortue → Repousse les raids et explore l’archipel |
| [JAWA: THE DUSKMEN](https://launcher-applications.vercel.app/?fiche=jawa-the-duskmen) | Gestion de clan et commerce de récupération | Star Wars (Jawas) | Récupère ferraille et droïdes → Répare à bord du char → Négocie pour nourrir le clan |
| [Maid Café Simulator Deluxe](https://launcher-applications.vercel.app/?fiche=maid-cafe-simulator-deluxe) | Mini-jeu de service contre la montre | Original | Prends la commande → Sers avant le chronomètre → Évite l’incident suivant |
| [ABYSSARIUM — Invocation](https://launcher-applications.vercel.app/?fiche=abyssarium-invocation) | Simulation occulte à la première personne | Original | Pèse les ingrédients et trace le cercle → Stabilise la manifestation → Observe ses mutations en cellule |
| [IRON CREW — Simulateur de blindés](https://launcher-applications.vercel.app/?fiche=iron-crew) | Simulation d’équipage de blindé | Original | Lis la carte et observe → Transmets l’ordre à l’interphone → Coordonne les postes jusqu’à l’objectif |

### Survie & horreur (34)

| Jeu | Style | Univers | Boucle |
| --- | --- | --- | --- |
| [Hive Ascension](https://launcher-applications.vercel.app/?fiche=hive-ascension) | Survie évolutive et stratégie en temps réel | Alien | Sors de l’œuf et grandis → Transmets tes mutations au cycle suivant → Deviens Reine et dirige la ruche |
| [S.N.A.I.L. - La Dette Immortelle](https://launcher-applications.vercel.app/?fiche=snail-dette-immortelle) | Survival horror de poursuite | Original | Garde l’escargot à distance → Traverse l’épreuve → Repousse encore l’instant du contact |
| [AnotherDay'Z](https://launcher-applications.vercel.app/?fiche=another-day-z) | Survie et gestion de convoi ferroviaire | Original | Affecte les survivants aux postes → Roule jusqu’à l’escale et fouille → Répare et aménage les wagons |
| [HIVE ASCENSION — Campagne de la Ruche](https://launcher-applications.vercel.app/?fiche=hive-ascension-cycle) | Infiltration et stratégie de ruche | Alien | Infiltre la station avec tes visions → Grandis de l’Ovomorphe à la Reine → Étends la ruche par les phéromones |
| [Dead Ground: Satellite Survival](https://launcher-applications.vercel.app/?fiche=dead-ground) | Gestion de refuge et survie géolocalisée | Original | Installe le refuge sur la carte → Envoie une équipe secourir ou récupérer → Protège la communauté jusqu’à l’évacuation |
| [AZIZ — LA LUMIÈRE DORT](https://launcher-applications.vercel.app/?fiche=aziz-la-lumiere-dort) | Survival horror archéologique en 2,5D | Original | Maintiens le projecteur en vie → Explore les vestiges → Rassemble les archives sans réveiller les ombres |
| [LE REGISTRE CREUX — Les Épreuves du Solde](https://launcher-applications.vercel.app/?fiche=le-registre-creux-les-epreuves-du-solde) | Épreuves de survie horrifique en 3D | Original | Entre dans l’épreuve → Mesure ton bruit et surveille tes reflets → Survis aux concurrents et à la créature |
| [DERRIÈRE LE TAIN](https://launcher-applications.vercel.app/?fiche=derriere-le-tain) | Horreur à la première personne | Original | Lève le miroir → Garde la créature dans son reflet → Avance sans la perdre de vue |
| [L’ENVERS — Service de nuit](https://launcher-applications.vercel.app/?fiche=l-envers-service-de-nuit) | Enquête paranormale en vue subjective | Original | Compare les états du lieu → Choisis les preuves à sauver → Referme la porte et protège les habitants |
| [CARRION WALK — La Faim des Rues](https://launcher-applications.vercel.app/?fiche=carrion-walk-la-faim-des-rues) | Survie dans la peau d’un zombie | Original | Attends le bon moment → Approche et contamine → Rassemble la horde |
| [Le Rocher qui te connaît](https://launcher-applications.vercel.app/?fiche=le-rocher-qui-te-connait) | Enquête horrifique en pseudo-3D | Original | Relève les empreintes → Aligne ta posture avec la pierre → Fige le Correspondant à la lampe |
| [DEAD FEED — Le flux vous regarde](https://launcher-applications.vercel.app/?fiche=dead-feed) | Horreur et surveillance de directs | Original | Surveille les chaînes → Repère l’écart dans l’image → Réagis avant que le flux change encore |
| [SPIRALIS — Prototype Codex](https://launcher-applications.vercel.app/?fiche=spiralis-prototype) | Exploration et enquête horrifiques | Original | Photographie l’anomalie → Cours quand le motif approche → Brise les sceaux |
| [SOLEIL MORT](https://launcher-applications.vercel.app/?fiche=soleil-mort) | Survival horror en 3D | Original | Écoute la comptine → Bouge ou fige-toi → Oublie tes réflexes quand la règle s’inverse |
| [SNAKE // NO SIGNAL](https://launcher-applications.vercel.app/?fiche=snake-no-signal) | Snake horrifique en 3D | Original | Avale un fragment du numéro → Évite ta propre trace → Rejoins l’antenne |
| [KIDZ-TV: AFTER HOURS — v2.1.0](https://launcher-applications.vercel.app/?fiche=kidz-tv-after-hours) | Survival horror en vue subjective | Original | Respecte la consigne de la caméra → Passe par le téléviseur → Rassemble les archives dans l’épisode changé |
| [BLACK GOSPEL: THE NINTH CADAVER](https://launcher-applications.vercel.app/?fiche=black-gospel-the-ninth-cadaver) | Rail shooter horrifique | Original | Brise les protections → Révèle le nœud d’âme → Excise-le pour éviter la Seconde Mort |
| [BLACK SIGNAL: BASTION ZERO](https://launcher-applications.vercel.app/?fiche=black-signal-bastion-zero) | FPS roguelite de survie en arène | Original | Défends le relais → Combine armes et mutations → Décide jusqu’où pousser |
| [HOLLOWBROOK — LE DERNIER ÉPISODE](https://launcher-applications.vercel.app/?fiche=good-morning-hollowbrook) | Horreur psychologique en vue subjective | Original | Tiens ton rôle → Relève les anomalies → Passe en coulisses avec tes preuves |
| [UMBRA — Les Heures Noires](https://launcher-applications.vercel.app/?fiche=umbra-les-heures-noires) | Exploration horrifique et extraction | Original | Observe à la caméra spectrale → Découvre la règle du lieu → Emporte les preuves avec assez de lumière |
| [NEXUS OF TORMENT — Liturgie nerveuse](https://launcher-applications.vercel.app/?fiche=nexus-of-torment) | FPS de survie contre des hordes | Original | Choisis ta doctrine → Tiens la horde avec tes reliques → Maîtrise la Souillure jusqu’au boss |
| [Backrooms — Liminal Escape](https://launcher-applications.vercel.app/?fiche=backrooms-liminal-escape) | Exploration et survie horrifiques | The Backrooms | Explore le niveau → Ménage lumière et inventaire → Évite l’entité et trouve la sortie |
| [MALAISE PARTY — Le Studio des Absents](https://launcher-applications.vercel.app/?fiche=malaise-party) | Party game horrifique en multijoueur local | Original | Avance sur le plateau → Passe l’épreuve avec les autres → Rassemble les Clés avant la finale |
| [RECLAIMED — AFTER DARK](https://launcher-applications.vercel.app/?fiche=reclaimed-after-dark) | Survival horror d’extraction | Original | Entre dans un secteur → Rétablis le relais sans te faire entendre → Rapporte au refuge ce que tu peux porter |
| [PARALLAXE — PROTOCOLE 9](https://launcher-applications.vercel.app/?fiche=parallaxe-protocole-9) | Enquête horrifique coopérative | Original | Mémorise le lieu → Compare ce que chacun perçoit → Rends un diagnostic commun |
| [DON’T LOOK WHEN THEY SAY « SOLEIL »](https://launcher-applications.vercel.app/?fiche=dont-look-when-they-say-soleil) | Mini-jeu de réflexes horrifique | Original | Avance pour marquer → Fige-toi au signal → Repars dès que possible |
| [THE EYES](https://launcher-applications.vercel.app/?fiche=the-eyes) | Horreur asymétrique et infiltration en 3D | Original | Reste hors de la ligne de vue → Brise trois sceaux → Sors avec ceux qui restent |
| [Aliens: Survivor](https://launcher-applications.vercel.app/?fiche=aliens-survivor) | Survivor-like d’extraction en vue du dessus | Alien | Quitte la plateforme → Repère les Xénomorphes au détecteur → Remplis le contrat et extrais-toi |
| [The Interview](https://launcher-applications.vercel.app/?fiche=the-interview) | Enquête horrifique à travers la caméra d’un partenaire | Original | Guide la caméra de Lucas → Garde Mathieu dans le cadre → Protège les témoins et rapporte les preuves |
| [Survival From The Dead — Massilia](https://launcher-applications.vercel.app/?fiche=survival-from-the-dead) | Survie et extraction en 3D | Original | Saute sur le port et fouille → Attire ou détourne la horde → Choisis le moment de partir |
| [Dead World — Le Bruit des vivants](https://launcher-applications.vercel.app/?fiche=dead-world) | Survie en 3D dans des quartiers réels | Original | Choisis ton départ sur la carte → Traverse le quartier avec un seul corps → Garde des réserves pour le retour |
| [Sector Zero — Laser Survival Protocol](https://launcher-applications.vercel.app/?fiche=sector-zero) | Survie par esquive de lasers en 3D | Original | Règle l’arène et les lasers → Lis la trame et change de posture → Tiens jusqu’à la fin du protocole |
| [Xeno Tracker — Poste central](https://launcher-applications.vercel.app/?fiche=xeno-tracker) | Détection et confinement au motion tracker | Alien | Suis la distance de l’écho → Repère la grille qui vibre → Scelle le conduit à temps |
| [BrokenPast — Subject 666](https://launcher-applications.vercel.app/?fiche=broken-past) | Enquête paranormale et survie narrative | Original | Enquête sur un lieu hanté → Libère les âmes et ranime l’endroit → Mesure ce que ce geste rapproche |

### RPG & progression (15)

| Jeu | Style | Univers | Boucle |
| --- | --- | --- | --- |
| [GenomeScan: BioArena](https://launcher-applications.vercel.app/?fiche=genomescan-bioarena) | Collection et combat de créatures | Original | Scanne un code → Déchiffre l’ADN et affronte la créature → Capture-la et fais-la évoluer |
| [CatRPG — Les Neuf Royaumes](https://launcher-applications.vercel.app/?fiche=catrpg-neuf-royaumes) | RPG tactique à jauges d’action | Original | Crée ton compagnon d’après ton chat → Explore et donne tes ordres en combat → Retrouve-le au Refuge |
| [Échelle Cosmique — Évolution Totale](https://launcher-applications.vercel.app/?fiche=echelle-cosmique-evolution-totale) | Jeu d’évolution et d’exploration | Original | Nourris ta protocellule → Mute et surmonte les prédateurs → Passe à l’échelle supérieure |
| [SOMA//MASSILIA — La Chair sous Licence](https://launcher-applications.vercel.app/?fiche=soma-massilia) | Action-RPG d’infiltration cyberpunk | Original | Choisis châssis et implants → Combats, pirate ou commande au Cortex → Décide, et vois ta dette changer |
| [SON OF A…! — Legacy Forge](https://launcher-applications.vercel.app/?fiche=son-of-a-legacy-forge) | Action-RPG roguelite à héritiers | Original | Forge un héritier à partir de deux origines → Traverse vagues et boss → Transmets son héritage |
| [L’Envers du Salut](https://launcher-applications.vercel.app/?fiche=l-envers-du-salut) | Action-RPG narratif en 2D | Original | Parle aux habitants → Combats ou épargne → Vois les deux mondes répondre |
| [Dicebound RPG](https://launcher-applications.vercel.app/?fiche=dicebound-rpg) | RPG tactique aux dés | Original | Lance cinq dés → Transforme la main en actions → Choisis la route du prochain risque |
| [XENO//TRACE — Hive Signal](https://launcher-applications.vercel.app/?fiche=xeno-trace) | Chasse et collection géolocalisées | Alien | Suis l’écho au radar → Synchronise tes impulsions → Confine le spécimen et note l’observation |
| [DIGIRIFT GO](https://launcher-applications.vercel.app/?fiche=digirift-go) | Chasse aux créatures géolocalisée | Digimon | Rejoins une Digi-Balise → Réussis le lancer et la mission → Fais digivolver et pars en raid |
| [Duel Spirits: Worldbound](https://launcher-applications.vercel.app/?fiche=duel-spirits-worldbound) | Chasse géolocalisée et duels de monstres | Yu-Gi-Oh! | Approche la signature → Lance le bon sceau → Forme un trio d’affinités |
| [VESPER//RITE — Les Dettes de la Maison-Creuse](https://launcher-applications.vercel.app/?fiche=vesper-rite-les-dettes-de-la-maison-creuse) | RPG d’exploration et de rituels | Original | Rassemble trois offrandes → Choisis le gage et prononce l’incantation → Lie, négocie ou fuis le Créancier |
| [SUTURE NOIRE — Les Héritiers du Gouffre](https://launcher-applications.vercel.app/?fiche=suture-noire-les-heritiers-du-gouffre) | RPG tactique de capture et de fusion | Original | Capture des Vestiges → Sacrifie deux parents au rituel → Pars avec leur descendance |
| [MASS EFFECT — RELAY CHRONICLES](https://launcher-applications.vercel.app/?fiche=mass-effect-relay-chronicles) | RPG d’escouade à jauges d’action | Mass Effect | Forme un trio → Donne les ordres quand la jauge est pleine → Rééquipe-toi à la Citadelle |
| [FALLOUT MARSEILLE — MISTRAL](https://launcher-applications.vercel.app/?fiche=fallout-marseille-mistral) | RPG d’exploration en vue subjective | Fallout | Consulte le Pip-Boy → Parcours les quartiers brisés → Équipe-toi et écoute les holodisques |
| [TIME WARP — Echoes of Evolution](https://launcher-applications.vercel.app/?fiche=time-warp) | Survie et construction à travers les ères | Original | Survis à l’ère et bâtis un abri → Répare un module du vaisseau → Ouvre l’époque suivante |

### Rythme & arcade (23)

| Jeu | Style | Univers | Boucle |
| --- | --- | --- | --- |
| [SpinFrame](https://launcher-applications.vercel.app/?fiche=spinframe) | Jeu de dessin sur disque rotatif | Original | Pose la pointe sur le disque → Déplace-la lentement → Superpose les traits et anime la rosace |
| [Ragtime Rumble — Édition originale](https://launcher-applications.vercel.app/?fiche=ragtime-rumble) | Run and gun rythmique | Original | Écoute le battement → Tire en rythme et pare les projectiles roses → Libère l’Encore contre le boss |
| [Miyabi Rhythm](https://launcher-applications.vercel.app/?fiche=miyabi-rhythm) | Jeu de rythme instrumental | Original | Choisis le koto ou le taiko → Joue la mélodie → Décroche un sceau ou édite ta partition |
| [BREACH BLITZ](https://launcher-applications.vercel.app/?fiche=breach-blitz-spinoff) | Compilation de micro-jeux d’arcade | Original | Comprends l’épreuve en un instant → Réussis avant que la cadence monte → Rapporte fragments et record |
| [HELLSYNC: CHOIRBREACH](https://launcher-applications.vercel.app/?fiche=hellsync-choirbreach) | FPS rythmique en arène | Original | Choisis un morceau → Combats à sa cadence → Abats le boss qu’il fait surgir |
| [ECHO RIFT](https://launcher-applications.vercel.app/?fiche=echo-rift) | Blind test musical | Original | Écoute l’écho → Retrouve sa source → Progresse dans les secteurs de l’Archive |
| [Jingle Duel](https://launcher-applications.vercel.app/?fiche=jingle-duel) | Jeu musical d’imitation au micro | Original | Écoute le jingle → Reproduis-le au micro → Corrige mélodie, rythme et durée |
| [ECHO//DRIVE](https://launcher-applications.vercel.app/?fiche=echo-drive) | Arcade rythmique à partir de ta musique | Original | Charge ta musique → Choisis course, arène ou grille → Suis les ruptures du morceau |
| [CHORD OF DREAD](https://launcher-applications.vercel.app/?fiche=chord-of-dread) | Jeu de rythme horrifique à cinq pistes | Original | Lis les cinq pistes → Commande pas, souffle et lampe → Relie les indices et choisis ton chemin |
| [FEATHER BEAT — Parade nuptiale](https://launcher-applications.vercel.app/?fiche=feather-beat-parade-nuptiale) | Jeu de danse rythmique | Original | Lis la direction → Danse en rythme → Prolonge la chorégraphie et le décor |
| [PULSE//RAIL](https://launcher-applications.vercel.app/?fiche=pulse-rail) | Jeu de rythme sur rail | Original | Charge ton morceau → Frappe les notes et suis les impulsions → Nourris ton combo |
| [NOCTURNE: Dead Frequency](https://launcher-applications.vercel.app/?fiche=nocturne-dead-frequency) | Jeu de rythme horrifique à quatre pistes | Original | Tiens les notes et évite les maudites → Repousse la créature à la lampe → Garde de la batterie pour le troisième morceau |
| [Neon Rift Racers](https://launcher-applications.vercel.app/?fiche=neon-rift-racers) | Course antigravité en 2,5D | Original | Choisis ton bolide → Protège le bouclier dans les virages → Libère le turbo à la sortie |
| [Mr Bean — Total Chaos Collection](https://launcher-applications.vercel.app/?fiche=mr-bean-total-chaos-collection) | Compilation de mini-jeux comiques | Mr Bean | Comprends la situation → Réussis le geste demandé → Change la catastrophe en étoiles |
| [HARMONIC TERRAFORM](https://launcher-applications.vercel.app/?fiche=harmonic-terraform) | Plateforme musicale | Original | Charge un morceau → Saute sur le relief qu’il façonne → Change de fréquence pour passer |
| [Bounce Arena — Édition fan originale](https://launcher-applications.vercel.app/?fiche=bounce-arena-prototype-fan-jouable) | Jeu d’adresse et de ricochets | Gogo’s Crazy Bones | Compose l’équipe → Règle la puissance et cherche le ricochet → Éjecte le rival et complète ta collection |
| [ARCADE NULL — High Score Protocol](https://launcher-applications.vercel.app/?fiche=arcade-null-high-score-protocol) | Observation d’anomalies et mini-jeux d’arcade | Original | Mémorise la salle → Cherche ce qui a bougé → Joue ou rebrousse chemin |
| [NOCTURNE SIGNAL](https://launcher-applications.vercel.app/?fiche=nocturne-signal) | Jeu de rythme horrifique à cinq voies | Original | Tiens la transmission → Charge le Feedback pour repousser l’intrus → Choisis la voix qui survivra |
| [MECHA OVERDRIVE — Circuit Zero](https://launcher-applications.vercel.app/?fiche=mecha-overdrive) | Course arcade de méchas | Original | Choisis un châssis → Dose boost et surchauffe → Franchis la ligne avant la casse |
| [SPERM RUSH: Genesis Grand Prix](https://launcher-applications.vercel.app/?fiche=spermatozoid-kart-omega) | Course de karts arcade | Original | Choisis ton pilote → Dérape dans les courants → Remonte le peloton avec les objets |
| [RIFF//RUSH — Les Routes du Fracas](https://launcher-applications.vercel.app/?fiche=riff-rush) | Course musicale rythmique | Original | Frappe les notes → Charge ton riff → Garde la cadence dans le virage |
| [RAGTIME RUMBLE — COMPLETE TOUR](https://launcher-applications.vercel.app/?fiche=ragtime-rumble-complete-tour) | Boss rush rythmique en solo ou en duo | Original | Lis le rythme du boss → Tire, pare et danse → Tiens le changement de perspective |
| [DIVA PULSE — Studio de rythme](https://launcher-applications.vercel.app/?fiche=diva-pulse) | Jeu de rythme et éditeur de partitions | Original | Édite la partition → Synchronise la scène → Joue le morceau et travaille le geste |

### Aventure & exploration (18)

| Jeu | Style | Univers | Boucle |
| --- | --- | --- | --- |
| [Brèche Multiverselle](https://launcher-applications.vercel.app/?fiche=multiverse-breach) | Aventure multiverselle en escouade | Original | Forme ton escouade au Nexus → Explore une faille et son boss → Rapporte données et fragments à A.R.C.A. |
| [Port de Pluie — La Baie vivante](https://launcher-applications.vercel.app/?fiche=port-de-pluie-baie-vivante) | Exploration contemplative en 2,5D | Original | Choisis l’heure, la météo et la marée → Marche le long du port → Compose ta photo |
| [ECHObound — La Cité des Échos](https://launcher-applications.vercel.app/?fiche=echobound) | Action-RPG d’exploration avec compagnon | Original | Pars avec un partenaire vivant → Combats dans la cité morte → Restaure un quartier et resserre l’Unisson |
| [VEILBOUND — Les Visages du Monde Brisé](https://launcher-applications.vercel.app/?fiche=veilbound-les-visages-du-monde-brise) | Action-aventure à transformations | Original | Change de masque → Ouvre un passage que l’autre forme manquait → Affronte le gardien du Sceau |
| [PIP : Le Trésor des Huit Pattes](https://launcher-applications.vercel.app/?fiche=pip-le-tresor-des-huit-pattes) | Action-aventure en 3D | Original | Équipe chacune des huit pattes → Explore et combats → Garde tes découvertes pour la région suivante |
| [Élyra — Chroniques du Grand Pas](https://launcher-applications.vercel.app/?fiche=elyra-grand-pas) | Aventure mobile au podomètre | Original | Marche dans le monde réel → Choisis l’issue de la rencontre → Fais évoluer ton refuge |
| [Le Seuil Noir : Protocole Orphée](https://launcher-applications.vercel.app/?fiche=le-seuil-noir-protocole-orphee) | Survival horror d’exploration et d’extraction | Original | Compose les sept glyphes → Accomplis l’objectif et trouve l’extraction → Assume les traces rapportées au Site |
| [CROQ’COLLECT — Le trésor au fond du paquet](https://launcher-applications.vercel.app/?fiche=croq-collect-le-tresor-au-fond-du-paquet) | Simulation de collection en 3D | Original | Choisis les céréales → Termine le paquet → Ouvre la capsule et range la figurine |
| [Echo Forest](https://launcher-applications.vercel.app/?fiche=echo-forest) | Enquête et exploration horrifiques en 3D | Original | Suis les indices → Écoute les totems → Rétablis les relais avant le Chœur |
| [ENCREVIVANTE — Le Livre qui vous regarde](https://launcher-applications.vercel.app/?fiche=encrevivante-le-livre-qui-vous-regarde) | Livre-jeu à choix multiples | Original | Lis la page → Choisis la route et les objets → Découvre ce que ta décision a changé |
| [Brigade Premier Degré](https://launcher-applications.vercel.app/?fiche=brigade-premier-degre) | Enquête policière humoristique | Original | Interroge les témoins → Active le radar à gags → Prends l’expression au pied de la lettre |
| [ALIENS: TANTALUS FRONTIER](https://launcher-applications.vercel.app/?fiche=aliens-tantalus-frontier) | Metroidvania tactique en 2D | Alien | Lis les signaux d’Echo-9 → Rouvre les secteurs reliés → Garde de quoi revenir au vaisseau |
| [RIFTCASTERS 3D — MODERN SKIES](https://launcher-applications.vercel.app/?fiche=riftcasters-chaos-anglers) | FPS d’exploration | Original | Consulte les dossiers de relève → Explore les quais avec la Cloueuse → Poursuis la mission sous un autre ciel |
| [MASSILIA CYBERPUNK — MARSEILLE AUGMENTÉE](https://launcher-applications.vercel.app/?fiche=massilia-cyberpunk) | Exploration urbaine et piratage en 3D | Original | Ouvre la carte du Cortex → Parcours un secteur surveillé → Déchiffre ses signaux au cyberdeck |
| [The Tower Descent](https://launcher-applications.vercel.app/?fiche=the-tower-descent) | Exploration et sauvetage en 3D | Original | Descends dans les étages → Dégage l’accès et repère les isolés → Escorte-les au refuge |
| [Death Stranding 2D](https://launcher-applications.vercel.app/?fiche=death-stranding-2d) | Aventure de livraison en 2D | Death Stranding | Accepte la tournée → Répartis les colis et marche → Livre et rétablis le lien |
| [VRmania — Tokyo Arcade](https://launcher-applications.vercel.app/?fiche=vrmania) | Visite de Tokyo et salles d’arcade en 3D | Original | Marche dans Tokyo → Entre jouer dans une salle d’arcade → Note la trouvaille et passe au jour suivant |
| [Space Baby in Disguise](https://launcher-applications.vercel.app/?fiche=space-baby-in-disguise) | Comédie d’infiltration en vue subjective | Original | Dirige chaque bras de Martin → Souris avant que quelqu’un doute → Termine la journée sans être découvert |

### Puzzle & cartes (13)

| Jeu | Style | Univers | Boucle |
| --- | --- | --- | --- |
| [Jigsaw Mastermind](https://launcher-applications.vercel.app/?fiche=jigsaw-mastermind) | Enquête et énigmes en vue subjective | Saw | Fouille la salle → Relie objets, archives et cassettes → Ouvre le passage et assume ta décision |
| [Chroma Forge](https://launcher-applications.vercel.app/?fiche=chroma-forge) | Puzzle de mélange de couleurs | Original | Observe l’échantillon commandé → Dose les pigments → Conserve la recette et compose ta palette |
| [Yu-Gi-Oh! 2.5D — Parcours solo](https://launcher-applications.vercel.app/?fiche=kc-holographics) | Défis de cartes en solo | Yu-Gi-Oh! | Prépare ton deck → Résous le défi en enchaînant les invocations → Reviens chercher la médaille manquante |
| [AVP: HUNT // HIVE TCG](https://launcher-applications.vercel.app/?fiche=avp-hunt-hive-tcg) | Jeu de cartes tactique à trois voies | Alien vs. Predator | Constitue ton deck → Déploie tes unités sur trois voies → Développe ta collection pour la campagne |
| [OMBRE//GEEK](https://launcher-applications.vercel.app/?fiche=ombre-geek) | Quiz de silhouettes | Original | Observe la silhouette → Réponds, avec un indice au besoin → Complète ta collection |
| [BLACK CASE — Inventory Protocol](https://launcher-applications.vercel.app/?fiche=black-case-inventory-protocol) | Puzzle de rangement sur grille | Original | Examine les objets du contrat → Fais-les pivoter sur la grille → Combine l’équipement dans la place restante |
| [Fractal Chaos Studio](https://launcher-applications.vercel.app/?fiche=fractal-chaos-studio) | Puzzle d’observation de fractales | Original | Observe la signature → Règle la construction → Retrouve la géométrie |
| [ECHO//WEAVE 2.0](https://launcher-applications.vercel.app/?fiche=echo-weave) | Puzzle musical gestuel | Original | Place-toi pour la phrase en cours → Anticipe le double qui te copie → Fais coïncider tous les sceaux |
| [La Rivière des Absents](https://launcher-applications.vercel.app/?fiche=la-riviere-des-absents) | Jeu de plateau coopératif | Original | Choisis quel poisson avancer → Garde le groupe hors de portée → Atteins la mer avant le Veilleur |
| [TETRACRYPT: THE WELL](https://launcher-applications.vercel.app/?fiche=tetracrypt-the-well) | Puzzle de blocs horrifique | Original | Guide les blocs → Surveille la pièce derrière toi → Complète la ligne et ménage la lampe |
| [Petits Poissons: RED TIDE](https://launcher-applications.vercel.app/?fiche=petits-poissons-red-tide) | Jeu de plateau de poursuite | Jeu de plateau Petits Poissons | Lance le dé → Avance un poisson ou retire une plaque → Vois qui atteint la mer |
| [YU-GI-OH! — HOLOGRAM DUEL 2.5D](https://launcher-applications.vercel.app/?fiche=yugioh-25d-holograms) | Duel de cartes et construction de decks | Yu-Gi-Oh! | Construis ton deck → Joue sur le plateau ou en Vue Réelle → Retrouve tes invocations dans l’Atlas |
| [TCHOO TCHOO — Escape Before Impact](https://launcher-applications.vercel.app/?fiche=tchoo-tchoo) | Escape game à la première personne | Original | Observe ce qui est à portée → Combine les objets → Provoque la réaction avant l’impact |
