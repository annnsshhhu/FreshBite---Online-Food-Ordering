/* =========================================================
   FreshBite — product.js
   Powers product.html: renders one dish in full detail (image,
   description, ingredients, nutrition) with a working quantity
   selector, add-to-cart and wishlist toggle.
   ========================================================= */

let productQuantity = 1;

function renderProduct(food, restaurant) {
  document.title = `${food.name} — FreshBite`;

  document.getElementById("product-image").src = food.image;
  document.getElementById("product-image").alt = food.name;
  document.getElementById("product-image").dataset.fallback = "🍽️";

  document.getElementById("product-diet-badge").className = `diet-badge diet-badge--${food.veg ? "veg" : "nonveg"} diet-badge--lg`;
  document.getElementById("product-name").textContent = food.name;
  document.getElementById("product-restaurant").href = `menu.html?id=${restaurant.id}`;
  document.getElementById("product-restaurant").textContent = restaurant.name;
  document.getElementById("product-rating").textContent = `★ ${food.rating}`;
  document.getElementById("product-price").textContent = formatPrice(food.price);
  document.getElementById("product-description").textContent = food.description;

  document.getElementById("product-tags").innerHTML = `
    <span class="tag">${food.veg ? "Vegetarian" : "Non-Vegetarian"}</span>
    ${food.glutenFree ? `<span class="tag">Gluten-Free</span>` : ""}
    <span class="tag">${food.category}</span>
  `;

  document.getElementById("product-ingredients").innerHTML = food.ingredients.map((i) => `<li>${i}</li>`).join("");

  document.getElementById("product-nutrition").innerHTML = `
    <div class="nutrition-item"><span>${food.calories}</span><small>Calories</small></div>
    <div class="nutrition-item"><span>${food.protein}g</span><small>Protein</small></div>
    <div class="nutrition-item"><span>${food.carbs}g</span><small>Carbs</small></div>
    <div class="nutrition-item"><span>${food.fat}g</span><small>Fat</small></div>
  `;

  updateProductWishlistButton(food.id);
  applyImageFallbacks(document);
}

function updateProductWishlistButton(foodId) {
  const btn = document.getElementById("product-wishlist-btn");
  const active = isInWishlist(foodId);
  btn.classList.toggle("btn--wishlist-active", active);
  btn.innerHTML = active ? "♥ Saved to Wishlist" : "♡ Add to Wishlist";
}

function renderSimilarDishes(food) {
  const similar = FOODS.filter((f) => f.category === food.category && f.id !== food.id).slice(0, 4);
  const el = document.getElementById("similar-dishes");
  if (!el) return;
  el.innerHTML = similar
    .map(
      (f) => `
      <article class="food-card">
        <a href="product.html?id=${f.id}" class="food-card__media">
          <img src="${f.image}" alt="${f.name}" data-fallback="🍽️" loading="lazy" />
          <span class="diet-badge diet-badge--${f.veg ? "veg" : "nonveg"}"></span>
        </a>
        <div class="food-card__body">
          <a href="product.html?id=${f.id}" class="food-card__title-row"><h3>${f.name}</h3></a>
          <div class="food-card__footer">
            <span class="food-card__price">${formatPrice(f.price)}</span>
            <button class="btn btn--primary btn--sm" data-add-food="${f.id}">Add to Cart</button>
          </div>
        </div>
      </article>`
    )
    .join("");
  applyImageFallbacks(el);
  qsa("[data-add-food]", el).forEach((btn) =>
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.addFood), 1))
  );
}

function setProductQuantity(value) {
  productQuantity = Math.min(Math.max(value, 1), 20);
  document.getElementById("qty-value").textContent = productQuantity;
}

function initProductPage() {
  const foodId = getUrlParam("id");
  const food = getFoodById(foodId);

  if (!food) {
    document.getElementById("product-content").innerHTML = `
      <div class="empty-state">
        <p>We couldn't find that dish.</p>
        <a href="restaurants.html" class="btn btn--primary">Browse Restaurants</a>
      </div>`;
    return;
  }

  const restaurant = getRestaurantById(food.restaurantId);
  renderProduct(food, restaurant);
  renderSimilarDishes(food);

  document.getElementById("qty-decrease").addEventListener("click", () => setProductQuantity(productQuantity - 1));
  document.getElementById("qty-increase").addEventListener("click", () => setProductQuantity(productQuantity + 1));

  document.getElementById("add-to-cart-btn").addEventListener("click", () => {
    addToCart(food.id, productQuantity);
  });

  document.getElementById("product-wishlist-btn").addEventListener("click", () => {
    toggleWishlist(food.id);
    updateProductWishlistButton(food.id);
  });
}

document.addEventListener("DOMContentLoaded", initProductPage);
