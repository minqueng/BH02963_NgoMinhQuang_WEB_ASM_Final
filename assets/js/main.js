// main.js — Shared helper functions for all 6 pages

const USERS_KEY = 'nexo_users';
const CURRENT_USER_KEY = 'nexo_current_user';
const CART_KEY = 'nexo_cart';
const ORDERS_KEY = 'nexo_orders';

function formatPrice(amount) {
  return '$' + Number(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function getStorage(key, fallback) {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : fallback;
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getCurrentUser() {
  const email = localStorage.getItem(CURRENT_USER_KEY);
  if (!email) return null;
  const users = getStorage(USERS_KEY, []);
  return users.find(function (u) { return u.email === email; }) || null;
}

function showMessage(text) {
  let box = document.getElementById('notify-box');
  if (!box) {
    box = document.createElement('div');
    box.id = 'notify-box';
    document.body.appendChild(box);
  }
  const item = document.createElement('div');
  item.className = 'notify-item';
  item.textContent = text;
  box.appendChild(item);
  setTimeout(function () { item.remove(); }, 2500);
}

// Update cart badge count & Login/User name in the header
function updateHeader() {
  const cart = getStorage(CART_KEY, []);
  let totalQty = 0;
  for (let i = 0; i < cart.length; i++) {
    totalQty += cart[i].qty;
  }

  const cartBadge = document.getElementById('cart-count');
  if (cartBadge) cartBadge.textContent = totalQty;

  const authSlot = document.getElementById('auth-slot');
  if (!authSlot) return;

  const user = getCurrentUser();
  if (user) {
    const shortName = user.fullName.split(' ').pop();
    authSlot.innerHTML = `<a href="profile.html" class="header-link header-pill"><i class="bi bi-person-circle"></i><span>${shortName}</span></a>`;
  } else {
    authSlot.innerHTML = `<a href="login.html" class="header-link header-pill"><i class="bi bi-person"></i><span>Login</span></a>`;
  }
}

document.addEventListener('DOMContentLoaded', function () {
  updateHeader();
});
