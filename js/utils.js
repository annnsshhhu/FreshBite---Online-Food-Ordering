/* =========================================================
   FreshBite — utils.js
   Small, dependency-free helpers reused across every page:
   localStorage read/write, toast notifications, formatting,
   id generation and a broken-image fallback.
   ========================================================= */

const STORAGE_KEYS = {
  CART: "freshbite_cart",
  USERS: "freshbite_users",
  CURRENT_USER: "freshbite_current_user",
  ORDERS: "freshbite_orders",
  ADDRESSES: "freshbite_addresses",
  WISHLIST: "freshbite_wishlist",
  FAVORITE_RESTAURANTS: "freshbite_favorite_restaurants"
};

/* ---------- localStorage helpers ---------- */
function saveToLocalStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.error("FreshBite: could not save to localStorage", err);
    return false;
  }
}

function getFromLocalStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    console.error("FreshBite: could not read from localStorage", err);
    return fallback;
  }
}

/* ---------- Formatting ---------- */
const formatPrice = (value) => `$${Number(value).toFixed(2)}`;

const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

const formatTime = (isoString) =>
  new Date(isoString).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

/* ---------- IDs ---------- */
const generateId = (prefix = "ID") =>
  `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 9000 + 1000)}`;

/* ---------- Toast notifications ---------- */
function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  const icon = type === "success" ? "✓" : type === "error" ? "✕" : "ℹ";
  toast.innerHTML = `<span class="toast__icon">${icon}</span><span class="toast__msg"></span>`;
  toast.querySelector(".toast__msg").textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add("toast--visible"));

  setTimeout(() => {
    toast.classList.remove("toast--visible");
    toast.addEventListener("transitionend", () => toast.remove(), { once: true });
  }, 3000);
}

/* ---------- Image fallback ---------- */
/* Attaches a load-error listener to an <img> that swaps in a soft
   gradient placeholder with an emoji if the real image fails to load. */
function attachImageFallback(img, emoji = "🍽️") {
  img.addEventListener(
    "error",
    () => {
      img.classList.add("img-fallback");
      img.alt = img.alt || "Food image unavailable";
      img.src =
        "data:image/svg+xml;utf8," +
        encodeURIComponent(
          `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' fill='#FFE8D6'/><text x='50%' y='50%' font-size='64' text-anchor='middle' dominant-baseline='middle'>${emoji}</text></svg>`
        );
    },
    { once: true }
  );
}

function applyImageFallbacks(root = document) {
  root.querySelectorAll("img[data-fallback]").forEach((img) => attachImageFallback(img, img.dataset.fallback));
}

/* ---------- Address book (shared by checkout.js and account.js) ---------- */
function getAddresses() {
  return getFromLocalStorage(STORAGE_KEYS.ADDRESSES, []);
}

function saveAddresses(list) {
  saveToLocalStorage(STORAGE_KEYS.ADDRESSES, list);
}

/* Reliable named form-control access. Standard browsers support
   form.fieldName directly, but we go through form.elements so this
   also behaves consistently in stricter/older DOM implementations. */
function formField(form, name) {
  return form.elements.namedItem(name);
}

/* ---------- Misc ---------- */
function debounce(fn, delay = 250) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function qs(selector, root = document) {
  return root.querySelector(selector);
}

function qsa(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

function getUrlParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function renderStars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}
