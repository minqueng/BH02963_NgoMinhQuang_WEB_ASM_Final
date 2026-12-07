// products.js — Product list, category filter, and search

const PRODUCTS = [
  {
    id: 'p1',
    name: 'Intel Core i7-14700KF I RTX 4070 Ti SUPER Gaming PC',
    category: 'Gaming PC',
    originalPrice: 2199.00,
    salePrice: 1899.00,
    warranty: '36 Months',
    image: 'assets/img/intel-core-i7-14700kf-rtx-4070-ti-super-gaming-pc.jpg',
    imageClass: 'product-thumb-img--compact',
    specs: ['Core i7-14700KF', 'RTX 4070 Ti SUPER', '32GB DDR5', '1TB NVMe']
  },
  {
    id: 'p2',
    name: 'ASUS ROG Strix GeForce RTX 4080 Super 16GB',
    category: 'Graphics Cards',
    originalPrice: 1399.00,
    salePrice: 1249.99,
    warranty: '36 Months',
    image: 'assets/img/gpu-rtx4080s.webp',
    imageClass: 'product-thumb-img--compact',
    specs: ['16GB GDDR6X', '2640 MHz', 'Triple Fan', 'PCIe 4.0']
  },
  {
    id: 'p3',
    name: 'ASUS ROG Strix G16 Gaming Laptop (i9 / RTX 4070)',
    category: 'Gaming Laptops',
    originalPrice: 2099.00,
    salePrice: 1799.00,
    warranty: '24 Months',
    image: 'assets/img/laptop-rog-strix.jpg',
    specs: ['i9-14900HX', 'RTX 4070 8GB', '16GB DDR5', '16" 240Hz']
  },
  {
    id: 'p4',
    name: 'LG UltraGear 27" QHD 240Hz OLED Monitor',
    category: 'Monitors',
    originalPrice: 999.00,
    salePrice: 799.00,
    warranty: '24 Months',
    image: 'assets/img/monitor-oled-240hz.jpg',
    specs: ['27" OLED', '2K QHD', '240Hz', '0.03ms']
  },
  {
    id: 'p5',
    name: 'Wooting 60HE+ Rapid Trigger Keyboard',
    category: 'Gaming Gear',
    originalPrice: 219.00,
    salePrice: 189.99,
    warranty: '24 Months',
    image: 'assets/img/kb-wooting-60he.jpg',
    specs: ['60% Compact', 'Hall Effect', 'Rapid Trigger', 'USB-C']
  }
];

let currentCategory = 'All';

function findProduct(id) {
  return PRODUCTS.find(function (p) { return p.id === id; });
}

function renderProducts(keyword) {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  const text = (keyword || '').toLowerCase();
  const list = PRODUCTS.filter(function (p) {
    const matchCat = currentCategory === 'All' || p.category === currentCategory;
    const matchText = !text || p.name.toLowerCase().includes(text) || p.category.toLowerCase().includes(text);
    return matchCat && matchText;
  });

  if (list.length === 0) {
    grid.innerHTML = '<div class="col-12 text-center py-4 text-muted">No matching products found.</div>';
    return;
  }

  grid.innerHTML = list.map(function (p) {
    const discount = Math.round(((p.originalPrice - p.salePrice) / p.originalPrice) * 100);
    const specsHtml = p.specs.map(function (s) {
      return `<span><i class="bi bi-check2 text-danger me-1"></i>${s}</span>`;
    }).join('');

    return `
      <div class="col-sm-6 col-lg-4">
        <article class="product-card">
          <div class="product-thumb">
            <span class="fast-tag">In Stock</span>
            <img class="${p.imageClass || ''}" src="${p.image}" alt="${p.name}" width="800" height="600">
          </div>
          <h3 class="product-name">${p.name}</h3>
          <div class="spec-box">${specsHtml}</div>
          <div class="mt-auto">
            <div class="d-flex align-items-center gap-2 mb-1">
              <span class="price-old">${formatPrice(p.originalPrice)}</span>
              <span class="discount-badge">-${discount}%</span>
            </div>
            <div class="price-sale mb-2">${formatPrice(p.salePrice)}</div>
            <div class="small text-muted mb-2">Warranty: ${p.warranty}</div>
            <button type="button" class="btn btn-nexo btn-sm w-100" onclick="addToCart('${p.id}')">
              <i class="bi bi-cart-plus me-1"></i>Add to Cart
            </button>
          </div>
        </article>
      </div>
    `;
  }).join('');
}

function filterCategory(category) {
  currentCategory = category;
  document.querySelectorAll('.cat-btn').forEach(function (btn) {
    btn.classList.toggle('active', btn.dataset.category === category);
  });
  const searchInput = document.getElementById('search-input');
  renderProducts(searchInput ? searchInput.value : '');
}

document.addEventListener('DOMContentLoaded', function () {
  if (!document.getElementById('product-grid')) return;

  renderProducts('');

  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      renderProducts(this.value);
    });
  }
});
