// ── CART FUNCTIONS ──

// Cart localStorage se lao
function getCart() {
  return JSON.parse(localStorage.getItem('velureCart')) || [];
}

// Cart save karo
function saveCart(cart) {
  localStorage.setItem('velureCart', JSON.stringify(cart));
}

// ── PRODUCT ADD KARO CART MEIN ──
function addToCart(id, name, price, image) {
  const cart = getCart();

  // Check karo product pehle se hai ya nahi
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    // Pehle se hai toh quantity barha do
    existingItem.quantity += 1;
  } else {
    // Naya item add karo
    cart.push({
      id: id,
      name: name,
      price: price,
      image: image,
      quantity: 1
    });
  }

  saveCart(cart);
  updateCartCount();
  showCartNotification(name);
}

// ── CART SE ITEM HATAO ──
function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== id);
  saveCart(cart);
  updateCartCount();
}

// ── QUANTITY UPDATE KARO ──
function updateQuantity(id, newQuantity) {
  const cart = getCart();
  const item = cart.find(item => item.id === id);

  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(id);
    } else {
      item.quantity = newQuantity;
      saveCart(cart);
      updateCartCount();
    }
  }
}

// ── CART TOTAL CALCULATE KARO ──
function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// ── CART COUNT UPDATE ──
function updateCartCount() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCount = document.getElementById('cart-count');
  if (cartCount) {
    cartCount.textContent = totalItems;
  }
}

// ── NOTIFICATION SHOW KARO ──
function showCartNotification(productName) {
  // Purani notification hatao
  const oldNotif = document.querySelector('.cart-notification');
  if (oldNotif) oldNotif.remove();

  // Nayi notification banao
  const notif = document.createElement('div');
  notif.className = 'cart-notification';
  notif.innerHTML = `
    <span>✓</span>
    <p>${productName} cart mein add ho gaya!</p>
  `;

  // Style
  notif.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    background: var(--gold);
    color: var(--black);
    padding: 1rem 1.5rem;
    font-family: var(--sans);
    font-size: 0.82rem;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 0.7rem;
    z-index: 9999;
    animation: slideIn 0.3s ease;
  `;

  document.body.appendChild(notif);

  // 3 second baad hatao
  setTimeout(() => {
    notif.style.opacity = '0';
    notif.style.transition = 'opacity 0.3s';
    setTimeout(() => notif.remove(), 300);
  }, 3000);
}

// ── CART CLEAR KARO ──
function clearCart() {
  localStorage.removeItem('velureCart');
  updateCartCount();
}

// Page load pe count update
updateCartCount();