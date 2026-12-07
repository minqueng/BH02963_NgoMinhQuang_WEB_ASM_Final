// auth.js — JavaScript form validation for Login and Register pages

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^0[35789][0-9]{8}$/;

function setFieldState(input, errEl, isValid, message) {
  input.classList.toggle('is-valid', isValid);
  input.classList.toggle('is-invalid', !isValid);
  errEl.textContent = isValid ? '' : message;
  return isValid;
}

// Register Form Validation
function initRegister() {
  const form = document.getElementById('register-form');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const nameEl = document.getElementById('reg-name');
    const emailEl = document.getElementById('reg-email');
    const phoneEl = document.getElementById('reg-phone');
    const passEl = document.getElementById('reg-password');
    const confirmEl = document.getElementById('reg-confirm');
    const alertEl = document.getElementById('reg-alert');

    const name = nameEl.value.trim();
    const email = emailEl.value.trim().toLowerCase();
    const phone = phoneEl.value.trim();
    const password = passEl.value;
    const confirm = confirmEl.value;

    const users = getStorage(USERS_KEY, []);
    const emailTaken = users.some(function (u) { return u.email === email; });

    const okName = setFieldState(nameEl, document.getElementById('reg-name-err'), name.length >= 3, 'Name must be at least 3 characters.');
    const okEmail = setFieldState(emailEl, document.getElementById('reg-email-err'), EMAIL_REGEX.test(email) && !emailTaken, emailTaken ? 'Email is already registered.' : 'Enter a valid email address.');
    const okPhone = setFieldState(phoneEl, document.getElementById('reg-phone-err'), PHONE_REGEX.test(phone), 'Enter a valid 10-digit phone number (e.g., 0912345678).');
    const okPass = setFieldState(passEl, document.getElementById('reg-password-err'), password.length >= 6, 'Password must be at least 6 characters.');
    const okConfirm = setFieldState(confirmEl, document.getElementById('reg-confirm-err'), confirm !== '' && confirm === password, 'Passwords do not match.');

    if (!(okName && okEmail && okPhone && okPass && okConfirm)) {
      alertEl.className = 'alert alert-danger py-2 small';
      alertEl.textContent = 'Please fix the highlighted errors.';
      return;
    }

    users.push({ fullName: name, email: email, phone: phone, address: 'Hanoi, Vietnam', password: password });
    saveStorage(USERS_KEY, users);
    localStorage.setItem(CURRENT_USER_KEY, email);

    alertEl.className = 'alert alert-success py-2 small';
    alertEl.textContent = 'Registration successful! Redirecting...';
    setTimeout(function () { window.location.href = 'profile.html'; }, 800);
  });
}

// Login Form Validation
function initLogin() {
  const form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const emailEl = document.getElementById('login-email');
    const passEl = document.getElementById('login-password');
    const alertEl = document.getElementById('login-alert');

    const email = emailEl.value.trim().toLowerCase();
    const password = passEl.value;

    const okEmail = setFieldState(emailEl, document.getElementById('login-email-err'), EMAIL_REGEX.test(email), 'Enter a valid email address.');
    const okPass = setFieldState(passEl, document.getElementById('login-password-err'), password.length >= 6, 'Password must be at least 6 characters.');

    if (!(okEmail && okPass)) {
      alertEl.className = 'alert alert-danger py-2 small';
      alertEl.textContent = 'Please check your email and password.';
      return;
    }

    const users = getStorage(USERS_KEY, []);
    const user = users.find(function (u) { return u.email === email && u.password === password; });

    if (!user) {
      alertEl.className = 'alert alert-danger py-2 small';
      alertEl.textContent = 'Invalid email or password. Please try again.';
      return;
    }

    localStorage.setItem(CURRENT_USER_KEY, user.email);
    alertEl.className = 'alert alert-success py-2 small';
    alertEl.textContent = 'Login successful! Redirecting...';
    setTimeout(function () { window.location.href = 'profile.html'; }, 700);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  initRegister();
  initLogin();
});
