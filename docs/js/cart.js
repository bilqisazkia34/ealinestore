// Lumina Store - Cart Page Logic

document.addEventListener('DOMContentLoaded', () => {
  const cartItemsContainer = document.getElementById('cart-items-container');
  const emptyCartScreen = document.getElementById('cart-empty-screen');
  const summaryPanel = document.getElementById('cart-summary-panel');
  const subtotalDisplay = document.getElementById('summary-subtotal');
  const taxDisplay = document.getElementById('summary-tax');
  const totalDisplay = document.getElementById('summary-total');

  function renderCartPage() {
    const cart = getCart();

    // Check if cart is empty
    if (cart.length === 0) {
      cartItemsContainer.style.display = 'none';
      summaryPanel.style.display = 'none';
      emptyCartScreen.style.display = 'flex';
      return;
    }

    // If items exist
    cartItemsContainer.style.display = 'block';
    summaryPanel.style.display = 'flex';
    emptyCartScreen.style.display = 'none';
    
    cartItemsContainer.innerHTML = '';

    cart.forEach(item => {
      const itemRow = document.createElement('div');
      itemRow.className = 'cart-item';
      itemRow.id = `cart-item-${item.id}-${item.variant.replace(/\s+/g, '-').toLowerCase()}`;
      
      const itemSubtotal = item.price * item.quantity;

      itemRow.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        
        <div class="cart-item-details">
          <h4 class="cart-item-title">${item.name}</h4>
          <span class="cart-item-variant">Warna: ${item.variant}</span>
        </div>
        
        <div class="cart-item-price">${formatRupiah(item.price)}</div>
        
        <div class="quantity-control" style="transform: scale(0.9); margin-left:-0.5rem;">
          <button class="qty-btn dec-qty-btn" aria-label="Kurangi qty">-</button>
          <input type="number" class="qty-input item-qty-input" value="${item.quantity}" min="1" max="99">
          <button class="qty-btn inc-qty-btn" aria-label="Tambahi qty">+</button>
        </div>
        
        <div class="cart-item-total">${formatRupiah(itemSubtotal)}</div>
        
        <button class="remove-cart-btn remove-item-action" aria-label="Hapus barang">🗑️</button>
      `;

      // Event Listeners for quantity adjusters
      const decBtn = itemRow.querySelector('.dec-qty-btn');
      const incBtn = itemRow.querySelector('.inc-qty-btn');
      const input = itemRow.querySelector('.item-qty-input');
      const removeBtn = itemRow.querySelector('.remove-item-action');

      decBtn.addEventListener('click', () => {
        if (item.quantity > 1) {
          updateCartQuantity(item.id, item.variant, item.quantity - 1);
          renderCartPage();
        } else {
          // If quantity becomes 0, remove the item
          if (confirm(`Hapus ${item.name} (${item.variant}) dari keranjang?`)) {
            removeFromCart(item.id, item.variant);
            renderCartPage();
          }
        }
      });

      incBtn.addEventListener('click', () => {
        if (item.quantity < 99) {
          updateCartQuantity(item.id, item.variant, item.quantity + 1);
          renderCartPage();
        }
      });

      input.addEventListener('change', (e) => {
        let val = parseInt(e.target.value);
        if (isNaN(val) || val < 1) {
          val = 1;
        } else if (val > 99) {
          val = 99;
        }
        updateCartQuantity(item.id, item.variant, val);
        renderCartPage();
      });

      removeBtn.addEventListener('click', () => {
        if (confirm(`Hapus ${item.name} (${item.variant}) dari keranjang?`)) {
          removeFromCart(item.id, item.variant);
          renderCartPage();
        }
      });

      cartItemsContainer.appendChild(itemRow);
    });

    // Update Summary billing
    calculateBilling(cart);
  }

  function calculateBilling(cart) {
    const subtotal = getCartTotal();
    const tax = Math.round(subtotal * 0.11); // PPN 11%
    const total = subtotal + tax;

    subtotalDisplay.textContent = formatRupiah(subtotal);
    taxDisplay.textContent = formatRupiah(tax);
    totalDisplay.textContent = formatRupiah(total);
  }

  // Initial render
  renderCartPage();
});
