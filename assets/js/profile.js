// profile.js — Customer Profile page logic

function renderProfile() {
  const guestBox = document.getElementById('profile-guest');
  const memberBox = document.getElementById('profile-member');
  if (!guestBox || !memberBox) return;

  const user = getCurrentUser();
  if (!user) {
    guestBox.classList.remove('d-none');
    memberBox.classList.add('d-none');
    return;
  }

  guestBox.classList.add('d-none');
  memberBox.classList.remove('d-none');

  const initials = user.fullName.split(' ').map(function (w) { return w[0]; }).slice(-2).join('').toUpperCase();
  document.getElementById('prof-avatar').textContent = initials;
  document.getElementById('prof-name').textContent = user.fullName;
  document.getElementById('prof-email').textContent = user.email;

  document.getElementById('edit-name').value = user.fullName;
  document.getElementById('edit-email').value = user.email;
  document.getElementById('edit-phone').value = user.phone;
  document.getElementById('edit-address').value = user.address;

  const tbody = document.getElementById('orders-body');
  const orders = getStorage(ORDERS_KEY, []).filter(function (o) {
    return o.userEmail === user.email;
  });

  if (orders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-3">No orders placed yet.</td></tr>';
  } else {
    tbody.innerHTML = orders.map(function (o) {
      return `
        <tr>
          <td class="fw-semibold">${o.orderId}</td>
          <td>${o.date}</td>
          <td class="small">${o.itemsText}</td>
          <td class="fw-bold text-danger">${formatPrice(o.total)}</td>
        </tr>
      `;
    }).join('');
  }
}

document.addEventListener('DOMContentLoaded', function () {
  renderProfile();

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      localStorage.removeItem(CURRENT_USER_KEY);
      window.location.href = 'login.html';
    });
  }

  const form = document.getElementById('profile-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const user = getCurrentUser();
      if (!user) return;

      const users = getStorage(USERS_KEY, []);
      for (let i = 0; i < users.length; i++) {
        if (users[i].email === user.email) {
          users[i].fullName = document.getElementById('edit-name').value.trim();
          users[i].phone = document.getElementById('edit-phone').value.trim();
          users[i].address = document.getElementById('edit-address').value.trim();
        }
      }
      saveStorage(USERS_KEY, users);
      renderProfile();
      updateHeader();
      showMessage('Profile updated.');
    });
  }
});
