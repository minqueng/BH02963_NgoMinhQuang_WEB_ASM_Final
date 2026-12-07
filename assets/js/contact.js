// contact.js — Contact form validation

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const nameEl = document.getElementById('ct-name');
    const emailEl = document.getElementById('ct-email');
    const msgEl = document.getElementById('ct-message');
    const alertEl = document.getElementById('contact-alert');

    const okName = nameEl.value.trim().length >= 3;
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailEl.value.trim());
    const okMsg = msgEl.value.trim().length >= 10;

    nameEl.classList.toggle('is-invalid', !okName);
    emailEl.classList.toggle('is-invalid', !okEmail);
    msgEl.classList.toggle('is-invalid', !okMsg);

    if (!(okName && okEmail && okMsg)) {
      alertEl.className = 'alert alert-danger py-2 small';
      alertEl.textContent = 'Please fill in all fields accurately.';
      return;
    }

    form.reset();
    alertEl.className = 'alert alert-success py-2 small';
    alertEl.textContent = 'Thank you! Nexo Support has received your message.';
  });
});
