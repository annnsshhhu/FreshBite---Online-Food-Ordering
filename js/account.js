/* =========================================================
   FreshBite — account.js
   Powers account.html: the profile card, order history, saved
   addresses (add/edit/delete/default) and wishlist, all backed
   by localStorage and scoped to the logged-in user.
   ========================================================= */

let editingAddressIndex = null;

function initTabs() {
  const tabButtons = qsa("[data-tab-target]");
  const panels = qsa("[data-tab-panel]");

  const activate = (tabName) => {
    tabButtons.forEach((b) => b.classList.toggle("tab--active", b.dataset.tabTarget === tabName));
    panels.forEach((p) => (p.hidden = p.dataset.tabPanel !== tabName));
  };

  tabButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
      activate(btn.dataset.tabTarget);
      history.replaceState(null, "", `account.html?tab=${btn.dataset.tabTarget}`);
    })
  );

  activate(getUrlParam("tab") || "profile");
}

/* ---------- Profile ---------- */
function renderProfile() {
  const user = getCurrentUser();
  document.getElementById("profile-name").value = user.fullName;
  document.getElementById("profile-email").value = user.email;
  document.getElementById("profile-phone").value = user.phone;
  document.getElementById("account-greeting").textContent = `Hi, ${user.fullName.split(" ")[0]}!`;
  document.getElementById("account-avatar").textContent = user.fullName.charAt(0).toUpperCase();
}

function initProfileForm() {
  document.getElementById("profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const fullName = document.getElementById("profile-name").value.trim();
    const phone = document.getElementById("profile-phone").value.trim();
    if (!fullName) return showToast("Name can't be empty.", "error");
    if (!/^\d{10}$/.test(phone)) return showToast("Enter a valid 10-digit phone number.", "error");

    updateCurrentUser({ fullName, phone });
    showToast("Profile updated successfully!", "success");
    renderProfile();
  });

  document.getElementById("logout-btn").addEventListener("click", () => {
    logoutUser();
    showToast("Logged out successfully.", "info");
    setTimeout(() => (window.location.href = "index.html"), 600);
  });
}

/* ---------- Order history ---------- */
function renderOrders() {
  const user = getCurrentUser();
  const orders = getFromLocalStorage(STORAGE_KEYS.ORDERS, []).filter((o) => o.userId === user.id);
  const list = document.getElementById("order-history-list");
  const empty = document.getElementById("order-history-empty");

  if (orders.length === 0) {
    list.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  const statusClass = { "Order Placed": "status--placed", Preparing: "status--preparing", "Out for Delivery": "status--transit", Delivered: "status--delivered" };

  list.innerHTML = orders
    .map(
      (o) => `
      <article class="order-card">
        <div class="order-card__header">
          <div>
            <strong>${o.id}</strong>
            <span class="muted">• ${formatDate(o.placedAt)}</span>
          </div>
          <span class="status-pill ${statusClass[o.status] || ""}">${o.status}</span>
        </div>
        <p class="order-card__restaurant">${o.restaurantName}</p>
        <ul class="order-card__items">
          ${o.items.map((i) => `<li>${i.quantity} × ${i.name}</li>`).join("")}
        </ul>
        <div class="order-card__footer">
          <span>Total: <strong>${formatPrice(o.total)}</strong></span>
          <span class="muted">ETA: ${o.estimatedDelivery}</span>
        </div>
      </article>`
    )
    .join("");
}

/* ---------- Addresses ---------- */
function renderAddressBook() {
  const addresses = getAddresses();
  const list = document.getElementById("address-book-list");
  const empty = document.getElementById("address-book-empty");

  if (addresses.length === 0) {
    list.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  list.innerHTML = addresses
    .map(
      (a, idx) => `
      <article class="address-card">
        <div>
          <strong>${a.fullName}</strong> ${a.isDefault ? '<span class="tag">Default</span>' : ""}
          <p>${a.house}, ${a.street}, ${a.city}, ${a.state} ${a.pincode}</p>
          <p class="muted">${a.phone}</p>
        </div>
        <div class="address-card__actions">
          ${!a.isDefault ? `<button class="link-btn" data-set-default="${idx}">Set Default</button>` : ""}
          <button class="link-btn" data-edit-address="${idx}">Edit</button>
          <button class="link-btn link-btn--danger" data-delete-address="${idx}">Delete</button>
        </div>
      </article>`
    )
    .join("");

  qsa("[data-set-default]", list).forEach((btn) =>
    btn.addEventListener("click", () => {
      const addresses = getAddresses().map((a, i) => ({ ...a, isDefault: i === Number(btn.dataset.setDefault) }));
      saveAddresses(addresses);
      renderAddressBook();
      showToast("Default address updated.", "success");
    })
  );

  qsa("[data-edit-address]", list).forEach((btn) =>
    btn.addEventListener("click", () => openAddressModal(Number(btn.dataset.editAddress)))
  );

  qsa("[data-delete-address]", list).forEach((btn) =>
    btn.addEventListener("click", () => {
      if (!confirm("Delete this address?")) return;
      const addresses = getAddresses().filter((_, i) => i !== Number(btn.dataset.deleteAddress));
      if (addresses.length > 0 && !addresses.some((a) => a.isDefault)) addresses[0].isDefault = true;
      saveAddresses(addresses);
      renderAddressBook();
      showToast("Address removed.", "info");
    })
  );
}

function openAddressModal(index = null) {
  editingAddressIndex = index;
  const modal = document.getElementById("address-modal");
  const form = document.getElementById("address-modal-form");
  form.reset();

  if (index !== null) {
    const address = getAddresses()[index];
    formField(form, "fullName").value = address.fullName;
    formField(form, "phone").value = address.phone;
    formField(form, "house").value = address.house;
    formField(form, "street").value = address.street;
    formField(form, "city").value = address.city;
    formField(form, "state").value = address.state;
    formField(form, "pincode").value = address.pincode;
    formField(form, "instructions").value = address.instructions || "";
  }
  modal.hidden = false;
}

function closeAddressModal() {
  document.getElementById("address-modal").hidden = true;
  editingAddressIndex = null;
}

function initAddressModal() {
  document.getElementById("add-address-btn").addEventListener("click", () => openAddressModal());
  document.getElementById("address-modal-close").addEventListener("click", closeAddressModal);
  document.getElementById("address-modal-cancel").addEventListener("click", closeAddressModal);

  document.getElementById("address-modal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    const required = ["fullName", "phone", "house", "street", "city", "state", "pincode"];
    for (const field of required) {
      if (!formField(form, field).value.trim()) return showToast("Please fill in all required fields.", "error");
    }
    if (!/^\d{10}$/.test(formField(form, "phone").value.trim())) return showToast("Enter a valid 10-digit phone number.", "error");

    const newAddress = {
      fullName: formField(form, "fullName").value.trim(),
      phone: formField(form, "phone").value.trim(),
      house: formField(form, "house").value.trim(),
      street: formField(form, "street").value.trim(),
      city: formField(form, "city").value.trim(),
      state: formField(form, "state").value.trim(),
      pincode: formField(form, "pincode").value.trim(),
      instructions: formField(form, "instructions").value.trim()
    };

    const addresses = getAddresses();
    if (editingAddressIndex !== null) {
      addresses[editingAddressIndex] = { ...addresses[editingAddressIndex], ...newAddress };
    } else {
      newAddress.isDefault = addresses.length === 0;
      addresses.push(newAddress);
    }
    saveAddresses(addresses);
    closeAddressModal();
    renderAddressBook();
    showToast("Address saved.", "success");
  });
}

/* ---------- Wishlist ---------- */
function renderAccountWishlist() {
  const ids = getWishlist();
  const list = document.getElementById("wishlist-list");
  const empty = document.getElementById("wishlist-empty");

  if (ids.length === 0) {
    list.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  list.innerHTML = ids
    .map((id) => getFoodById(id))
    .filter(Boolean)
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
            <div class="food-card__wishlist-actions">
              <button class="btn btn--primary btn--sm" data-move-cart="${f.id}">Move to Cart</button>
              <button class="link-btn link-btn--danger" data-remove-wishlist="${f.id}">Remove</button>
            </div>
          </div>
        </div>
      </article>`
    )
    .join("");

  applyImageFallbacks(list);

  qsa("[data-move-cart]", list).forEach((btn) =>
    btn.addEventListener("click", () => {
      moveWishlistItemToCart(Number(btn.dataset.moveCart));
      renderAccountWishlist();
    })
  );
  qsa("[data-remove-wishlist]", list).forEach((btn) =>
    btn.addEventListener("click", () => {
      removeFromWishlist(Number(btn.dataset.removeWishlist));
      renderAccountWishlist();
    })
  );
}

function initAccountPage() {
  if (!requireLogin()) return;

  renderProfile();
  initProfileForm();
  renderOrders();
  renderAddressBook();
  initAddressModal();
  renderAccountWishlist();
  initTabs();
}

document.addEventListener("DOMContentLoaded", initAccountPage);
