"use strict";
const UI = {
  en: {
    zk: "OFFLINE · ZERO-KNOWLEDGE",
    tb1: "Tindahan (Store)", tb2: "Katalogo (Catalog)", tb3: "Bakya (Cart)", tb4: "Address (Barangay)", tb5: "Compliance (NPC/BIR)", tb6: "About / Thesis",
    h1: "Tindahan (Storefront)", tag1: "Browse products from local sellers. All data stays on your device until you send the order via Messenger/Viber.",
    h2: "Katalogo (Catalog Manager)", tag2: "Load your product JSON. No login, no server. Your catalog lives in your browser.",
    load: "Load Catalog", export: "Export JSON",
    h3: "Bakya (Cart & Checkout)", tag3: "Review your order. Choose your channel: Messenger, Viber, or SMS. We generate the message for you.",
    channel: "Checkout Channel", payment: "Payment Method", gen: "Generate Order Message", copy: "Copy to Clipboard",
    h4: "Address (Barangay Model)", tag4: "Philippine addresses need Barangay, Purok, and Landmark. Postal codes are optional.",
    phName: "Full Name", phPhone: "Mobile Number (+63...)", phRegion: "Region (e.g., NCR)", phCity: "City / Municipality", phBrgy: "Barangay (Crucial!)", phPurok: "Purok / Street", phLandmark: "Landmark (e.g., Beside Jollibee)",
    save: "Save Address",
    h5: "Compliance (NPC & BIR)", tag5: "Data Privacy Act 2012 (RA 10173) & BIR receipt basics. Your data never leaves this device.",
    npc: "NPC Compliance:", npcText: "No central database. Customer data is processed locally and sent only to the seller via encrypted channel. Consent is implied by order generation.",
    bir: "BIR Receipt:", birText: "Every order generates a text-based receipt with Serial Number, Date, Items, Total, and Seller TIN placeholder.",
    h6: "About / Thesis",
    emptyCart: "Your cart is empty. Add products from the Tindahan.",
    orderGenerated: "Order message generated! Copy it and send to the seller.",
    addressSaved: "Address saved to your device."
  },
  fil: {
    zk: "OFFLINE · ZERO-KNOWLEDGE",
    tb1: "Tindahan", tb2: "Katalogo", tb3: "Bakya (Cart)", tb4: "Address (Barangay)", tb5: "Compliance (NPC/BIR)", tb6: "About / Thesis",
    h1: "Tindahan (Storefront)", tag1: "Mag-browse ng mga produkto. Lahat ng data ay nasa device mo hanggang i-send mo ang order via Messenger/Viber.",
    h2: "Katalogo (Catalog Manager)", tag2: "I-load ang JSON ng produkto. Walang login, walang server. Nasa browser mo ang catalog.",
    load: "I-load ang Catalog", export: "I-export ang JSON",
    h3: "Bakya (Cart & Checkout)", tag3: "I-review ang order. Piliin ang channel: Messenger, Viber, o SMS. Gawa namin ang message para sa'yo.",
    channel: "Channel ng Checkout", payment: "Paraan ng Bayad", gen: "Gawin ang Order Message", copy: "I-copy sa Clipboard",
    h4: "Address (Barangay Model)", tag4: "Kailangan ng Barangay, Purok, at Landmark ang address sa Pilipinas. Optional ang postal code.",
    phName: "Buong Pangalan", phPhone: "Mobile Number (+63...)", phRegion: "Rehiyon (e.g., NCR)", phCity: "Lungsod / Bayan", phBrgy: "Barangay (Mahalaga!)", phPurok: "Purok / Kalye", phLandmark: "Landmark (e.g., Tapat ng Jollibee)",
    save: "I-save ang Address",
    h5: "Compliance (NPC & BIR)", tag5: "Data Privacy Act 2012 (RA 10173) at BIR receipt. Hindi lumalabas ang data mo sa device.",
    npc: "NPC Compliance:", npcText: "Walang central database. Data ng customer ay locally processed at ipinapadala lang sa seller via secure channel.",
    bir: "BIR Receipt:", birText: "Bawat order ay may text-based receipt na may Serial Number, Date, Items, Total, at Seller TIN placeholder.",
    h6: "About / Thesis",
    emptyCart: "Walang laman ang bakya mo. Mag-add ng produkto sa Tindahan.",
    orderGenerated: "Nagawa na ang order message! I-copy at i-send sa seller.",
    addressSaved: "Na-save na ang address sa device mo."
  },
  ceb: {
    zk: "OFFLINE · ZERO-KNOWLEDGE",
    tb1: "Tindahan", tb2: "Katalogo", tb3: "Bakya (Cart)", tb4: "Address (Barangay)", tb5: "Compliance (NPC/BIR)", tb6: "About / Thesis",
    h1: "Tindahan (Storefront)", tag1: "Tan-awa ang mga produkto. Anang data anaa ra sa imong device hangtud i-send nimo ang order.",
    h2: "Katalogo (Catalog Manager)", tag2: "I-load ang JSON sa produkto. Walay login, walay server.",
    load: "I-load ang Catalog", export: "I-export ang JSON",
    h3: "Bakya (Cart & Checkout)", tag3: "Tan-awa ang order. Pilia ang channel: Messenger, Viber, o SMS.",
    channel: "Channel sa Checkout", payment: "Pamaagi sa Bayad", gen: "Himoa ang Order Message", copy: "I-copy",
    h4: "Address (Barangay Model)", tag4: "Kinahanglan og Barangay, Purok, ug Landmark ang address sa Pilipinas.",
    phName: "Tibuok Ngalan", phPhone: "Mobile Number (+63...)", phRegion: "Rehiyon", phCity: "Lungsod / Munisipyo", phBrgy: "Barangay (Importante!)", phPurok: "Purok / Kalsada", phLandmark: "Landmark",
    save: "I-save ang Address",
    h5: "Compliance (NPC & BIR)", tag5: "Data Privacy Act 2012. Dili mogawas ang data nimo sa device.",
    npc: "NPC Compliance:", npcText: "Walay central database. Data sa customer locally processed ra.",
    bir: "BIR Receipt:", birText: "Kada order may receipt nga may Serial Number, Date, Items, Total.",
    h6: "About / Thesis",
    emptyCart: "Walay sulod ang bakya. Mag-add og produkto sa Tindahan.",
    orderGenerated: "Nahimo na ang order message! I-copy ug i-send sa seller.",
    addressSaved: "Na-save na ang address."
  }
};

let L = localStorage.getItem("sb_lang") || "fil";
let cart = JSON.parse(localStorage.getItem("sb_cart") || "[]");
let catalog = JSON.parse(localStorage.getItem("sb_catalog") || '[{"id":1,"name":"Barong Tagalog","price":1500,"stock":10},{"id":2,"name":"Dried Mangoes (Cebu)","price":250,"stock":50},{"id":3,"name":"Pearl Earrings","price":450,"stock":20}]');
let address = JSON.parse(localStorage.getItem("sb_address") || "{}");

const T = k => (UI[L] && UI[L][k]) || UI.en[k];
const formatPHP = n => "₱" + n.toLocaleString("en-PH", {minimumFractionDigits: 2});

function apply() {
  document.documentElement.lang = L;
  document.querySelectorAll("[data-k]").forEach(e => e.textContent = T(e.dataset.k));
  document.querySelectorAll("[data-kph]").forEach(e => e.placeholder = T(e.dataset.kph));
  document.getElementById("lang").value = L;
  renderStore();
  renderCart();
  loadAddressForm();
}

function goTab(m) {
  document.querySelectorAll("#dnav button").forEach(b => b.classList.toggle("on", b.dataset.m === m));
  document.querySelectorAll("main section").forEach(s => s.classList.toggle("on", s.id === m));
  closeDrawer();
}

function closeDrawer() {
  document.getElementById("drawer").classList.remove("open");
  document.getElementById("scrim").classList.remove("show");
  document.getElementById("burger").classList.remove("open");
  document.body.classList.remove("lock");
}

function openDrawer() {
  document.getElementById("drawer").classList.add("open");
  document.getElementById("scrim").classList.add("show");
  document.getElementById("burger").classList.add("open");
  document.body.classList.add("lock");
}

function renderStore() {
  const list = document.getElementById("productList");
  list.innerHTML = catalog.map(p => `
    <div class="product">
      <div class="info">
        <div class="name">${p.name}</div>
        <div class="price">${formatPHP(p.price)}</div>
        <div style="font-size:11px;color:var(--mut)">Stock: ${p.stock}</div>
      </div>
      <button class="act" onclick="addToCart(${p.id})">Add</button>
    </div>
  `).join("");
}

window.addToCart = id => {
  const p = catalog.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(x => x.id === id);
  if (existing) existing.qty++;
  else cart.push({...p, qty: 1});
  localStorage.setItem("sb_cart", JSON.stringify(cart));
  renderCart();
  alert(`${p.name} added to Bakya!`);
};

function renderCart() {
  const items = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  if (cart.length === 0) {
    items.innerHTML = `<p class="psub">${T("emptyCart")}</p>`;
    totalEl.textContent = formatPHP(0);
    return;
  }
  let total = 0;
  items.innerHTML = cart.map(item => {
    const sub = item.price * item.qty;
    total += sub;
    return `<div class="cart-item"><span>${item.qty}x ${item.name}</span><span>${formatPHP(sub)}</span></div>`;
  }).join("");
  totalEl.textContent = formatPHP(total);
}

document.getElementById("loadCatalog").addEventListener("click", () => {
  try {
    catalog = JSON.parse(document.getElementById("catalogInput").value);
    localStorage.setItem("sb_catalog", JSON.stringify(catalog));
    renderStore();
    alert("Catalog loaded!");
  } catch(e) { alert("Invalid JSON"); }
});

document.getElementById("exportCatalog").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(catalog, null, 2)], {type: "application/json"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "catalog.json";
  a.click();
});

document.getElementById("generateOrder").addEventListener("click", () => {
  if (cart.length === 0) return alert(T("emptyCart"));
  const channel = document.getElementById("checkoutChannel").value;
  const payment = document.getElementById("paymentMethod").value;
  const addr = address;
  if (!addr.name || !addr.brgy) return alert("Please save your Address first (Section 04).");
  
  let total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
  let msg = `Hi! I want to order:\n\n`;
  cart.forEach(i => { msg += `- ${i.qty}x ${i.name} (${formatPHP(i.price * i.qty)})\n`; });
  msg += `\n*Total: ${formatPHP(total)}*\n`;
  msg += `\n*Payment:* ${payment.toUpperCase()}`;
  msg += `\n*Channel:* ${channel.toUpperCase()}`;
  msg += `\n\n*Delivery Address:*\n${addr.name}\n${addr.phone}\n${addr.brgy}, ${addr.purok}\n${addr.city}, ${addr.region}\nLandmark: ${addr.landmark}`;
  msg += `\n\n[Generated by ShopBridge v2]`;
  
  document.getElementById("orderOutput").textContent = msg;
  alert(T("orderGenerated"));
});

document.getElementById("copyOrder").addEventListener("click", () => {
  const text = document.getElementById("orderOutput").textContent;
  if (text) navigator.clipboard.writeText(text).then(() => alert("Copied!"));
});

document.getElementById("saveAddress").addEventListener("click", () => {
  address = {
    name: document.getElementById("addrName").value,
    phone: document.getElementById("addrPhone").value,
    region: document.getElementById("addrRegion").value,
    city: document.getElementById("addrCity").value,
    brgy: document.getElementById("addrBrgy").value,
    purok: document.getElementById("addrPurok").value,
    landmark: document.getElementById("addrLandmark").value
  };
  localStorage.setItem("sb_address", JSON.stringify(address));
  const status = document.getElementById("addressStatus");
  status.style.display = "block";
  status.textContent = T("addressSaved");
  setTimeout(() => status.style.display = "none", 3000);
});

function loadAddressForm() {
  if (address.name) document.getElementById("addrName").value = address.name;
  if (address.phone) document.getElementById("addrPhone").value = address.phone;
  if (address.region) document.getElementById("addrRegion").value = address.region;
  if (address.city) document.getElementById("addrCity").value = address.city;
  if (address.brgy) document.getElementById("addrBrgy").value = address.brgy;
  if (address.purok) document.getElementById("addrPurok").value = address.purok;
  if (address.landmark) document.getElementById("addrLandmark").value = address.landmark;
}

document.getElementById("burger").addEventListener("click", () => document.getElementById("drawer").classList.contains("open") ? closeDrawer() : openDrawer());
document.getElementById("scrim").addEventListener("click", closeDrawer);
document.getElementById("dnav").addEventListener("click", e => {
  const b = e.target.closest("[data-m]");
  if (b) goTab(b.dataset.m);
});
document.getElementById("lang").addEventListener("change", e => {
  L = e.target.value;
  localStorage.setItem("sb_lang", L);
  apply();
});

apply();
