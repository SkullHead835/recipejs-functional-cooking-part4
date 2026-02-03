(() => {
  const recipes = [
    {
      id: 1,
      title: 'Pasta',
      description: 'Creamy Italian pasta',
      ingredients: ['pasta', 'cheese', 'cream']
    },
    {
      id: 2,
      title: 'Salad',
      description: 'Healthy green salad',
      ingredients: ['lettuce', 'tomato', 'cucumber']
    }
  ];

  let searchQuery = '';
  let activeFilter = 'all';
  let favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];

  const recipeContainer = document.getElementById('recipe-container');
  const searchInput = document.getElementById('search-input');
  const clearSearchBtn = document.getElementById('clear-search');
  const recipeCounter = document.getElementById('recipe-counter');

  const createRecipeCard = (recipe) => {
    const card = document.createElement('div');
    card.className = 'recipe-card';

    const favBtn = document.createElement('span');
    favBtn.className = 'favorite-btn';
    favBtn.innerHTML = favorites.includes(recipe.id) ? '❤️' : '🤍';
    if (favorites.includes(recipe.id)) favBtn.classList.add('favorite');

    favBtn.addEventListener('click', () => toggleFavorite(recipe.id));

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <p>${recipe.description}</p>
      <p><strong>Ingredients:</strong> ${recipe.ingredients.join(', ')}</p>
    `;

    card.appendChild(favBtn);
    return card;
  };

  const applySearch = (list) => {
    if (!searchQuery) return list;
    const q = searchQuery.toLowerCase();
    return list.filter(r =>
      r.title.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.ingredients.some(i => i.toLowerCase().includes(q))
    );
  };

  const applyFilter = (list) => {
    if (activeFilter === 'favorites') {
      return list.filter(r => favorites.includes(r.id));
    }
    return list;
  };

  const updateCounter = (shown, total) => {
    recipeCounter.textContent = `Showing ${shown} of ${total} recipes`;
  };

  const updateDisplay = () => {
    recipeContainer.innerHTML = '';
    let result = applySearch(recipes);
    result = applyFilter(result);

    updateCounter(result.length, recipes.length);

    result.forEach(r => recipeContainer.appendChild(createRecipeCard(r)));
  };

  const toggleFavorite = (id) => {
    favorites = favorites.includes(id)
      ? favorites.filter(f => f !== id)
      : [...favorites, id];

    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
    updateDisplay();
  };

  let debounceTimer;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    clearSearchBtn.classList.remove('hidden');

    debounceTimer = setTimeout(() => {
      searchQuery = e.target.value.trim();
      updateDisplay();
    }, 300);
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.classList.add('hidden');
    updateDisplay();
  });

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      updateDisplay();
    });
  });

  updateDisplay();
})();