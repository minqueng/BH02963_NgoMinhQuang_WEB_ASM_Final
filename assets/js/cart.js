// cart.js — Shopping Cart Logic (Add, Change Quantity, Remove, Display, Place Order)

// 1. ADD PRODUCT TO CART (called when clicking "Add to Cart" in index.html)
function addToCart(productId) {
  // Find the product in the PRODUCTS array using its productId (e.g. 'p1')
  const product = findProduct(productId);
  if (!product) return; // Stop if the product is not found

  // Get the current cart from localStorage. Return an empty array [] if it does not exist
  const cart = getStorage(CART_KEY, []);

  // CHECK IF THE PRODUCT ALREADY EXISTS: search through all items in the cart
  // If an item's id matches product.id, return that item
  // If no match is found, existingItem will be undefined
  const existingItem = cart.find(function (item) {
    return item.id === product.id;
  });

  // CHECK QUANTITY WHEN ADDING A PRODUCT:
  if (existingItem) {
    // Case 1: Product already exists -> increase its quantity by 1
    existingItem.qty += 1;
  } else {
    // Case 2: Product does not exist -> add a new item with quantity = 1 (use push)
    cart.push({
      id: product.id,
      name: product.name,
      price: product.salePrice,
      image: product.image,
      qty: 1
    });
  }

  saveStorage(CART_KEY, cart); // Save the updated cart to localStorage
  updateHeader();              // Update the cart number in the header
  showMessage('Added "' + product.name + '" to cart.'); // Show a message on the screen
}

// 2. INCREASE / DECREASE PRODUCT QUANTITY (called when clicking '+' or '-' in cart.html)
// productId: product ID | delta: +1 (increase) or -1 (decrease)
function changeQty(productId, delta) {
  // Use 'let' because the cart may be changed after removing an item
  let cart = getStorage(CART_KEY, []);

  // Find the item in the cart using its productId
  const item = cart.find(function (i) { return i.id === productId; });
  if (!item) return; // Stop if the item is not found

  // Increase or decrease the quantity (e.g. 2 + (-1) = 1)
  item.qty += delta;

  // CHECK IF QUANTITY IS 0 OR LESS: quantity cannot be 0 or negative
  if (item.qty <= 0) {
    // filter() creates a new array without the current product
    cart = cart.filter(function (i) { return i.id !== productId; });
  }

  saveStorage(CART_KEY, cart); // Save the updated cart to localStorage
  updateHeader();              // Update the cart number in the header
  renderCart();                // Update the cart display and calculate the total price
}

// 3. REMOVE A PRODUCT FROM THE CART (called when clicking "Remove")
function removeItem(productId) {
  // Remove the item with the matching productId and keep all other items
  const cart = getStorage(CART_KEY, []).filter(function (i) {
    return i.id !== productId;
  });

  saveStorage(CART_KEY, cart);
  updateHeader();
  renderCart();
  showMessage('Item removed from cart.');
}

// 4. DISPLAY CART ITEMS AND CALCULATE TOTAL PRICE (used on cart.html)
function renderCart() {
  // Get the three HTML elements used on the cart page
  const listEl = document.getElementById('cart-list');
  const emptyEl = document.getElementById('cart-empty');
  const contentEl = document.getElementById('cart-content');
  if (!listEl || !emptyEl || !contentEl) return;

  const cart = getStorage(CART_KEY, []);

  // If the cart is empty, show the empty message and hide the cart list
  if (cart.length === 0) {
    emptyEl.classList.remove('d-none');
    contentEl.classList.add('d-none');
    return;
  }

  // If the cart has items, hide the empty message and show the cart list
  emptyEl.classList.add('d-none');
  contentEl.classList.remove('d-none');

  let total = 0; // Store the total price of all items in the cart

  // map() creates an HTML block for each item, then join('') combines them into one string
  listEl.innerHTML = cart.map(function (item) {
    const lineTotal = item.price * item.qty; // Calculate the price for this item
    total += lineTotal;                      // Add this price to the cart total

    return `
      <div class="clean-card p-3 mb-3">
        <div class="row align-items-center g-3">
          <div class="col-4 col-sm-2">
            <img src="${item.image}" alt="${item.name}" width="160" height="120" class="img-fluid rounded border">
          </div>
          <div class="col-8 col-sm-5">
            <h3 class="h6 fw-bold mb-1">${item.name}</h3>
            <div class="text-danger small fw-semibold">${formatPrice(item.price)} each</div>
          </div>
          <div class="col-6 col-sm-3 text-sm-center">
            <div class="qty-box">
              <!-- The '-' button sends delta = -1, and the '+' button sends delta = 1 to changeQty -->
              <button type="button" onclick="changeQty('${item.id}', -1)">-</button>
              <span>${item.qty}</span>
              <button type="button" onclick="changeQty('${item.id}', 1)">+</button>
            </div>
          </div>
          <div class="col-6 col-sm-2 text-end">
            <div class="fw-bold mb-1">${formatPrice(lineTotal)}</div>
            <button type="button" class="btn btn-link btn-sm text-danger p-0" onclick="removeItem('${item.id}')">
              <i class="bi bi-trash me-1"></i>Remove
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Display the formatted total price ($...) in both Subtotal and Total
  document.getElementById('cart-subtotal').textContent = formatPrice(total);
  document.getElementById('cart-total').textContent = formatPrice(total);
}

// 5. PLACE AN ORDER (called when clicking "Place Order")
function placeOrder() {
  // Check if the user is logged in. If not, redirect to login.html
  const user = getCurrentUser();
  if (!user) {
    showMessage('Please login before placing an order.');
    setTimeout(function () { window.location.href = 'login.html'; }, 800);
    return;
  }

  const cart = getStorage(CART_KEY, []);
  if (cart.length === 0) return;

  // Calculate the total price and combine all product names for the order history
  let total = 0;
  const itemNames = cart.map(function (i) {
    total += i.price * i.qty;
    return i.name + ' (x' + i.qty + ')';
  }).join(', ');

  // Create a unique order ID using the last 5 digits of the current time (Date.now)
  const orders = getStorage(ORDERS_KEY, []);
  const orderId = 'NX-' + Date.now().toString().slice(-5);

  // unshift() adds the newest order to the beginning of the order list
  orders.unshift({
    orderId: orderId,
    userEmail: user.email,
    date: new Date().toISOString().slice(0, 10),
    itemsText: itemNames,
    total: total
  });

  saveStorage(ORDERS_KEY, orders); // Save the order history
  saveStorage(CART_KEY, []);       // Clear the cart after a successful order
  updateHeader();
  renderCart();

  // Show a success message with the order ID
  const successBox = document.getElementById('order-success');
  document.getElementById('order-id-text').textContent = orderId;
  successBox.classList.remove('d-none');
}

// 6. RUN WHEN cart.html IS FULLY LOADED
document.addEventListener('DOMContentLoaded', function () {
  if (!document.getElementById('cart-list')) return; // Skip if this is not the cart page
  renderCart(); // Display the cart when the page loads

  // Add a click event to the "Clear Cart" button (save an empty array [])
  const clearBtn = document.getElementById('clear-cart-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      saveStorage(CART_KEY, []);
      updateHeader();
      renderCart();
    });
  }

  // Add a click event to the "Place Order" button
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', placeOrder);
  }
});