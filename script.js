/* =========================================
   HONOR Store — Interactive Storefront Logic
   Direct Telegram Order Flow -> @o_3311_P
   ========================================= */

const STORAGE_KEYS = {
  CART: "honor_store_cart_v1",
  WISHLIST: "honor_store_wishlist_v1",
  THEME: "honor_store_theme_v1",
  USER: "honor_store_user_v1",
  ORDERS: "honor_store_orders_v1"
};

// Telegram lichkaga yo'naltirish sozlamalari (@o_3311_P)
const TELEGRAM_CONFIG = {
  username: "o_3311_P",
  // Ixtiyoriy: agar bot orqali ham avtomatik yuborishni xohlasangiz token va chatId kiriting
  botToken: "",
  chatId: ""
};

const CATEGORIES = [
  "All",
  "Smartphones",
  "Foldables",
  "Laptops",
  "Tablets",
  "Wearables",
  "Audio",
  "Accessories"
];

const PRODUCTS = [
  {
    id: "honor-magic7-pro",
    name: "HONOR Magic7 Pro",
    category: "Smartphones",
    badge: "AI Flagship",
    tagline: "Snapdragon 8 Elite, 200MP Falcon kamera va 120Hz OLED displey.",
    price: 1099,
    oldPrice: 1199,
    rating: 4.9,
    reviews: 318,
    featuredRank: 1,
    artType: "phone",
    specs: {
      processor: "Snapdragon 8 Elite",
      display: "6.8\" LTPO OLED, 120Hz",
      camera: "200MP Telephoto + 50MP Main",
      battery: "5850 mAh · 100W Wired / 80W Wireless",
      memory: "16GB RAM / 512GB Storage"
    }
  },
  {
    id: "honor-magic-v3",
    name: "HONOR Magic V3",
    category: "Foldables",
    badge: "Ultra Slim Fold",
    tagline: "Dunyo darajasidagi eng yupqa buklanuvchi flagman smartfon.",
    price: 1699,
    oldPrice: 1899,
    rating: 4.9,
    reviews: 204,
    featuredRank: 2,
    artType: "foldable",
    specs: {
      processor: "Snapdragon 8 Gen 3",
      display: "7.92\" Inner + 6.43\" Cover OLED",
      camera: "50MP Falcon + 50MP Periscope",
      battery: "5150 mAh Silicon-Carbon · 66W",
      memory: "16GB RAM / 512GB Storage"
    }
  },
  {
    id: "honor-magicbook-pro-16",
    name: "HONOR MagicBook Pro 16",
    category: "Laptops",
    badge: "Creator Edition",
    tagline: "165Hz 3K displey, kuchli AI protsessor va yengil metall korpus.",
    price: 1349,
    oldPrice: 1499,
    rating: 4.8,
    reviews: 142,
    featuredRank: 3,
    artType: "laptop",
    specs: {
      processor: "Intel Core Ultra 7 / RTX GPU",
      display: "16\" 3072x1920 165Hz IPS",
      camera: "FHD Webcam + Spatial Audio",
      battery: "75Wh · 100W GaN Fast Charge",
      memory: "24GB LPDDR5X / 1TB NVMe SSD"
    }
  },
  {
    id: "honor-magicpad-2",
    name: "HONOR MagicPad 2",
    category: "Tablets",
    badge: "144Hz OLED",
    tagline: "IMAX Enhanced sertifikatli 12.3 dyuymli OLED planshet va 8 dinamik.",
    price: 649,
    oldPrice: 729,
    rating: 4.8,
    reviews: 119,
    featuredRank: 4,
    artType: "tablet",
    specs: {
      processor: "Snapdragon 8s Gen 3",
      display: "12.3\" OLED 3000x1920, 144Hz",
      camera: "13MP Rear + 9MP Front",
      battery: "10050 mAh · 66W SuperCharge",
      memory: "12GB RAM / 256GB Storage"
    }
  },
  {
    id: "honor-watch-4-pro",
    name: "HONOR Watch 4 Pro",
    category: "Wearables",
    badge: "14-Day Battery",
    tagline: "LTPO AMOLED ekran, eSIM qo‘llovi va 100+ mashq rejimi.",
    price: 229,
    oldPrice: 269,
    rating: 4.7,
    reviews: 186,
    featuredRank: 5,
    artType: "watch",
    specs: {
      processor: "Dual-Chip Architecture",
      display: "1.5\" LTPO AMOLED",
      camera: "Bluetooth Calling & GPS",
      battery: "14 kungacha avtonom ishlash",
      memory: "4GB Built-in Storage · 5ATM"
    }
  },
  {
    id: "honor-earbuds-pro-3",
    name: "HONOR Earbuds Pro 3",
    category: "Audio",
    badge: "49dB ANC",
    tagline: "Studiyaviy ikki drayverli ovoz va aqlli shovqinni bostirish.",
    price: 159,
    oldPrice: 189,
    rating: 4.7,
    reviews: 154,
    featuredRank: 6,
    artType: "audio",
    specs: {
      processor: "Adaptive ANC + Spatial Audio",
      display: "Hi-Res Wireless Audio",
      camera: "3-Mic Wind Noise Reduction",
      battery: "38 soatgacha (keys bilan)",
      memory: "IP54 Chang va sachrashdan himoya"
    }
  },
  {
    id: "honor-200-pro",
    name: "HONOR 200 Pro",
    category: "Smartphones",
    badge: "Studio Portrait",
    tagline: "Harcourt portret rejimi, 3840Hz PWM ko‘z himoyasi va 100W quvvatlash.",
    price: 749,
    oldPrice: 829,
    rating: 4.8,
    reviews: 265,
    featuredRank: 7,
    artType: "phone",
    specs: {
      processor: "Snapdragon 8s Gen 3",
      display: "6.78\" OLED 120Hz, 3840Hz PWM",
      camera: "50MP Portrait + 50MP Telephoto",
      battery: "5200 mAh · 100W Wired / 66W Wireless",
      memory: "12GB RAM / 512GB Storage"
    }
  },
  {
    id: "honor-magic-pen-3",
    name: "HONOR Magic-Pencil 3",
    category: "Accessories",
    badge: "4096 Levels",
    tagline: "Past kechikishli stilus — chizish, qayd yozish va taqdimotlar uchun.",
    price: 99,
    oldPrice: 119,
    rating: 4.6,
    reviews: 78,
    featuredRank: 8,
    artType: "accessory",
    specs: {
      processor: "Low-Latency Smart Tip",
      display: "4096 bosim darajasi",
      camera: "Magnetic Pairing & Charging",
      battery: "Tezkor magnit zaryadlash",
      memory: "MagicPad seriyasi bilan mos"
    }
  },
  {
    id: "honor-100w-gan-charger",
    name: "HONOR 100W SuperCharge GaN",
    category: "Accessories",
    badge: "GaN Fast",
    tagline: "Ixcham 100 vattli tarmoq adapteri — smartfon va noutbuklar uchun.",
    price: 59,
    oldPrice: 74,
    rating: 4.7,
    reviews: 132,
    featuredRank: 9,
    artType: "accessory",
    specs: {
      processor: "Smart Temp Control Chip",
      display: "USB-C PD / HONOR SuperCharge",
      camera: "10-Layer Safety Protection",
      battery: "100W Max Output",
      memory: "Yengil va ixcham korpus"
    }
  },
  {
    id: "honor-magicbook-x16",
    name: "HONOR MagicBook X 16",
    category: "Laptops",
    badge: "Everyday Pro",
    tagline: "Ofis, o‘qish va kundalik vazifalar uchun yengil hamda bardoshli noutbuk.",
    price: 799,
    oldPrice: 899,
    rating: 4.6,
    reviews: 95,
    featuredRank: 10,
    artType: "laptop",
    specs: {
      processor: "Intel Core i5-13420H",
      display: "16\" FHD+ Anti-Glare IPS",
      camera: "HD Camera + Fingerprint Power",
      battery: "60Wh · 65W Fast Charge",
      memory: "16GB RAM / 512GB SSD"
    }
  },
  {
    id: "honor-pad-x9",
    name: "HONOR Pad X9",
    category: "Tablets",
    badge: "Family & Media",
    tagline: "11.5 dyuymli 120Hz ekran va 6 karnayli atrof-muhit ovozi.",
    price: 239,
    oldPrice: 279,
    rating: 4.5,
    reviews: 164,
    featuredRank: 11,
    artType: "tablet",
    specs: {
      processor: "Snapdragon 685",
      display: "11.5\" TFT LCD, 120Hz",
      camera: "5MP Rear + 5MP Front",
      battery: "7250 mAh · All-Day Use",
      memory: "4GB / 6GB RAM · 128GB Storage"
    }
  },
  {
    id: "honor-choice-earbuds-x5",
    name: "HONOR CHOICE Earbuds X5",
    category: "Audio",
    badge: "36h Battery",
    tagline: "Qulay dizayn, tiniq qo‘ng‘iroqlar va uzoq avtonom ishlash vaqti.",
    price: 49,
    oldPrice: 65,
    rating: 4.5,
    reviews: 211,
    featuredRank: 12,
    artType: "audio",
    specs: {
      processor: "Bluetooth 5.3 Low Latency",
      display: "Touch Control Gesture",
      camera: "AI Call Noise Cancellation",
      battery: "36 soat umumiy ish vaqti",
      memory: "IP54 Himoya darajasi"
    }
  }
];

const HERO_SLIDES = [
  {
    productId: "honor-magic7-pro",
    tag: "Yangi Flagman · AI Ecosystem",
    title: "HONOR Magic7 Pro",
    subtitle: "Snapdragon 8 Elite quvvati, 200MP Falcon kamera va ko‘zni asrovchi OLED ekran bilan yangi darajadagi tezlik.",
    price: 1099,
    oldPrice: 1199
  },
  {
    productId: "honor-magic-v3",
    tag: "Buklanuvchi Inqilob",
    title: "HONOR Magic V3",
    subtitle: "Buklangan holda ham klassik smartfondek yupqa, ochilganda esa keng planshetdek qulay buklanuvchi flagman.",
    price: 1699,
    oldPrice: 1899
  },
  {
    productId: "honor-magicbook-pro-16",
    tag: "AI Noutbuk · 165Hz",
    title: "HONOR MagicBook Pro 16",
    subtitle: "Ijodkorlar va dasturchilar uchun yuqori aniqlikdagi 3K ekran, tezkor xotira va uzoq avtonomlik.",
    price: 1349,
    oldPrice: 1499
  }
];

// Application State
const state = {
  category: "All",
  search: "",
  sort: "featured",
  viewMode: "grid",
  heroIndex: 0,
  heroAutoplay: true,
  cart: loadStorage(STORAGE_KEYS.CART, []),
  wishlist: loadStorage(STORAGE_KEYS.WISHLIST, []),
  theme: loadStorage(STORAGE_KEYS.THEME, "dark"),
  user: loadStorage(STORAGE_KEYS.USER, null),
  orders: loadStorage(STORAGE_KEYS.ORDERS, [])
};

let heroTimerId = null;

// DOM References
const dom = {
  html: document.documentElement,
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  mainNav: document.getElementById("mainNav"),
  headerSearchInput: document.getElementById("headerSearchInput"),
  headerSearchClear: document.getElementById("headerSearchClear"),
  catalogSearchInput: document.getElementById("catalogSearchInput"),
  sortSelect: document.getElementById("sortSelect"),
  gridViewBtn: document.getElementById("gridViewBtn"),
  carouselViewBtn: document.getElementById("carouselViewBtn"),
  categoryChips: document.getElementById("categoryChips"),
  catalogHeading: document.getElementById("catalogHeading"),
  resultsCountText: document.getElementById("resultsCountText"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  productsGrid: document.getElementById("productsGrid"),
  productsCarouselWrap: document.getElementById("productsCarouselWrap"),
  productsCarouselTrack: document.getElementById("productsCarouselTrack"),
  catalogPrevBtn: document.getElementById("catalogPrevBtn"),
  catalogNextBtn: document.getElementById("catalogNextBtn"),
  heroTrack: document.getElementById("heroTrack"),
  heroDots: document.getElementById("heroDots"),
  heroPrevBtn: document.getElementById("heroPrevBtn"),
  heroNextBtn: document.getElementById("heroNextBtn"),
  heroAutoplayBtn: document.getElementById("heroAutoplayBtn"),
  autoplayIcon: document.getElementById("autoplayIcon"),
  autoplayLabel: document.getElementById("autoplayLabel"),
  wishlistBtn: document.getElementById("wishlistBtn"),
  wishlistCount: document.getElementById("wishlistCount"),
  cartBtn: document.getElementById("cartBtn"),
  cartCount: document.getElementById("cartCount"),
  accountBtn: document.getElementById("accountBtn"),
  accountBtnLabel: document.getElementById("accountBtnLabel"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  themeIcon: document.getElementById("themeIcon"),
  backdrop: document.getElementById("backdrop"),
  quickViewModal: document.getElementById("quickViewModal"),
  qvCategory: document.getElementById("qvCategory"),
  qvTitle: document.getElementById("qvTitle"),
  qvBody: document.getElementById("qvBody"),
  cartDrawer: document.getElementById("cartDrawer"),
  drawerCartCount: document.getElementById("drawerCartCount"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  clearCartBtn: document.getElementById("clearCartBtn"),
  openCheckoutBtn: document.getElementById("openCheckoutBtn"),
  wishlistDrawer: document.getElementById("wishlistDrawer"),
  drawerWishlistCount: document.getElementById("drawerWishlistCount"),
  wishlistItemsContainer: document.getElementById("wishlistItemsContainer"),
  checkoutModal: document.getElementById("checkoutModal"),
  checkoutForm: document.getElementById("checkoutForm"),
  checkoutItemsPreview: document.getElementById("checkoutItemsPreview"),
  checkoutTotalAmount: document.getElementById("checkoutTotalAmount"),
  checkoutName: document.getElementById("checkoutName"),
  checkoutPhone: document.getElementById("checkoutPhone"),
  checkoutAddress: document.getElementById("checkoutAddress"),
  checkoutPayment: document.getElementById("checkoutPayment"),
  accountModal: document.getElementById("accountModal"),
  accountModalBody: document.getElementById("accountModalBody"),
  toastContainer: document.getElementById("toastContainer"),
  currentYear: document.getElementById("currentYear"),
  footerOpenCart: document.getElementById("footerOpenCart"),
  footerOpenWishlist: document.getElementById("footerOpenWishlist"),
  footerOpenAccount: document.getElementById("footerOpenAccount")
};

// Storage Helpers
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function formatPrice(amount) {
  return `$${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  dom.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 0.22s ease";
    setTimeout(() => toast.remove(), 240);
  }, 2600);
}

// Telegram @o_3311_P Helpers
function buildTelegramDmUrl(messageText) {
  const cleanUsername = TELEGRAM_CONFIG.username.replace(/^@/, "");
  return `https://t.me/${encodeURIComponent(cleanUsername)}?text=${encodeURIComponent(messageText)}`;
}

function formatQuickBuyMessage(product, qty = 1) {
  const lineTotal = product.price * qty;
  const buyerLine = state.user?.name
    ? `👤 Mijoz: ${state.user.name}${state.user.phone ? ` (${state.user.phone})` : ""}`
    : "👤 Mijoz: Mehmon";

  return [
    "🛒 *YANGI SOTIB OLISH SO'ROVI (HONOR STORE)*",
    `📱 Qurilma: *${product.name}* (${product.category})`,
    `🔢 Miqdor: ${qty} dona`,
    `💵 Narxi: ${formatPrice(product.price)} (Jami: *${formatPrice(lineTotal)}*)`,
    buyerLine,
    `📍 Manzil: ${state.user?.address || "Aniqlanadi"}`
  ].join("\n");
}

function formatCheckoutMessage(order) {
  const itemsLines = order.items
    .map((item, idx) => `${idx + 1}. ${item.name} × ${item.qty} = ${formatPrice(item.lineTotal)}`)
    .join("\n");

  return [
    `📦 *YANGI BUYURTMA #${order.id} (HONOR STORE)*`,
    `📅 Sana: ${order.date}`,
    `👤 Mijoz: ${order.customer}`,
    `📞 Telefon: ${order.phone}`,
    `📍 Manzil: ${order.address}`,
    `💳 To'lov usuli: ${order.payment}`,
    "",
    "🛍 *Mahsulotlar:*",
    itemsLines,
    "",
    `💰 *Jami summa: ${formatPrice(order.total)}*`
  ].join("\n");
}

async function sendBotNotificationIfConfigured(messageText) {
  if (!TELEGRAM_CONFIG.botToken || !TELEGRAM_CONFIG.chatId) return;
  try {
    await fetch(`https://api.telegram.org/bot${TELEGRAM_CONFIG.botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CONFIG.chatId,
        text: messageText,
        parse_mode: "Markdown"
      })
    });
  } catch {
    // Fallback to t.me link already handled
  }
}

function openTelegramLichka(messageText) {
  sendBotNotificationIfConfigured(messageText);
  const url = buildTelegramDmUrl(messageText);
  window.open(url, "_blank", "noopener,noreferrer");
  showToast(`@${TELEGRAM_CONFIG.username} lichkasiga yo‘naltirilmoqda...`);
}

function buyNowToTelegram(productId, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  // Savatga ham qo'shib qo'yamiz
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }
  saveStorage(STORAGE_KEYS.CART, state.cart);
  updateBadgesAndDrawers();

  const message = formatQuickBuyMessage(product, qty);
  openTelegramLichka(message);
}

// Device SVG Artwork Generator
function renderDeviceArt(artType, labelText = "HONOR") {
  const icons = {
    phone: `<rect x="78" y="24" width="84" height="152" rx="16" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="120" cy="36" r="3" fill="var(--accent)"/><rect x="88" y="46" width="64" height="106" rx="6" fill="rgba(0,184,255,0.14)"/>`,
    foldable: `<rect x="46" y="34" width="66" height="132" rx="12" fill="rgba(0,184,255,0.14)" stroke="currentColor" stroke-width="3.5"/><rect x="116" y="34" width="66" height="132" rx="12" fill="rgba(0,184,255,0.08)" stroke="var(--accent)" stroke-width="3.5"/><line x1="114" y1="38" x2="114" y2="162" stroke="var(--accent)" stroke-dasharray="4 4"/>`,
    laptop: `<rect x="42" y="38" width="156" height="98" rx="10" fill="rgba(0,184,255,0.12)" stroke="currentColor" stroke-width="3.5"/><path d="M24 142H216L204 158H36L24 142Z" fill="currentColor" opacity="0.85"/>`,
    tablet: `<rect x="52" y="28" width="136" height="144" rx="14" fill="rgba(0,184,255,0.12)" stroke="currentColor" stroke-width="3.5"/><circle cx="120" cy="160" r="3.5" fill="var(--accent)"/>`,
    watch: `<rect x="82" y="54" width="76" height="92" rx="22" fill="rgba(0,184,255,0.14)" stroke="var(--accent)" stroke-width="4"/><path d="M98 54V32H142V54M98 146V168H142V146" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>`,
    audio: `<rect x="66" y="42" width="108" height="116" rx="34" fill="rgba(0,184,255,0.14)" stroke="currentColor" stroke-width="3.5"/><circle cx="120" cy="96" r="22" stroke="var(--accent)" stroke-width="3.5" fill="none"/>`,
    accessory: `<rect x="58" y="52" width="124" height="96" rx="16" fill="rgba(0,184,255,0.12)" stroke="var(--accent)" stroke-width="3.5"/><path d="M124 74L104 102H122L116 126L136 98H118L124 74Z" fill="var(--accent)"/>`
  };

  const body = icons[artType] || icons.phone;
  return `
    <svg viewBox="0 0 240 196" width="100%" height="100%" aria-label="${labelText}">
      ${body}
      <text x="120" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" opacity="0.7" letter-spacing="1.5">${labelText.toUpperCase()}</text>
    </svg>
  `;
}

// Theme Management
function applyTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  dom.html.setAttribute("data-theme", state.theme);
  dom.themeIcon.textContent = state.theme === "dark" ? "☀️" : "🌙";
  saveStorage(STORAGE_KEYS.THEME, state.theme);
}

// Hero Slider
function renderHero() {
  dom.heroTrack.innerHTML = HERO_SLIDES.map((slide) => `
    <article class="hero-slide">
      <div class="hero-content">
        <span class="hero-tag">${slide.tag}</span>
        <h1 class="hero-title">${slide.title}</h1>
        <p class="hero-subtitle">${slide.subtitle}</p>
        <div class="hero-price-line">
          <span class="hero-price">${formatPrice(slide.price)}</span>
          ${slide.oldPrice ? `<span class="hero-old-price">${formatPrice(slide.oldPrice)}</span>` : ""}
        </div>
        <div class="hero-cta-row">
          <button type="button" class="btn btn-primary" data-hero-buy="${slide.productId}">Sotib olish (@o_3311_P)</button>
          <button type="button" class="btn btn-secondary" data-hero-qv="${slide.productId}">Batafsil ma’lumot</button>
        </div>
      </div>
      <div class="hero-visual">
        <div class="device-artwork" style="color: var(--text-primary);">
          ${renderDeviceArt(
            (PRODUCTS.find((p) => p.id === slide.productId) || {}).artType || "phone",
            slide.title
          )}
        </div>
      </div>
    </article>
  `).join("");

  dom.heroDots.innerHTML = HERO_SLIDES.map((_, idx) => `
    <button
      type="button"
      class="hero-dot ${idx === state.heroIndex ? "active" : ""}"
      data-hero-dot="${idx}"
      aria-label="${idx + 1}-banner"
      aria-selected="${idx === state.heroIndex}"
    ></button>
  `).join("");

  updateHeroSlidePosition();
  syncAutoplayButton();
}

function updateHeroSlidePosition() {
  dom.heroTrack.style.transform = `translateX(-${state.heroIndex * 100}%)`;
  const dots = dom.heroDots.querySelectorAll(".hero-dot");
  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === state.heroIndex);
    dot.setAttribute("aria-selected", String(idx === state.heroIndex));
  });
}

function goToHeroSlide(index) {
  const total = HERO_SLIDES.length;
  state.heroIndex = ((index % total) + total) % total;
  updateHeroSlidePosition();
}

function syncAutoplayButton() {
  dom.heroAutoplayBtn.setAttribute("aria-pressed", String(state.heroAutoplay));
  dom.autoplayIcon.textContent = state.heroAutoplay ? "❚❚" : "▶";
  dom.autoplayLabel.textContent = state.heroAutoplay ? "Avto: Yoqilgan" : "Avto: To‘xtatilgan";
}

function startHeroAutoplay() {
  stopHeroAutoplay();
  if (!state.heroAutoplay) return;
  heroTimerId = setInterval(() => {
    goToHeroSlide(state.heroIndex + 1);
  }, 4800);
}

function stopHeroAutoplay() {
  if (heroTimerId) {
    clearInterval(heroTimerId);
    heroTimerId = null;
  }
}

// Category Chips & Nav Sync
function renderCategoryChips() {
  dom.categoryChips.innerHTML = CATEGORIES.map((cat) => {
    const label = cat === "All" ? "Barchasi" : cat;
    const isActive = state.category === cat;
    return `
      <button
        type="button"
        class="chip-btn ${isActive ? "active" : ""}"
        data-category="${cat}"
        role="tab"
        aria-selected="${isActive}"
      >${label}</button>
    `;
  }).join("");
}

function setCategory(category) {
  state.category = CATEGORIES.includes(category) ? category : "All";
  dom.catalogHeading.textContent =
    state.category === "All" ? "Barcha mahsulotlar" : `HONOR · ${state.category}`;

  document.querySelectorAll(".main-nav .nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.category === state.category);
  });

  renderCategoryChips();
  renderCatalog();
}

function setSearchQuery(query) {
  state.search = query.trim();
  if (dom.headerSearchInput.value !== state.search) {
    dom.headerSearchInput.value = state.search;
  }
  if (dom.catalogSearchInput.value !== state.search) {
    dom.catalogSearchInput.value = state.search;
  }
  dom.headerSearchClear.hidden = state.search.length === 0;
  renderCatalog();
}

// Filtering & Sorting
function getFilteredProducts() {
  const q = state.search.toLowerCase();

  let list = PRODUCTS.filter((product) => {
    const matchesCategory = state.category === "All" || product.category === state.category;
    if (!matchesCategory) return false;

    if (!q) return true;
    const specValues = Object.values(product.specs || {}).join(" ").toLowerCase();
    return (
      product.name.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.tagline.toLowerCase().includes(q) ||
      specValues.includes(q)
    );
  });

  switch (state.sort) {
    case "price-asc":
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      list = [...list].sort((a, b) => b.rating - a.rating);
      break;
    case "name-asc":
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      list = [...list].sort((a, b) => a.featuredRank - b.featuredRank);
      break;
  }

  return list;
}

function renderProductCard(product) {
  const isWished = state.wishlist.includes(product.id);
  const specEntries = Object.values(product.specs || {}).slice(0, 2);

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div>
        <div class="product-card-top">
          <span class="product-badge">${product.badge}</span>
          <button
            type="button"
            class="wishlist-toggle-btn ${isWished ? "active" : ""}"
            data-wishlist-id="${product.id}"
            aria-label="${isWished ? "Saralanganlardan olib tashlash" : "Saralanganlarga qo‘shish"}"
            title="${isWished ? "Saralanganlarda" : "Saralanganlarga qo‘shish"}"
          >${isWished ? "♥" : "♡"}</button>
        </div>

        <div class="product-art-box" data-qv-id="${product.id}" style="color: var(--text-primary); margin-top: 12px;">
          ${renderDeviceArt(product.artType, product.name)}
        </div>

        <div style="margin-top: 12px;">
          <span class="product-category-label">${product.category}</span>
          <h3 class="product-title" data-qv-id="${product.id}">${product.name}</h3>
          <p class="product-tagline">${product.tagline}</p>
          <div class="product-specs-mini">
            ${specEntries.map((spec) => `<span class="spec-pill">${spec}</span>`).join("")}
          </div>
        </div>
      </div>

      <div>
        <div class="product-rating-row" style="margin-bottom: 8px;">
          <span class="rating-stars">★ ${product.rating.toFixed(1)}</span>
          <span>${product.reviews} sharh</span>
        </div>

        <div class="product-price-row">
          <span class="product-price">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="product-old-price">${formatPrice(product.oldPrice)}</span>` : ""}
        </div>

        <div class="product-actions">
          <button type="button" class="btn btn-primary" data-buy-now="${product.id}">Sotib olish</button>
          <button type="button" class="btn btn-secondary" data-qv-id="${product.id}" aria-label="Texnik xususiyatlar">Spec</button>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog() {
  const filtered = getFilteredProducts();
  const hasActiveFilters = state.category !== "All" || state.search.length > 0 || state.sort !== "featured";
  dom.resetFiltersBtn.hidden = !hasActiveFilters;

  if (filtered.length === 0) {
    dom.resultsCountText.textContent = "0 ta mahsulot topildi";
    const emptyMarkup = `
      <div class="empty-state">
        <h3>Mos mahsulot topilmadi</h3>
        <p>Qidiruv so‘zini o‘zgartirib ko‘ring yoki boshqa kategoriyani tanlang.</p>
        <button type="button" class="btn btn-primary" id="emptyResetBtn">Barcha mahsulotlarni ko‘rsatish</button>
      </div>
    `;
    dom.productsGrid.innerHTML = emptyMarkup;
    dom.productsCarouselTrack.innerHTML = "";
    const emptyResetBtn = document.getElementById("emptyResetBtn");
    if (emptyResetBtn) {
      emptyResetBtn.addEventListener("click", resetAllFilters);
    }
    return;
  }

  dom.resultsCountText.textContent = `${filtered.length} ta mahsulot ko‘rsatilmoqda`;

  if (state.viewMode === "carousel") {
    dom.productsGrid.hidden = true;
    dom.productsCarouselWrap.hidden = false;
    dom.productsCarouselTrack.innerHTML = filtered.map(renderProductCard).join("");
  } else {
    dom.productsGrid.hidden = false;
    dom.productsCarouselWrap.hidden = true;
    dom.productsGrid.innerHTML = filtered.map(renderProductCard).join("");
  }
}

function resetAllFilters() {
  state.sort = "featured";
  dom.sortSelect.value = "featured";
  setSearchQuery("");
  setCategory("All");
}

function setViewMode(mode) {
  state.viewMode = mode === "carousel" ? "carousel" : "grid";
  dom.gridViewBtn.classList.toggle("active", state.viewMode === "grid");
  dom.carouselViewBtn.classList.toggle("active", state.viewMode === "carousel");
  renderCatalog();
}

// Cart Logic
function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }

  saveStorage(STORAGE_KEYS.CART, state.cart);
  updateBadgesAndDrawers();
  showToast(`"${product.name}" savatga qo‘shildi`);
}

function updateCartQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }

  saveStorage(STORAGE_KEYS.CART, state.cart);
  updateBadgesAndDrawers();
}

function clearCart() {
  state.cart = [];
  saveStorage(STORAGE_KEYS.CART, state.cart);
  updateBadgesAndDrawers();
  showToast("Savat tozalandi");
}

function getCartDetailedItems() {
  return state.cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return null;
      return { ...product, qty: entry.qty, lineTotal: product.price * entry.qty };
    })
    .filter(Boolean);
}

// Wishlist Logic
function toggleWishlist(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`"${product.name}" saralanganlardan olib tashlandi`);
  } else {
    state.wishlist.push(productId);
    showToast(`"${product.name}" saralanganlarga qo‘shildi`);
  }

  saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
  updateBadgesAndDrawers();
  renderCatalog();
}

// Render Drawers & Badges
function updateBadgesAndDrawers() {
  const totalCartItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const cartItems = getCartDetailedItems();
  const subtotal = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);

  dom.cartCount.textContent = String(totalCartItems);
  dom.drawerCartCount.textContent = String(totalCartItems);
  dom.cartSubtotal.textContent = formatPrice(subtotal);
  dom.openCheckoutBtn.disabled = cartItems.length === 0;

  if (cartItems.length === 0) {
    dom.cartItemsContainer.innerHTML = `
      <div class="empty-state">
        <h3>Savatingiz bo‘sh</h3>
        <p>Katalogdan yoqtirgan HONOR qurilmangizni tanlang.</p>
      </div>
    `;
  } else {
    dom.cartItemsContainer.innerHTML = cartItems.map((item) => `
      <div class="drawer-item-card">
        <div class="drawer-item-art" style="color: var(--text-primary);">
          ${renderDeviceArt(item.artType, item.name)}
        </div>
        <div>
          <div class="drawer-item-title">${item.name}</div>
          <div class="drawer-item-price">${formatPrice(item.price)}</div>
          <div class="qty-stepper">
            <button type="button" class="qty-btn" data-cart-dec="${item.id}" aria-label="Kamaytirish">−</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-cart-inc="${item.id}" aria-label="Ko‘paytirish">+</button>
          </div>
        </div>
        <div style="text-align: right;">
          <strong style="font-size: 0.88rem;">${formatPrice(item.lineTotal)}</strong>
        </div>
      </div>
    `).join("");
  }

  // Wishlist Drawer
  dom.wishlistCount.textContent = String(state.wishlist.length);
  dom.drawerWishlistCount.textContent = String(state.wishlist.length);

  const wishedProducts = state.wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  if (wishedProducts.length === 0) {
    dom.wishlistItemsContainer.innerHTML = `
      <div class="empty-state">
        <h3>Saralanganlar ro‘yxati bo‘sh</h3>
        <p>Mahsulot kartasidagi ♡ tugmasi orqali qurilmalarni saqlang.</p>
      </div>
    `;
  } else {
    dom.wishlistItemsContainer.innerHTML = wishedProducts.map((item) => `
      <div class="drawer-item-card">
        <div class="drawer-item-art" style="color: var(--text-primary);">
          ${renderDeviceArt(item.artType, item.name)}
        </div>
        <div>
          <div class="drawer-item-title">${item.name}</div>
          <div class="drawer-item-price">${formatPrice(item.price)}</div>
          <div style="display: flex; gap: 6px; margin-top: 8px;">
            <button type="button" class="btn btn-primary" style="height: 30px; padding: 0 10px; font-size: 0.76rem;" data-buy-now="${item.id}">Sotib olish</button>
            <button type="button" class="btn btn-ghost" style="height: 30px; padding: 0 10px; font-size: 0.76rem;" data-wishlist-id="${item.id}">O‘chirish</button>
          </div>
        </div>
      </div>
    `).join("");
  }

  // Account Button Label
  dom.accountBtnLabel.textContent = state.user ? state.user.name.split(" ")[0] : "Kirish";
}

// Overlay / Modal / Drawer Controls
function closeAllOverlays() {
  dom.backdrop.hidden = true;
  [dom.cartDrawer, dom.wishlistDrawer, dom.quickViewModal, dom.checkoutModal, dom.accountModal].forEach((el) => {
    el.hidden = true;
  });
}

function openOverlay(element) {
  closeAllOverlays();
  dom.backdrop.hidden = false;
  element.hidden = false;
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  dom.qvCategory.textContent = `${product.category} · ${product.badge}`;
  dom.qvTitle.textContent = product.name;

  const specRows = Object.entries(product.specs || {})
    .map(([key, val]) => `<tr><td>${key.toUpperCase()}</td><td>${val}</td></tr>`)
    .join("");

  dom.qvBody.innerHTML = `
    <div class="quickview-grid">
      <div class="quickview-art" style="color: var(--text-primary);">
        ${renderDeviceArt(product.artType, product.name)}
      </div>
      <div>
        <p style="color: var(--text-secondary); font-size: 0.9rem;">${product.tagline}</p>
        <div class="product-price-row" style="margin-top: 12px;">
          <span class="hero-price">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="hero-old-price">${formatPrice(product.oldPrice)}</span>` : ""}
        </div>
        <table class="specs-table">
          <tbody>${specRows}</tbody>
        </table>
        <div style="display: flex; gap: 10px;">
          <button type="button" class="btn btn-primary" data-buy-now="${product.id}">Sotib olish (@o_3311_P)</button>
          <button type="button" class="btn btn-secondary" data-wishlist-id="${product.id}">
            ${state.wishlist.includes(product.id) ? "♥ Saralanganlarda" : "♡ Saralangan"}
          </button>
        </div>
      </div>
    </div>
  `;

  openOverlay(dom.quickViewModal);
}

function openCheckout() {
  const items = getCartDetailedItems();
  if (items.length === 0) {
    showToast("Savat bo‘sh");
    return;
  }

  const total = items.reduce((sum, i) => sum + i.lineTotal, 0);
  dom.checkoutItemsPreview.innerHTML = items.map((item) => `
    <div class="checkout-preview-row">
      <span>${item.name} × ${item.qty}</span>
      <strong>${formatPrice(item.lineTotal)}</strong>
    </div>
  `).join("");

  dom.checkoutTotalAmount.textContent = formatPrice(total);

  if (state.user) {
    dom.checkoutName.value = state.user.name || "";
    dom.checkoutPhone.value = state.user.phone || "";
    dom.checkoutAddress.value = state.user.address || "";
  }

  openOverlay(dom.checkoutModal);
}

function renderAccountModal() {
  if (!state.user) {
    dom.accountModalBody.innerHTML = `
      <div class="account-card">
        <h4>Tezkor Demo Kirish</h4>
        <p style="font-size: 0.84rem; color: var(--text-secondary); margin-top: 4px;">
          Profil ma’lumotlaringiz va buyurtmalar tarixi brauzer xotirasida saqlanadi.
        </p>
      </div>
      <form id="demoLoginForm">
        <div class="form-group">
          <label for="accName">Ism va familiya *</label>
          <input type="text" id="accName" required placeholder="Jasurbek Tursunov" />
        </div>
        <div class="form-group">
          <label for="accEmail">Elektron pochta *</label>
          <input type="email" id="accEmail" required placeholder="jasur@honor-demo.uz" />
        </div>
        <div class="form-group">
          <label for="accPhone">Telefon</label>
          <input type="tel" id="accPhone" placeholder="+998 90 123 45 67" />
        </div>
        <div class="modal-footer-actions">
          <button type="submit" class="btn btn-primary">Akkauntga kirish</button>
        </div>
      </form>
    `;

    const form = document.getElementById("demoLoginForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      state.user = {
        name: document.getElementById("accName").value.trim(),
        email: document.getElementById("accEmail").value.trim(),
        phone: document.getElementById("accPhone").value.trim(),
        address: state.user?.address || ""
      };
      saveStorage(STORAGE_KEYS.USER, state.user);
      updateBadgesAndDrawers();
      renderAccountModal();
      showToast(`Xush kelibsiz, ${state.user.name}!`);
    });
    return;
  }

  const ordersHtml = state.orders.length === 0
    ? `<p style="font-size: 0.84rem; color: var(--text-muted);">Hozircha buyurtmalar yo‘q.</p>`
    : state.orders.map((order) => `
      <div class="order-history-item">
        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
          <strong>#${order.id}</strong>
          <span style="color: var(--success); font-weight: 700;">${formatPrice(order.total)}</span>
        </div>
        <div style="color: var(--text-secondary);">${order.date} · ${order.payment}</div>
      </div>
    `).join("");

  dom.accountModalBody.innerHTML = `
    <div class="account-card">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px;">
        <div>
          <h4>${state.user.name}</h4>
          <p style="font-size: 0.84rem; color: var(--text-secondary);">${state.user.email}</p>
        </div>
        <button type="button" class="btn btn-ghost" id="logoutDemoBtn">Chiqish</button>
      </div>
    </div>
    <h4 style="margin-bottom: 10px; font-size: 0.92rem;">Buyurtmalar tarixi (${state.orders.length})</h4>
    <div>${ordersHtml}</div>
  `;

  document.getElementById("logoutDemoBtn").addEventListener("click", () => {
    state.user = null;
    saveStorage(STORAGE_KEYS.USER, null);
    updateBadgesAndDrawers();
    renderAccountModal();
    showToast("Akkauntdan chiqildi");
  });
}

// Event Listeners Setup
function bindEvents() {
  // Mobile menu
  dom.mobileMenuBtn.addEventListener("click", () => {
    const isOpen = dom.mainNav.classList.toggle("open");
    dom.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Delegated click events
  document.addEventListener("click", (e) => {
    const catTarget = e.target.closest("[data-category]");
    if (catTarget && (catTarget.classList.contains("nav-link") || catTarget.classList.contains("chip-btn") || catTarget.closest(".site-footer"))) {
      setCategory(catTarget.dataset.category);
      dom.mainNav.classList.remove("open");
      dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
    }

    const qvTarget = e.target.closest("[data-qv-id]");
    if (qvTarget) {
      openQuickView(qvTarget.dataset.qvId);
      return;
    }

    const buyNowTarget = e.target.closest("[data-buy-now]");
    if (buyNowTarget) {
      buyNowToTelegram(buyNowTarget.dataset.buyNow, 1);
      return;
    }

    const addCartTarget = e.target.closest("[data-add-cart]");
    if (addCartTarget) {
      addToCart(addCartTarget.dataset.addCart, 1);
      return;
    }

    const wishTarget = e.target.closest("[data-wishlist-id]");
    if (wishTarget) {
      toggleWishlist(wishTarget.dataset.wishlistId);
      if (!dom.quickViewModal.hidden) {
        const currentId = wishTarget.dataset.wishlistId;
        openQuickView(currentId);
      }
      return;
    }

    const decTarget = e.target.closest("[data-cart-dec]");
    if (decTarget) {
      updateCartQty(decTarget.dataset.cartDec, -1);
      return;
    }

    const incTarget = e.target.closest("[data-cart-inc]");
    if (incTarget) {
      updateCartQty(incTarget.dataset.cartInc, 1);
      return;
    }

    const heroBuyTarget = e.target.closest("[data-hero-buy]");
    if (heroBuyTarget) {
      buyNowToTelegram(heroBuyTarget.dataset.heroBuy, 1);
      return;
    }

    const heroQvTarget = e.target.closest("[data-hero-qv]");
    if (heroQvTarget) {
      openQuickView(heroQvTarget.dataset.heroQv);
      return;
    }

    const heroDotTarget = e.target.closest("[data-hero-dot]");
    if (heroDotTarget) {
      goToHeroSlide(Number(heroDotTarget.dataset.heroDot));
      startHeroAutoplay();
      return;
    }

    const closeTarget = e.target.closest("[data-close-modal]");
    if (closeTarget) {
      closeAllOverlays();
    }
  });

  // Search inputs
  dom.headerSearchInput.addEventListener("input", (e) => setSearchQuery(e.target.value));
  dom.catalogSearchInput.addEventListener("input", (e) => setSearchQuery(e.target.value));
  dom.headerSearchClear.addEventListener("click", () => setSearchQuery(""));

  // Sort & View mode
  dom.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  dom.gridViewBtn.addEventListener("click", () => setViewMode("grid"));
  dom.carouselViewBtn.addEventListener("click", () => setViewMode("carousel"));
  dom.resetFiltersBtn.addEventListener("click", resetAllFilters);

  // Catalog carousel scroll
  dom.catalogPrevBtn.addEventListener("click", () => {
    dom.productsCarouselTrack.scrollBy({ left: -320, behavior: "smooth" });
  });
  dom.catalogNextBtn.addEventListener("click", () => {
    dom.productsCarouselTrack.scrollBy({ left: 320, behavior: "smooth" });
  });

  // Hero slider controls
  dom.heroPrevBtn.addEventListener("click", () => {
    goToHeroSlide(state.heroIndex - 1);
    startHeroAutoplay();
  });
  dom.heroNextBtn.addEventListener("click", () => {
    goToHeroSlide(state.heroIndex + 1);
    startHeroAutoplay();
  });
  dom.heroAutoplayBtn.addEventListener("click", () => {
    state.heroAutoplay = !state.heroAutoplay;
    syncAutoplayButton();
    startHeroAutoplay();
  });

  // Theme toggle
  dom.themeToggleBtn.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  // Drawers & Modals
  dom.cartBtn.addEventListener("click", () => openOverlay(dom.cartDrawer));
  dom.wishlistBtn.addEventListener("click", () => openOverlay(dom.wishlistDrawer));
  dom.accountBtn.addEventListener("click", () => {
    renderAccountModal();
    openOverlay(dom.accountModal);
  });

  dom.footerOpenCart.addEventListener("click", () => openOverlay(dom.cartDrawer));
  dom.footerOpenWishlist.addEventListener("click", () => openOverlay(dom.wishlistDrawer));
  dom.footerOpenAccount.addEventListener("click", () => {
    renderAccountModal();
    openOverlay(dom.accountModal);
  });

  dom.backdrop.addEventListener("click", closeAllOverlays);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllOverlays();
  });

  dom.clearCartBtn.addEventListener("click", clearCart);
  dom.openCheckoutBtn.addEventListener("click", openCheckout);

  // Checkout submit -> @o_3311_P lichkasiga yuborish
  dom.checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const items = getCartDetailedItems();
    if (items.length === 0) return;

    const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const newOrder = {
      id: `HN-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString("uz-UZ"),
      customer: dom.checkoutName.value.trim(),
      phone: dom.checkoutPhone.value.trim(),
      address: dom.checkoutAddress.value.trim(),
      payment: dom.checkoutPayment.value,
      total,
      items
    };

    state.orders.unshift(newOrder);
    saveStorage(STORAGE_KEYS.ORDERS, state.orders);

    if (state.user) {
      state.user.phone = newOrder.phone;
      state.user.address = newOrder.address;
      saveStorage(STORAGE_KEYS.USER, state.user);
    }

    state.cart = [];
    saveStorage(STORAGE_KEYS.CART, state.cart);

    updateBadgesAndDrawers();
    closeAllOverlays();
    dom.checkoutForm.reset();

    const tgMessage = formatCheckoutMessage(newOrder);
    openTelegramLichka(tgMessage);
  });
}

// Initialization
function init() {
  dom.currentYear.textContent = String(new Date().getFullYear());
  applyTheme(state.theme);
  renderHero();
  startHeroAutoplay();
  renderCategoryChips();
  renderCatalog();
  updateBadgesAndDrawers();
  bindEvents();
}

init();