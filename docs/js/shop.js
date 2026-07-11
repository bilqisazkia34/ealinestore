// Lumina Store - Shop/Catalog Page Logic

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const searchBox = document.getElementById('search-box');
  const categoryRadios = document.getElementsByName('category-group');
  const priceSlider = document.getElementById('price-slider');
  const priceDisplay = document.getElementById('price-display');
  const sortBox = document.getElementById('sort-box');
  const productsGrid = document.getElementById('shop-products-grid');
  const productCountDisplay = document.getElementById('product-count');
  const emptyState = document.getElementById('shop-empty-state');

  // Load category from URL query parameters (e.g., ?category=audio)
  const urlParams = new URLSearchParams(window.location.search);
  const categoryParam = urlParams.get('category');
  
  if (categoryParam) {
    const matchingRadio = Array.from(categoryRadios).find(radio => radio.value === categoryParam);
    if (matchingRadio) {
      matchingRadio.checked = true;
    }
  }

  // Render product cards to shop grid
  function renderProducts(items) {
    productsGrid.innerHTML = '';
    
    if (items.length === 0) {
      productsGrid.style.display = 'none';
      emptyState.style.display = 'flex';
      return;
    }

    productsGrid.style.display = 'grid';
    emptyState.style.display = 'none';

    items.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.id = `product-card-${product.id}`;
      
      card.innerHTML = `
        <div class="product-img-wrapper" onclick="window.location.href='product.html?id=${product.id}'" style="cursor: pointer;">
          <span class="product-tag">${product.category.toUpperCase()}</span>
          <img src="${product.image}" alt="${product.name}" class="product-img">
        </div>
        <div class="product-info">
          <div class="product-meta">
            <span class="product-rating">★ ${product.rating.toFixed(1)}</span>
            <span>(${product.reviews} ulasan)</span>
          </div>
          <a href="product.html?id=${product.id}" class="product-title-link">${product.name}</a>
          <div class="product-price-action">
            <span class="product-price">${formatRupiah(product.price)}</span>
            <button class="add-to-cart-btn" onclick="addToCart('${product.id}', '${product.variants.colors[0]}', 1)" aria-label="Tambah ke keranjang">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </button>
          </div>
        </div>
      `;
      productsGrid.appendChild(card);
    });
  }

  // Filter and sort core logic
  function applyFilters() {
    let filteredList = [...products];

    // 1. Search Filter
    const searchQuery = searchBox.value.trim().toLowerCase();
    if (searchQuery) {
      filteredList = filteredList.filter(product => 
        product.name.toLowerCase().includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery)
      );
    }

    // 2. Category Filter
    const selectedCategoryRadio = Array.from(categoryRadios).find(radio => radio.checked);
    const selectedCategory = selectedCategoryRadio ? selectedCategoryRadio.value : 'all';
    if (selectedCategory !== 'all') {
      filteredList = filteredList.filter(product => product.category === selectedCategory);
    }

    // 3. Price Filter
    const maxPrice = parseInt(priceSlider.value);
    filteredList = filteredList.filter(product => product.price <= maxPrice);

    // 4. Sorting
    const sortValue = sortBox.value;
    if (sortValue === 'price-asc') {
      filteredList.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-desc') {
      filteredList.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'rating-desc') {
      filteredList.sort((a, b) => b.rating - a.rating);
    }

    // Update count indicator
    productCountDisplay.textContent = `Menampilkan ${filteredList.length} produk`;

    // Render results
    renderProducts(filteredList);
  }

  // Event Listeners
  searchBox.addEventListener('input', applyFilters);
  
  categoryRadios.forEach(radio => {
    radio.addEventListener('change', applyFilters);
  });

  priceSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    // Format slider display
    priceDisplay.textContent = formatRupiah(val);
    applyFilters();
  });

  sortBox.addEventListener('change', applyFilters);

  // Global reset function
  window.resetFilters = function() {
    searchBox.value = '';
    
    // Check "All Products" radio
    categoryRadios.forEach(radio => {
      radio.checked = radio.value === 'all';
    });

    // Reset price slider to max
    priceSlider.value = priceSlider.max;
    priceDisplay.textContent = formatRupiah(priceSlider.max);

    // Reset sorting
    sortBox.value = 'default';

    applyFilters();
  };

  // Initial Run
  applyFilters();
});
