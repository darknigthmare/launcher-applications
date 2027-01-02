(() => {
  const plain = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const query = document.querySelector("#query");
  const count = document.querySelector("#count");
  const initial = count.textContent;
  const chapters = [...document.querySelectorAll(".chapter")].map((element) => ({
    element,
    games: [...element.querySelectorAll(".game")].map((game) => ({ game, text: plain(game.textContent) }))
  }));

  function filter() {
    const words = plain(query.value).split(/\s+/).filter(Boolean);
    let total = 0;
    for (const { element, games } of chapters) {
      let shown = 0;
      for (const { game, text } of games) {
        game.hidden = !words.every((word) => text.includes(word));
        if (!game.hidden) shown += 1;
      }
      element.hidden = !shown;
      total += shown;
    }
    count.textContent = !words.length ? initial
      : total ? `${total} ${total > 1 ? "jeux trouvés" : "jeu trouvé"}` : "Aucun jeu trouvé. Essaie un autre mot.";
  }
  query.addEventListener("input", filter);

  // Un lien vers un jeu masqué par la recherche doit toujours y mener.
  document.addEventListener("click", (event) => {
    if (!query.value || !event.target.closest('a[href^="#"]')) return;
    query.value = "";
    filter();
  });
})();
