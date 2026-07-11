// Lumina Store Global Application State & Cart Manager

// Formatter mata uang Rupiah
function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(angka);
}

// Mengambil keranjang dari localStorage
function getCart() {
  const cart = localStorage.getItem('lumina_cart');
  return cart ? JSON.parse(cart) : [];
}

// Menyimpan keranjang ke localStorage
function saveCart(cart) {
  localStorage.setItem('lumina_cart', JSON.stringify(cart));
  updateCartBadge();
}

// Menambahkan produk ke keranjang
function addToCart(productId, variant, quantity = 1) {
  // Cari detail produk dari database (array 'products' harus di-load sebelum script ini)
  const productDetail = products.find(p => p.id === productId);
  if (!productDetail) return false;

  let cart = getCart();
  
  // Periksa apakah produk dengan varian yang sama sudah ada di keranjang
  const existingItemIndex = cart.findIndex(item => item.id === productId && item.variant === variant);

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({
      id: productId,
      name: productDetail.name,
      price: productDetail.price,
      image: productDetail.image,
      variant: variant,
      quantity: quantity
    });
  }

  saveCart(cart);
  showToast(`${productDetail.name} (${variant}) berhasil ditambahkan ke keranjang!`);
  return true;
}

// Memperbarui kuantitas produk di keranjang
function updateCartQuantity(productId, variant, quantity) {
  let cart = getCart();
  const itemIndex = cart.findIndex(item => item.id === productId && item.variant === variant);

  if (itemIndex > -1) {
    if (quantity <= 0) {
      cart.splice(itemIndex, 1);
    } else {
      cart[itemIndex].quantity = quantity;
    }
    saveCart(cart);
    return true;
  }
  return false;
}

// Menghapus produk dari keranjang
function removeFromCart(productId, variant) {
  let cart = getCart();
  const newCart = cart.filter(item => !(item.id === productId && item.variant === variant));
  saveCart(newCart);
  showToast("Produk berhasil dihapus dari keranjang.");
}

// Mengosongkan keranjang belanja
function clearCart() {
  saveCart([]);
}

// Mendapatkan total jumlah item di keranjang
function getCartCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
}

// Mendapatkan total harga belanjaan
function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Memperbarui badge keranjang belanja di header
function updateCartBadge() {
  const badge = document.querySelector('.cart-badge');
  if (badge) {
    const count = getCartCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}

// Fungsi toast notifikasi kustom
function showToast(message) {
  // Hapus toast lama jika ada
  const oldToast = document.querySelector('.custom-toast');
  if (oldToast) oldToast.remove();

  const toast = document.createElement('div');
  toast.className = 'custom-toast';
  toast.innerHTML = `
    <div style="display:flex; align-items:center; gap:0.75rem;">
      <span style="color:#fbbf24;">✦</span>
      <span>${message}</span>
    </div>
  `;

  // Suntikkan style toast secara dinamis untuk efisiensi
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    background: 'rgba(22, 26, 33, 0.95)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    color: '#f8fafc',
    padding: '1rem 1.5rem',
    borderRadius: '10px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
    zIndex: '9999',
    fontSize: '0.9rem',
    fontWeight: '500',
    animation: 'slideUp 0.3s ease forwards',
    maxWidth: '350px'
  });

  // Tambahkan animasi keyframe secara dinamis jika belum ada
  if (!document.getElementById('toast-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'toast-styles';
    styleSheet.textContent = `
      @keyframes slideUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(styleSheet);
  }

  document.body.appendChild(toast);

  // Hilangkan toast setelah 3.5 detik
  setTimeout(() => {
    toast.style.animation = 'slideUp 0.3s ease reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Inisialisasi saat halaman selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  
  // Set link active di header berdasarkan nama file halaman saat ini
  const currentPath = window.location.pathname;
  const pageName = currentPath.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === pageName) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});
