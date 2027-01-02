// Génère bible.html et docs/BIBLE_DES_JEUX.md depuis docs/bible.json et le catalogue.
// « --check » échoue si un jeu n'a pas de boucle ou si les fichiers générés ne sont plus à jour.
import { writeFile } from "node:fs/promises";
import { loadCatalogue, read, root } from "./catalogue.mjs";

const SITE = "https://launcher-applications.vercel.app/";
const { apps, genres } = await loadCatalogue();
const games = apps.filter((app) => app.category === "Jeux");
const byId = new Map(games.map((game) => [game.id, game]));
const bible = JSON.parse(await read("docs/bible.json"));

const problems = [];
for (const { id } of games) {
  const steps = bible.boucles[id];
  if (!Array.isArray(steps) || steps.length !== 3 || steps.some((step) => !String(step).trim())) {
    problems.push("boucle en trois temps absente pour " + id);
  }
}
for (const id of [...Object.keys(bible.boucles), ...bible.familles.flatMap((family) => family.jeux)]) {
  if (!byId.has(id)) problems.push("jeu inconnu du catalogue : " + id);
}
if (problems.length) {
  console.error("Bible des jeux incomplète (docs/bible.json)\n- " + problems.join("\n- "));
  process.exit(1);
}

const esc = (value) => String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const slug = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
const sections = genres
  .map((name) => ({ name, id: "genre-" + slug(name), games: games.filter((game) => game.genre === name) }))
  .filter((section) => section.games.length);
const isPlayable = (game) => game.link && game.accessPolicy !== "local-download";
const playLabel = (game) => game.distributionLabel || (game.hostGameId ? "Ouvrir le jeu hôte" : "Jouer");
const universe = (game) => (game.baseGame ? "Fan game · " + game.baseGame : "Jeu original");
const upcoming = games.filter((game) => game.releaseState === "upcoming").length;

const entry = (game) => `
        <article class="game" id="${esc(game.id)}">
          <h3>${esc(game.name)}</h3>
          <p class="kind">${esc(game.playStyle)} <span>${esc(universe(game))}</span></p>
          <p class="pitch">${esc(game.pitch)}</p>
          <ol>${bible.boucles[game.id].map((step) => `<li>${esc(step)}</li>`).join("")}</ol>
          <p class="links"><a href="/?fiche=${esc(game.id)}" aria-label="Voir la fiche de ${esc(game.name)}">Voir la fiche</a>${isPlayable(game)
            ? `<a href="${esc(game.link)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(playLabel(game))} : ${esc(game.name)}">${esc(playLabel(game))}</a>`
            : game.releaseState === "upcoming" ? "<span>En préparation</span>" : ""}</p>
        </article>`;

const page = `<!doctype html>
<html lang="fr">
<!-- Fichier généré par « npm run bible ». Modifier docs/bible.json ou le catalogue. -->
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Le concept, les familles et la boucle de jeu des ${games.length} jeux du launcher.">
  <meta name="theme-color" content="#101214">
  <title>La bible des jeux — Mon Launcher</title>
  <link rel="icon" href="/assets/launcher-icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/bible.css">
</head>
<body>
  <a class="skip" href="#jeux">Aller aux jeux</a>
  <header class="top">
    <a href="/">← Mon Launcher</a>
    <h1>La bible des jeux</h1>
    ${bible.concept.map((text) => `<p>${esc(text)}</p>`).join("\n    ")}
  </header>

  <section class="band" aria-labelledby="piliers">
    <h2 id="piliers">Ce qui fait un jeu du launcher</h2>
    <dl class="pillars">${bible.piliers.map((pillar) => `
      <div><dt>${esc(pillar.titre)}</dt><dd>${esc(pillar.texte)}</dd></div>`).join("")}
    </dl>
  </section>

  <section class="band" aria-labelledby="familles">
    <h2 id="familles">Les familles</h2>
    <p class="note">Une famille réunit des jeux qui partagent une idée. Leurs histoires restent indépendantes.</p>
    <div class="families">${bible.familles.map((family) => `
      <article id="famille-${esc(family.id)}">
        <h3>${esc(family.name)}</h3>
        <p>${esc(family.lien)}</p>
        <ul>${family.jeux.map((id) => `<li><a href="#${esc(id)}">${esc(byId.get(id).name.split(/ — | - /)[0])}</a></li>`).join("")}</ul>
      </article>`).join("")}
    </div>
  </section>

  <main id="jeux">
    <nav class="index" aria-label="Genres">
      <label for="query">Chercher un jeu</label>
      <input id="query" type="search" placeholder="Nom, univers, action…" autocomplete="off">
      <p id="count" role="status">${games.length} jeux, dont ${upcoming} en préparation</p>
      <ul>${sections.map((section) => `
        <li><a href="#${section.id}">${esc(section.name)} <span>${section.games.length}</span></a></li>`).join("")}
      </ul>
    </nav>
    <div class="chapters">${sections.map((section) => `
      <section class="chapter" aria-labelledby="${section.id}">
        <h2 id="${section.id}">${esc(section.name)}</h2>${section.games.map(entry).join("")}
      </section>`).join("")}
    </div>
  </main>
  <script src="/assets/bible.js"></script>
</body>
</html>
`;

const md = `<!-- Fichier généré par « npm run bible ». Modifier docs/bible.json ou le catalogue. -->
# La bible des jeux

${games.length} jeux, dont ${upcoming} en préparation. Version à parcourir : [${SITE}bible.html](${SITE}bible.html)

## Concept

${bible.concept.join("\n\n")}

## Piliers

${bible.piliers.map((pillar) => `- **${pillar.titre}.** ${pillar.texte}`).join("\n")}

## Ajouter un jeu

1. Écris sa fiche dans \`assets/recent-games.js\` : une accroche, une description au tutoiement, un style de jeu en moins de 100 caractères. Nomme l’univers d’origine pour un fan game.
2. Ouvre l’adresse publique dans un navigateur avant de renseigner \`link\`. Sans adresse vérifiée, garde \`releaseState: "upcoming"\` et un lien vide.
3. Ajoute sa boucle en trois temps dans \`docs/bible.json\` : ce que le joueur prépare, ce qu’il fait, ce qui change ensuite. Range-le dans une famille seulement s’il en partage l’idée.
4. Prends la couverture et les scènes dans le jeu lui-même et déclare-les dans \`assets/native-covers.json\`.
5. Lance \`npm run bible\`, puis \`npm test\` et \`npm run test:browser\`.

## Familles

Une famille réunit des jeux qui partagent une idée. Leurs histoires restent indépendantes.

${bible.familles.map((family) => `### ${family.name}\n\n${family.lien}\n\n${family.jeux.map((id) => byId.get(id).name).join(" · ")}`).join("\n\n")}

## Jeux par genre

${sections.map((section) => `### ${section.name} (${section.games.length})\n\n| Jeu | Style | Univers | Boucle |\n| --- | --- | --- | --- |\n${section.games.map((game) =>
  `| ${[`[${game.name}](${SITE}?fiche=${game.id})`, game.playStyle, game.baseGame || "Original", bible.boucles[game.id].join(" → ")]
    .map((cell) => cell.replaceAll("|", "\\|")).join(" | ")} |`).join("\n")}`).join("\n\n")}
`;

const outputs = { "bible.html": page, "docs/BIBLE_DES_JEUX.md": md };
if (process.argv.includes("--check")) {
  const stale = [];
  for (const [file, content] of Object.entries(outputs)) {
    if (await read(file).catch(() => "") !== content) stale.push(file);
  }
  if (stale.length) {
    console.error("À régénérer avec « npm run bible » : " + stale.join(", "));
    process.exit(1);
  }
  console.log(`Bible à jour : ${games.length} jeux, ${bible.familles.length} familles, ${sections.length} genres.`);
} else {
  for (const [file, content] of Object.entries(outputs)) await writeFile(new URL(file, root), content);
  console.log(`Bible générée : ${games.length} jeux.`);
}
