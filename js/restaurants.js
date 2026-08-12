/* =========================================================
   FreshBite — restaurants.js
   Powers restaurants.html: search, cuisine/rating/price filters,
   sorting and the favorite-restaurant heart toggle. All filtering
   happens client-side against the RESTAURANTS array in data.js.
   ========================================================= */

const restaurantState = {
  search: "",
  cuisine: "All",
  rating: "All",
  price: "All",
  sort: "recommended"
};

function getFavoriteRestaurants() {
  return getFromLocalStorage(STORAGE_KEYS.FAVORITE_RESTAURANTS, []);
}

function toggleFavoriteRestaurant(id) {
  let favs = getFavoriteRestaurants();
  const numId = Number(id);
  if (favs.includes(numId)) {
    favs = favs.filter((f) => f !== numId);
  } else {
    favs.push(numId);
  }
  saveToLocalStorage(STORAGE_KEYS.FAVORITE_RESTAURANTS, favs);
  return favs.includes(numId);
}

function priceRangeValue(range) {
  return { $: 1, $$: 2, $$$: 3 }[range] || 0;
}

function filterRestaurants() {
  const favs = getFavoriteRestaurants();

  let results = RESTAURANTS.filter((r) => {
    const matchesSearch =
      !restaurantState.search ||
      r.name.toLowerCase().includes(restaurantState.search) ||
      r.cuisine.some((c) => c.toLowerCase().includes(restaurantState.search));

    const matchesCuisine =
      restaurantState.cuisine === "All" ||
      r.cuisine.some((c) => c.toLowerCase() === restaurantState.cuisine.toLowerCase());

    const matchesRating =
      restaurantState.rating === "All" || r.rating >= parseFloat(restaurantState.rating);

    const matchesPrice = restaurantState.price === "All" || r.priceRange === restaurantState.price;

    return matchesSearch && matchesCuisine && matchesRating && matchesPrice;
  });

  switch (restaurantState.sort) {
    case "rating-desc":
      results.sort((a, b) => b.rating - a.rating);
      break;
    case "price-asc":
      results.sort((a, b) => priceRangeValue(a.priceRange) - priceRangeValue(b.priceRange));
      break;
    case "delivery-time":
      results.sort((a, b) => a.deliveryTime - b.deliveryTime);
      break;
    default:
      // "Recommended" — favorites first, then by rating
      results.sort((a, b) => favs.includes(b.id) - favs.includes(a.id) || b.rating - a.rating);
  }

  return results;
}

function restaurantCardHTML(r) {
  const favs = getFavoriteRestaurants();
  const isFav = favs.includes(r.id);
  return `
    <article class="restaurant-card">
      <a href="menu.html?id=${r.id}" class="restaurant-card__media">
        <img src="${r.image}" alt="${r.name} restaurant" data-fallback="🍴" loading="lazy" />
        ${r.offer ? `<span class="badge-offer">${r.offer}</span>` : ""}
        <button class="fav-btn ${isFav ? "fav-btn--active" : ""}" data-fav-id="${r.id}" aria-label="Toggle favorite" title="Save to favorites">
          ${isFav ? "♥" : "♡"}
        </button>
      </a>
      <div class="restaurant-card__body">
        <a href="menu.html?id=${r.id}" class="restaurant-card__title-row">
          <h3>${r.name}</h3>
          <span class="rating-pill">★ ${r.rating}</span>
        </a>
        <p class="restaurant-card__meta">${r.cuisine.join(", ")} • ${r.priceRange}</p>
        <p class="restaurant-card__meta muted">${r.reviews} reviews • ${r.deliveryTime} min</p>
      </div>
    </article>
  `;
}

function renderRestaurants() {
  const grid = document.getElementById("restaurant-grid");
  const emptyState = document.getElementById("restaurant-empty");
  const results = filterRestaurants();

  document.getElementById("results-count").textContent = `${results.length} restaurant${results.length === 1 ? "" : "s"} found`;

  if (results.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  grid.innerHTML = results.map(restaurantCardHTML).join("");
  applyImageFallbacks(grid);

  qsa(".fav-btn", grid).forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isFav = toggleFavoriteRestaurant(btn.dataset.favId);
      btn.classList.toggle("fav-btn--active", isFav);
      btn.textContent = isFav ? "♥" : "♡";
    });
  });
}

function initRestaurantsPage() {
  const categoryParam = getUrlParam("category");
  if (categoryParam) {
    const category = CATEGORIES.find((c) => c.id === categoryParam);
    if (category) {
      restaurantState.search = category.name.toLowerCase();
      document.getElementById("search-input").value = category.name;
    }
  }
  const searchParam = getUrlParam("search");
  if (searchParam) {
    restaurantState.search = searchParam.toLowerCase();
    document.getElementById("search-input").value = searchParam;
  }

  document.getElementById("search-input").addEventListener(
    "input",
    debounce((e) => {
      restaurantState.search = e.target.value.trim().toLowerCase();
      renderRestaurants();
    }, 200)
  );

  qsa("[data-filter-cuisine]").forEach((btn) =>
    btn.addEventListener("click", () => {
      restaurantState.cuisine = btn.dataset.filterCuisine;
      qsa("[data-filter-cuisine]").forEach((b) => b.classList.remove("chip--active"));
      btn.classList.add("chip--active");
      renderRestaurants();
    })
  );

  document.getElementById("filter-rating").addEventListener("change", (e) => {
    restaurantState.rating = e.target.value;
    renderRestaurants();
  });

  document.getElementById("filter-price").addEventListener("change", (e) => {
    restaurantState.price = e.target.value;
    renderRestaurants();
  });

  document.getElementById("filter-sort").addEventListener("change", (e) => {
    restaurantState.sort = e.target.value;
    renderRestaurants();
  });

  renderRestaurants();
}

document.addEventListener("DOMContentLoaded", initRestaurantsPage);
