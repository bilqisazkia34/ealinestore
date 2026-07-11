// Lumina Store - Product Detail Interactivity

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const mainImg = document.getElementById('product-main-img');
  const categoryTag = document.getElementById('product-category');
  const titleHeader = document.getElementById('product-title');
  const ratingStars = document.getElementById('product-rating-stars');
  const reviewsCount = document.getElementById('product-reviews-count');
  const priceDisplay = document.getElementById('product-price');
  const descParagraph = document.getElementById('product-desc');
  const colorsContainer = document.getElementById('colors-container');
  const featuresContainer = document.getElementById('features-container');
  
  const qtyInput = document.getElementById('qty-input');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  const addToCartBtn = document.getElementById('add-to-cart-action');
  
  const relatedGrid = document.getElementById('related-products-grid');

  // 1. Get Product ID from URL
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  if (!productId) {
    window.location.href = 'shop.html';
    return;
  }

  // Find product details
  const product = products.find(p => p.id === productId);
  if (!product) {
    window.location.href = 'shop.html';
    return;
  }

  // 2. Populate Product UI details
  document.title = `${product.name} | Lumina Store`;
  mainImg.src = product.image;
  mainImg.alt = product.name;
  categoryTag.textContent = product.category.toUpperCase();
  titleHeader.textContent = product.name;
  priceDisplay.textContent = formatRupiah(product.price);
  descParagraph.textContent = product.description;

  // Star Rating rendering
  const ratingVal = Math.round(product.rating);
  ratingStars.textContent = '★'.repeat(ratingVal) + '☆'.repeat(5 - ratingVal);
  reviewsCount.textContent = `(${product.reviews} ulasan)`;

  // Colors variants state
  let selectedColor = product.variants.colors[0];

  // Render variant buttons
  colorsContainer.innerHTML = '';
  product.variants.colors.forEach((color, index) => {
    const btn = document.createElement('button');
    btn.className = `variant-btn ${index === 0 ? 'active' : ''}`;
    btn.textContent = color;
    btn.id = `color-variant-${color.replace(/\s+/g, '-').toLowerCase()}`;
    
    btn.addEventListener('click', () => {
      // Deactivate all sibling buttons
      colorsContainer.querySelectorAll('.variant-btn').forEach(b => b.classList.remove('active'));
      // Activate this button
      btn.classList.add('active');
      selectedColor = color;
    });

    colorsContainer.appendChild(btn);
  });

  // Render Features list
  featuresContainer.innerHTML = '';
  product.features.forEach(feature => {
    const li = document.createElement('li');
    li.textContent = feature;
    featuresContainer.appendChild(li);
  });

  // 3. Bind Quantity controls
  qtyMinus.addEventListener('click', () => {
    let val = parseInt(qtyInput.value) || 1;
    if (val > 1) {
      qtyInput.value = val - 1;
    }
  });

  qtyPlus.addEventListener('click', () => {
    let val = parseInt(qtyInput.value) || 1;
    if (val < 99) {
      qtyInput.value = val + 1;
    }
  });

  qtyInput.addEventListener('change', () => {
    let val = parseInt(qtyInput.value);
    if (isNaN(val) || val < 1) {
      qtyInput.value = 1;
    } else if (val > 99) {
      qtyInput.value = 99;
    }
  });

  // 4. Bind Add to Cart action
  addToCartBtn.addEventListener('click', () => {
    const qty = parseInt(qtyInput.value) || 1;
    addToCart(product.id, selectedColor, qty);
  });

  // 5. Render Related Products
  renderRelatedProducts();

  function renderRelatedProducts() {
    relatedGrid.innerHTML = '';
    
    // Filter matching category, excluding current product
    const related = products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 3); // max 3

    // If no related products in the same category, grab from other categories
    if (related.length === 0) {
      const backupProducts = products.filter(p => p.id !== product.id).slice(0, 3);
      related.push(...backupProducts);
    }

    related.forEach(item => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.id = `related-card-${item.id}`;
      
      card.innerHTML = `
        <div class="product-img-wrapper" onclick="window.location.href='product.html?id=${item.id}'" style="cursor: pointer;">
          <span class="product-tag">${item.category.toUpperCase()}</span>
          <img src="${item.image}" alt="${item.name}" class="product-img">
        </div>
        <div class="product-info">
          <div class="product-meta">
            <span class="product-rating">★ ${item.rating.toFixed(1)}</span>
            <span>(${item.reviews} ulasan)</span>
          </div>
          <a href="product.html?id=${item.id}" class="product-title-link">${item.name}</a>
          <div class="product-price-action">
            <span class="product-price">${formatRupiah(item.price)}</span>
            <button class="add-to-cart-btn" onclick="addToCart('${item.id}', '${item.variants.colors[0]}', 1)" aria-label="Tambah ke keranjang">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </button>
          </div>
        </div>
      `;
      relatedGrid.appendChild(card);
    });
  }
});
