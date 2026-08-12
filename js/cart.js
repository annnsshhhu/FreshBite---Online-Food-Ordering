/* =========================================================
   FreshBite — cart.js
   Cart and wishlist state, both persisted to localStorage so
   they survive refreshes and page navigation. A cart entry is
   simply { foodId, quantity }. Like most delivery apps, a cart
   can only hold items from one restaurant at a time.
   ========================================================= */

const DELIVERY_FEE_THRESHOLD = 25; // orders at/above this subtotal get free delivery
const DELIVERY_FEE = 2.99;
const TAX_RATE = 0.05; // 5% simulated tax
const PROMO_CODES = {
  FRESH20: 0.2, // 20% off, used by the "20% off first order" banners
  SAVE10: 0.1
};

/* ---------- Cart persistence ---------- */
function getCart() {
  return getFromLocalStorage(STORAGE_KEYS.CART, { restaurantId: null, items: [], promo: null });
}

function saveCart(cart) {
  saveToLocalStorage(STORAGE_KEYS.CART, cart);
  updateCartBadge();
}

function getCartCount() {
  return getCart().items.reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartBadge() {
  const badges = qsa(".cart-badge");
  const count = getCartCount();
  badges.forEach((badge) => {
    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
  });
}

/* Adds a food item to the cart. If the cart already has items from a
   different restaurant, the caller is asked to confirm clearing it. */
function addToCart(foodId, quantity = 1) {
  const food = getFoodById(foodId);
  if (!food) return { success: false, message: "This item is no longer available." };

  const cart = getCart();

  if (cart.items.length > 0 && cart.restaurantId !== food.restaurantId) {
    const confirmSwitch = confirm(
      "Your cart has items from another restaurant. Start a new cart and add this item instead?"
    );
    if (!confirmSwitch) return { success: false, message: "Item not added." };
    cart.items = [];
    cart.promo = null;
  }

  cart.restaurantId = food.restaurantId;
  const existing = cart.items.find((i) => i.foodId === food.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({ foodId: food.id, quantity });
  }

  saveCart(cart);
  showToast(`${food.name} added to cart`, "success");
  return { success: true };
}

function removeFromCart(foodId) {
  const cart = getCart();
  const food = getFoodById(foodId);
  cart.items = cart.items.filter((i) => i.foodId !== Number(foodId));
  if (cart.items.length === 0) {
    cart.restaurantId = null;
    cart.promo = null;
  }
  saveCart(cart);
  showToast(`${food ? food.name : "Item"} removed from cart`, "info");
}

function updateQuantity(foodId, quantity) {
  const cart = getCart();
  const item = cart.items.find((i) => i.foodId === Number(foodId));
  if (!item) return;

  if (quantity <= 0) {
    removeFromCart(foodId);
    return;
  }
  item.quantity = quantity;
  saveCart(cart);
}

function clearCart() {
  saveCart({ restaurantId: null, items: [], promo: null });
}

function applyPromoCode(code) {
  const cart = getCart();
  const normalized = code.trim().toUpperCase();
  if (!PROMO_CODES[normalized]) {
    return { success: false, message: "That promo code isn't valid." };
  }
  cart.promo = normalized;
  saveCart(cart);
  return { success: true, message: `Promo code ${normalized} applied!` };
}

function removePromoCode() {
  const cart = getCart();
  cart.promo = null;
  saveCart(cart);
}

/* Returns { items, subtotal, deliveryFee, tax, discount, total } where
   items are enriched cart rows ready to render (food details + line total). */
function calculateCartTotal() {
  const cart = getCart();
  const items = cart.items
    .map((entry) => {
      const food = getFoodById(entry.foodId);
      if (!food) return null;
      return { ...entry, food, lineTotal: food.price * entry.quantity };
    })
    .filter(Boolean);

  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
  const deliveryFee = items.length === 0 || subtotal >= DELIVERY_FEE_THRESHOLD ? 0 : DELIVERY_FEE;
  const tax = subtotal * TAX_RATE;
  const discount = cart.promo ? subtotal * PROMO_CODES[cart.promo] : 0;
  const total = Math.max(subtotal + deliveryFee + tax - discount, 0);

  return {
    items,
    restaurantId: cart.restaurantId,
    promo: cart.promo,
    subtotal,
    deliveryFee,
    tax,
    discount,
    total
  };
}

/* ---------- Wishlist ---------- */
function getWishlist() {
  return getFromLocalStorage(STORAGE_KEYS.WISHLIST, []);
}

function saveWishlist(list) {
  saveToLocalStorage(STORAGE_KEYS.WISHLIST, list);
  updateWishlistBadge();
}

function isInWishlist(foodId) {
  return getWishlist().includes(Number(foodId));
}

function toggleWishlist(foodId) {
  const food = getFoodById(foodId);
  let list = getWishlist();
  if (list.includes(Number(foodId))) {
    list = list.filter((id) => id !== Number(foodId));
    saveWishlist(list);
    showToast(`${food.name} removed from wishlist`, "info");
    return false;
  }
  list.push(Number(foodId));
  saveWishlist(list);
  showToast(`${food.name} added to wishlist`, "success");
  return true;
}

function removeFromWishlist(foodId) {
  saveWishlist(getWishlist().filter((id) => id !== Number(foodId)));
}

function moveWishlistItemToCart(foodId) {
  addToCart(foodId, 1);
  removeFromWishlist(foodId);
}

function updateWishlistBadge() {
  const badges = qsa(".wishlist-badge");
  const count = getWishlist().length;
  badges.forEach((badge) => {
    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
  });
}

/* ---------- Cart page rendering (cart.html only) ---------- */
function cartItemRowHTML(item) {
  return `
    <div class="cart-item">
      <img src="${item.food.image}" alt="${item.food.name}" data-fallback="🍽️" />
      <div>
        <h4>${item.food.name}</h4>
        <p class="muted">${formatPrice(item.food.price)} each</p>
      </div>
      <div class="qty-stepper">
        <button type="button" data-decrease="${item.foodId}" aria-label="Decrease quantity">−</button>
        <span>${item.quantity}</span>
        <button type="button" data-increase="${item.foodId}" aria-label="Increase quantity">+</button>
      </div>
      <div style="text-align:right;">
        <strong>${formatPrice(item.lineTotal)}</strong><br />
        <button class="cart-item__remove" data-remove="${item.foodId}" aria-label="Remove item">🗑</button>
      </div>
    </div>
  `;
}

function renderCartPage() {
  const wrap = document.getElementById("cart-content");
  if (!wrap) return; // not on cart.html

  const { items, subtotal, deliveryFee, tax, discount, total, promo } = calculateCartTotal();

  if (items.length === 0) {
    wrap.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet — let's fix that.</p>
        <a href="restaurants.html" class="btn btn--primary">Browse Restaurants</a>
      </div>`;
    return;
  }

  wrap.innerHTML = `
    <div class="cart-layout">
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="margin:0;">${items.reduce((s, i) => s + i.quantity, 0)} item(s) in cart</h3>
          <button class="link-btn link-btn--danger" id="clear-cart-btn">Clear Cart</button>
        </div>
        <div id="cart-items-list">${items.map(cartItemRowHTML).join("")}</div>
      </div>

      <aside class="summary-card">
        <h3>Order Summary</h3>
        <div class="summary-line"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
        <div class="summary-line"><span>Delivery Fee</span><span>${deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}</span></div>
        <div class="summary-line"><span>Tax (5%)</span><span>${formatPrice(tax)}</span></div>
        ${discount > 0 ? `<div class="summary-line"><span>Discount (${promo})</span><span>-${formatPrice(discount)}</span></div>` : ""}

        <div class="promo-row">
          <input type="text" id="promo-input" class="form-control" placeholder="Promo code (try FRESH20)" value="${promo || ""}" />
          <button class="btn btn--outline btn--sm" id="apply-promo-btn">Apply</button>
        </div>

        <div class="summary-line total"><span>Total</span><span>${formatPrice(total)}</span></div>
        <a href="checkout.html" class="btn btn--primary btn--block" style="margin-top:16px;">Proceed to Checkout</a>
      </aside>
    </div>
  `;

  applyImageFallbacks(wrap);

  document.getElementById("clear-cart-btn").addEventListener("click", () => {
    if (confirm("Remove all items from your cart?")) {
      clearCart();
      renderCartPage();
      showToast("Cart cleared", "info");
    }
  });

  document.getElementById("apply-promo-btn").addEventListener("click", () => {
    const code = document.getElementById("promo-input").value;
    if (!code.trim()) return;
    const result = applyPromoCode(code);
    showToast(result.message, result.success ? "success" : "error");
    renderCartPage();
  });

  qsa("[data-increase]", wrap).forEach((btn) =>
    btn.addEventListener("click", () => {
      const cart = getCart();
      const item = cart.items.find((i) => i.foodId === Number(btn.dataset.increase));
      updateQuantity(btn.dataset.increase, item.quantity + 1);
      renderCartPage();
    })
  );
  qsa("[data-decrease]", wrap).forEach((btn) =>
    btn.addEventListener("click", () => {
      const cart = getCart();
      const item = cart.items.find((i) => i.foodId === Number(btn.dataset.decrease));
      updateQuantity(btn.dataset.decrease, item.quantity - 1);
      renderCartPage();
    })
  );
  qsa("[data-remove]", wrap).forEach((btn) =>
    btn.addEventListener("click", () => {
      removeFromCart(btn.dataset.remove);
      renderCartPage();
    })
  );
}

document.addEventListener("DOMContentLoaded", renderCartPage);
