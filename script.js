/* ============================================================
   NEBULA — логика демо-макета
   Товары, SVG-иллюстрации, корзина, фильтры, поиск, модалка.
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Товары (примерные данные для макета) ---------- */
  const PRODUCTS = [
    { id: 1,  name: 'Худи oversize «Cloud»',    category: 'Одежда',     price: 2490, oldPrice: 3990, art: 'hoodie' },
    { id: 2,  name: 'Кроссовки «Air Flex»',     category: 'Обувь',      price: 4790, oldPrice: 6490, art: 'sneaker' },
    { id: 3,  name: 'Наушники TWS «Bass Pods»', category: 'Гаджеты',    price: 1990, oldPrice: 2990, art: 'headphones' },
    { id: 4,  name: 'Сумка-шоппер «Everyday»',  category: 'Аксессуары', price: 1290, oldPrice: null, art: 'bag' },
    { id: 5,  name: 'Кепка-трекер «Street»',    category: 'Аксессуары', price: 990,  oldPrice: 1490, art: 'cap' },
    { id: 6,  name: 'Лампа-закат «Sunset»',     category: 'Дом',        price: 1290, oldPrice: 1790, art: 'lamp' },
    { id: 7,  name: 'Набор патчей «Glow Set»',  category: 'Красота',    price: 890,  oldPrice: 1290, art: 'patches' },
    { id: 8,  name: 'Термокружка «Ice Cup»',    category: 'Дом',        price: 1190, oldPrice: null, art: 'cup' },
    { id: 9,  name: 'Очки «Y2K»',               category: 'Аксессуары', price: 790,  oldPrice: 1190, art: 'glasses' },
    { id: 10, name: 'Зип-худи «Acid»',          category: 'Одежда',     price: 2990, oldPrice: 4290, art: 'ziphoodie' },
    { id: 11, name: 'Мини-проектор «Cinema»',   category: 'Гаджеты',    price: 3490, oldPrice: 4990, art: 'projector' },
    { id: 12, name: 'Рюкзак «Urban»',           category: 'Аксессуары', price: 2190, oldPrice: 2990, art: 'backpack' }
  ];

  /* ---------- SVG-иллюстрации товаров (viewBox 0 0 240 200) ----------
     Палитра: #ECEEF4 светлый, #D9DDE7 тень, #AEB5C4 металл,
     #8C95A8 серый, #C8F250 лайм, #F2B24C янтарь,
     #2C3550 / #20273A глубокие. Обводка #07080D, 4px. */
  const ART = {
    hoodie: `
      <ellipse cx="120" cy="177" rx="72" ry="8" fill="#1C2230" stroke="none"/>
      <path d="M88 42 L56 52 L28 108 L54 124 L72 96 L72 168 H168 V96 L186 124 L212 108 L184 52 L152 42 Q120 70 88 42 Z" fill="#ECEEF4"/>
      <path d="M90 43 Q120 74 150 43" fill="none"/>
      <path d="M106 56 V88 M134 56 V88"/>
      <path d="M86 132 H154 L146 156 H94 Z" fill="#D9DDE7"/>
      <path d="M72 160 H168"/>`,
    sneaker: `
      <ellipse cx="120" cy="174" rx="88" ry="8" fill="#1C2230" stroke="none"/>
      <path d="M50 108 L72 94 L98 62 Q105 52 116 58 L142 76 L170 84 Q206 92 216 128 L216 148 H36 Q30 130 50 108 Z" fill="#ECEEF4"/>
      <path d="M170 84 Q206 92 216 128 L216 148 H168 Q178 118 170 84 Z" fill="#D9DDE7"/>
      <path d="M72 106 Q112 124 158 98 Q130 136 84 130 Z" fill="#C8F250"/>
      <path d="M98 62 Q105 52 116 58 L132 70 Q114 76 98 62 Z" fill="#2C3550"/>
      <path d="M110 76 L128 68 M118 86 L138 78 M128 96 L148 88"/>
      <path d="M28 148 H216 V162 Q216 170 206 170 H42 Q28 170 28 156 Z" fill="#D9DDE7"/>
      <path d="M28 158 H216"/>`,
    headphones: `
      <ellipse cx="120" cy="180" rx="64" ry="7" fill="#1C2230" stroke="none"/>
      <path d="M46 124 V100 A74 74 0 0 1 194 100 V124 H176 V100 A56 56 0 0 0 64 100 V124 Z" fill="#AEB5C4"/>
      <rect x="32" y="110" width="44" height="66" rx="20" fill="#ECEEF4"/>
      <rect x="164" y="110" width="44" height="66" rx="20" fill="#ECEEF4"/>
      <rect x="46" y="124" width="18" height="38" rx="9" fill="#20273A"/>
      <rect x="176" y="124" width="18" height="38" rx="9" fill="#20273A"/>
      <circle cx="54" cy="160" r="4" fill="#C8F250" stroke="none"/>
      <circle cx="186" cy="160" r="4" fill="#C8F250" stroke="none"/>`,
    bag: `
      <ellipse cx="120" cy="180" rx="72" ry="8" fill="#1C2230" stroke="none"/>
      <path d="M92 72 C82 20 158 20 148 72" fill="none"/>
      <path d="M62 72 H178 L192 170 H48 Z" fill="#ECEEF4"/>
      <path d="M62 72 H178 L180 92 H60 Z" fill="#D9DDE7"/>
      <path d="M96 112 H144 V150 H96 Z" fill="#D9DDE7"/>
      <circle cx="120" cy="131" r="11" fill="#C8F250"/>`,
    cap: `
      <ellipse cx="124" cy="170" rx="80" ry="8" fill="#1C2230" stroke="none"/>
      <path d="M44 130 Q48 60 118 56 Q180 54 192 118 L60 134 Z" fill="#ECEEF4"/>
      <path d="M74 132 L192 118 Q224 122 222 142 Q220 152 204 150 L84 157 Z" fill="#D9DDE7"/>
      <path d="M120 58 Q106 96 102 130 M120 58 Q150 94 156 124"/>
      <circle cx="120" cy="56" r="6" fill="#C8F250"/>
      <path d="M88 146 L208 136"/>`,
    lamp: `
      <ellipse cx="120" cy="176" rx="62" ry="8" fill="#1C2230" stroke="none"/>
      <circle cx="120" cy="92" r="54" fill="#F2B24C"/>
      <path d="M82 74 A46 46 0 0 1 116 48" fill="none"/>
      <path d="M84 170 Q84 156 100 156 H140 Q156 156 156 170 Z" fill="#ECEEF4"/>
      <path d="M76 170 H164"/>`,
    patches: `
      <ellipse cx="120" cy="176" rx="70" ry="8" fill="#1C2230" stroke="none"/>
      <rect x="52" y="74" width="84" height="18" rx="6" fill="#D9DDE7"/>
      <rect x="58" y="92" width="72" height="68" rx="14" fill="#ECEEF4"/>
      <rect x="70" y="108" width="48" height="32" rx="6" fill="#C8F250"/>
      <path d="M82 120 H106 M82 130 H98"/>
      <rect x="146" y="126" width="52" height="12" rx="5" fill="#AEB5C4"/>
      <rect x="150" y="138" width="44" height="34" rx="10" fill="#D9DDE7"/>`,
    cup: `
      <ellipse cx="120" cy="178" rx="50" ry="8" fill="#1C2230" stroke="none"/>
      <path d="M92 34 H148 L154 46 H86 Z" fill="#AEB5C4"/>
      <path d="M78 46 H162 L158 66 H82 Z" fill="#D9DDE7"/>
      <path d="M84 66 H156 L148 172 H92 Z" fill="#ECEEF4"/>
      <path d="M87 100 H153 L149 138 H91 Z" fill="#C8F250"/>
      <path d="M96 78 H144"/>`,
    glasses: `
      <ellipse cx="120" cy="160" rx="66" ry="7" fill="#1C2230" stroke="none"/>
      <path d="M28 90 L12 74 M212 90 L228 74"/>
      <rect x="28" y="72" width="86" height="62" rx="22" fill="#8C95A8"/>
      <rect x="126" y="72" width="86" height="62" rx="22" fill="#8C95A8"/>
      <path d="M46 100 L76 84 L86 96 L56 114 Z" fill="#ECEEF4"/>
      <path d="M144 100 L174 84 L184 96 L154 114 Z" fill="#ECEEF4"/>
      <path d="M114 90 Q120 80 126 90" fill="none"/>`,
    ziphoodie: `
      <ellipse cx="120" cy="177" rx="72" ry="8" fill="#1C2230" stroke="none"/>
      <path d="M88 42 L56 52 L28 108 L54 124 L72 96 L72 168 H168 V96 L186 124 L212 108 L184 52 L152 42 L120 66 Z" fill="#D9DDE7"/>
      <path d="M72 154 H168 V168 H72 Z" fill="#C8F250"/>
      <path d="M120 66 V154"/>
      <rect x="124" y="70" width="8" height="16" rx="3" fill="#C8F250"/>
      <path d="M86 130 H114 V146 H86 Z M126 130 H154 V146 H126 Z" fill="#ECEEF4"/>`,
    projector: `
      <ellipse cx="120" cy="176" rx="76" ry="8" fill="#1C2230" stroke="none"/>
      <rect x="64" y="156" width="22" height="8" rx="3" fill="#AEB5C4"/>
      <rect x="154" y="156" width="22" height="8" rx="3" fill="#AEB5C4"/>
      <rect x="44" y="64" width="152" height="94" rx="16" fill="#ECEEF4"/>
      <path d="M44 82 Q44 64 60 64 H180 Q196 64 196 82 V90 H44 Z" fill="#D9DDE7"/>
      <circle cx="100" cy="116" r="27" fill="#2C3550"/>
      <circle cx="100" cy="116" r="14" fill="#8C95A8"/>
      <circle cx="94" cy="109" r="4" fill="#ECEEF4" stroke="none"/>
      <path d="M146 104 H176 M146 116 H176 M146 128 H168"/>
      <circle cx="178" cy="77" r="4" fill="#C8F250" stroke="none"/>`,
    backpack: `
      <ellipse cx="120" cy="178" rx="66" ry="8" fill="#1C2230" stroke="none"/>
      <path d="M102 52 Q120 34 138 52" fill="none"/>
      <path d="M64 66 Q64 50 82 50 H158 Q176 50 176 66 L184 156 Q184 172 168 172 H72 Q56 172 56 156 Z" fill="#ECEEF4"/>
      <path d="M64 66 Q64 50 82 50 H158 Q176 50 176 66 Q120 88 64 66 Z" fill="#D9DDE7"/>
      <rect x="86" y="106" width="68" height="48" rx="12" fill="#D9DDE7"/>
      <path d="M86 122 H154"/>
      <circle cx="146" cy="122" r="5" fill="#C8F250" stroke="none"/>`
  };

  function artHTML(name, label) {
    const body = ART[name] || '';
    const a11y = label
      ? `role="img" aria-label="${label.replace(/"/g, '&quot;')}"`
      : 'aria-hidden="true"';
    return `<svg class="art" viewBox="0 0 240 200" fill="none" stroke="#07080D" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" ${a11y}>${body}</svg>`;
  }

  // Иллюстрации, зашитые в разметку (hero-карточка)
  document.querySelectorAll('[data-art]').forEach((el) => {
    if (!el.firstElementChild) el.innerHTML = artHTML(el.dataset.art, el.getAttribute('aria-label') || '');
  });

  const FREE_SHIPPING = 3000;
  const STORAGE_KEY = 'nebula-demo-cart-v1';
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Утилиты ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const fmt = (n) => Math.round(n).toLocaleString('ru-RU');
  const findProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
  const productCode = (p) => 'NEB-' + String(p.id).padStart(2, '0');
  const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  /* ---------- Элементы ---------- */
  const body = document.body;
  const nav = $('#nav');
  const burger = $('#burger');
  const overlay = $('#overlay');
  const drawer = $('#cartDrawer');
  const cartItemsEl = $('#cartItems');
  const cartCountEl = $('#cartCount');
  const drawerCountEl = $('#drawerCount');
  const drawerShipEl = $('#drawerShip');
  const shipTextEl = $('#shipText');
  const shipBarEl = $('#shipBar');
  const drawerFootEl = $('#drawerFoot');
  const cartTotalEl = $('#cartTotal');
  const checkoutBtn = $('#checkoutBtn');
  const productGrid = $('#productGrid');
  const emptyState = $('#emptyState');
  const tabsEl = $('#tabs');
  const searchInput = $('#searchInput');
  const modal = $('#findModal');
  const findFormWrap = $('#findFormWrap');
  const findForm = $('#findForm');
  const findSuccess = $('#findSuccess');
  const findContact = $('#findContact');
  const findWish = $('#findWish');
  const toastsEl = $('#toasts');

  /* ---------- Liquid Glass для вкладок каталога ----------
     На узких экранах стеклянная панель не помещается в одну строку,
     поэтому там вкладки работают как обычные пилюли (класс tabs--plain). */
  const tabsPlainMQ = window.matchMedia('(max-width: 720px)');
  function syncTabsGlass() {
    const plain = tabsPlainMQ.matches;
    tabsEl.classList.toggle('tabs--plain', plain);
    if (plain) {
      tabsEl.removeAttribute('data-glass');
    } else if (!tabsEl.hasAttribute('data-glass')) {
      tabsEl.setAttribute('data-glass', 'tabs');
    }
  }
  syncTabsGlass();
  if (tabsPlainMQ.addEventListener) tabsPlainMQ.addEventListener('change', syncTabsGlass);
  else if (tabsPlainMQ.addListener) tabsPlainMQ.addListener(syncTabsGlass);

  const state = {
    filter: 'Все',
    query: '',
    cart: new Map() // id -> количество
  };

  /* ---------- Корзина в localStorage ---------- */
  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (!Array.isArray(saved)) return;
      saved.forEach(([id, qty]) => {
        if (findProduct(id) && Number(qty) > 0) state.cart.set(Number(id), Math.min(99, Math.floor(Number(qty))));
      });
    } catch (e) { /* localStorage может быть недоступен — работаем без него */ }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(state.cart.entries())));
    } catch (e) { /* ignore */ }
  }

  /* ---------- Уведомления ---------- */
  function showToast(text, kind, ms) {
    const el = document.createElement('div');
    el.className = 'toast ' + (kind === 'error' ? 'toast--error' : 'toast--ok');
    el.innerHTML = icon(kind === 'error' ? 'alert' : 'check') + '<span></span>';
    el.lastElementChild.textContent = text;
    toastsEl.appendChild(el);

    while (toastsEl.children.length > 3) toastsEl.firstElementChild.remove();

    const life = ms || 2400;
    setTimeout(() => {
      el.classList.add('is-out');
      setTimeout(() => el.remove(), 280);
    }, life);
  }

  /* ---------- Каталог ---------- */
  function productCardHTML(p) {
    const oldPrice = p.oldPrice ? `<s>${fmt(p.oldPrice)} ₽</s>` : '';
    return `
      <article class="product" data-id="${p.id}">
        <div class="product__media">
          ${artHTML(p.art, p.name)}
        </div>
        <div class="product__body">
          <div class="product__meta">
            <span class="product__code">${productCode(p)}</span>
            <span class="product__cat">${p.category}</span>
          </div>
          <h3 class="product__name">${p.name}</h3>
          <div class="product__price">
            <strong>${fmt(p.price)} ₽</strong>
            ${oldPrice}
          </div>
          <button class="btn btn--card js-add" type="button" data-id="${p.id}">В корзину</button>
        </div>
      </article>`;
  }

  function getFilteredProducts() {
    return PRODUCTS.filter((p) => {
      const inCategory = state.filter === 'Все' || p.category === state.filter;
      const haystack = (p.name + ' ' + p.category).toLowerCase();
      return inCategory && haystack.includes(state.query);
    });
  }

  function syncTabs() {
    $$('.tab', tabsEl).forEach((tab) => {
      tab.setAttribute('aria-pressed', String(tab.dataset.filter === state.filter));
    });
  }

  // Сдвинуть «каплю» Liquid Glass на активную вкладку, когда фильтр сменился не кликом по вкладке
  function syncGlassDrop() {
    const lib = window.LiquidGlass && window.LiquidGlass.glass;
    if (!lib || tabsEl.classList.contains('tabs--plain')) return false;
    const ctrl = typeof lib.get === 'function' ? lib.get(tabsEl) : null;
    if (!ctrl || typeof ctrl.select !== 'function') return false;
    const idx = $$('.tab', tabsEl).findIndex((tab) => tab.dataset.filter === state.filter);
    if (idx < 0) return false;
    ctrl.select(idx); // библиотека кликнет по вкладке — сработает наш обработчик клика
    return true;
  }

  function renderProducts() {
    const list = getFilteredProducts();
    productGrid.innerHTML = list.map(productCardHTML).join('');
    emptyState.hidden = list.length > 0;
  }

  tabsEl.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    state.filter = tab.dataset.filter;
    syncTabs();
    renderProducts();
  });

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value.trim().toLowerCase();
    if (state.query && state.filter !== 'Все') {
      state.filter = 'Все';
      if (!syncGlassDrop()) syncTabs();
    }
    renderProducts();
  });

  $('#searchJump').addEventListener('click', () => {
    $('#catalog').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    setTimeout(() => searchInput.focus({ preventScroll: true }), reduceMotion ? 30 : 520);
  });

  /* ---------- Добавление в корзину ---------- */
  productGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.js-add');
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const product = findProduct(id);
    if (!product) return;

    addToCart(id);

    if (btn._resetTimer) clearTimeout(btn._resetTimer);
    btn.classList.add('is-added');
    btn.textContent = 'Добавлено';
    btn._resetTimer = setTimeout(() => {
      btn.classList.remove('is-added');
      btn.textContent = 'В корзину';
    }, 1200);

    showToast(`${product.name} — в корзине`, 'ok');
  });

  function addToCart(id) {
    state.cart.set(id, Math.min(99, (state.cart.get(id) || 0) + 1));
    saveCart();
    renderCart();
  }

  /* ---------- Отрисовка корзины ---------- */
  function renderCart() {
    const entries = Array.from(state.cart.entries())
      .map(([id, qty]) => ({ product: findProduct(id), qty }))
      .filter((item) => item.product);

    const count = entries.reduce((sum, item) => sum + item.qty, 0);
    const total = entries.reduce((sum, item) => sum + item.product.price * item.qty, 0);

    cartCountEl.textContent = String(count);
    drawerCountEl.textContent = String(count);

    if (entries.length === 0) {
      drawerShipEl.hidden = true;
      drawerFootEl.hidden = true;
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <span class="cart-empty__icon" aria-hidden="true">${icon('bag')}</span>
          <h4>Пока пусто</h4>
          <p>Загляни в каталог — свежий дроп уже ждёт.</p>
          <button class="btn btn--primary js-go-shop" type="button">За покупками ${icon('arrow')}</button>
        </div>`;
      return;
    }

    drawerShipEl.hidden = false;
    drawerFootEl.hidden = false;

    cartItemsEl.innerHTML = entries.map(({ product: p, qty }) => `
      <div class="cart-item" data-id="${p.id}">
        <div class="cart-item__thumb" aria-hidden="true">${artHTML(p.art, '')}</div>
        <div class="cart-item__info">
          <span class="cart-item__code">${productCode(p)}</span>
          <div class="cart-item__name">${p.name}</div>
          <div class="cart-item__price">${fmt(p.price)} ₽ / шт.</div>
        </div>
        <div class="cart-item__controls">
          <div class="qty">
            <button class="qty__btn" type="button" data-action="dec" aria-label="Уменьшить количество">${icon('minus')}</button>
            <span class="qty__num">${qty}</span>
            <button class="qty__btn" type="button" data-action="inc" aria-label="Увеличить количество">${icon('plus')}</button>
          </div>
          <button class="cart-item__remove" type="button" data-action="remove" aria-label="Удалить «${p.name}» из корзины">${icon('x')}</button>
        </div>
      </div>`).join('');

    cartTotalEl.textContent = `${fmt(total)} ₽`;

    const remaining = Math.max(0, FREE_SHIPPING - total);
    if (remaining > 0) {
      drawerShipEl.classList.remove('is-free');
      shipTextEl.textContent = `До бесплатной доставки ещё ${fmt(remaining)} ₽`;
    } else {
      drawerShipEl.classList.add('is-free');
      shipTextEl.textContent = 'Доставка бесплатная';
    }
    shipBarEl.style.transform = `scaleX(${Math.min(1, total / FREE_SHIPPING)})`;
  }

  cartItemsEl.addEventListener('click', (e) => {
    const goShop = e.target.closest('.js-go-shop');
    if (goShop) {
      closeCart();
      $('#catalog').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }

    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const item = btn.closest('.cart-item');
    if (!item) return;
    const id = Number(item.dataset.id);
    const current = state.cart.get(id) || 0;

    switch (btn.dataset.action) {
      case 'inc':
        state.cart.set(id, Math.min(99, current + 1));
        break;
      case 'dec':
        if (current <= 1) state.cart.delete(id);
        else state.cart.set(id, current - 1);
        break;
      case 'remove':
        state.cart.delete(id);
        break;
    }

    saveCart();
    renderCart();
  });

  checkoutBtn.addEventListener('click', () => {
    if (state.cart.size === 0) return;
    state.cart.clear();
    saveCart();
    renderCart();
    closeCart();
    showToast('Заказ оформлен. Это демо-макет NEBULA — скоро свяжемся', 'ok', 3400);
  });

  /* ---------- Открытие / закрытие панелей ---------- */
  let lastFocusCart = null;
  let lastFocusModal = null;

  function syncBodyLock() {
    const locked = drawer.classList.contains('is-open') || modal.classList.contains('is-open');
    body.classList.toggle('no-scroll', locked);
  }

  function openCart() {
    lastFocusCart = document.activeElement;
    overlay.classList.add('is-visible');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    syncBodyLock();
    setTimeout(() => $('#cartClose').focus(), 60);
  }

  function closeCart() {
    if (!drawer.classList.contains('is-open')) return;
    overlay.classList.remove('is-visible');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    syncBodyLock();
    if (lastFocusCart && typeof lastFocusCart.focus === 'function') lastFocusCart.focus();
  }

  function openFind() {
    closeNav();
    lastFocusModal = document.activeElement;
    findForm.reset();
    findFormWrap.hidden = false;
    findSuccess.hidden = true;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    syncBodyLock();
    setTimeout(() => findContact.focus(), 80);
  }

  function closeFind() {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    syncBodyLock();
    if (lastFocusModal && typeof lastFocusModal.focus === 'function') lastFocusModal.focus();
  }

  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);

  $$('.js-open-find').forEach((btn) => btn.addEventListener('click', openFind));
  $$('[data-close-find]').forEach((btn) => btn.addEventListener('click', closeFind));
  modal.addEventListener('click', (e) => { if (e.target === modal) closeFind(); });

  /* ---------- Мобильное меню ---------- */
  function closeNav() {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  }

  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  });

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeNav();
  });

  document.addEventListener('click', (e) => {
    if (!nav.classList.contains('is-open')) return;
    if (!e.target.closest('.header__inner')) closeNav();
  });

  /* ---------- Клавиатура ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (modal.classList.contains('is-open')) closeFind();
    else if (drawer.classList.contains('is-open')) closeCart();
    else if (nav.classList.contains('is-open')) { closeNav(); burger.focus(); }
  });

  /* ---------- Формы ---------- */
  findForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!findContact.value.trim() || !findWish.value.trim()) return;
    findFormWrap.hidden = true;
    findSuccess.hidden = false;
    showToast('Заявка отправлена (демо)', 'ok');
  });

  const subForm = $('#subForm');
  const subEmail = $('#subEmail');

  subForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = subEmail.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      showToast('Кажется, в email опечатка', 'error');
      subEmail.focus();
      return;
    }
    subForm.reset();
    showToast('Ты в списке — промокод NEBULA10 уже летит на почту', 'ok', 3000);
  });

  /* ---------- Появление блоков при скролле ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }

  /* ---------- Старт ---------- */
  loadCart();
  syncTabs();
  renderProducts();
  renderCart();
})();
