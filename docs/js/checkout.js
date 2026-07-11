// Lumina Store - Checkout Logic

document.addEventListener('DOMContentLoaded', () => {
  const checkoutItemsContainer = document.getElementById('checkout-items-container');
  const subtotalDisplay = document.getElementById('checkout-subtotal');
  const shippingDisplay = document.getElementById('checkout-shipping');
  const taxDisplay = document.getElementById('checkout-tax');
  const totalDisplay = document.getElementById('checkout-total');
  const courierSelect = document.getElementById('shipping-courier');
  const paymentOptions = document.querySelectorAll('.payment-card-option');
  
  const cart = getCart();

  // 1. Prevent checkout if cart is empty
  if (cart.length === 0) {
    alert("Keranjang belanja Anda kosong. Silakan tambahkan produk terlebih dahulu.");
    window.location.href = 'shop.html';
    return;
  }

  // 2. Render Checkout Product items (Mini list)
  function renderCheckoutSummary() {
    checkoutItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
      const row = document.createElement('div');
      row.className = 'checkout-item-row';
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="checkout-item-info">
          <span class="checkout-item-name">${item.name}</span>
          <span class="checkout-item-qty-price">${item.quantity}x - ${item.variant}</span>
        </div>
        <span class="checkout-item-price">${formatRupiah(item.price * item.quantity)}</span>
      `;
      checkoutItemsContainer.appendChild(row);
    });
  }

  // 3. Recalculate billing based on selected Courier
  let shippingCost = 0;

  function calculateCheckoutBilling() {
    const subtotal = getCartTotal();
    
    // Courier Cost Map
    const courierVal = courierSelect.value;
    if (courierVal === 'jne-reg') {
      shippingCost = 15000;
    } else if (courierVal === 'jnt-reg') {
      shippingCost = 12000;
    } else if (courierVal === 'sicepat-best') {
      shippingCost = 25000;
    } else {
      shippingCost = 0;
    }

    const tax = Math.round(subtotal * 0.11); // PPN 11%
    const total = subtotal + shippingCost + tax;

    subtotalDisplay.textContent = formatRupiah(subtotal);
    shippingDisplay.textContent = shippingCost === 0 ? 'Pilih kurir' : formatRupiah(shippingCost);
    taxDisplay.textContent = formatRupiah(tax);
    totalDisplay.textContent = formatRupiah(total);
  }

  // Bind courier selection change
  courierSelect.addEventListener('change', calculateCheckoutBilling);

  // 4. Highlight payment option selection
  paymentOptions.forEach(card => {
    card.addEventListener('click', () => {
      paymentOptions.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    });
  });

  // 5. Checkout execution logic
  window.processCheckout = function() {
    const name = document.getElementById('shipping-name').value.trim();
    const email = document.getElementById('shipping-email').value.trim();
    const phone = document.getElementById('shipping-phone').value.trim();
    const address = document.getElementById('shipping-address').value.trim();
    const city = document.getElementById('shipping-city').value.trim();
    const zip = document.getElementById('shipping-zip').value.trim();
    const courier = courierSelect.value;

    if (!name || !email || !phone || !address || !city || !zip || !courier) {
      alert("Harap lengkapi semua kolom pengiriman!");
      return;
    }

    // Generate random Invoice ID
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const invoiceId = `LUM-${new Date().getFullYear()}-${randomNum}`;
    
    // Get courier display name
    const courierText = courierSelect.options[courierSelect.selectedIndex].text;
    
    // Get payment type display name
    const selectedPayRadio = document.querySelector('input[name="payment-method-group"]:checked');
    const paymentCard = selectedPayRadio.closest('.payment-card-option');
    const paymentText = paymentCard.querySelector('.payment-title').textContent;

    const subtotal = getCartTotal();
    const tax = Math.round(subtotal * 0.11);
    const total = subtotal + shippingCost + tax;

    // Collect order details
    const orderDetails = {
      invoiceId: invoiceId,
      date: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }),
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      shippingAddress: `${address}, ${city}, ${zip}`,
      courierName: courierText.split(' - ')[0],
      paymentMethod: paymentText,
      subtotal: subtotal,
      shipping: shippingCost,
      tax: tax,
      total: total,
      items: cart
    };

    // Save order data to localStorage
    localStorage.setItem('lumina_last_order', JSON.stringify(orderDetails));

    // Clear cart state
    clearCart();

    // Redirect to success page
    window.location.href = 'order-success.html';
  };

  // Initial runs
  renderCheckoutSummary();
  calculateCheckoutBilling();
});
