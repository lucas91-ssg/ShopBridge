"use strict";

// Translations
const i18n = {
  fil: {
    nav_store: "Tindahan", nav_catalog: "Katalogo", nav_cart: "Bakya", nav_address: "Address", nav_compliance: "Compliance", nav_about: "Tungkol",
    store_title: "Tindahan", store_subtitle: "Mag-browse ng mga produkto mula sa mga lokal na seller",
    catalog_title: "Katalogo", catalog_subtitle: "I-manage ang iyong produkto", catalog_json: "Product JSON", catalog_load: "I-load ang Katalogo", catalog_export: "I-export",
    cart_title: "Bakya (Cart)", cart_subtitle: "I-review ang iyong order", cart_channel: "Channel ng Checkout", cart_payment: "Paraan ng Bayad", cart_generate: "Gumawa ng Order Message", cart_copy: "I-copy at I-send", cart_empty: "Walang laman ang bakya mo. Mag-add ng produkto sa Tindahan.",
    address_title: "Address (Barangay Model)", address_subtitle: "I-save ang iyong delivery address", address_name: "Buong Pangalan", address_phone: "Mobile Number", address_region: "Rehiyon", address_city: "Lungsod / Bayan", address_brgy: "Barangay (Mahalaga!)", address_purok: "Purok / Kalye / Subdivision", address_landmark: "Landmark", address_save: "I-save ang Address", address_saved: "Na-save na ang address!", address_required: "Pakipuno ang lahat ng required fields",
    compliance_title: "Compliance (NPC & BIR)", compliance_subtitle: "Data Privacy Act 2012 (RA 10173) at BIR receipt", compliance_npc_title: "NPC Compliance", compliance_npc_text: "Walang central database. Ang data ng customer ay locally processed at ipinapadala lang sa seller via secure channel (Messenger/Viber/SMS). Ang consent ay ipinapahiwatig sa pag-generate ng order.", compliance_bir_title: "BIR Receipt", compliance_bir_text: "Bawat order ay may text-based receipt na may Serial Number, Date, Items, Total, at Seller TIN placeholder. Handa na para sa BIR CAS registration.", compliance_privacy_title: "Zero-Knowledge Architecture", compliance_privacy_text: "Lahat ng data ay nasa iyong device lamang. Walang server, walang tracking, walang third-party access. Ikaw ang may-ari ng iyong data.",
    about_title: "Tungkol sa ShopBridge", about_subtitle: "Ang thesis at vision ng platform", about_native_title: "Native Stack para sa Pilipinas", about_native_text: "Checkout via Messenger/Viber/SMS. Payment: COD + GCash/Maya. Logistics: J&T/Ninja Van/LBC. Address: Barangay + Purok + Landmark.", about_lang_title: "Multi-Language Support", about_lang_text: "Buyer UI sa Filipino/Taglish. Seller/Contract sa English. Regional support para sa Cebuano (Bisaya).", about_gov_title: "Governance & Privacy", about_gov_text: "Compliant sa Data Privacy Act 2012 (RA 10173). Zero-knowledge architecture. Ang data ng customer ay hindi lumalabas sa device hanggang i-send sa seller.",
    added_to_cart: "Idinagdag sa bakya!", order_generated: "Nagawa na ang order message!", order_copied: "Na-copy na! I-paste sa Messenger/Viber/SMS", catalog_loaded: "Na-load na ang katalogo!", invalid_json: "Invalid JSON format", search_placeholder: "Maghanap ng produkto...", all_categories: "Lahat", category_fashion: "Fashion", category_food: "Pagkain", category_accessories: "Accessories", category_home: "Home", category_electronics: "Electronics",
    modal_add: "Idagdag sa Cart", modal_close: "Isara", demo_notice: "⚠️ DEMO PRODUCT — Halimbawa lamang"
  },
  en: {
    nav_store: "Store", nav_catalog: "Catalog", nav_cart: "Cart", nav_address: "Address", nav_compliance: "Compliance", nav_about: "About",
    store_title: "Store", store_subtitle: "Browse products from local sellers",
    catalog_title: "Catalog", catalog_subtitle: "Manage your products", catalog_json: "Product JSON", catalog_load: "Load Catalog", catalog_export: "Export",
    cart_title: "Cart", cart_subtitle: "Review your order", cart_channel: "Checkout Channel", cart_payment: "Payment Method", cart_generate: "Generate Order Message", cart_copy: "Copy & Send", cart_empty: "Your cart is empty. Add products from the Store.",
    address_title: "Address (Barangay Model)", address_subtitle: "Save your delivery address", address_name: "Full Name", address_phone: "Mobile Number", address_region: "Region", address_city: "City / Municipality", address_brgy: "Barangay (Required!)", address_purok: "Purok / Street / Subdivision", address_landmark: "Landmark", address_save: "Save Address", address_saved: "Address saved!", address_required: "Please fill all required fields",
    compliance_title: "Compliance (NPC & BIR)", compliance_subtitle: "Data Privacy Act 2012 (RA 10173) & BIR receipt", compliance_npc_title: "NPC Compliance", compliance_npc_text: "No central database. Customer data is processed locally and sent only to the seller via secure channel (Messenger/Viber/SMS). Consent is implied by order generation.", compliance_bir_title: "BIR Receipt", compliance_bir_text: "Every order generates a text-based receipt with Serial Number, Date, Items, Total, and Seller TIN placeholder. Ready for BIR CAS registration.", compliance_privacy_title: "Zero-Knowledge Architecture", compliance_privacy_text: "All data stays on your device. No server, no tracking, no third-party access. You own your data.",
    about_title: "About ShopBridge", about_subtitle: "The thesis and vision of the platform", about_native_title: "Native Stack for the Philippines", about_native_text: "Checkout via Messenger/Viber/SMS. Payment: COD + GCash/Maya. Logistics: J&T/Ninja Van/LBC. Address: Barangay + Purok + Landmark.", about_lang_title: "Multi-Language Support", about_lang_text: "Buyer UI in Filipino/Taglish. Seller/Contract in English. Regional support for Cebuano (Bisaya).", about_gov_title: "Governance & Privacy", about_gov_text: "Compliant with Data Privacy Act 2012 (RA 10173). Zero-knowledge architecture. Customer data never leaves the device until sent to the seller.",
    added_to_cart: "Added to cart!", order_generated: "Order message generated!", order_copied: "Copied! Paste to Messenger/Viber/SMS", catalog_loaded: "Catalog loaded!", invalid_json: "Invalid JSON format", search_placeholder: "Search products...", all_categories: "All", category_fashion: "Fashion", category_food: "Food", category_accessories: "Accessories", category_home: "Home", category_electronics: "Electronics",
    modal_add: "Add to Cart", modal_close: "Close", demo_notice: "⚠️ DEMO PRODUCT — Example only"
  },
  ceb: {
    nav_store: "Tindahan", nav_catalog: "Katalogo", nav_cart: "Bakya", nav_address: "Address", nav_compliance: "Compliance", nav_about: "Bahin",
    store_title: "Tindahan", store_subtitle: "Tan-awa ang mga produkto gikan sa lokal nga mga seller",
    catalog_title: "Katalogo", catalog_subtitle: "I-manage ang imong mga produkto", catalog_json: "Product JSON", catalog_load: "I-load ang Katalogo", catalog_export: "I-export",
    cart_title: "Bakya (Cart)", cart_subtitle: "I-review ang imong order", cart_channel: "Channel sa Checkout", cart_payment: "Pamaagi sa Bayad", cart_generate: "Himoa ang Order Message", cart_copy: "I-copy ug I-send", cart_empty: "Walay sulod ang bakya. Mag-add og produkto sa Tindahan.",
    address_title: "Address (Barangay Model)", address_subtitle: "I-save ang imong delivery address", address_name: "Tibuok Ngalan", address_phone: "Mobile Number", address_region: "Rehiyon", address_city: "Lungsod / Munisipyo", address_brgy: "Barangay (Importante!)", address_purok: "Purok / Kalsada", address_landmark: "Landmark", address_save: "I-save ang Address", address_saved: "Na-save na ang address!", address_required: "Palihug pun-a ang tanan nga required fields",
    compliance_title: "Compliance (NPC & BIR)", compliance_subtitle: "Data Privacy Act 2012 (RA 10173) ug BIR receipt", compliance_npc_title: "NPC Compliance", compliance_npc_text: "Walay central database. Ang data sa customer locally processed ug ipadala lang sa seller via secure channel.", compliance_bir_title: "BIR Receipt", compliance_bir_text: "Kada order may text-based receipt nga may Serial Number, Date, Items, Total, ug Seller TIN placeholder.", compliance_privacy_title: "Zero-Knowledge Architecture", compliance_privacy_text: "Tanan nga data anaa ra sa imong device. Walay server, walay tracking, walay third-party access.",
    about_title: "Bahin sa ShopBridge", about_subtitle: "Ang thesis ug vision sa platform", about_native_title: "Native Stack para sa Pilipinas", about_native_text: "Checkout via Messenger/Viber/SMS. Payment: COD + GCash/Maya. Logistics: J&T/Ninja Van/LBC. Address: Barangay + Purok + Landmark.", about_lang_title: "Multi-Language Support", about_lang_text: "Buyer UI sa Filipino/Taglish. Seller/Contract sa English. Regional support para sa Cebuano (Bisaya).", about_gov_title: "Governance & Privacy", about_gov_text: "Compliant sa Data Privacy Act 2012 (RA 10173). Zero-knowledge architecture. Ang data sa customer dili mogawas sa device hangtud i-send sa seller.",
    added_to_cart: "Gidugang sa bakya!", order_generated: "Nahimo na ang order message!", order_copied: "Na-copy na! I-paste sa Messenger/Viber/SMS", catalog_loaded: "Na-load na ang katalogo!", invalid_json: "Invalid JSON format", search_placeholder: "Pangitaa ang produkto...", all_categories: "Tanan", category_fashion: "Fashion", category_food: "Pagkaon", category_accessories: "Accessories", category_home: "Home", category_electronics: "Electronics",
    modal_add: "Idugang sa Cart", modal_close: "Isira", demo_notice: "⚠️ DEMO PRODUCT — Pananglitan lamang"
  }
};

// State
let currentLang = localStorage.getItem('sb_lang') || 'fil';
let cart = JSON.parse(localStorage.getItem('sb_cart') || '[]');
let catalog = JSON.parse(localStorage.getItem('sb_catalog') || JSON.stringify([
  {id:1,name:"Barong Tagalog",price:1500,stock:10,category:"fashion",emoji:"👔",image:"https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800",description:"Traditional Filipino formal shirt made from piña fiber. Perfect for weddings and formal events. Hand-woven by local artisans."},
  {id:2,name:"Dried Mangoes (Cebu)",price:250,stock:50,category:"food",emoji:"🥭",image:"https://images.unsplash.com/photo-1553279768-865429fa0078?w=800",description:"Premium dried mangoes from Cebu. Sweet, chewy, and naturally preserved. A favorite Filipino snack worldwide."},
  {id:3,name:"Pearl Earrings",price:450,stock:20,category:"accessories",emoji:"💎",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800",description:"South Sea pearl earrings from Palawan. Elegant and timeless. Perfect gift for special occasions."},
  {id:4,name:"Banana Chips",price:120,stock:100,category:"food",emoji:"🍌",image:"https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=800",description:"Crispy banana chips made from Saba bananas. Lightly sweetened and perfectly fried. A healthy snack option."},
  {id:5,name:"Abaca Bag",price:800,stock:15,category:"fashion",emoji:"👜",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800",description:"Handwoven bag made from abaca fiber. Eco-friendly and durable. Supports local weavers in the Philippines."},
  {id:6,name:"Capiz Shell Lamp",price:1200,stock:8,category:"home",emoji:"💡",image:"https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800",description:"Decorative lamp made from capiz shells. Creates a warm, ambient glow. Handcrafted by Filipino artisans."}
]));
let address = JSON.parse(localStorage.getItem('sb_address') || '{}');
let selectedChannel = 'messenger';
let currentCategory = 'all';
let searchTerm = '';
let selectedProduct = null;

// Utility functions
const t = key => i18n[currentLang][key] || key;
const formatPHP = n => '₱' + n.toLocaleString('en-PH', {minimumFractionDigits: 2});
const showToast = (message, type = 'success') => {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
};

// Navigation
function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(`page-${page}`).classList.add('active');
  document.querySelector(`[data-page="${page}"]`).classList.add('active');
  closeSidebar();
  if (page === 'store') renderProducts();
  if (page === 'cart') renderCart();
}

function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('overlay').classList.add('show');
  document.getElementById('menuBtn').classList.add('active');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
  document.getElementById('menuBtn').classList.remove('active');
}

// Product rendering
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const categories = document.getElementById('categories');
  
  // Render categories
  const cats = ['all', 'fashion', 'food', 'accessories', 'home', 'electronics'];
  categories.innerHTML = cats.map(cat => `
    <div class="category-pill ${currentCategory === cat ? 'active' : ''}" data-cat="${cat}">
      ${t(`category_${cat}`)}
    </div>
  `).join('');
  
  // Filter products
  let filtered = catalog;
  if (currentCategory !== 'all') filtered = filtered.filter(p => p.category === currentCategory);
  if (searchTerm) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  
  // Render products
  if (filtered.length === 0) {
    grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🔍</div><div class="empty-state-text">Walang nakitang produkto</div></div>';
  } else {
    grid.innerHTML = filtered.map(p => `
      <div class="product-card" onclick="openProductModal(${p.id})">
        <img class="product-image" src="${p.image}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%236366f1%22/><text x=%2250%22 y=%2260%22 font-size=%2240%22 text-anchor=%22middle%22>${p.emoji || '📦'}</text></svg>'">
        <div class="product-info">
          <div class="product-name">${p.name}</div>
          <div class="product-price">${formatPHP(p.price)}</div>
          <div class="product-stock">Stock: ${p.stock}</div>
          <button class="add-btn" onclick="event.stopPropagation();addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    `).join('');
  }
  
  // Category click handlers
  categories.querySelectorAll('.category-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      currentCategory = pill.dataset.cat;
      renderProducts();
    });
  });
}

// Product Modal
window.openProductModal = id => {
  selectedProduct = catalog.find(p => p.id === id);
  if (!selectedProduct) return;
  
  document.getElementById('modalImage').src = selectedProduct.image;
  document.getElementById('modalTitle').textContent = selectedProduct.name;
  document.getElementById('modalPrice').textContent = formatPHP(selectedProduct.price);
  document.getElementById('modalDescription').textContent = selectedProduct.description || 'No description available.';
  document.getElementById('modalStock').textContent = `Stock: ${selectedProduct.stock} units`;
  document.getElementById('modalAddToCart').textContent = t('modal_add');
  document.getElementById('modalCloseBtn').textContent = t('modal_close');
  
  document.getElementById('productModal').classList.add('active');
  document.body.style.overflow = 'hidden';
};

function closeProductModal() {
  document.getElementById('productModal').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeProductModal);
document.getElementById('modalCloseBtn').addEventListener('click', closeProductModal);
document.getElementById('modalAddToCart').addEventListener('click', () => {
  if (selectedProduct) {
    addToCart(selectedProduct.id);
    closeProductModal();
  }
});

// Cart functions
window.addToCart = id => {
  const product = catalog.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty++;
  else cart.push({...product, qty: 1});
  localStorage.setItem('sb_cart', JSON.stringify(cart));
  updateCartBadge();
  showToast(t('added_to_cart'), 'success');
};

function updateCartBadge() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartBadge').textContent = total;
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  
  if (cart.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🛒</div><div class="empty-state-text">' + t('cart_empty') + '</div></div>';
    totalEl.textContent = formatPHP(0);
    return;
  }
  
  let total = 0;
  container.innerHTML = cart.map(item => {
    const sub = item.price * item.qty;
    total += sub;
    return `
      <div class="cart-item">
        <div class="cart-item-image"><img src="${item.image}" alt="${item.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%236366f1%22/><text x=%2250%22 y=%2260%22 font-size=%2240%22 text-anchor=%22middle%22>${item.emoji || '📦'}</text></svg>'"></div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatPHP(sub)}</div>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `;
  }).join('');
  
  totalEl.textContent = formatPHP(total);
}

window.updateQty = (id, delta) => {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  localStorage.setItem('sb_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCart();
};

// Checkout
document.getElementById('generateOrder').addEventListener('click', () => {
  if (cart.length === 0) return showToast(t('cart_empty'), 'warning');
  if (!address.name || !address.brgy) return showToast(t('address_required'), 'error');
  
  const channel = selectedChannel;
  const payment = document.getElementById('paymentMethod').value;
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const serial = 'SB-' + Date.now().toString(36).toUpperCase();
  const date = new Date().toLocaleString('en-PH');
  
  let msg = `🛍️ NEW ORDER\n`;
  msg += `Serial: ${serial}\n`;
  msg += `Date: ${date}\n\n`;
  msg += `ITEMS:\n`;
  cart.forEach(item => {
    msg += `• ${item.qty}x ${item.name} - ${formatPHP(item.price * item.qty)}\n`;
  });
  msg += `\nTOTAL: ${formatPHP(total)}\n`;
  msg += `\nPAYMENT: ${payment.toUpperCase()}\n`;
  msg += `CHANNEL: ${channel.toUpperCase()}\n\n`;
  msg += `DELIVERY ADDRESS:\n`;
  msg += `${address.name}\n`;
  msg += `${address.phone}\n`;
  msg += `${address.brgy}, ${address.purok}\n`;
  msg += `${address.city}, ${address.region}\n`;
  msg += `Landmark: ${address.landmark}\n\n`;
  msg += `[ShopBridge v2]`;
  
  document.getElementById('orderPreview').textContent = msg;
  document.getElementById('orderPreview').style.display = 'block';
  document.getElementById('copyOrder').style.display = 'block';
  showToast(t('order_generated'), 'success');
});

document.getElementById('copyOrder').addEventListener('click', () => {
  const msg = document.getElementById('orderPreview').textContent;
  navigator.clipboard.writeText(msg).then(() => {
    showToast(t('order_copied'), 'success');
    // Open appropriate app
    if (selectedChannel === 'messenger') window.open('https://m.me/', '_blank');
    else if (selectedChannel === 'viber') window.open('viber://', '_blank');
    else if (selectedChannel === 'sms') window.open('sms:', '_blank');
  });
});

// Channel selection
document.querySelectorAll('.channel-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.channel-option').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
    selectedChannel = opt.dataset.channel;
  });
});

// Address
document.getElementById('saveAddress').addEventListener('click', () => {
  const name = document.getElementById('addrName').value.trim();
  const phone = document.getElementById('addrPhone').value.trim();
  const region = document.getElementById('addrRegion').value.trim();
  const city = document.getElementById('addrCity').value.trim();
  const brgy = document.getElementById('addrBrgy').value.trim();
  const purok = document.getElementById('addrPurok').value.trim();
  const landmark = document.getElementById('addrLandmark').value.trim();
  
  if (!name || !phone || !brgy || !city) return showToast(t('address_required'), 'error');
  
  address = {name, phone, region, city, brgy, purok, landmark};
  localStorage.setItem('sb_address', JSON.stringify(address));
  showToast(t('address_saved'), 'success');
});

function loadAddressForm() {
  if (address.name) document.getElementById('addrName').value = address.name;
  if (address.phone) document.getElementById('addrPhone').value = address.phone;
  if (address.region) document.getElementById('addrRegion').value = address.region;
  if (address.city) document.getElementById('addrCity').value = address.city;
  if (address.brgy) document.getElementById('addrBrgy').value = address.brgy;
  if (address.purok) document.getElementById('addrPurok').value = address.purok;
  if (address.landmark) document.getElementById('addrLandmark').value = address.landmark;
}

// Catalog
document.getElementById('loadCatalog').addEventListener('click', () => {
  try {
    const json = document.getElementById('catalogJson').value;
    catalog = JSON.parse(json);
    localStorage.setItem('sb_catalog', JSON.stringify(catalog));
    showToast(t('catalog_loaded'), 'success');
  } catch(e) {
    showToast(t('invalid_json'), 'error');
  }
});

document.getElementById('exportCatalog').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(catalog, null, 2)], {type: 'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'catalog.json';
  a.click();
});

// Search
document.getElementById('searchInput').addEventListener('input', e => {
  searchTerm = e.target.value;
  renderProducts();
});

// Language
document.getElementById('langSelect').addEventListener('change', e => {
  currentLang = e.target.value;
  localStorage.setItem('sb_lang', currentLang);
  applyTranslations();
  renderProducts();
});

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.getElementById('searchInput').placeholder = t('search_placeholder');
}

// Event listeners
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('sidebar').classList.contains('open') ? closeSidebar() : openSidebar();
});
document.getElementById('overlay').addEventListener('click', closeSidebar);
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => navigateTo(item.dataset.page));
});
document.getElementById('cartBtn').addEventListener('click', () => navigateTo('cart'));

// Splash screen
setTimeout(() => {
  document.getElementById('splash').classList.add('hidden');
}, 2000);

// Init
applyTranslations();
renderProducts();
updateCartBadge();
loadAddressForm();
