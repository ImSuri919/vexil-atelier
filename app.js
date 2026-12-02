const COD_FEE = 150;

const PRODUCTS = [
  {
    id: "black-croc-jacket",
    sku: "VXL-001",
    title: "Black Crocodile Leather Jacket",
    category: "jackets",
    salePrice: 4099,
    regularPrice: 6199,
    spec: "Embossed croc-grain vegan leather shell with quilted satin lining and boxy cut.",
    img: "https://www.lurq.in/cdn/shop/files/TexturedBlackJacketFashionPortrait.png?v=1793790324&width=1200"
  },
  {
    id: "fever-dream-jersey",
    sku: "VXL-002",
    title: "Fever Dream Jersey",
    category: "jerseys",
    salePrice: 1399,
    regularPrice: 2049,
    spec: "Engineered athletic mesh with sublimated graphics and ribbed v-neck.",
    img: "https://www.lurq.in/cdn/shop/files/80C0EC37-31D0-465B-B57E-4C4B04B91F5C.png?v=1785514578&width=1200"
  },
  {
    id: "sakura-knit-tee",
    sku: "VXL-003",
    title: "Sakura Knit Tee",
    category: "tees",
    salePrice: 1459,
    regularPrice: 2299,
    spec: "12-gauge cotton-blend open knit with intarsia botanical motif.",
    img: "https://www.lurq.in/cdn/shop/files/0761a782-f79b-401b-9eb0-54717e0e814e.png?v=1780060704&width=1200"
  },
  {
    id: "jacquard-red-leopard",
    sku: "VXL-004",
    title: "Jacquard Red Leopard Jacket",
    category: "jackets",
    salePrice: 4099,
    regularPrice: 6999,
    spec: "Heavy woven crimson leopard jacquard with contrast leatherette collar.",
    img: "https://www.lurq.in/cdn/shop/files/IMG_2912.jpg?v=1790331489&width=1200"
  },
  {
    id: "mystery-box",
    sku: "VXL-005",
    title: "VEXIL Archive Box",
    category: "tees",
    salePrice: 999,
    regularPrice: null,
    spec: "Curated multi-piece archive box. Includes 1 heavyweight garment + sticker pack.",
    img: "https://www.lurq.in/cdn/shop/files/LURQNeonPurpleLuxeBox.png?v=1793287549&width=1200"
  },
  {
    id: "sherpa-jacket",
    sku: "VXL-006",
    title: "Sherpa Jacket",
    category: "jackets",
    salePrice: 3049,
    regularPrice: 5099,
    spec: "520 GSM high-pile fleece with contrast nylon storm placket.",
    img: "https://www.lurq.in/cdn/shop/files/IMG_1139.heic?v=1793967251&width=1200"
  },
  {
    id: "sherpa-leopard",
    sku: "VXL-007",
    title: "Sherpa Leopard Jacket",
    category: "jackets",
    salePrice: 3249,
    regularPrice: 5500,
    spec: "Custom jacquard leopard fleece with matte gunmetal two-way zip.",
    img: "https://www.lurq.in/cdn/shop/files/IMG_4393.heic?v=1793966014&width=1200"
  },
  {
    id: "grey-croc-jacket",
    sku: "VXL-008",
    title: "Greyish Crocodile Leather Jacket",
    category: "jackets",
    salePrice: 4299,
    regularPrice: 6599,
    spec: "Washed slate croc-textured outer shell with structured collar.",
    img: "https://www.lurq.in/cdn/shop/files/CroppedTexturedJacketPortrait.png?v=1793788041&width=1200"
  },
  {
    id: "knit-sweater",
    sku: "VXL-009",
    title: "Knit Sweater",
    category: "tees",
    salePrice: 1849,
    regularPrice: 3499,
    spec: "Heavyweight brushed knit pullover with distressed rib cuffs.",
    img: "https://www.lurq.in/cdn/shop/files/IMG_2023.jpg?v=1790938157&width=1200"
  },
  {
    id: "saint-sinner-waffle",
    sku: "VXL-010",
    title: "Saint & Sinner Waffle",
    category: "tees",
    salePrice: 1299,
    regularPrice: 2999,
    spec: "340 GSM thermal waffle-knit long sleeve with distressed screen print.",
    img: "https://www.lurq.in/cdn/shop/files/WhatsAppImage2026-06-02at4.12.47PM.jpg?v=1780485211&width=1200"
  },
  {
    id: "midnight-bloom-joggers",
    sku: "VXL-011",
    title: "Midnight Bloom Wide-Leg Joggers",
    category: "bottoms",
    salePrice: 1349,
    regularPrice: 2449,
    spec: "450 GSM loop-back French terry with wide-leg drape.",
    img: "https://www.lurq.in/cdn/shop/files/3_13.png?v=1782209169&width=1200"
  },
  {
    id: "artificial-jersey",
    sku: "VXL-012",
    title: "Artificial Jersey",
    category: "jerseys",
    salePrice: 1499,
    regularPrice: 2249,
    spec: "Breathable poly-mesh football silhouette with embroidered crest.",
    img: "https://www.lurq.in/cdn/shop/files/4E4C22CD-FA0F-4169-B8C2-182CDB2F4221.png?v=1785514802&width=1200"
  },
  {
    id: "core-vest",
    sku: "VXL-013",
    title: "VEXIL Core Vest",
    category: "tees",
    salePrice: 499,
    regularPrice: 1299,
    spec: "280 GSM ribbed cotton-elastane compression tank.",
    img: "https://www.lurq.in/cdn/shop/files/IMG_4457.jpg?v=1775887124&width=1200"
  },
  {
    id: "white-crop-tee",
    sku: "VXL-014",
    title: "Chalk Crop Tee",
    category: "tees",
    salePrice: 699,
    regularPrice: 1149,
    spec: "300 GSM combed jersey with boxy cropped proportion.",
    img: "https://www.lurq.in/cdn/shop/files/5f851897-80f4-488e-8ec4-ff05d3a1bc61.png?v=1780561258&width=1200"
  },
  {
    id: "black-crop-tee",
    sku: "VXL-015",
    title: "Obsidian Crop Tee",
    category: "tees",
    salePrice: 699,
    regularPrice: 1149,
    spec: "300 GSM enzyme-washed black cotton tee with cropped hem.",
    img: "https://www.lurq.in/cdn/shop/files/c9167891-77b3-430c-915d-e062901d1c63.png?v=1780560543&width=1200"
  },
  {
    id: "core-hoodie",
    sku: "VXL-016",
    title: "CORE HOODIE",
    category: "jackets",
    salePrice: 1849,
    regularPrice: 3200,
    spec: "500 GSM double-lined hood fleece with zero-drawcord drape.",
    img: "https://www.lurq.in/cdn/shop/files/DSC_1788.jpg?v=1766242010&width=1200"
  }
];

const state = {
  filter: "all",
  deckIndex: 0,
  cart: [],
  activeProduct: null,
  selectedSize: "M"
};

const pad2 = (n) => String(n).padStart(2, "0");
const formatINR = (n) =>
  "Rs. " + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2000);
}

// Interactive Hero Deck (First 4 featured pieces)
const deckItems = PRODUCTS.slice(0, 4);
const deckStage = document.getElementById("deckStage");

function renderDeck() {
  deckStage.innerHTML = deckItems
    .map(
      (item, idx) => `
    <article class="deck-card" data-deck-idx="${idx}">
      <img src="${item.img}" alt="${item.title}" />
      <div class="deck-card-info">
        <div>
          <span class="mono accent-text">${item.sku}</span>
          <h3>${item.title}</h3>
        </div>
        <span class="mono">${formatINR(item.salePrice)}</span>
      </div>
    </article>
  `
    )
    .join("");
  updateDeckTransforms();
}

function updateDeckTransforms() {
  const cards = [...deckStage.querySelectorAll(".deck-card")];
  const total = cards.length;
  cards.forEach((card, idx) => {
    const offset = (idx - state.deckIndex + total) % total;
    if (offset === 0) {
      card.style.zIndex = 4;
      card.style.opacity = "1";
      card.style.transform = "translate3d(0, 0, 0) rotate(0deg) scale(1)";
    } else if (offset === 1) {
      card.style.zIndex = 3;
      card.style.opacity = "0.86";
      card.style.transform = "translate3d(14px, 10px, 0) rotate(3deg) scale(0.95)";
    } else if (offset === 2) {
      card.style.zIndex = 2;
      card.style.opacity = "0.65";
      card.style.transform = "translate3d(-12px, 18px, 0) rotate(-3deg) scale(0.9)";
    } else {
      card.style.zIndex = 1;
      card.style.opacity = "0.35";
      card.style.transform = "translate3d(0, 24px, 0) scale(0.86)";
    }
  });
  const active = deckItems[state.deckIndex];
  document.getElementById("deckLabel").textContent =
    `${pad2(state.deckIndex + 1)} / ${pad2(total)} — ${active.title.toUpperCase()}`;
}

function cycleDeck() {
  state.deckIndex = (state.deckIndex + 1) % deckItems.length;
  updateDeckTransforms();
}

deckStage.addEventListener("click", cycleDeck);
document.getElementById("cycleDeckBtn").addEventListener("click", cycleDeck);
document.getElementById("deckAddBtn").addEventListener("click", () => {
  addToCart(deckItems[state.deckIndex], "M");
});

// Mood Switcher
document.querySelectorAll(".mood-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.body.dataset.mood = btn.dataset.moodSet;
    document.querySelectorAll(".mood-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    showToast(`MOOD: ${btn.dataset.moodSet.toUpperCase()}`);
  });
});

// Render Catalog
const productGrid = document.getElementById("productGrid");
function renderProducts() {
  const list = PRODUCTS.filter((p) => state.filter === "all" || p.category === state.filter);
  productGrid.innerHTML = list
    .map(
      (p) => `
    <article class="item-card" data-id="${p.id}">
      <div class="item-pic">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        <span class="item-sku">${p.sku}</span>
        <span class="item-stock">IN STOCK</span>
      </div>
      <div class="item-body">
        <h3 class="item-title">${p.title}</h3>
        <div class="item-foot">
          <div>
            <span class="item-price">${formatINR(p.salePrice)}</span>
            ${p.regularPrice ? `<span class="item-old">${formatINR(p.regularPrice)}</span>` : ""}
          </div>
          <button class="item-add" data-quick-add="${p.id}">+ BAG</button>
        </div>
      </div>
    </article>
  `
    )
    .join("");
}

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.filter = chip.dataset.filter;
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    renderProducts();
  });
});

document.querySelectorAll("[data-jump]").forEach((el) => {
  el.addEventListener("click", () => {
    const f = el.dataset.jump;
    state.filter = f;
    document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("is-active", c.dataset.filter === f));
    renderProducts();
  });
});

// Smooth Anchor Scroll
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Search
const searchDrawer = document.getElementById("searchDrawer");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

document.getElementById("searchToggle").addEventListener("click", () => {
  searchDrawer.classList.add("is-open");
  setTimeout(() => searchInput.focus(), 80);
});

document.getElementById("searchClose").addEventListener("click", () => {
  searchDrawer.classList.remove("is-open");
});

searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    searchResults.innerHTML = "";
    return;
  }
  const matches = PRODUCTS.filter(
    (p) => p.title.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
  );
  searchResults.innerHTML = matches.length
    ? matches
        .map(
          (p) => `
      <div class="item-card" data-id="${p.id}">
        <div class="item-pic"><img src="${p.img}" alt="${p.title}" /></div>
        <div class="item-body">
          <h3 class="item-title">${p.title}</h3>
          <span class="item-price">${formatINR(p.salePrice)}</span>
        </div>
      </div>
    `
        )
        .join("")
    : `<p class="mono" style="color: var(--ink-muted);">NO MATCHES</p>`;
});

// Bag & COD Checkout
const backdrop = document.getElementById("backdrop");
const bagDrawer = document.getElementById("bagDrawer");

function openBag() {
  backdrop.classList.add("is-open");
  bagDrawer.classList.add("is-open");
}

function closeBag() {
  backdrop.classList.remove("is-open");
  bagDrawer.classList.remove("is-open");
}

document.getElementById("cartToggle").addEventListener("click", openBag);
document.getElementById("cartClose").addEventListener("click", closeBag);
backdrop.addEventListener("click", closeBag);

function addToCart(item, size = "M") {
  const key = `${item.id}__${size}`;
  const existing = state.cart.find((c) => c.key === key);
  if (existing) existing.qty += 1;
  else state.cart.push({ key, id: item.id, title: item.title, price: item.salePrice, img: item.img, size, qty: 1 });
  renderCart();
  showToast(`ADDED ${item.title.toUpperCase()} [${size}]`);
}

function renderCart() {
  const qty = state.cart.reduce((s, i) => s + i.qty, 0);
  const sub = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById("cartCount").textContent = pad2(qty);
  document.getElementById("bagCountDrawer").textContent = pad2(qty);
  document.getElementById("cartSubtotal").textContent = formatINR(sub);
  document.getElementById("cartTotal").textContent = formatINR(sub + COD_FEE);

  const listEl = document.getElementById("cartItems");
  const footEl = document.getElementById("cartFooter");

  if (!state.cart.length) {
    listEl.innerHTML = `<p class="bag-empty">BAG EMPTY // ADD ITEMS TO ORDER</p>`;
    footEl.style.display = "none";
    document.getElementById("codForm").hidden = true;
    document.getElementById("checkoutBtn").style.display = "inline-flex";
    return;
  }

  footEl.style.display = "block";
  listEl.innerHTML = state.cart
    .map(
      (i) => `
    <div class="bag-item">
      <img src="${i.img}" alt="${i.title}" />
      <div>
        <div class="bag-item-title">${i.title}</div>
        <div class="bag-item-meta">SIZE ${i.size} // ${formatINR(i.price)}</div>
        <div class="bag-item-actions">
          <div class="qty-ctrl">
            <button data-dec="${i.key}">-</button>
            <span>${i.qty}</span>
            <button data-inc="${i.key}">+</button>
          </div>
          <button class="remove-link" data-rem="${i.key}">REMOVE</button>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

document.getElementById("cartItems").addEventListener("click", (e) => {
  const dec = e.target.dataset.dec;
  const inc = e.target.dataset.inc;
  const rem = e.target.dataset.rem;
  if (dec) {
    const it = state.cart.find((c) => c.key === dec);
    if (it) {
      it.qty -= 1;
      if (it.qty <= 0) state.cart = state.cart.filter((c) => c.key !== dec);
      renderCart();
    }
  } else if (inc) {
    const it = state.cart.find((c) => c.key === inc);
    if (it) {
      it.qty += 1;
      renderCart();
    }
  } else if (rem) {
    state.cart = state.cart.filter((c) => c.key !== rem);
    renderCart();
  }
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  document.getElementById("codForm").hidden = false;
  document.getElementById("checkoutBtn").style.display = "none";
  document.getElementById("checkoutStatus").textContent = "";
});

document.getElementById("codForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("codName").value.trim();
  const sub = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const total = sub + COD_FEE;
  const orderId = "VXL-COD-" + Math.floor(1000 + Math.random() * 9000);
  state.cart = [];
  renderCart();
  e.target.reset();
  document.getElementById("cartFooter").style.display = "block";
  document.getElementById("checkoutBtn").style.display = "none";
  document.getElementById("checkoutStatus").textContent =
    `ORDER ${orderId} CONFIRMED FOR ${name.toUpperCase()} // PAYABLE ON DELIVERY: ${formatINR(total)} (INCLUDES Rs. 150.00 COD FEE).`;
  showToast(`COD ORDER ${orderId} PLACED`);
});

// Quick View Modal
const modal = document.getElementById("productModal");
function openModal(p) {
  state.activeProduct = p;
  state.selectedSize = "M";
  document.querySelectorAll(".size-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.size === "M"));
  document.getElementById("modalImg").src = p.img;
  document.getElementById("modalImg").alt = p.title;
  document.getElementById("modalSku").textContent = `${p.sku} // IN STOCK`;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalSpec").textContent = p.spec;
  document.getElementById("modalPrices").innerHTML = `
    <span class="item-price">${formatINR(p.salePrice)}</span>
    ${p.regularPrice ? `<span class="item-old">${formatINR(p.regularPrice)}</span>` : ""}
  `;
  document.getElementById("modalFeedback").textContent = "";
  modal.classList.add("is-open");
}

document.getElementById("modalClose").addEventListener("click", () => modal.classList.remove("is-open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("is-open");
});

document.getElementById("sizePills").addEventListener("click", (e) => {
  const s = e.target.dataset.size;
  if (!s) return;
  state.selectedSize = s;
  document.querySelectorAll(".size-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.size === s));
});

document.getElementById("modalAddBtn").addEventListener("click", () => {
  if (!state.activeProduct) return;
  addToCart(state.activeProduct, state.selectedSize);
  document.getElementById("modalFeedback").textContent = `ADDED SIZE ${state.selectedSize} TO BAG.`;
});

// Delegated clicks
document.addEventListener("click", (e) => {
  const qid = e.target.dataset.quickAdd;
  if (qid) {
    e.stopPropagation();
    const p = PRODUCTS.find((x) => x.id === qid);
    if (p) addToCart(p, "M");
    return;
  }
  const card = e.target.closest(".item-card[data-id]");
  if (card) {
    const p = PRODUCTS.find((x) => x.id === card.dataset.id);
    if (p) {
      searchDrawer.classList.remove("is-open");
      openModal(p);
    }
  }
});

// Drop Alerts
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("newsletterEmail").value.trim();
  if (!email) return;
  document.getElementById("newsletterMsg").textContent = `SUBSCRIBED // ${email.toUpperCase()} ON DROP 10 LIST.`;
  e.target.reset();
});

renderDeck();
renderProducts();
renderCart();
