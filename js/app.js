/* =========================================================
   FreshBite — app.js
   Renders the shared header and footer into every page (so the
   nav only has to be written once), wires up the mobile menu and
   runs the small bits of setup every page needs on load.
   ========================================================= */

const FOOTER_LINKS = {
  quick: [
    { label: "Home", href: "index.html" },
    { label: "Restaurants", href: "restaurants.html" },
    { label: "About Us", href: "about.html" },
    { label: "Contact Us", href: "contact.html" }
  ],
  categories: CATEGORIES.slice(0, 6)
};

function currentPage() {
  const path = window.location.pathname.split("/").pop();
  return path === "" ? "index.html" : path;
}

function renderHeader() {
  const mount = document.getElementById("site-header");
  if (!mount) return;

  const user = getCurrentUser();
  const page = currentPage();

  const navLink = (href, label) =>
    `<a href="${href}" class="nav__link ${page === href ? "nav__link--active" : ""}">${label}</a>`;

  mount.innerHTML = `
    <header class="header">
      <div class="header__inner container">
        <a href="index.html" class="logo">Fresh<span>Bite</span></a>

        <nav class="nav" id="primary-nav">
          ${navLink("index.html", "Home")}
          ${navLink("restaurants.html", "Restaurants")}
          ${navLink("about.html", "About")}
          ${navLink("contact.html", "Contact")}
        </nav>

        <div class="header__actions">
          <a href="account.html?tab=wishlist" class="icon-btn" aria-label="Wishlist" title="Wishlist">
            ♡<span class="badge wishlist-badge">0</span>
          </a>
          <a href="cart.html" class="icon-btn" aria-label="Cart" title="Cart">
            🛒<span class="badge cart-badge">0</span>
          </a>
          ${
            user
              ? `<a href="account.html" class="user-chip" title="${user.fullName}">
                   <span class="user-chip__avatar">${user.fullName.charAt(0).toUpperCase()}</span>
                   <span class="user-chip__name">${user.fullName.split(" ")[0]}</span>
                 </a>`
              : `<a href="login.html" class="btn btn--outline btn--sm">Login</a>`
          }
          <button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <nav class="nav nav--mobile" id="mobile-nav">
        ${navLink("index.html", "Home")}
        ${navLink("restaurants.html", "Restaurants")}
        ${navLink("about.html", "About")}
        ${navLink("contact.html", "Contact")}
        <a href="account.html?tab=wishlist" class="nav__link">Wishlist</a>
        <a href="cart.html" class="nav__link">Cart</a>
        ${user ? `<a href="account.html" class="nav__link">My Account</a>` : `<a href="login.html" class="nav__link">Login</a>`}
      </nav>
    </header>
  `;

  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobile-nav");
  hamburger.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("nav--mobile-open");
    hamburger.classList.toggle("hamburger--open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });
}

function renderFooter() {
  const mount = document.getElementById("site-footer");
  if (!mount) return;

  mount.innerHTML = `
    <footer class="footer">
      <div class="container footer__grid">
        <div class="footer__brand">
          <a href="index.html" class="logo logo--light">Fresh<span>Bite</span></a>
          <p>Good food, great mood — delivered warm, fast and with a little extra care.</p>
          <div class="footer__social">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="Twitter">𝕏</a>
          </div>
        </div>
        <div class="footer__col">
          <h4>Quick Links</h4>
          <ul>
            ${FOOTER_LINKS.quick.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}
          </ul>
        </div>
        <div class="footer__col">
          <h4>Categories</h4>
          <ul>
            ${FOOTER_LINKS.categories
              .map((c) => `<li><a href="restaurants.html?category=${c.id}">${c.icon} ${c.name}</a></li>`)
              .join("")}
          </ul>
        </div>
        <div class="footer__col">
          <h4>Customer Support</h4>
          <ul>
            <li><a href="contact.html">Help Centre</a></li>
            <li><a href="tel:+11234567890">+1 (123) 456-7890</a></li>
            <li><a href="mailto:support@freshbite.com">support@freshbite.com</a></li>
            <li><a href="contact.html">Track your Order</a></li>
          </ul>
        </div>
      </div>
      <div class="footer__bottom container">
        <p>&copy; ${new Date().getFullYear()} FreshBite. All rights reserved.</p>
      </div>
    </footer>
  `;
}

/* ---------- Home page ---------- */
function renderCategoryGrid() {
  const el = document.getElementById("category-grid");
  if (!el) return;
  el.innerHTML = CATEGORIES.map(
    (c) => `
    <a href="restaurants.html?category=${c.id}" class="category-card">
      <span class="category-card__icon">${c.icon}</span>
      <span class="category-card__label">${c.name}</span>
    </a>`
  ).join("");
}

function renderFeaturedRestaurants() {
  const el = document.getElementById("featured-restaurants");
  if (!el) return;
  const featured = [...RESTAURANTS].sort((a, b) => b.rating - a.rating).slice(0, 8);
  el.innerHTML = featured
    .map(
      (r) => `
    <article class="restaurant-card">
      <a href="menu.html?id=${r.id}" class="restaurant-card__media">
        <img src="${r.image}" alt="${r.name} restaurant" data-fallback="🍴" loading="lazy" />
        ${r.offer ? `<span class="badge-offer">${r.offer}</span>` : ""}
      </a>
      <div class="restaurant-card__body">
        <a href="menu.html?id=${r.id}" class="restaurant-card__title-row">
          <h3>${r.name}</h3>
          <span class="rating-pill">★ ${r.rating}</span>
        </a>
        <p class="restaurant-card__meta">${r.cuisine.join(", ")} • ${r.priceRange}</p>
        <p class="restaurant-card__meta muted">${r.deliveryTime} min delivery</p>
      </div>
    </article>`
    )
    .join("");
  applyImageFallbacks(el);
}

function renderPopularDishes() {
  const el = document.getElementById("popular-dishes");
  if (!el) return;
  const popular = FOODS.filter((f) => f.isRecommended).slice(0, 8);
  el.innerHTML = popular
    .map((f) => {
      const restaurant = getRestaurantById(f.restaurantId);
      return `
      <article class="food-card">
        <a href="product.html?id=${f.id}" class="food-card__media">
          <img src="${f.image}" alt="${f.name}" data-fallback="🍽️" loading="lazy" />
          <span class="diet-badge diet-badge--${f.veg ? "veg" : "nonveg"}"></span>
        </a>
        <div class="food-card__body">
          <a href="product.html?id=${f.id}" class="food-card__title-row"><h3>${f.name}</h3></a>
          <p class="restaurant-card__meta muted">${restaurant.name}</p>
          <p class="food-card__desc">${f.description}</p>
          <div class="food-card__footer">
            <span class="food-card__price">${formatPrice(f.price)}</span>
            <button class="btn btn--primary btn--sm" data-add-food="${f.id}">Add to Cart</button>
          </div>
        </div>
      </article>`;
    })
    .join("");
  applyImageFallbacks(el);
  qsa("[data-add-food]", el).forEach((btn) =>
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.addFood), 1))
  );
}

function initHeroSearch() {
  const form = document.getElementById("hero-search-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = document.getElementById("hero-search-input").value.trim();
    window.location.href = `restaurants.html${query ? `?search=${encodeURIComponent(query)}` : ""}`;
  });
}

/* ---------- Login page ---------- */
function initLoginPage() {
  const form = document.getElementById("login-form");
  if (!form) return;

  if (isLoggedIn()) {
    window.location.href = "account.html";
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const result = loginUser(email, password);

    if (!result.success) {
      showToast(result.message, "error");
      return;
    }
    showToast(result.message, "success");
    const redirect = getUrlParam("redirect");
    setTimeout(() => {
      window.location.href = redirect && redirect !== "login.html" ? redirect : "account.html";
    }, 500);
  });
}

/* ---------- Register page ---------- */
function initRegisterPage() {
  const form = document.getElementById("register-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fullName = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const phone = document.getElementById("register-phone").value.trim();
    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("register-confirm-password").value;

    if (!fullName || !email || !phone || !password) {
      showToast("Please fill in every field.", "error");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showToast("Enter a valid email address.", "error");
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      showToast("Enter a valid 10-digit phone number.", "error");
      return;
    }
    if (password.length < 6) {
      showToast("Password must be at least 6 characters.", "error");
      return;
    }
    if (password !== confirmPassword) {
      showToast("Passwords do not match.", "error");
      return;
    }

    const result = registerUser({ fullName, email, phone, password });
    if (!result.success) {
      showToast(result.message, "error");
      return;
    }
    loginUser(email, password);
    showToast(result.message, "success");
    setTimeout(() => (window.location.href = "account.html"), 500);
  });
}

/* ---------- Contact page ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !subject || !message) {
      showToast("Please fill in all required fields.", "error");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showToast("Enter a valid email address.", "error");
      return;
    }

    form.hidden = true;
    document.getElementById("contact-success").hidden = false;
    showToast("Message sent successfully!", "success");
  });

  qsa(".faq-question").forEach((btn) =>
    btn.addEventListener("click", () => btn.closest(".faq-item").classList.toggle("faq-open"))
  );
}

/* Runs on every page once the shared chrome is in place. */
function initApp() {
  renderHeader();
  renderFooter();
  updateCartBadge();
  updateWishlistBadge();
  applyImageFallbacks();

  renderCategoryGrid();
  renderFeaturedRestaurants();
  renderPopularDishes();
  initHeroSearch();

  initLoginPage();
  initRegisterPage();
  initContactForm();
}

document.addEventListener("DOMContentLoaded", initApp);
