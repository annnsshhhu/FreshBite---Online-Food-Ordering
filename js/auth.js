/* =========================================================
   FreshBite — auth.js
   A frontend-only simulation of authentication. Users and the
   current session both live in localStorage. There is no real
   hashing, no server and no real security here — do not reuse
   this pattern for a production login system.
   ========================================================= */

function getUsers() {
  return getFromLocalStorage(STORAGE_KEYS.USERS, []);
}

function saveUsers(users) {
  saveToLocalStorage(STORAGE_KEYS.USERS, users);
}

function getCurrentUser() {
  return getFromLocalStorage(STORAGE_KEYS.CURRENT_USER, null);
}

function isLoggedIn() {
  return !!getCurrentUser();
}

/* Registers a new user. Returns { success, message }. */
function registerUser({ fullName, email, phone, password }) {
  const users = getUsers();
  const emailExists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (emailExists) {
    return { success: false, message: "An account with this email already exists." };
  }

  const newUser = {
    id: generateId("USR"),
    fullName,
    email,
    phone,
    password, // NOTE: plain text, simulation only — never do this in production
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);
  return { success: true, message: "Account created successfully!", user: newUser };
}

/* Logs a user in. Returns { success, message }. */
function loginUser(email, password) {
  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) {
    return { success: false, message: "Incorrect email or password." };
  }
  saveToLocalStorage(STORAGE_KEYS.CURRENT_USER, user);
  return { success: true, message: `Welcome back, ${user.fullName.split(" ")[0]}!`, user };
}

function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

/* Persists an updated profile for the logged-in user, keeping the
   users list and the current-session record in sync. */
function updateCurrentUser(updates) {
  const current = getCurrentUser();
  if (!current) return null;

  const updated = { ...current, ...updates };
  saveToLocalStorage(STORAGE_KEYS.CURRENT_USER, updated);

  const users = getUsers().map((u) => (u.id === updated.id ? updated : u));
  saveUsers(users);
  return updated;
}

/* Redirects to login.html (remembering where the user was headed) if
   nobody is logged in. Call at the top of pages that require auth. */
function requireLogin() {
  if (!isLoggedIn()) {
    const redirectTo = window.location.pathname.split("/").pop();
    window.location.href = `login.html?redirect=${encodeURIComponent(redirectTo)}`;
    return false;
  }
  return true;
}
