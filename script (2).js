/* ═══════════════════════════════════════
   ShopVista — script.js
   E-Commerce Product Catalog
   Thiranex Web Dev Internship Capstone
═══════════════════════════════════════ */

// ── STATE ──────────────────────────────
let PRODUCTS = [];
let cart = JSON.parse(localStorage.getItem('sv_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('sv_wishlist') || '[]');
let activeFilter = 'all';
let activeSort = 'default';

// ── LOAD PRODUCTS (from JSON) ──────────
async function loadProducts() {
  try {
    const res = await fetch('products.json');
    PRODUCTS = await res.json();
  } catch (e) {
    // Fallback if fetch fails (e.g. opening file directly)
    PRODUCTS = FALLBACK_PRODUCTS;
  }
  renderProducts();
  updateCartUI();
}

// ── RENDER PRODUCTS ────────────────────
function renderProducts() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  const grid = document.getElementById('productGrid');

  let filtered = PRODUCTS.filter(p =>
    (activeFilter === 'all' || p.cat === activeFilter) &&
    (p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
  );

  // Sorting
  if (activeSort === 'price-asc')  filtered.sort((a, b) => a.price - b.price);
  if (activeSort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (activeSort === 'rating')     filtered.sort((a, b) => b.rating - a.rating);
  if (activeSort === 'newest')     filtered.sort((a, b) => new Date(b.added) - new Date(a.added));

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="color:var(--mid);grid-column:1/-1;padding:32px 0;font-size:1rem;">No products found. Try a different search or filter.</p>';
    return;
  }

  grid.innerHTML = filtered.map((p, i) => {
    const discount = Math.round((1 - p.price / p.old) * 100);
    const wished = wishlist.includes(p.id);
    return `
    <div class="product-card" style="animation-delay:${i * 0.05}s" onclick="openModal(${p.id})">
      <div class="product-img">
        ${p.badge ? `<div class="product-badge ${p.badgeType || ''}">${p.badge}</div>` : ''}
        <button class="wishlist-btn ${wished ? 'wished' : ''}" onclick="toggleWishlist(event, ${p.id})" title="Wishlist">
          ${wished ? '❤️' : '🤍'}
        </button>
        <img src="${p.image}" alt="${p.name}" loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="emoji-fallback" style="display:none">${p.emoji}</div>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.cat}</div>
        <div class="product-name">${p.name}</div>
        <div class="stars">
          ${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}
          <span>(${p.reviews} reviews)</span>
        </div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <div class="price-wrap">
            <div class="price">₹${p.price.toLocaleString()}</div>
            <div class="price-old">₹${p.old.toLocaleString()} &nbsp;<span style="color:var(--accent2);font-size:0.75rem;font-weight:700;">${discount}% off</span></div>
          </div>
          <button class="add-btn" onclick="event.stopPropagation(); addToCart(${p.id})">+ Add</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ── FILTER & SORT ──────────────────────
function setFilter(cat, btn) {
  activeFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
}

function setSort(val) {
  activeSort = val;
  renderProducts();
}

function filterProducts() {
  renderProducts();
}

// ── CART ───────────────────────────────
function saveCart() {
  localStorage.setItem('sv_cart', JSON.stringify(cart));
}

function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(x => x.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: p.id, name: p.name, price: p.price, image: p.image, emoji: p.emoji, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${p.emoji} ${p.name} added to cart!`);
}

function changeQty(id, delta) {
  const idx = cart.findIndex(x => x.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = total;

  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = '₹' + totalPrice.toLocaleString();

  const itemsEl = document.getElementById('cartItems');
  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="empty-cart"><div>🛒</div>Your cart is empty</div>';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
        <span class="cart-item-emoji-sm" style="display:none">${item.emoji}</span>
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString()}</div>
        <div class="qty-ctrl">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    </div>`).join('');
}

function toggleCart() {
  document.getElementById('cartOverlay').classList.toggle('open');
  document.getElementById('cartPanel').classList.toggle('open');
}

function checkout() {
  if (cart.length === 0) { showToast('Your cart is empty!'); return; }
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  showToast(`🎉 Order placed! Total: ₹${total.toLocaleString()}`);
  cart = [];
  saveCart();
  updateCartUI();
  toggleCart();
}

// ── WISHLIST ───────────────────────────
function saveWishlist() {
  localStorage.setItem('sv_wishlist', JSON.stringify(wishlist));
}

function toggleWishlist(e, id) {
  e.stopPropagation();
  const p = PRODUCTS.find(x => x.id === id);
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(x => x !== id);
    showToast(`${p.emoji} Removed from wishlist`);
  } else {
    wishlist.push(id);
    showToast(`❤️ ${p.name} saved to wishlist!`);
  }
  saveWishlist();
  renderProducts();
}

// ── PRODUCT MODAL ──────────────────────
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const discount = Math.round((1 - p.price / p.old) * 100);

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-img-wrap">
      <img src="${p.image}" alt="${p.name}"
        onerror="this.style.display='none';document.getElementById('modalEmoji').style.display='flex'">
      <div class="modal-emoji" id="modalEmoji" style="display:none">${p.emoji}</div>
      ${p.badge ? `<div class="product-badge ${p.badgeType || ''}" style="z-index:3;">${p.badge}</div>` : ''}
    </div>
    <div class="modal-body">
      <div class="modal-cat">${p.cat}</div>
      <div class="modal-name">${p.name}</div>
      <div class="modal-stars">
        ${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}
        <span>${p.rating} · ${p.reviews} reviews</span>
      </div>
      <div class="modal-desc">${p.desc}</div>
      <div class="modal-price-row">
        <div class="modal-price">₹${p.price.toLocaleString()}</div>
        <div class="modal-price-old">₹${p.old.toLocaleString()}</div>
        <div class="modal-discount">${discount}% OFF</div>
      </div>
      <button class="modal-add-btn" onclick="addToCart(${p.id}); closeModal()">
        🛒 Add to Cart — ₹${p.price.toLocaleString()}
      </button>
    </div>`;

  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

// ── DARK / LIGHT THEME ─────────────────
function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('themeIcon').textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('sv_theme', isDark ? 'light' : 'dark');
}

function initTheme() {
  const saved = localStorage.getItem('sv_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  document.getElementById('themeIcon').textContent = saved === 'dark' ? '☀️' : '🌙';
}

// ── CONTACT FORM ───────────────────────
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  if (!name) return;
  showToast(`✅ Thanks ${name}! Message received.`);
  e.target.reset();
}

// ── TOAST ──────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ── KEYBOARD SHORTCUTS ─────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    if (document.getElementById('cartPanel').classList.contains('open')) toggleCart();
  }
});

// ── FALLBACK DATA (if fetch fails) ─────
const FALLBACK_PRODUCTS = [
  { id:1, name:"Wireless Earbuds Pro", cat:"electronics", emoji:"🎧", image:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80", price:2499, old:3499, rating:4.5, reviews:128, desc:"Premium ANC, 30hr battery, IPX5 water resistance and touch controls.", badge:"Sale", badgeType:"", added:"2026-01-10" },
  { id:2, name:"Smart Watch Series X", cat:"electronics", emoji:"⌚", image:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80", price:8999, old:11999, rating:4.7, reviews:95, desc:"Health tracking, GPS, AMOLED display, SpO2 & ECG.", badge:"Hot", badgeType:"", added:"2026-02-14" },
  { id:3, name:"Running Shoes Air", cat:"sports", emoji:"👟", image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", price:3299, old:4199, rating:4.6, reviews:203, desc:"Ultra-light breathable mesh, cushioned midsole for long runs.", badge:"New", badgeType:"new", added:"2026-05-01" },
  { id:4, name:"Minimalist Backpack", cat:"fashion", emoji:"🎒", image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80", price:1899, old:2499, rating:4.4, reviews:77, desc:"Water-resistant 25L, laptop sleeve, ergonomic straps.", badge:"", badgeType:"", added:"2026-03-20" },
  { id:5, name:"Mechanical Keyboard", cat:"electronics", emoji:"⌨️", image:"https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80", price:4599, old:5999, rating:4.8, reviews:312, desc:"TKL, RGB backlighting, Cherry MX Blue switches, USB-C.", badge:"Top Pick", badgeType:"", added:"2026-01-05" },
  { id:6, name:"Ceramic Coffee Mug", cat:"home", emoji:"☕", image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80", price:599, old:799, rating:4.3, reviews:56, desc:"Handcrafted stoneware, 350ml, microwave & dishwasher safe.", badge:"New", badgeType:"new", added:"2026-05-15" },
  { id:7, name:"Yoga Mat Premium", cat:"sports", emoji:"🧘", image:"https://images.unsplash.com/photo-1601925228184-28f9f6d8d0d2?w=400&q=80", price:1299, old:1799, rating:4.5, reviews:89, desc:"Eco TPE, 6mm, non-slip both sides, includes carry strap.", badge:"", badgeType:"", added:"2026-02-28" },
  { id:8, name:"Sunscreen SPF 50+", cat:"beauty", emoji:"🧴", image:"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80", price:449, old:599, rating:4.6, reviews:144, desc:"Broad-spectrum UVA/UVB, lightweight, dermatologist tested.", badge:"Sale", badgeType:"", added:"2026-04-01" },
  { id:9, name:"LED Desk Lamp", cat:"home", emoji:"💡", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80", price:1199, old:1599, rating:4.4, reviews:67, desc:"5 colour temps, 10 brightness levels, USB-C port.", badge:"", badgeType:"", added:"2026-03-10" },
  { id:10, name:"Graphic Tee Classic", cat:"fashion", emoji:"👕", image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80", price:699, old:999, rating:4.2, reviews:210, desc:"100% organic cotton, screen-printed, unisex S–3XL.", badge:"New", badgeType:"new", added:"2026-05-20" },
  { id:11, name:"Portable Charger 20K", cat:"electronics", emoji:"🔋", image:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80", price:1799, old:2299, rating:4.7, reviews:187, desc:"20,000 mAh, 65W PD, charges laptop + phone + earbuds.", badge:"Hot", badgeType:"", added:"2026-02-01" },
  { id:12, name:"Lip Balm Set (6pc)", cat:"beauty", emoji:"💄", image:"https://images.unsplash.com/photo-1586495777744-4e6232bf2ebb?w=400&q=80", price:349, old:499, rating:4.5, reviews:320, desc:"SPF 15, 6 natural flavours, cruelty-free & vegan.", badge:"Sale", badgeType:"", added:"2026-01-20" }
];

// ── INIT ───────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadProducts();
});
