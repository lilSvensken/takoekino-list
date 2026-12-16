function prioritizeGame() {
  let games = document.querySelector('.catalog-games');
  let cards = [...games.querySelectorAll('[data-game]')];
  let query = new URLSearchParams(window.location.search);
  let fragment = new URLSearchParams(window.location.hash.slice(1));
  let telegramData = new URLSearchParams(fragment.get('tgWebAppData') || query.get('tgWebAppData'));

  let requestedGames = [
    query.get('game'),
    query.get('tgWebAppStartParam'),
    fragment.get('tgWebAppStartParam'),
    telegramData.get('start_param'),
  ];
  let featuredCard = requestedGames
    .map((game) => cards.find((card) => card.dataset.game === game))
    .find(Boolean);

  if (!featuredCard) return;

  let featuredSection = document.querySelector('.catalog-feature');
  featuredCard.classList.add('catalog-card--featured');
  featuredSection.append(featuredCard);
  featuredSection.hidden = false;

  games.classList.add('catalog-games--secondary');
  let otherGamesTitle = games.querySelector('.catalog-other-games-title');
  otherGamesTitle.hidden = false;
  games.setAttribute('aria-labelledby', otherGamesTitle.id);
  games.hidden = cards.length === 1;
}

prioritizeGame();
