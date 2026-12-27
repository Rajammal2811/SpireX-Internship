(() => {
  'use strict';

  const STORAGE_KEY = 'verve_market_v1';

  // Cohesive bespoke SVG product studio illustrations (zero broken image URLs)
  function prodSvg(id) {
    const map = {
      headphones: `<svg viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="290" fill="#ebe9e4"/><ellipse cx="160" cy="242" rx="76" ry="12" fill="#d5d2c9"/><path d="M90 158v-20a70 70 0 0 1 140 0v20" fill="none" stroke="#1c1917" stroke-width="18" stroke-linecap="round"/><rect x="74" y="148" width="34" height="68" rx="16" fill="#292524"/><rect x="212" y="148" width="34" height="68" rx="16" fill="#292524"/><rect x="82" y="156" width="18" height="52" rx="9" fill="#44403c"/><rect x="220" y="156" width="18" height="52" rx="9" fill="#44403c"/><rect x="108" y="142" width="12" height="26" rx="4" fill="#d6d3d1"/><rect x="200" y="142" width="12" height="26" rx="4" fill="#d6d3d1"/></svg>`,
      mug: `<svg viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="290" fill="#f0ece3"/><ellipse cx="152" cy="236" rx="68" ry="11" fill="#d9d3c5"/><path d="M206 130h18a28 28 0 0 1 0 56h-18" fill="none" stroke="#166534" stroke-width="14" stroke-linecap="round"/><rect x="92" y="102" width="122" height="128" rx="18" fill="#166534"/><rect x="92" y="102" width="122" height="22" rx="8" fill="#f7f5f0"/><ellipse cx="153" cy="108" rx="54" ry="8" fill="#78350f"/><path d="M132 82q-6-14 4-24M154 78q-6-16 4-28M174 82q-5-12 4-22" stroke="#a8a29e" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`,
      watch: `<svg viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="290" fill="#e7eceb"/><rect x="134" y="42" width="52" height="206" rx="14" fill="#1e293b"/><rect x="108" y="88" width="104" height="114" rx="26" fill="#0f172a" stroke="#64748b" stroke-width="6"/><circle cx="160" cy="145" r="34" fill="#0f172a" stroke="#22c55e" stroke-width="5" stroke-dasharray="148 214" transform="rotate(-90 160 145)"/><text x="160" y="151" fill="#f8fafc" font-family="sans-serif" font-size="18" font-weight="700" text-anchor="middle">10:24</text><rect x="212" y="128" width="8" height="24" rx="3" fill="#94a3b8"/></svg>`,
      lamp: `<svg viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="290" fill="#efeae1"/><ellipse cx="160" cy="240" rx="64" ry="10" fill="#d4cdbf"/><rect x="108" y="220" width="104" height="16" rx="8" fill="#1f2937"/><rect x="153" y="138" width="14" height="86" fill="#374151"/><polygon points="94,142 126,64 194,64 226,142" fill="#d97706"/><polygon points="108,142 212,142 252,226 68,226" fill="#fde68a" opacity="0.28"/></svg>`,
      backpack: `<svg viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="290" fill="#ede8e0"/><ellipse cx="160" cy="244" rx="76" ry="11" fill="#d6cfc2"/><path d="M132 72a28 28 0 0 1 56 0" fill="none" stroke="#451a03" stroke-width="10"/><rect x="92" y="72" width="136" height="164" rx="28" fill="#78350f"/><rect x="92" y="72" width="136" height="58" rx="24" fill="#92400e"/><rect x="114" y="160" width="92" height="54" rx="12" fill="#5c280b"/><rect x="148" y="118" width="24" height="14" rx="3" fill="#d97706"/></svg>`,
      keycaps: `<svg viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="290" fill="#e8eaee"/><rect x="48" y="96" width="224" height="106" rx="16" fill="#1e293b"/><rect x="64" y="112" width="38" height="32" rx="6" fill="#f8fafc"/><rect x="108" y="112" width="38" height="32" rx="6" fill="#cbd5e1"/><rect x="152" y="112" width="38" height="32" rx="6" fill="#f8fafc"/><rect x="196" y="112" width="60" height="32" rx="6" fill="#166534"/><rect x="64" y="152" width="54" height="32" rx="6" fill="#d97706"/><rect x="124" y="152" width="90" height="32" rx="6" fill="#f8fafc"/><rect x="220" y="152" width="36" height="32" rx="6" fill="#cbd5e1"/></svg>`,
      sunglasses: `<svg viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="290" fill="#f2ede4"/><ellipse cx="160" cy="212" rx="92" ry="12" fill="#dcd4c6"/><rect x="62" y="118" width="84" height="62" rx="22" fill="#1c1917"/><rect x="174" y="118" width="84" height="62" rx="22" fill="#1c1917"/><rect x="142" y="132" width="36" height="12" rx="4" fill="#1c1917"/><rect x="48" y="128" width="20" height="10" rx="4" fill="#1c1917"/><rect x="252" y="128" width="20" height="10" rx="4" fill="#1c1917"/><line x1="78" y1="136" x2="108" y2="162" stroke="#57534e" stroke-width="5" stroke-linecap="round"/><line x1="190" y1="136" x2="220" y2="162" stroke="#57534e" stroke-width="5" stroke-linecap="round"/></svg>`,
      kettle: `<svg viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="290" fill="#eaecee"/><ellipse cx="160" cy="236" rx="76" ry="11" fill="#d0d4d8"/><path d="M98 188C62 184 62 114 48 96" fill="none" stroke="#18181b" stroke-width="11" stroke-linecap="round"/><path d="M214 114h26a26 26 0 0 1 0 64h-18" fill="none" stroke="#78350f" stroke-width="13" stroke-linecap="round"/><path d="M104 222L120 100h82l16 122Z" fill="#18181b"/><ellipse cx="161" cy="100" rx="41" ry="8" fill="#3f3f46"/><circle cx="161" cy="86" r="10" fill="#78350f"/></svg>`,
      speaker: `<svg viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="290" fill="#e6ecea"/><ellipse cx="160" cy="230" rx="84" ry="12" fill="#cdd6d2"/><rect x="66" y="102" width="188" height="114" rx="28" fill="#166534"/><circle cx="118" cy="159" r="34" fill="#14532d" stroke="#dcfce7" stroke-width="4" opacity="0.9"/><circle cx="202" cy="159" r="34" fill="#14532d" stroke="#dcfce7" stroke-width="4" opacity="0.9"/><circle cx="118" cy="159" r="12" fill="#052e16"/><circle cx="202" cy="159" r="12" fill="#052e16"/></svg>`,
      sneakers: `<svg viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="290" fill="#ecebe7"/><ellipse cx="160" cy="224" rx="108" ry="12" fill="#d3d1ca"/><path d="M58 188l22-64 38 14 48-28 56 44 42 8c12 4 14 26-2 30H58Z" fill="#1f2937"/><rect x="56" y="188" width="210" height="22" rx="10" fill="#f8fafc" stroke="#cbd5e1"/><line x1="128" y1="138" x2="146" y2="122" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/><line x1="144" y1="148" x2="162" y2="132" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/></svg>`,
      candle: `<svg viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="290" fill="#f3ede6"/><ellipse cx="160" cy="236" rx="56" ry="10" fill="#dcd3c8"/><rect x="110" y="118" width="100" height="114" rx="12" fill="#d6c7b2"/><rect x="124" y="148" width="72" height="54" rx="6" fill="#fff"/><line x1="160" y1="100" x2="160" y2="118" stroke="#1c1917" stroke-width="4"/><path d="M160 66q14 20 0 34q-14-14 0-34Z" fill="#f59e0b"/><circle cx="160" cy="86" r="18" fill="#fde68a" opacity="0.35"/></svg>`,
      throw: `<svg viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="290" fill="#ebe9e3"/><rect x="74" y="88" width="172" height="114" rx="18" fill="#b45309"/><rect x="74" y="124" width="172" height="40" fill="#d97706"/><rect x="74" y="164" width="172" height="38" rx="14" fill="#92400e"/><g stroke="#f5ebe0" stroke-width="5" stroke-linecap="round"><line x1="88" y1="202" x2="88" y2="220"/><line x1="112" y1="202" x2="112" y2="220"/><line x1="136" y1="202" x2="136" y2="220"/><line x1="160" y1="202" x2="160" y2="220"/><line x1="184" y1="202" x2="184" y2="220"/><line x1="208" y1="202" x2="208" y2="220"/><line x1="232" y1="202" x2="232" y2="220"/></g></svg>`
    };
    return map[id] || map.mug;
  }

  const PRODUCTS = [
    { id: 'headphones', name: 'Auralis Studio ANC Headphones', category: 'Audio', price: 189, rating: 4.9, tag: 'Bestseller', variants: ['Matte Black', 'Warm Sand', 'Forest'], desc: 'Over-ear adaptive noise cancellation with 40-hour battery life and memory-foam cushions.' },
    { id: 'speaker', name: 'Canopy Portable Speaker', category: 'Audio', price: 89, rating: 4.7, tag: 'New', variants: ['Pine Green', 'Charcoal'], desc: 'Splash-proof woven acoustic fabric speaker delivering warm 360° room-filling sound.' },
    { id: 'watch', name: 'Pulse Chrono Smart Watch', category: 'Wearables', price: 149, rating: 4.8, tag: 'Popular', variants: ['Graphite', 'Titanium'], desc: 'Minimalist fitness tracking, sleep insights, and 7-day OLED battery life.' },
    { id: 'sneakers', name: 'Strider Daily Knit Sneakers', category: 'Wearables', price: 112, rating: 4.6, tag: 'Limited', variants: ['Size 8', 'Size 9', 'Size 10', 'Size 11'], desc: 'Breathable recycled knit upper paired with responsive cushioned sole.' },
    { id: 'lamp', name: 'Solstice Brass Desk Lamp', category: 'Home', price: 78, rating: 4.8, tag: 'Editor Pick', variants: ['Amber Gold', 'Matte Slate'], desc: 'Warm dimmable LED task light crafted for focused late-evening desks.' },
    { id: 'mug', name: 'Koyo Ceramic Coffee Mug', category: 'Home', price: 28, rating: 4.9, tag: 'Handmade', variants: ['Forest Glaze', 'Cream'], desc: 'Wheel-thrown 340ml stoneware mug with comfortable wide handle.' },
    { id: 'kettle', name: 'PourCraft Gooseneck Kettle', category: 'Home', price: 96, rating: 4.9, tag: 'Top Rated', variants: ['Obsidian', 'Walnut Handle'], desc: 'Precision pour spout for balanced pour-over coffee and loose-leaf teas.' },
    { id: 'candle', name: 'Cedar & Fig Soy Candle', category: 'Home', price: 34, rating: 4.7, tag: 'Calm', variants: ['Single Wick', 'Double Wick'], desc: 'Clean-burning 55-hour botanical wax blend poured in reusable ceramic vessel.' },
    { id: 'throw', name: 'Woven Terracotta Throw', category: 'Lifestyle', price: 68, rating: 4.8, tag: 'Cozy', variants: ['Terracotta', 'Oatmeal'], desc: 'Soft breathable cotton-linen throw blanket with hand-knotted fringe.' },
    { id: 'backpack', name: 'Nomad Leather Daypack', category: 'Lifestyle', price: 138, rating: 4.8, tag: 'Travel', variants: ['Saddle Brown', 'Espresso'], desc: 'Fits a 16-inch laptop with padded sleeve, weatherproof lining, and brass hardware.' },
    { id: 'keycaps', name: 'PBT Artisan Keycap Set', category: 'Accessories', price: 54, rating: 4.9, tag: 'Creator', variants: ['Forest Retro', 'Monochrome'], desc: 'Thick double-shot textured PBT keycaps compatible with MX mechanical switches.' },
    { id: 'sunglasses', name: 'Vega Polarized Sunglasses', category: 'Accessories', price: 64, rating: 4.6, tag: 'UV400', variants: ['Noir', 'Tortoise'], desc: 'Lightweight acetate frame with glare-cutting UV400 polarized lenses.' }
  ];

  const PROMOS = { SPIREX10: 0.1, WELCOME15: 0.15 };

  let state = loadState();
  let activeCat = 'All';

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  function esc(str) {
    return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function money(n) { return '$' + Number(n || 0).toFixed(2); }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          cart: Array.isArray(p.cart) ? p.cart : [],
          wishlist: Array.isArray(p.wishlist) ? p.wishlist : [],
          orders: Array.isArray(p.orders) ? p.orders : [],
          promo: typeof p.promo === 'string' ? p.promo : ''
        };
      }
    } catch (_) {}
    return { cart: [], wishlist: ['headphones'], orders: [], promo: '' };
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    updateBadges();
  }

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    $('#toastWrap').appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 220); }, 2300);
  }

  function openLayer(id) { $('#' + id).hidden = false; document.body.style.overflow = 'hidden'; }
  function closeLayer(id) {
    $('#' + id).hidden = true;
    if (!$$('.backdrop').some((b) => !b.hidden)) document.body.style.overflow = '';
  }

  function updateBadges() {
    const totalQty = state.cart.reduce((s, item) => s + item.qty, 0);
    $('#cartCount').textContent = totalQty;
    $('#drawerCartCount').textContent = totalQty;
    $('#wishCount').textContent = state.wishlist.length;
    $('#ordersCount').textContent = state.orders.length;
  }

  function addToCart(productId, variant = null, qty = 1) {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;
    const v = variant || prod.variants[0];
    const existing = state.cart.find((c) => c.id === productId && c.variant === v);
    if (existing) existing.qty += qty;
    else state.cart.push({ id: productId, variant: v, qty });
    saveState();
    toast(`Added ${prod.name} to cart`);
    renderCart();
  }

  function toggleWish(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx === -1) { state.wishlist.push(productId); toast('Saved to wishlist'); }
    else { state.wishlist.splice(idx, 1); toast('Removed from wishlist'); }
    saveState();
    renderCatalog();
    renderWishlist();
  }

  function renderCatalog() {
    const q = ($('#searchInput').value || '').trim().toLowerCase();
    const sort = $('#sortSelect').value;

    let list = PRODUCTS.filter((p) => {
      if (activeCat !== 'All' && p.category !== activeCat) return false;
      if (q && !`${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(q)) return false;
      return true;
    });

    list.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating-desc') return b.rating - a.rating;
      return 0;
    });

    $('#resultsLabel').textContent = `Showing ${list.length} of ${PRODUCTS.length} products`;
    $('#emptyCatalog').hidden = list.length > 0;
    $('#productGrid').hidden = list.length === 0;

    $('#productGrid').innerHTML = list.map((p) => {
      const wished = state.wishlist.includes(p.id);
      return `
        <article class="prod-card">
          <div class="prod-img" data-qv="${p.id}">
            ${prodSvg(p.id)}
            <span class="prod-tag">${esc(p.tag)}</span>
            <button class="wish-ico ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="${wished ? 'Remove from wishlist' : 'Add to wishlist'}">
              ${wished ? '♥' : '♡'}
            </button>
          </div>
          <div class="prod-body">
            <div class="prod-meta">
              <span>${esc(p.category)}</span>
              <span class="star">★ ${p.rating}</span>
            </div>
            <h3 data-qv="${p.id}">${esc(p.name)}</h3>
            <p class="prod-desc">${esc(p.desc)}</p>
            <div class="prod-foot">
              <span class="price">${money(p.price)}</span>
              <button class="add-sm" data-add="${p.id}">+ Add to Cart</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function calcTotals() {
    const subtotal = state.cart.reduce((sum, ci) => {
      const p = PRODUCTS.find((x) => x.id === ci.id);
      return sum + (p ? p.price * ci.qty : 0);
    }, 0);
    const discRate = PROMOS[state.promo] || 0;
    const discount = subtotal * discRate;
    const afterDisc = subtotal - discount;
    const shipping = afterDisc === 0 || afterDisc >= 100 ? 0 : 9.95;
    const tax = afterDisc * 0.06;
    const total = afterDisc + shipping + tax;
    return { subtotal, discount, discRate, shipping, tax, total };
  }

  function renderCart() {
    const itemsEl = $('#cartItems');
    const footEl = $('#cartFooter');
    const t = calcTotals();

    const pct = Math.min(100, (t.subtotal / 100) * 100);
    $('#shipBar').innerHTML = t.subtotal >= 100
      ? `🎉 You unlocked <strong>FREE standard shipping!</strong><div class="ship-track"><div class="ship-fill" style="width:100%"></div></div>`
      : `Add <strong>${money(Math.max(0, 100 - t.subtotal))}</strong> more for free shipping.<div class="ship-track"><div class="ship-fill" style="width:${pct}%"></div></div>`;

    if (!state.cart.length) {
      itemsEl.innerHTML = `<div class="empty-box" style="margin-top:20px"><h3>Your cart is empty</h3><p>Add something thoughtful to get started.</p></div>`;
      footEl.hidden = true;
      return;
    }

    footEl.hidden = false;
    itemsEl.innerHTML = state.cart.map((ci, idx) => {
      const p = PRODUCTS.find((x) => x.id === ci.id);
      if (!p) return '';
      return `
        <div class="cart-item">
          <div class="ci-thumb">${prodSvg(p.id)}</div>
          <div class="ci-info">
            <strong>${esc(p.name)}</strong>
            <small>${esc(ci.variant)} · ${money(p.price)} each</small>
            <div class="ci-controls">
              <div class="qty-box">
                <button data-qty-dec="${idx}" aria-label="Decrease quantity">−</button>
                <span>${ci.qty}</span>
                <button data-qty-inc="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <strong>${money(p.price * ci.qty)}</strong>
              <button class="remove-link" data-rm="${idx}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    $('#promoInput').value = state.promo;
    $('#promoMsg').className = state.promo ? 'promo-msg ok' : 'promo-msg';
    $('#promoMsg').textContent = state.promo ? `Code ${state.promo} applied (${Math.round(t.discRate * 100)}% off)!` : '';

    $('#cartTotals').innerHTML = `
      <div class="tot-line"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
      ${t.discount ? `<div class="tot-line" style="color:var(--emerald)"><span>Discount (${esc(state.promo)})</span><span>−${money(t.discount)}</span></div>` : ''}
      <div class="tot-line"><span>Shipping</span><span>${t.shipping === 0 ? 'FREE' : money(t.shipping)}</span></div>
      <div class="tot-line"><span>Estimated Tax (6%)</span><span>${money(t.tax)}</span></div>
      <div class="tot-line grand"><span>Total</span><span>${money(t.total)}</span></div>
    `;
  }

  function renderWishlist() {
    const items = PRODUCTS.filter((p) => state.wishlist.includes(p.id));
    if (!items.length) {
      $('#wishItems').innerHTML = `<div class="empty-box" style="margin-top:20px"><h3>No saved items</h3><p>Tap the heart icon on any product to save it here.</p></div>`;
      return;
    }
    $('#wishItems').innerHTML = items.map((p) => `
      <div class="cart-item">
        <div class="ci-thumb">${prodSvg(p.id)}</div>
        <div class="ci-info">
          <strong>${esc(p.name)}</strong>
          <small>${esc(p.category)} · ${money(p.price)}</small>
          <div class="ci-controls">
            <button class="add-sm" data-move-cart="${p.id}">Move to Cart</button>
            <button class="remove-link" data-wish="${p.id}">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function openQuickView(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    let selectedVar = p.variants[0];
    $('#productModalBody').innerHTML = `
      <div class="qv-grid">
        <div class="qv-art">${prodSvg(p.id)}</div>
        <div>
          <span class="eyebrow">${esc(p.category)} · ${esc(p.tag)}</span>
          <h2 id="pmTitle" style="font-family:var(--serif);font-size:28px;font-weight:400;margin:0 0 6px">${esc(p.name)}</h2>
          <div style="margin-bottom:10px;font-weight:700;color:var(--gold)">★ ${p.rating} <span class="muted" style="font-weight:500">· In stock</span></div>
          <div style="font-size:24px;font-weight:800;margin-bottom:12px">${money(p.price)}</div>
          <p class="muted" style="margin:0 0 12px">${esc(p.desc)}</p>
          <label style="font-size:12px;font-weight:700">Select Option</label>
          <div class="variant-row" id="qvVariants">
            ${p.variants.map((v, i) => `<button type="button" class="var-btn ${i === 0 ? 'active' : ''}" data-var="${esc(v)}">${esc(v)}</button>`).join('')}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-dark" style="flex:1" id="qvAddBtn">Add to Cart — ${money(p.price)}</button>
            <button class="btn btn-outline" id="qvWishBtn">${state.wishlist.includes(p.id) ? '♥ Saved' : '♡ Save'}</button>
          </div>
        </div>
      </div>
    `;
    $$('#qvVariants .var-btn').forEach((b) => {
      b.addEventListener('click', () => {
        selectedVar = b.dataset.var;
        $$('#qvVariants .var-btn').forEach((x) => x.classList.toggle('active', x === b));
      });
    });
    $('#qvAddBtn').addEventListener('click', () => { addToCart(p.id, selectedVar); closeLayer('productModal'); });
    $('#qvWishBtn').addEventListener('click', () => {
      toggleWish(p.id);
      $('#qvWishBtn').textContent = state.wishlist.includes(p.id) ? '♥ Saved' : '♡ Save';
    });
    openLayer('productModal');
  }

  function openCheckout() {
    if (!state.cart.length) return;
    closeLayer('cartDrawer');
    const t = calcTotals();
    $('#coTitle').textContent = 'Demo Checkout';
    $('#checkoutBody').innerHTML = `
      <div class="demo-note"><strong>Demo Storefront:</strong> No real payment is processed or stored. Enter sample details only.</div>
      <div style="background:var(--stone);padding:10px 14px;border-radius:10px;display:flex;justify-content:space-between;margin-bottom:14px;font-size:13.5px">
        <span>${state.cart.reduce((s, c) => s + c.qty, 0)} item(s)</span>
        <strong>Total: ${money(t.total)}</strong>
      </div>
      <form id="checkoutForm" novalidate>
        <div class="form-2">
          <div class="form-group">
            <label for="coName">Full Name *</label>
            <input id="coName" required placeholder="Ananya Rao">
            <span class="err" id="eName"></span>
          </div>
          <div class="form-group">
            <label for="coEmail">Email *</label>
            <input id="coEmail" type="email" required placeholder="ananya@example.com">
            <span class="err" id="eEmail"></span>
          </div>
        </div>
        <div class="form-group">
          <label for="coAddr">Shipping Address *</label>
          <input id="coAddr" required placeholder="42 Park Avenue, Chennai 600001">
          <span class="err" id="eAddr"></span>
        </div>
        <div class="form-group">
          <label for="coPay">Demo Payment Method</label>
          <select id="coPay">
            <option>Simulated Card (No Charge)</option>
            <option>Simulated UPI (No Charge)</option>
            <option>Cash on Delivery (Demo)</option>
          </select>
        </div>
        <button type="submit" class="btn btn-emerald btn-block">Place Demo Order (${money(t.total)})</button>
      </form>
    `;

    $('#checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#coName').value.trim();
      const email = $('#coEmail').value.trim();
      const addr = $('#coAddr').value.trim();
      ['#eName', '#eEmail', '#eAddr'].forEach((s) => ($(s).textContent = ''));
      let ok = true;
      if (name.length < 2) { $('#eName').textContent = 'Enter full name.'; ok = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#eEmail').textContent = 'Enter valid email.'; ok = false; }
      if (addr.length < 8) { $('#eAddr').textContent = 'Enter shipping address.'; ok = false; }
      if (!ok) return;

      const orderId = 'VM-' + Math.floor(10000 + Math.random() * 90000);
      const itemCount = state.cart.reduce((s, c) => s + c.qty, 0);
      state.orders.unshift({ id: orderId, date: new Date().toLocaleDateString(), name, email, itemCount, total: t.total, status: 'Confirmed (Demo)' });
      state.cart = [];
      state.promo = '';
      saveState();
      renderCart();

      $('#coTitle').textContent = 'Order Confirmed!';
      $('#checkoutBody').innerHTML = `
        <div style="text-align:center;padding:18px 8px">
          <div style="width:58px;height:58px;border-radius:50%;background:var(--emerald-soft);color:var(--emerald);font-size:30px;display:grid;place-items:center;margin:0 auto 12px">✓</div>
          <h3 style="font-family:var(--serif);font-size:26px;font-weight:400;margin:0">Thank you, ${esc(name.split(' ')[0])}!</h3>
          <p class="muted">Demo order <strong>${orderId}</strong> has been saved to your Order History.</p>
          <p style="font-size:18px;font-weight:800">${money(t.total)} <span class="muted" style="font-size:12.5px;font-weight:500">(No real payment charged)</span></p>
          <button class="btn btn-dark" data-close="checkoutModal">Continue Shopping</button>
        </div>
      `;
    });

    openLayer('checkoutModal');
  }

  function renderOrders() {
    if (!state.orders.length) {
      $('#ordersBody').innerHTML = `<div class="empty-box"><h3>No orders yet</h3><p>Complete a demo checkout to view orders here.</p></div>`;
      return;
    }
    $('#ordersBody').innerHTML = state.orders.map((o) => `
      <div class="order-card">
        <div class="order-card-head">
          <strong>${esc(o.id)}</strong>
          <span style="color:var(--emerald);font-weight:700">${esc(o.status)}</span>
        </div>
        <div class="muted" style="font-size:12.5px">${esc(o.date)} · ${o.itemCount} item(s) · ${esc(o.name)}</div>
        <div style="margin-top:6px;font-weight:800">${money(o.total)}</div>
      </div>
    `).join('');
  }

  // Events
  document.body.addEventListener('click', (e) => {
    const wish = e.target.closest('[data-wish]');
    if (wish) { e.stopPropagation(); toggleWish(wish.dataset.wish); return; }

    const add = e.target.closest('[data-add]');
    if (add) { addToCart(add.dataset.add); return; }

    const mv = e.target.closest('[data-move-cart]');
    if (mv) {
      addToCart(mv.dataset.moveCart);
      state.wishlist = state.wishlist.filter((id) => id !== mv.dataset.moveCart);
      saveState(); renderWishlist(); renderCatalog();
      return;
    }

    const qv = e.target.closest('[data-qv]');
    if (qv) { openQuickView(qv.dataset.qv); return; }

    const inc = e.target.closest('[data-qty-inc]');
    if (inc) { state.cart[Number(inc.dataset.qtyInc)].qty++; saveState(); renderCart(); return; }

    const dec = e.target.closest('[data-qty-dec]');
    if (dec) {
      const i = Number(dec.dataset.qtyDec);
      if (state.cart[i].qty > 1) state.cart[i].qty--;
      else state.cart.splice(i, 1);
      saveState(); renderCart(); return;
    }

    const rm = e.target.closest('[data-rm]');
    if (rm) { state.cart.splice(Number(rm.dataset.rm), 1); saveState(); renderCart(); return; }

    const cl = e.target.closest('[data-close]');
    if (cl) closeLayer(cl.dataset.close);
  });

  $$('.backdrop').forEach((bd) => bd.addEventListener('click', (e) => { if (e.target === bd) closeLayer(bd.id); }));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $$('.backdrop').forEach((b) => { if (!b.hidden) closeLayer(b.id); });
  });

  $('#cartBtn').addEventListener('click', () => { renderCart(); openLayer('cartDrawer'); });
  $('#wishlistBtn').addEventListener('click', () => { renderWishlist(); openLayer('wishDrawer'); });
  $('#ordersBtn').addEventListener('click', () => { renderOrders(); openLayer('ordersModal'); });
  $('#openCheckoutBtn').addEventListener('click', openCheckout);

  $('#promoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = $('#promoInput').value.trim().toUpperCase();
    if (!code) { state.promo = ''; saveState(); renderCart(); return; }
    if (PROMOS[code]) {
      state.promo = code;
      saveState();
      renderCart();
      toast(`Promo ${code} applied!`);
    } else {
      $('#promoMsg').className = 'promo-msg err';
      $('#promoMsg').textContent = 'Invalid code. Try SPIREX10 or WELCOME15.';
    }
  });

  $('#heroQuickPromo').addEventListener('click', () => {
    state.promo = 'SPIREX10';
    saveState();
    renderCart();
    toast('SPIREX10 (10% off) saved for checkout!');
  });

  $('#searchInput').addEventListener('input', renderCatalog);
  $('#sortSelect').addEventListener('change', renderCatalog);
  $$('#catPills .pill').forEach((p) => {
    p.addEventListener('click', () => {
      activeCat = p.dataset.cat;
      $$('#catPills .pill').forEach((x) => x.classList.toggle('active', x === p));
      renderCatalog();
    });
  });
  $('#resetCatalogBtn').addEventListener('click', () => {
    $('#searchInput').value = '';
    activeCat = 'All';
    $$('#catPills .pill').forEach((x) => x.classList.toggle('active', x.dataset.cat === 'All'));
    renderCatalog();
  });

  updateBadges();
  renderCatalog();
  renderCart();
})();
