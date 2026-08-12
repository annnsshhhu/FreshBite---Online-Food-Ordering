/* =========================================================
   FreshBite — checkout.js
   Powers checkout.html: address entry (with save-to-address-book),
   a simulated payment method switcher, delivery time choice, a live
   order summary and final order placement. Nothing here contacts a
   real payment processor — nothing is real money.
   ========================================================= */

function renderOrderSummary() {
  const { items, subtotal, deliveryFee, tax, discount, total } = calculateCartTotal();
  const el = document.getElementById("checkout-summary-items");

  if (items.length === 0) {
    window.location.href = "cart.html";
    return;
  }

  el.innerHTML = items
    .map(
      (i) => `
      <div class="summary-line">
        <span>${i.quantity} × ${i.food.name}</span>
        <span>${formatPrice(i.lineTotal)}</span>
      </div>`
    )
    .join("");

  document.getElementById("checkout-subtotal").textContent = formatPrice(subtotal);
  document.getElementById("checkout-delivery").textContent = deliveryFee === 0 ? "Free" : formatPrice(deliveryFee);
  document.getElementById("checkout-tax").textContent = formatPrice(tax);
  document.getElementById("checkout-discount").textContent = discount > 0 ? `-${formatPrice(discount)}` : formatPrice(0);
  document.getElementById("checkout-total").textContent = formatPrice(total);
}

function renderSavedAddresses() {
  const addresses = getAddresses();
  const wrap = document.getElementById("saved-addresses");
  if (!wrap) return;

  if (addresses.length === 0) {
    wrap.innerHTML = `<p class="muted">No saved addresses yet — fill the form below and check "Save this address".</p>`;
    return;
  }

  wrap.innerHTML = addresses
    .map(
      (a, idx) => `
      <label class="address-option">
        <input type="radio" name="saved-address" value="${idx}" ${a.isDefault ? "checked" : ""} />
        <div>
          <strong>${a.fullName}</strong> ${a.isDefault ? '<span class="tag">Default</span>' : ""}
          <p>${a.house}, ${a.street}, ${a.city}, ${a.state} ${a.pincode}</p>
          <p class="muted">${a.phone}</p>
        </div>
      </label>`
    )
    .join("");

  qsa('input[name="saved-address"]', wrap).forEach((radio) =>
    radio.addEventListener("change", () => fillAddressForm(addresses[Number(radio.value)]))
  );

  const defaultAddress = addresses.find((a) => a.isDefault) || addresses[0];
  fillAddressForm(defaultAddress);
}

function fillAddressForm(address) {
  if (!address) return;
  const form = document.getElementById("checkout-form");
  formField(form, "fullName").value = address.fullName;
  formField(form, "phone").value = address.phone;
  formField(form, "house").value = address.house;
  formField(form, "street").value = address.street;
  formField(form, "city").value = address.city;
  formField(form, "state").value = address.state;
  formField(form, "pincode").value = address.pincode;
  formField(form, "instructions").value = address.instructions || "";
}

function initPaymentMethodToggle() {
  const radios = qsa('input[name="payment-method"]');
  const cardFields = document.getElementById("card-fields");
  const upiFields = document.getElementById("upi-fields");

  const update = () => {
    const selected = radios.find((r) => r.checked)?.value;
    cardFields.hidden = selected !== "card";
    upiFields.hidden = selected !== "upi";
  };

  radios.forEach((r) => r.addEventListener("change", update));
  update();
}

function initDeliveryTimeToggle() {
  const radios = qsa('input[name="delivery-time"]');
  const scheduleField = document.getElementById("schedule-time-field");
  const update = () => {
    const selected = radios.find((r) => r.checked)?.value;
    scheduleField.hidden = selected !== "schedule";
  };
  radios.forEach((r) => r.addEventListener("change", update));
  update();
}

function validateAddressForm(form) {
  const required = ["fullName", "phone", "house", "street", "city", "state", "pincode"];
  for (const field of required) {
    if (!formField(form, field).value.trim()) {
      showToast(`Please fill in ${field.replace(/([A-Z])/g, " $1").toLowerCase()}.`, "error");
      formField(form, field).focus();
      return false;
    }
  }
  if (!/^\d{10}$/.test(formField(form, "phone").value.trim())) {
    showToast("Enter a valid 10-digit phone number.", "error");
    formField(form, "phone").focus();
    return false;
  }
  if (!/^\d{4,6}$/.test(formField(form, "pincode").value.trim())) {
    showToast("Enter a valid pincode.", "error");
    formField(form, "pincode").focus();
    return false;
  }
  return true;
}

function validatePaymentForm() {
  const method = qsa('input[name="payment-method"]').find((r) => r.checked)?.value;
  if (method === "card") {
    const num = document.getElementById("card-number").value.replace(/\s/g, "");
    const expiry = document.getElementById("card-expiry").value;
    const cvv = document.getElementById("card-cvv").value;
    if (!/^\d{16}$/.test(num)) return showToast("Enter a valid 16-digit card number.", "error"), false;
    if (!/^\d{2}\/\d{2}$/.test(expiry)) return showToast("Enter expiry as MM/YY.", "error"), false;
    if (!/^\d{3}$/.test(cvv)) return showToast("Enter a valid 3-digit CVV.", "error"), false;
  }
  if (method === "upi") {
    const upiId = document.getElementById("upi-id").value.trim();
    if (!/^[\w.-]+@[\w.-]+$/.test(upiId)) return showToast("Enter a valid UPI ID (e.g. name@bank).", "error"), false;
  }
  return true;
}

function placeOrder(e) {
  e.preventDefault();
  const form = document.getElementById("checkout-form");
  if (!validateAddressForm(form)) return;
  if (!validatePaymentForm()) return;

  const address = {
    fullName: formField(form, "fullName").value.trim(),
    phone: formField(form, "phone").value.trim(),
    house: formField(form, "house").value.trim(),
    street: formField(form, "street").value.trim(),
    city: formField(form, "city").value.trim(),
    state: formField(form, "state").value.trim(),
    pincode: formField(form, "pincode").value.trim(),
    instructions: formField(form, "instructions").value.trim(),
    isDefault: false
  };

  if (document.getElementById("save-address-checkbox").checked) {
    const addresses = getAddresses();
    addresses.push({ ...address, isDefault: addresses.length === 0 });
    saveAddresses(addresses);
  }

  const paymentMethod = qsa('input[name="payment-method"]').find((r) => r.checked)?.value;
  const deliveryTimeChoice = qsa('input[name="delivery-time"]').find((r) => r.checked)?.value;
  const scheduledTime = deliveryTimeChoice === "schedule" ? document.getElementById("schedule-time").value : null;

  const { items, subtotal, deliveryFee, tax, discount, total, restaurantId } = calculateCartTotal();
  const restaurant = getRestaurantById(restaurantId);
  const user = getCurrentUser();

  const order = {
    id: generateId("FB"),
    userId: user.id,
    restaurantName: restaurant ? restaurant.name : "FreshBite",
    items: items.map((i) => ({ name: i.food.name, quantity: i.quantity, price: i.food.price })),
    address,
    paymentMethod,
    deliveryTimeChoice,
    scheduledTime,
    subtotal,
    deliveryFee,
    tax,
    discount,
    total,
    status: "Order Placed",
    placedAt: new Date().toISOString(),
    estimatedDelivery: restaurant ? `${restaurant.deliveryTime}-${restaurant.deliveryTime + 10} min` : "30-40 min"
  };

  const orders = getFromLocalStorage(STORAGE_KEYS.ORDERS, []);
  orders.unshift(order);
  saveToLocalStorage(STORAGE_KEYS.ORDERS, orders);

  clearCart();
  showOrderConfirmation(order);
}

function showOrderConfirmation(order) {
  document.getElementById("checkout-form-section").hidden = true;
  document.getElementById("order-confirmation").hidden = false;
  document.getElementById("confirmation-order-id").textContent = order.id;
  document.getElementById("confirmation-eta").textContent = order.estimatedDelivery;
  document.getElementById("confirmation-total").textContent = formatPrice(order.total);
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast("Order placed successfully!", "success");
}

function initCheckoutPage() {
  if (!requireLogin()) return;

  const cart = getCart();
  if (cart.items.length === 0) {
    window.location.href = "cart.html";
    return;
  }

  renderOrderSummary();
  renderSavedAddresses();
  initPaymentMethodToggle();
  initDeliveryTimeToggle();

  document.getElementById("checkout-form").addEventListener("submit", placeOrder);
}

document.addEventListener("DOMContentLoaded", initCheckoutPage);
