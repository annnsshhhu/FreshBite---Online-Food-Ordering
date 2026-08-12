/* =========================================================
   FreshBite — menu.js
   Powers menu.html: loads the restaurant referenced in the URL
   (?id=), renders its info header and a filterable, categorized
   list of dishes with working "Add to cart" buttons.
   ========================================================= */

const menuState = { category: "Recommended" };

function renderRestaurantHeader(restaurant) {
  document.title = `${restaurant.name} — FreshBite`;
  const el = document.getElementById("menu-restaurant-header");
  el.innerHTML = `
    <div class="menu-hero">
      <img src="${restaurant.image}" alt="${restaurant.name}" data-fallback="🍴" />
      <div class="menu-hero__overlay"></div>
    </div>
    <div class="menu-hero__info container">
      <h1>${restaurant.name}</h1>
      <p class="menu-hero__cuisine">${restaurant.cuisine.join(", ")}</p>
      <div class="menu-hero__stats">
        <span class="rating-pill">★ ${restaurant.rating} (${restaurant.reviews})</span>
        <span>⏱ ${restaurant.deliveryTime} min</span>
        <span>${restaurant.priceRange}</span>
        ${restaurant.offer ? `<span class="badge-offer badge-offer--inline">${restaurant.offer}</span>` : ""}
      </div>
      <p class="menu-hero__desc">${restaurant.description}</p>
    </div>
  `;
  applyImageFallbacks(el);
}

function foodCardHTML(food) {
  return `
    <article class="food-card">
      <a href="product.html?id=${food.id}" class="food-card__media">
        <img src="${food.image}" alt="${food.name}" data-fallback="🍽️" loading="lazy" />
        <span class="diet-badge diet-badge--${food.veg ? "veg" : "nonveg"}" title="${food.veg ? "Vegetarian" : "Non-Vegetarian"}"></span>
      </a>
      <div class="food-card__body">
        <a href="product.html?id=${food.id}" class="food-card__title-row">
          <h3>${food.name}</h3>
          ${food.rating ? `<span class="rating-pill rating-pill--sm">★ ${food.rating}</span>` : ""}
        </a>
        <p class="food-card__desc">${food.description}</p>
        <div class="food-card__footer">
          <span class="food-card__price">${formatPrice(food.price)}</span>
          <button class="btn btn--primary btn--sm" data-add-food="${food.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function renderMenuTabs(restaurant) {
  const foods = getFoodsByRestaurant(restaurant.id);
  const categories = ["Recommended", ...new Set(foods.map((f) => f.category))];
  const tabsEl = document.getElementById("menu-tabs");
  tabsEl.innerHTML = categories
    .map(
      (cat) =>
        `<button class="chip ${cat === menuState.category ? "chip--active" : ""}" data-menu-cat="${cat}">${cat}</button>`
    )
    .join("");

  qsa("[data-menu-cat]", tabsEl).forEach((btn) =>
    btn.addEventListener("click", () => {
      menuState.category = btn.dataset.menuCat;
      qsa("[data-menu-cat]", tabsEl).forEach((b) => b.classList.remove("chip--active"));
      btn.classList.add("chip--active");
      renderMenuItems(restaurant);
    })
  );
}

function renderMenuItems(restaurant) {
  const foods = getFoodsByRestaurant(restaurant.id);
  const filtered =
    menuState.category === "Recommended" ? foods.filter((f) => f.isRecommended) : foods.filter((f) => f.category === menuState.category);

  const list = document.getElementById("menu-items");
  const empty = document.getElementById("menu-empty");

  if (filtered.length === 0) {
    list.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  list.innerHTML = filtered.map(foodCardHTML).join("");
  applyImageFallbacks(list);

  qsa("[data-add-food]", list).forEach((btn) =>
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.addFood), 1))
  );
}

function initMenuPage() {
  const restaurantId = getUrlParam("id");
  const restaurant = getRestaurantById(restaurantId);

  if (!restaurant) {
    document.getElementById("menu-restaurant-header").innerHTML = `
      <div class="empty-state container">
        <p>We couldn't find that restaurant.</p>
        <a href="restaurants.html" class="btn btn--primary">Browse Restaurants</a>
      </div>`;
    document.getElementById("menu-tabs").innerHTML = "";
    return;
  }

  renderRestaurantHeader(restaurant);
  renderMenuTabs(restaurant);
  renderMenuItems(restaurant);
}

document.addEventListener("DOMContentLoaded", initMenuPage);
