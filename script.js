/**
 * ACCESORIOS MI PAME - E-Commerce Script
 * Features: Interactive Product Catalog, Shopping Cart, WhatsApp Pre-formatted Order Generator, FAQ Accordion.
 */

// Product Dataset
const PRODUCTS = [
  {
    id: 'p1',
    name: 'Collar Choker Baño de Oro Rosa',
    category: 'joyeria',
    price: 35.00,
    oldPrice: 45.00,
    emoji: '📿',
    tag: 'Novedad',
    desc: 'Collar elegante con dije de mariposa en finos acabados en oro rosa. Antialérgico.'
  },
  {
    id: 'p2',
    name: 'Set de Anillos Regulables Glam',
    category: 'joyeria',
    price: 25.00,
    oldPrice: 32.00,
    emoji: '💍',
    tag: 'Bestseller',
    desc: 'Juego de 5 anillos regulables con incrustaciones de circones brillantes.'
  },
  {
    id: 'p3',
    name: 'Bolso de Mano Chic Crossbody',
    category: 'bolsos',
    price: 68.00,
    oldPrice: 85.00,
    emoji: '👜',
    tag: 'Tendencia',
    desc: 'Cartera versátil con correa ajustable de cadena dorada y broche magnético.'
  },
  {
    id: 'p4',
    name: 'Billetera Elegante Rose Gold',
    category: 'bolsos',
    price: 38.00,
    oldPrice: 48.00,
    emoji: '👛',
    tag: '',
    desc: 'Amplios compartimentos para tarjetas, billetes y monedero con cierre seguro.'
  },
  {
    id: 'p5',
    name: 'Kit Scrunchies Seda Premium (Set x 4)',
    category: 'cabello',
    price: 20.00,
    oldPrice: 28.00,
    emoji: '🎀',
    tag: 'Bestseller',
    desc: 'Ligas de seda suave que cuidan tu cabello sin maltratarlo ni dejar marcas.'
  },
  {
    id: 'p6',
    name: 'Diadema Trenzada con Perlas',
    category: 'cabello',
    price: 22.00,
    oldPrice: 30.00,
    emoji: '👑',
    tag: '',
    desc: 'Vincha con diseño acolchado y apliques de perlas acrílicas para lucir radiante.'
  },
  {
    id: 'p7',
    name: 'Set Reloj Elegante + Pulseras Cobertura',
    category: 'regalos',
    price: 85.00,
    oldPrice: 110.00,
    emoji: '⌚',
    tag: 'Empaque Gratis',
    desc: 'Reloj de pulsera en tono oro rosa acompañado de 2 pulseras a juego en caja de regalo.'
  },
  {
    id: 'p8',
    name: 'Caja Organizadora Joyero de Terciopelo',
    category: 'regalos',
    price: 45.00,
    oldPrice: 60.00,
    emoji: '🎁',
    tag: 'Favorito',
    desc: 'Joyero portátil de viaje con separadores para anillos, aretes y collares.'
  },
  {
    id: 'p9',
    name: 'Neceser Impermeable Velvet Glam',
    category: 'cosmeticos',
    price: 32.00,
    oldPrice: 40.00,
    emoji: '💄',
    tag: '',
    desc: 'Bolsa cosmetiquera con cierre de oro rosa, resistente y fácil de limpiar.'
  }
];

// Shopping Cart State
let cart = [];

document.addEventListener('DOMContentLoaded', () => {
  renderProducts('all');
  initCatalogTabs();
  initCartModal();
  initFaqAccordion();
  initNavigation();
});

/* -------------------------------------------------------------------------- */
/* Navigation & Mobile Menu                                                   */
/* -------------------------------------------------------------------------- */
function initNavigation() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
}

/* -------------------------------------------------------------------------- */
/* Render Catalog                                                             */
/* -------------------------------------------------------------------------- */
function renderProducts(filterCategory) {
  const productsContainer = document.getElementById('productsContainer');
  if (!productsContainer) return;

  const filtered = filterCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filterCategory);

  productsContainer.innerHTML = filtered.map(product => `
    <div class="product-card">
      ${product.tag ? `<span class="product-badge-tag ${product.tag === 'Bestseller' ? 'product-badge-best' : ''}">${product.tag}</span>` : ''}
      <div class="product-image-box">
        <span>${product.emoji}</span>
      </div>
      <div class="product-content">
        <span class="product-category">${getCategoryLabel(product.category)}</span>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.desc}</p>
        <div class="product-footer">
          <div class="product-price">
            S/ ${product.price.toFixed(2)}
            ${product.oldPrice ? `<small>S/ ${product.oldPrice.toFixed(2)}</small>` : ''}
          </div>
          <button class="btn-add-cart" onclick="addToCart('${product.id}')">
            <i class="fa-solid fa-cart-plus"></i> Agregar
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function getCategoryLabel(cat) {
  const labels = {
    joyeria: 'Joyería & Bisutería',
    bolsos: 'Bolsos & Carteras',
    cabello: 'Accesorios de Cabello',
    regalos: 'Sets de Regalo',
    cosmeticos: 'Cosmética & Viaje'
  };
  return labels[cat] || cat;
}

function initCatalogTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.getAttribute('data-cat');
      renderProducts(cat);
    });
  });
}

/* -------------------------------------------------------------------------- */
/* Shopping Cart Logic                                                        */
/* -------------------------------------------------------------------------- */
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`¡"${product.name}" agregado al carrito!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    updateCartUI();
  }
}

function updateCartUI() {
  const cartCountBadges = document.querySelectorAll('.cart-count-badge');
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  cartCountBadges.forEach(b => b.textContent = totalItems);

  const cartDrawerItems = document.getElementById('cartDrawerItems');
  const cartTotalAmount = document.getElementById('cartTotalAmount');
  const btnSendWhatsappCart = document.getElementById('btnSendWhatsappCart');

  if (cartDrawerItems) {
    if (cart.length === 0) {
      cartDrawerItems.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
          <i class="fa-solid fa-bag-shopping" style="font-size: 3rem; color: var(--rose-gold-light); margin-bottom: 1rem; display: block;"></i>
          <p>Tu carrito está vacío</p>
          <small>¡Explora nuestros accesorios y añade tus favoritos!</small>
        </div>
      `;
    } else {
      cartDrawerItems.innerHTML = cart.map(item => `
        <div class="cart-item-row">
          <div class="cart-item-emoji">${item.emoji}</div>
          <div class="cart-item-info">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">S/ ${item.price.toFixed(2)}</div>
          </div>
          <div class="cart-qty-ctrl">
            <button class="qty-btn" onclick="changeQty('${item.id}', -1)">-</button>
            <span style="font-weight:700; font-size:0.9rem;">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
          </div>
        </div>
      `).join('');
    }
  }

  const grandTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  if (cartTotalAmount) {
    cartTotalAmount.textContent = `S/ ${grandTotal.toFixed(2)}`;
  }

  // Update WhatsApp link with formatted order
  if (btnSendWhatsappCart) {
    if (cart.length === 0) {
      btnSendWhatsappCart.href = "https://wa.me/51916371985?text=Hola%20ACCESORIOS%20MI%20PAME,%20quisiera%20consultar%20sobre%20sus%20productos";
    } else {
      let orderText = `Hola ACCESORIOS MI PAME, deseo realizar el siguiente pedido:\n\n`;
      cart.forEach(item => {
        orderText += `• ${item.name} (x${item.qty}) - S/ ${(item.price * item.qty).toFixed(2)}\n`;
      });
      orderText += `\n💰 Total a pagar: S/ ${grandTotal.toFixed(2)}\n`;
      orderText += `📍 Entrega en Bagua Grande (Jr. Las Brisas N° 124 o a domicilio).\n`;
      orderText += `¿Me confirman la disponibilidad para la entrega? ¡Muchas gracias!`;

      btnSendWhatsappCart.href = `https://wa.me/51916371985?text=${encodeURIComponent(orderText)}`;
    }
  }
}

function initCartModal() {
  const cartTriggerBtn = document.getElementById('cartTriggerBtn');
  const cartModalOverlay = document.getElementById('cartModalOverlay');
  const cartCloseBtn = document.getElementById('cartCloseBtn');

  if (cartTriggerBtn && cartModalOverlay) {
    cartTriggerBtn.addEventListener('click', () => {
      cartModalOverlay.classList.add('open');
    });

    if (cartCloseBtn) {
      cartCloseBtn.addEventListener('click', () => {
        cartModalOverlay.classList.remove('open');
      });
    }

    cartModalOverlay.addEventListener('click', (e) => {
      if (e.target === cartModalOverlay) {
        cartModalOverlay.classList.remove('open');
      }
    });
  }
}

/* -------------------------------------------------------------------------- */
/* Toast Notification                                                         */
/* -------------------------------------------------------------------------- */
function showToast(message) {
  let toast = document.getElementById('toastNotification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotification';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--accent-green);"></i> <span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

/* -------------------------------------------------------------------------- */
/* FAQ Accordion                                                              */
/* -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(other => other.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });
}
