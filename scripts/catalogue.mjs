// Lit le catalogue tel que le launcher le publie : base d'index.html puis assets/recent-games.js.
import { readFile } from "node:fs/promises";
import vm from "node:vm";

export const root = new URL("../", import.meta.url);
export const read = (file) => readFile(new URL(file, root), "utf8");

export async function loadCatalogue() {
  const html = await read("index.html");
  const evaluate = (pattern, label) => {
    const match = html.match(pattern);
    if (!match) throw new Error(label + " introuvable dans index.html");
    return vm.runInNewContext("(" + match[1] + ")", Object.create(null), { timeout: 1000 });
  };
  const base = evaluate(/const starterApps = (\[[\s\S]*?\n\s*\]);/, "starterApps");
  const groups = evaluate(/const GAME_GENRE_GROUPS = (\[[\s\S]*?\n\s*\]);/, "GAME_GENRE_GROUPS");
  const bases = new Map(evaluate(/const EXISTING_FAN_GAME_BASES = new Map\((\[[\s\S]*?\n\s*\])\);/, "EXISTING_FAN_GAME_BASES"));
  const context = { window: {} };
  vm.runInNewContext(await read("assets/recent-games.js"), context, { timeout: 1000 });
  const genreById = new Map(groups.flatMap((group) => group.ids.map((id) => [id, group.name])));
  const apps = [...base, ...context.window.LAUNCHER_RECENT_GAMES]
    .map((app) => ({ ...app, genre: app.genre || genreById.get(app.id) || "", baseGame: app.baseGame || bases.get(app.id) || "" }));
  return { apps, genres: groups.map((group) => group.name) };
}
