// Recipe Finder - shared JavaScript functions

function getFavorites() {
  return JSON.parse(localStorage.getItem("recipeFavorites") || "[]");
}

function setFavorites(favoriteIds) {
  localStorage.setItem("recipeFavorites", JSON.stringify(favoriteIds));
}

function updateFavoriteCount() {
  const countElement = document.getElementById("favoriteCount");
  if (countElement) {
    countElement.textContent = getFavorites().length;
  }
}

function recipeCard(recipe) {
  const isSaved = getFavorites().includes(recipe.id);

  return `
    <article class="recipe-card">
      <a class="recipe-card-image" href="recipe.html?id=${recipe.id}">
        <img src="${recipe.image}" alt="${recipe.name}">
      </a>
      <div class="recipe-card-body">
        <p class="recipe-meta">${recipe.category.toUpperCase()} · ${recipe.difficulty.toUpperCase()}</p>
        <h3><a href="recipe.html?id=${recipe.id}">${recipe.name}</a></h3>
        <div class="card-bottom">
          <span>◷ ${recipe.time} min &nbsp; · &nbsp; ${recipe.servings} servings</span>
          <div class="card-actions">
            <button class="save-button ${isSaved ? "saved" : ""}" data-save="${recipe.id}" aria-label="Save ${recipe.name}">
              ${isSaved ? "♥" : "♡"}
            </button>
            <a class="text-link" href="recipe.html?id=${recipe.id}">View →</a>
          </div>
        </div>
      </div>
    </article>`;
}

function renderCards(targetId, recipeList, emptyTitle = "No recipes found", emptyText = "Try another search or explore all recipes.") {
  const container = document.getElementById(targetId);
  if (!container) return;

  if (recipeList.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>${emptyTitle}</h2>
        <p>${emptyText}</p>
        <a class="solid-link" href="explore.html">Explore recipes</a>
      </div>`;
    return;
  }

  container.innerHTML = recipeList.map(recipeCard).join("");
}

// Save or remove a recipe from Favorites.
document.addEventListener("click", function (event) {
  const button = event.target.closest("[data-save]");
  if (!button) return;

  const recipeId = Number(button.dataset.save);
  let favoriteIds = getFavorites();

  if (favoriteIds.includes(recipeId)) {
    favoriteIds = favoriteIds.filter(id => id !== recipeId);
  } else {
    favoriteIds.push(recipeId);
  }

  setFavorites(favoriteIds);
  updateFavoriteCount();

  const favoritesContainer = document.getElementById("favoriteRecipes");
  if (favoritesContainer) {
    renderCards(
      "favoriteRecipes",
      recipes.filter(recipe => favoriteIds.includes(recipe.id)),
      "Your collection is waiting",
      "Save a recipe you love and it will appear here."
    );
    return;
  }

  // Update the button on a recipe card or recipe details page.
  const isSaved = favoriteIds.includes(recipeId);
  button.classList.toggle("saved", isSaved);
  if (button.classList.contains("detail-save")) {
    button.textContent = isSaved ? "♥ Saved to favorites" : "♡ Add to favorites";
  } else {
    button.textContent = isSaved ? "♥" : "♡";
  }
});

// HOME PAGE: Display a small selection of featured recipes.
if (document.getElementById("featuredRecipes")) {
  renderCards("featuredRecipes", recipes.slice(0, 3));
}

// EXPLORE PAGE: Filter recipes by search text and selected category.
const allRecipesContainer = document.getElementById("allRecipes");
if (allRecipesContainer) {
  const searchInput = document.getElementById("recipeSearch");
  const categoryFilter = document.getElementById("categoryFilter");
  const resultsLabel = document.getElementById("resultsLabel");
  const params = new URLSearchParams(window.location.search);

  if (params.has("category")) {
    categoryFilter.value = params.get("category");
  }
  if (params.has("q")) {
    searchInput.value = params.get("q");
  }

  function filterRecipes() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredRecipes = recipes.filter(recipe => {
      const matchesCategory = selectedCategory === "All" || recipe.category === selectedCategory;
      const searchableText = `${recipe.name} ${recipe.category} ${recipe.ingredients.join(" ")}`.toLowerCase();
      return matchesCategory && searchableText.includes(searchTerm);
    });

    renderCards("allRecipes", filteredRecipes);
    resultsLabel.textContent = `Showing ${filteredRecipes.length} ${filteredRecipes.length === 1 ? "recipe" : "recipes"}`;
  }

  searchInput.addEventListener("input", filterRecipes);
  categoryFilter.addEventListener("change", filterRecipes);
  filterRecipes();
}

// FAVORITES PAGE: Display only recipes saved by the visitor.
if (document.getElementById("favoriteRecipes")) {
  renderCards(
    "favoriteRecipes",
    recipes.filter(recipe => getFavorites().includes(recipe.id)),
    "Your collection is waiting",
    "Save a recipe you love and it will appear here."
  );
}

// RECIPE DETAILS PAGE: Display the selected recipe using its URL ID.
const recipeDetail = document.getElementById("recipeDetail");
if (recipeDetail) {
  const recipeId = Number(new URLSearchParams(window.location.search).get("id"));
  const recipe = recipes.find(item => item.id === recipeId);

  if (!recipe) {
    recipeDetail.innerHTML = `
      <div class="empty-state">
        <h2>Recipe not found</h2>
        <p>Let's find something delicious instead.</p>
        <a class="solid-link" href="explore.html">Explore recipes</a>
      </div>`;
  } else {
    const isSaved = getFavorites().includes(recipe.id);
    recipeDetail.innerHTML = `
      <a class="text-link" href="explore.html">← Back to recipes</a>
      <div class="detail-layout" style="margin-top:25px">
        <img class="detail-image" src="${recipe.image}" alt="${recipe.name}">
        <div class="detail-content">
          <p class="eyebrow">${recipe.category.toUpperCase()} · ${recipe.difficulty.toUpperCase()}</p>
          <h1>${recipe.name}</h1>
          <p class="detail-description">${recipe.description}</p>
          <div class="detail-stats">
            <div><strong>${recipe.time} min</strong>Cooking time</div>
            <div><strong>${recipe.servings}</strong>Servings</div>
            <div><strong>${recipe.difficulty}</strong>Difficulty</div>
          </div>
          <h2>Ingredients</h2>
          <ul class="ingredient-list">${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}</ul>
          <h2>How to make it</h2>
          <ol class="steps-list">${recipe.steps.map(step => `<li>${step}</li>`).join("")}</ol>
          <button class="detail-save" data-save="${recipe.id}">${isSaved ? "♥ Saved to favorites" : "♡ Add to favorites"}</button>
        </div>
      </div>`;
  }
}

// HOME PAGE SEARCH: Send the entered search term to the Explore page.
const homeSearchForm = document.getElementById("homeSearch");
if (homeSearchForm) {
  homeSearchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const searchTerm = document.getElementById("homeSearchInput").value;
    window.location.href = `explore.html?q=${encodeURIComponent(searchTerm)}`;
  });
}

// MOBILE NAVIGATION: Open or close the navigation menu on small screens.
const menuToggle = document.getElementById("menuToggle");
if (menuToggle) {
  menuToggle.addEventListener("click", function () {
    const navigation = document.getElementById("mainNav");
    const isOpen = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
}

updateFavoriteCount();
