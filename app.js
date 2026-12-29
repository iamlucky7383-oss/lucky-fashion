/* ==========================================================================
   Lucky Fashion — Interactive Storefront Logic
   ========================================================================== */

(() => {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 2999;

  const PRODUCTS = [
    {
      id: 1,
      name: 'Oatmeal Tailored Blazer',
      category: 'men',
      categoryLabel: "Men's Tailoring",
      price: 6899,
      tag: 'Signature',
      newest: 10,
      fabric: 'Wool-Linen Blend · Unstructured',
      image: 'assets/prod_blazer.jpg',
      description: 'An unhurried single-breasted blazer cut from breathable oatmeal wool-linen with soft natural shoulders, horn buttons, and half-canvas drape ideal for daytime weddings and smart evenings.',
      care: 'Dry clean only. Steam lightly to refresh natural crease recovery.',
      fit: 'Regular tailored fit. True to size.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Oatmeal', hex: '#d3c5b2' },
        { name: 'Warm Taupe', hex: '#948372' },
        { name: 'Espresso', hex: '#3e312b' }
      ]
    },
    {
      id: 2,
      name: 'Alabaster Linen Shirt',
      category: 'men',
      categoryLabel: "Men's Tailoring",
      price: 2499,
      tag: 'Bestseller',
      newest: 8,
      fabric: '100% Pure Linen · Garment Washed',
      image: 'assets/cat_men.jpg',
      description: 'Woven for warm Indian afternoons, this relaxed button-down softens further with every wash. Finished with mother-of-pearl buttons and a clean architectural spread collar.',
      care: 'Gentle cold machine wash or hand wash. Dry in shade.',
      fit: 'Relaxed fit through chest and sleeves.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Alabaster', hex: '#eee8dc' },
        { name: 'Sandstone', hex: '#c8b69c' },
        { name: 'Charcoal', hex: '#464749' }
      ]
    },
    {
      id: 3,
      name: 'Charcoal Pleated Trousers',
      category: 'men',
      categoryLabel: "Men's Tailoring",
      price: 3199,
      tag: 'New In',
      newest: 9,
      fabric: 'Combed Cotton-Wool · Double Pleat',
      image: 'assets/prod_trousers.jpg',
      description: 'High-rise double-pleat trousers tailored with crisp center creases and brass side-tab adjusters for a refined silhouette without needing a belt.',
      care: 'Dry clean recommended. Low iron inside out.',
      fit: 'Tailored straight-taper leg. Complimentary hemming in store.',
      sizes: ['30', '32', '34', '36'],
      colors: [
        { name: 'Charcoal', hex: '#4c4e50' },
        { name: 'Taupe', hex: '#9c8f80' },
        { name: 'Moss', hex: '#5c604c' }
      ]
    },
    {
      id: 4,
      name: 'Champagne Pleated Midi Dress',
      category: 'women',
      categoryLabel: "Women's Contemporary",
      price: 4299,
      tag: 'New In',
      newest: 11,
      fabric: 'Micro-Pleated Silk Georgette',
      image: 'assets/cat_women.jpg',
      description: 'Light-catching knife pleats cascade effortlessly from a clean jewel neckline, creating fluid movement from sunlit brunches to evening receptions.',
      care: 'Dry clean only to preserve micro-pleat structure.',
      fit: 'Easy fluid silhouette with soft breathable lining.',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Champagne', hex: '#d4be9f' },
        { name: 'Terracotta', hex: '#a2563c' },
        { name: 'Ink', hex: '#262321' }
      ]
    },
    {
      id: 5,
      name: 'Terracotta Cowl Silk Dress',
      category: 'women',
      categoryLabel: "Women's Contemporary",
      price: 4899,
      tag: 'Campaign',
      newest: 12,
      fabric: 'Mulberry Silk-Satin · Bias Cut',
      image: 'assets/prod_silk_dress.jpg',
      description: 'Cut softly on the bias for a graceful drape that skims without clinging, finished with delicate cap sleeves and a luminous burnt-terracotta sheen.',
      care: 'Dry clean only. Store on a padded hanger.',
      fit: 'Fluid bias drape. Take your usual size.',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Terracotta', hex: '#a45338' },
        { name: 'Champagne', hex: '#d8c4a8' },
        { name: 'Olive', hex: '#63684c' }
      ]
    },
    {
      id: 6,
      name: 'Ivory Pleated Midi Skirt',
      category: 'women',
      categoryLabel: "Women's Contemporary",
      price: 2899,
      tag: null,
      newest: 6,
      fabric: 'Fluid Satin-Georgette Blend',
      image: 'assets/prod_pleated_detail.jpg',
      description: 'A versatile wardrobe anchor designed to pair cleanly with crisp tucked shirts, silk camisoles, or festive blouses across every season.',
      care: 'Hand wash cold or dry clean.',
      fit: 'High-waisted with concealed side zip.',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Champagne Sand', hex: '#d5c1a4' },
        { name: 'Espresso', hex: '#43352e' }
      ]
    },
    {
      id: 7,
      name: 'Chanderi Draped Kurta Set',
      category: 'ethnic',
      categoryLabel: 'Festive & Ethnic',
      price: 5999,
      tag: 'Festive',
      newest: 13,
      fabric: 'Handloom Chanderi Silk · Cotton Lining',
      image: 'assets/cat_ethnic.jpg',
      description: 'An understated celebration ensemble pairing a breathable ivory Chanderi kurta with subtle tone-on-tone neckline embroidery, draped waistcoat overlay, and tailored churidar.',
      care: 'Dry clean only.',
      fit: 'Structured straight fit. Ideal for festive and wedding events.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Ivory Gold', hex: '#dfd1b6' },
        { name: 'Warm Sand', hex: '#c5b092' }
      ]
    },
    {
      id: 8,
      name: 'Terracotta Organza Saree',
      category: 'ethnic',
      categoryLabel: 'Festive & Ethnic',
      price: 6499,
      tag: 'Handloom',
      newest: 14,
      fabric: 'Pure Silk Organza · Zari Selvedge',
      image: 'assets/prod_saree.jpg',
      description: 'Feather-light handloom organza dyed in earthy terracotta and framed with a restrained antique gold zari border. Includes matching unstitched silk blouse fabric.',
      care: 'Dry clean only. Store folded in muslin cloth.',
      fit: '5.5m saree with 0.85m unstitched blouse piece.',
      sizes: ['Free Size'],
      colors: [
        { name: 'Terracotta', hex: '#ad583b' },
        { name: 'Antique Sand', hex: '#c7a476' }
      ]
    },
    {
      id: 9,
      name: 'Heritage Draped Nehru Jacket',
      category: 'ethnic',
      categoryLabel: 'Festive & Ethnic',
      price: 4499,
      tag: 'Limited',
      newest: 7,
      fabric: 'Textured Raw Silk · Threadwork Collar',
      image: 'assets/prod_nehru.jpg',
      description: 'Crafted from subtly slubbed raw silk in champagne sand, accented with a sculpted asymmetric drape and delicate tonal embroidery along the mandarin collar.',
      care: 'Dry clean only.',
      fit: 'Tailored layering fit over kurtas or crisp shirts.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Champagne', hex: '#d3c09f' },
        { name: 'Ivory', hex: '#ebe3d5' }
      ]
    },
    {
      id: 10,
      name: 'Moss Heavyweight Overshirt',
      category: 'essentials',
      categoryLabel: 'Everyday Essentials',
      price: 2799,
      tag: 'Essential',
      newest: 5,
      fabric: '280 GSM Organic Cotton Twill',
      image: 'assets/cat_essentials.jpg',
      description: 'Our daily layering staple built from crisp garment-washed cotton twill. Wear it open over a heavyweight ivory tee or buttoned cleanly for effortless utility.',
      care: 'Machine wash cold with similar colors.',
      fit: 'Boxy relaxed fit designed for layering.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Olive Moss', hex: '#5f6848' },
        { name: 'Charcoal', hex: '#3d3f42' },
        { name: 'Warm Sand', hex: '#bfa98e' }
      ]
    }
  ];

  // Safe storage helpers for sandboxed environments
  const readStore = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const writeStore = (key, val) => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage failures silently in restricted iframes
    }
  };

  const state = {
    filter: 'all',
    sort: 'featured',
    query: '',
    wishlist: readStore('lf_wishlist', []),
    bag: readStore('lf_bag', []),
    selectedColors: {}
  };

  PRODUCTS.forEach((p) => {
    state.selectedColors[p.id] = p.colors[0].name;
  });

  // DOM refs
  const productGrid = document.getElementById('productGrid');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const sortSelect = document.getElementById('sortSelect');
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchPanel = document.getElementById('searchPanel');
  const searchInput = document.getElementById('searchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const activeQueryBar = document.getElementById('activeQueryBar');
  const activeQueryText = document.getElementById('activeQueryText');
  const resetFilterBtn = document.getElementById('resetFilterBtn');

  const wishlistCount = document.getElementById('wishlistCount');
  const wishlistTabCount = document.getElementById('wishlistTabCount');
  const wishlistNavBtn = document.getElementById('wishlistNavBtn');

  const bagNavBtn = document.getElementById('bagNavBtn');
  const bagCount = document.getElementById('bagCount');
  const bagHeaderCount = document.getElementById('bagHeaderCount');
  const bagDrawer = document.getElementById('bagDrawer');
  const bagBackdrop = document.getElementById('bagBackdrop');
  const bagCloseBtn = document.getElementById('bagCloseBtn');
  const bagItems = document.getElementById('bagItems');
  const bagSubtotal = document.getElementById('bagSubtotal');
  const shippingMeterText = document.getElementById('shippingMeterText');
  const shippingFill = document.getElementById('shippingFill');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutConfirm = document.getElementById('checkoutConfirm');

  const qvModal = document.getElementById('quickViewModal');
  const qvBackdrop = document.getElementById('quickViewBackdrop');
  const qvCloseBtn = document.getElementById('qvCloseBtn');
  const qvContent = document.getElementById('qvContent');

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenuCloseBtn = document.getElementById('mobileMenuCloseBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');

  const inquiryForm = document.getElementById('inquiryForm');
  const inquiryFeedback = document.getElementById('inquiryFeedback');
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterFeedback = document.getElementById('newsletterFeedback');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  const formatINR = (num) => `₹${Number(num).toLocaleString('en-IN')}`;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  function persistState() {
    writeStore('lf_wishlist', state.wishlist);
    writeStore('lf_bag', state.bag);
  }

  function getFilteredProducts() {
    let list = [...PRODUCTS];

    if (state.filter === 'wishlist') {
      list = list.filter((p) => state.wishlist.includes(p.id));
    } else if (state.filter !== 'all') {
      list = list.filter((p) => p.category === state.filter);
    }

    const q = state.query.trim().toLowerCase();
    if (q) {
      list = list.filter((p) =>
        `${p.name} ${p.categoryLabel} ${p.fabric} ${p.description}`
          .toLowerCase()
          .includes(q)
      );
    }

    if (state.sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (state.sort === 'newest') {
      list.sort((a, b) => b.newest - a.newest);
    }

    return list;
  }

  function updateCounters() {
    const wishLen = state.wishlist.length;
    wishlistCount.textContent = String(wishLen);
    wishlistTabCount.textContent = String(wishLen);

    const totalItems = state.bag.reduce((sum, item) => sum + item.qty, 0);
    bagCount.textContent = String(totalItems);
    bagHeaderCount.textContent = `(${totalItems})`;
  }

  function renderProducts() {
    const list = getFilteredProducts();

    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === state.filter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (state.query.trim()) {
      activeQueryBar.hidden = false;
      activeQueryText.textContent = `Showing ${list.length} result${list.length === 1 ? '' : 's'} for "${state.query.trim()}"`;
    } else {
      activeQueryBar.hidden = true;
    }

    if (list.length === 0) {
      const emptyMsg = state.filter === 'wishlist'
        ? { title: 'Your saved list is empty', sub: 'Tap the heart on any garment to keep it close for later.' }
        : { title: 'No garments matched', sub: 'Try clearing your search or exploring another department.' };
      productGrid.innerHTML = `
        <div class="empty-state">
          <h3>${emptyMsg.title}</h3>
          <p>${emptyMsg.sub}</p>
          <button type="button" class="btn btn-outline-dark" id="emptyResetBtn">Show All Pieces</button>
        </div>
      `;
      const btn = document.getElementById('emptyResetBtn');
      if (btn) {
        btn.addEventListener('click', () => {
          state.filter = 'all';
          state.query = '';
          searchInput.value = '';
          renderProducts();
        });
      }
      return;
    }

    productGrid.innerHTML = list.map((p) => {
      const isSaved = state.wishlist.includes(p.id);
      const activeColor = state.selectedColors[p.id] || p.colors[0].name;
      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-image-wrap">
            <img src="${p.image}" alt="${p.name} in ${activeColor}" data-action="view" loading="lazy" />
            ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ''}
            <button type="button" class="wish-btn ${isSaved ? 'is-saved' : ''}" data-action="wish" aria-label="${isSaved ? 'Remove from saved' : 'Save item'}" aria-pressed="${isSaved}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6">
                <path d="M12 20.4s-7.5-4.8-9.3-9.3C1.4 7.8 3.6 4.5 7 4.5c2 0 3.5 1.1 5 2.8 1.5-1.7 3-2.8 5-2.8 3.4 0 5.6 3.3 4.3 6.6-1.8 4.5-9.3 9.3-9.3 9.3z"></path>
              </svg>
            </button>
            <div class="quick-add-bar">
              <button type="button" class="quick-add-btn" data-action="quick-add">+ Add to Bag</button>
              <button type="button" class="quick-view-btn" data-action="view">View</button>
            </div>
          </div>

          <div class="product-info">
            <span class="product-cat-label">${p.categoryLabel}</span>
            <div class="product-row">
              <button type="button" class="product-name" data-action="view">${p.name}</button>
              <span class="product-price">${formatINR(p.price)}</span>
            </div>
            <p class="product-fabric">${p.fabric}</p>
            <div class="swatch-row" aria-label="Color options">
              ${p.colors.map((c) => `
                <button
                  type="button"
                  class="swatch-btn ${c.name === activeColor ? 'is-selected' : ''}"
                  style="background-color: ${c.hex};"
                  title="${c.name}"
                  aria-label="Select color ${c.name}"
                  data-action="swatch"
                  data-color="${c.name}"
                ></button>
              `).join('')}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function addToBag(productId, size, color) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const chosenSize = size || product.sizes[Math.min(1, product.sizes.length - 1)];
    const chosenColor = color || state.selectedColors[product.id] || product.colors[0].name;
    const key = `${product.id}__${chosenSize}__${chosenColor}`;

    const existing = state.bag.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({
        key,
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: chosenSize,
        color: chosenColor,
        qty: 1
      });
    }

    checkoutConfirm.hidden = true;
    persistState();
    updateCounters();
    renderBag();
    showToast(`Added ${product.name} (${chosenSize}) to bag`);
  }

  function renderBag() {
    const subtotal = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
    bagSubtotal.textContent = formatINR(subtotal);

    const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    shippingFill.style.width = `${progress}%`;
    if (subtotal === 0) {
      shippingMeterText.textContent = `Free express delivery on orders above ${formatINR(FREE_SHIPPING_THRESHOLD)}`;
    } else if (subtotal < FREE_SHIPPING_THRESHOLD) {
      shippingMeterText.textContent = `Add ${formatINR(FREE_SHIPPING_THRESHOLD - subtotal)} more for free express delivery`;
    } else {
      shippingMeterText.textContent = 'Complimentary express delivery unlocked';
    }

    if (state.bag.length === 0) {
      bagItems.innerHTML = `
        <div class="bag-empty">
          <h3>Your bag is empty</h3>
          <p>Explore our curated menswear, womenswear, and festive edits to begin building your wardrobe.</p>
        </div>
      `;
      checkoutBtn.disabled = true;
      checkoutBtn.style.opacity = '0.45';
      return;
    }

    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = '1';

    bagItems.innerHTML = state.bag.map((item) => `
      <div class="bag-item" data-key="${item.key}">
        <div class="bag-item-img">
          <img src="${item.image}" alt="${item.name}" />
        </div>
        <div class="bag-item-meta">
          <h4>${item.name}</h4>
          <p class="bag-item-sub">${item.color} &middot; Size ${item.size}</p>
          <div class="bag-item-controls">
            <div class="qty-stepper">
              <button type="button" data-bag-action="dec" aria-label="Decrease quantity">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-bag-action="inc" aria-label="Increase quantity">+</button>
            </div>
            <span class="bag-item-price">${formatINR(item.price * item.qty)}</span>
          </div>
          <button type="button" class="bag-remove" data-bag-action="remove">Remove</button>
        </div>
      </div>
    `).join('');
  }

  function openBag() {
    renderBag();
    bagDrawer.hidden = false;
    bagBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBag() {
    bagDrawer.hidden = true;
    bagBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function openQuickView(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    let selectedSize = product.sizes[Math.min(1, product.sizes.length - 1)];
    let selectedColor = state.selectedColors[product.id] || product.colors[0].name;

    const renderModalBody = () => {
      qvContent.innerHTML = `
        <div class="qv-media">
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="qv-details">
          <p class="eyebrow">${product.categoryLabel}</p>
          <h2 class="qv-title" id="qvTitle">${product.name}</h2>
          <p class="qv-price">${formatINR(product.price)}</p>
          <p class="qv-desc">${product.description}</p>

          <p class="qv-label">Color: <strong>${selectedColor}</strong></p>
          <div class="swatch-row" style="margin-bottom: 18px;">
            ${product.colors.map((c) => `
              <button
                type="button"
                class="swatch-btn ${c.name === selectedColor ? 'is-selected' : ''}"
                style="background-color: ${c.hex}; width: 20px; height: 20px;"
                data-qv-color="${c.name}"
                aria-label="Color ${c.name}"
              ></button>
            `).join('')}
          </div>

          <p class="qv-label">Select Size</p>
          <div class="size-pills">
            ${product.sizes.map((s) => `
              <button type="button" class="size-pill ${s === selectedSize ? 'is-selected' : ''}" data-qv-size="${s}">${s}</button>
            `).join('')}
          </div>

          <button type="button" class="btn btn-dark btn-full" id="qvAddBtn">Add to Bag &mdash; ${formatINR(product.price)}</button>

          <div class="qv-specs">
            <p><strong>Fabric:</strong> ${product.fabric}</p>
            <p><strong>Fit:</strong> ${product.fit}</p>
            <p><strong>Care:</strong> ${product.care}</p>
          </div>
        </div>
      `;

      qvContent.querySelectorAll('[data-qv-color]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedColor = btn.dataset.qvColor;
          state.selectedColors[product.id] = selectedColor;
          renderModalBody();
          renderProducts();
        });
      });

      qvContent.querySelectorAll('[data-qv-size]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedSize = btn.dataset.qvSize;
          renderModalBody();
        });
      });

      document.getElementById('qvAddBtn').addEventListener('click', () => {
        addToBag(product.id, selectedSize, selectedColor);
        closeQuickView();
        openBag();
      });
    };

    renderModalBody();
    qvModal.hidden = false;
    qvBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    qvModal.hidden = true;
    qvBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function setFilter(cat, scrollToSection = false) {
    state.filter = cat;
    renderProducts();
    if (scrollToSection) {
      const el = document.getElementById('collection');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function openMobileNav() {
    mobileNavDrawer.hidden = false;
    mobileNavBackdrop.hidden = false;
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    mobileNavDrawer.hidden = true;
    mobileNavBackdrop.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  // Event wiring
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => setFilter(tab.dataset.filter, false));
  });

  document.querySelectorAll('[data-nav-filter]').forEach((link) => {
    link.addEventListener('click', () => {
      setFilter(link.dataset.navFilter, false);
      closeMobileNav();
    });
  });

  document.querySelectorAll('[data-category-jump]').forEach((btn) => {
    btn.addEventListener('click', () => setFilter(btn.dataset.categoryJump, true));
  });

  document.querySelectorAll('[data-quick-view]').forEach((btn) => {
    btn.addEventListener('click', () => openQuickView(Number(btn.dataset.quickView)));
  });

  document.querySelectorAll('[data-shop-look]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ids = btn.dataset.shopLook.split(',').map(Number);
      ids.forEach((id) => addToBag(id));
      openBag();
    });
  });

  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderProducts();
  });

  searchToggleBtn.addEventListener('click', () => {
    const willOpen = searchPanel.hidden;
    searchPanel.hidden = !willOpen;
    searchToggleBtn.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) {
      searchInput.focus();
    }
  });

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    if (state.filter === 'wishlist') state.filter = 'all';
    renderProducts();
    if (state.query.trim().length === 1) {
      document.getElementById('collection').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  searchClearBtn.addEventListener('click', () => {
    state.query = '';
    searchInput.value = '';
    searchPanel.hidden = true;
    searchToggleBtn.setAttribute('aria-expanded', 'false');
    renderProducts();
  });

  resetFilterBtn.addEventListener('click', () => {
    state.query = '';
    searchInput.value = '';
    renderProducts();
  });

  wishlistNavBtn.addEventListener('click', () => setFilter('wishlist', true));

  productGrid.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-action]');
    const card = e.target.closest('[data-product-id]');
    if (!actionEl || !card) return;

    const id = Number(card.dataset.productId);
    const action = actionEl.dataset.action;

    if (action === 'view') {
      openQuickView(id);
    } else if (action === 'quick-add') {
      addToBag(id);
    } else if (action === 'swatch') {
      state.selectedColors[id] = actionEl.dataset.color;
      renderProducts();
    } else if (action === 'wish') {
      const idx = state.wishlist.indexOf(id);
      if (idx >= 0) {
        state.wishlist.splice(idx, 1);
        showToast('Removed from saved pieces');
      } else {
        state.wishlist.push(id);
        showToast('Saved to wishlist');
      }
      persistState();
      updateCounters();
      renderProducts();
    }
  });

  bagNavBtn.addEventListener('click', openBag);
  bagCloseBtn.addEventListener('click', closeBag);
  bagBackdrop.addEventListener('click', closeBag);

  bagItems.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-bag-action]');
    const row = e.target.closest('[data-key]');
    if (!btn || !row) return;

    const key = row.dataset.key;
    const item = state.bag.find((i) => i.key === key);
    if (!item) return;

    const action = btn.dataset.bagAction;
    if (action === 'inc') item.qty += 1;
    if (action === 'dec') item.qty = Math.max(1, item.qty - 1);
    if (action === 'remove') state.bag = state.bag.filter((i) => i.key !== key);

    persistState();
    updateCounters();
    renderBag();
  });

  checkoutBtn.addEventListener('click', () => {
    if (state.bag.length === 0) return;
    const total = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
    const count = state.bag.reduce((s, i) => s + i.qty, 0);
    checkoutConfirm.innerHTML = `<strong>Order note prepared (Demo):</strong> ${count} piece${count === 1 ? '' : 's'} totalling <strong>${formatINR(total)}</strong> reserved for in-store pickup or WhatsApp confirmation. Update the contact details in <code>index.html</code> to connect live orders.`;
    checkoutConfirm.hidden = false;
    showToast('Order summary prepared');
  });

  qvCloseBtn.addEventListener('click', closeQuickView);
  qvBackdrop.addEventListener('click', closeQuickView);

  mobileMenuBtn.addEventListener('click', openMobileNav);
  mobileMenuCloseBtn.addEventListener('click', closeMobileNav);
  mobileNavBackdrop.addEventListener('click', closeMobileNav);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuickView();
      closeBag();
      closeMobileNav();
    }
  });

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inqName').value.trim();
    const phone = document.getElementById('inqPhone').value.trim();
    const interest = document.getElementById('inqInterest').value;
    const message = document.getElementById('inqMessage').value.trim();

    if (!name || !phone || !message) {
      inquiryFeedback.className = 'form-feedback is-error';
      inquiryFeedback.textContent = 'Please enter your name, phone number, and message so our stylist can reply.';
      inquiryFeedback.hidden = false;
      return;
    }

    inquiryFeedback.className = 'form-feedback';
    inquiryFeedback.textContent = `Thank you, ${name}. Your inquiry regarding ${interest} has been noted (demo preview). Connect WhatsApp or Formspree to receive live messages.`;
    inquiryFeedback.hidden = false;
    inquiryForm.reset();
    showToast('Inquiry received');
  });

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    if (!email || !email.includes('@')) {
      newsletterFeedback.textContent = 'Please enter a valid email address.';
      newsletterFeedback.hidden = false;
      return;
    }
    newsletterFeedback.textContent = `Welcome to the Lucky Fashion journal, ${email}.`;
    newsletterFeedback.hidden = false;
    newsletterForm.reset();
    showToast('Subscribed to journal');
  });

  // Initial render
  updateCounters();
  renderProducts();
  renderBag();
})();
