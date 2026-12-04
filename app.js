const attendants = {
  angelo: {
    name: "Angelo",
    phone: "5565992238057"
  },
  leticia: {
    name: "Letícia",
    phone: "5565993216615"
  }
};

const CUSTOM_PRODUCTS_KEY = "coxipoCustomProducts";
const PRODUCT_OVERRIDES_KEY = "coxipoProductOverrides";
const HIDDEN_PRODUCTS_KEY = "coxipoHiddenProducts";
const REMOVED_PRODUCTS_KEY = "coxipoRemovedProducts";
const SETTINGS_KEY = "coxipoSiteSettings";

const defaultSettings = {
  storeName: "Coxipó Clube",
  logo: "images/coxipo-logo-v2.png",
  background: "images/hero-camisas-brasil.jpeg",
  address: "R. Nossa Sra. Aparecida, 205 - COXIPÓ, Chácara dos Pinheiros, Cuiabá - MT (Residência)"
};

const baseProducts = [
  {
    id: "camisa-brasil-cachorro-2026",
    name: "Camisa Brasil CACHORRO 2026",
    price: 49.9,
    category: "Roupas",
    tag: "Pet",
    description: "Modelo 2026. Tamanhos PP ao XGG.",
    images: [
      "images/camisa-brasil-cachorro-2026-1.jpeg",
      "images/camisa-brasil-cachorro-2026-2.jpeg",
      "images/camisa-brasil-cachorro-2026-3.jpeg"
    ]
  },
  {
    id: "camisa-brasi-2026-bordada",
    name: "Camisa Brasi 2026 Bordada",
    price: 49.9,
    category: "Roupas",
    tag: "Adulto",
    description: "Modelo 2026. Tamanhos P ao GG.",
    images: [
      "images/camisa-brasi-2026-bordada-1.jpeg"
    ]
  },
  {
    id: "camisa-brasil-2026-bordada",
    name: "Camisa Brasil 2026 Bordada",
    price: 69.9,
    category: "Roupas",
    tag: "Adulto",
    description: "Modelo 2026. Tamanhos P ao GG.",
    images: [
      "images/camisa-brasil-2026-bordada-1.jpeg",
      "images/camisa-brasil-2026-bordada-2.jpeg",
      "images/camisa-brasil-2026-bordada-3.jpeg",
      "images/camisa-brasil-2026-bordada-4.jpeg"
    ]
  },
  {
    id: "camisa-flamengo-2026-brinde",
    name: "Camisa Flamengo 2026 + Brinde",
    price: 79.9,
    category: "Roupas",
    tag: "Adulto",
    description: "Tamanhos P, M, G e GG.",
    images: [
      "images/camisa-flamengo-2026-brinde-1.jpg"
    ]
  },
  {
    id: "regata-flamengo-branca-2025",
    name: "Regata Flamengo Branca 2025",
    price: 69.9,
    category: "Flamengo",
    tag: "Adulto",
    description: "Modelo 2025 regata, com brasão bordado em fio dourado ouro, tecido dryfit. Tamanhos P e M.",
    images: [
      "images/FLA-REG-BRANCA-1.jpg",
      "images/FLA-REG-BRANCA-2.jpg",
      "images/FLA-REG-BRANCA-3.jpg",
      "images/FLA-REG-BRANCA-4.jpg",
      "images/FLA-REG-BRANCA-5.jpg"
    ]
  },
  {
    id: "camisa-brasil-2026-dryfit",
    name: "Camisa Seleção Brasileira 2026",
    price: 49.9,
    category: "Brasil",
    tag: "Adulto",
    description: "Modelo 2026, com brasão CBF bordado, acabamento na gola tecido dryfit. Tamanhos P M e G.",
    images: [
      "images/BRA-MAS-AMARE-1.webp",
      "images/BRA-MAS-AMARE-2.webp",
      "images/BRA-MAS-AMARE-3.webp"
    ]
  },
{
    id: "camisa brasil 2026 BLACK",
    name: "Camisa BLACK Seleção Brasileira 2026",
    price: 69.9,
    category: "Brasil",
    tag: "Adulto",
    description: "Modelo 2025, com brasão CBF estampado, tecido dryfit. Tamanhos GG e XGG(G1).",
    images: [
      "images/BRA-MAS-BLACK-1.jpg",
      "images/BRA-MAS-BLACK-2.jpg",
      "images/BRA-MAS-BLACK-3.jpg"
    ]
  },
  const baseProducts = [
  {
    id: "fla-mas-rubro-premium",
    name: "Flamengo Masculino Rubro Golo polo Premium 2026",
    category: "Flamengo",
    tag: "Masculino",
    price: 79.90,
    images: [
      "images/FLA-MAS-RUBRO-PREMIUM-1.jpg",
      "images/FLA-MAS-RUBRO-PREMIUM-2.jpg",
      "images/FLA-MAS-RUBRO-PREMIUM-3.jpg"
    ]
  },
  {
    id: "fla-mas-trad",
    name: "Flamengo Masculino gola polo Poliester",
    category: "Flamengo",
    tag: "Masculino",
    price: 59.90,
    images: [
      "images/FLA-MAS-TRAD-1.jpg",
      "images/FLA-MAS-TRAD-2.jpg",
      "images/FLA-MAS-TRAD-3.jpg"
    ]
  },
  {
    id: "fla-mas-vermelho-bet",
    name: "Flamengo Vermelha 2° Uniforme, dryfit Premium 2026 P, M, G e GG",
    category: "Flamengo",
    tag: "Masculino",
    price: 79.90,
    images: [
      "images/FLA-MAS-VERMELHO-BET-1.jpg",
      "images/FLA-MAS-VERMELHO-BET-2.jpg",
      "images/FLA-MAS-VERMELHO-BET-3.jpg"
    ]
  },
  {
    id: "fla-mas-verm",
    name: "Flamengo Vermelha flabet, dryfit Premium 2025 - Modelo Único (G)",
    category: "Flamengo",
    tag: "Masculino",
    price: 79.90,
    images: [
      "images/FLA-MAS-VERM-1.jpg"
    ]
  },
  {
    id: "fla-mas-reg-verm",
    name: "Flamengo REGATA Vermelha dryfit Premium 2026 - Modelo Unictamanho (M)",
    category: "Flamengo",
    tag: "Masculino",
    price: 79.90,
    images: [
      "images/FLA-MAS-REG-VERM-1.jpg",
      "images/FLA-MAS-REG-VERM-2.jpg",
      "images/FLA-MAS-REG-VERM-3.jpg",
      "images/FLA-MAS-REG-VERM-4.jpg"
    ]
  },
  {
    id: "fla-fem-bb",
    name: "Flamengo Feminino Camisa Baby look dryfit Premium 2026",
    category: "Flamengo",
    tag: "Feminino",
    price: 79.90,
    images: [
      "images/FLA-FEM-B&B-1.jpg",
      "images/FLA-FEM-B&B-2.jpg",
      "images/FLA-FEM-B&B-3.jpg"
    ]
  },
  {
    id: "inter-mas-verm",
    name: "Internacional 2026 Masculino Vermelha ou Branca P, M, G e GG",
    category: "Internacional",
    tag: "Masculino",
    price: 79.90,
    images: [
      "images/INTER-MAS-VERM-1.jpg",
      "images/INTER-MAS-V&B-2.jpg",
      "images/INTER-MAS-V&B-3.jpg"
    ]
  },
  {
    id: "flu-mas-trib",
    name: "Fluminense 2026 Masculino Branca ou Tricolor M G GG e XGG",
    category: "Fluminense",
    tag: "Masculino",
    price: 79.90,
    images: [
      "images/FLU-MAS-TRI&B-1.jpg",
      "images/FLU-MAS-TRI&B-2.jpg"
    ]
  },
  {
    id: "bot-mas-pa",
    name: "Botafogo Masculino 2025 Modelo Único Tamanho (G)",
    category: "Botafogo",
    tag: "Masculino",
    price: 79.90,
    images: [
      "images/BOT-MAS-P&A-1.jpg",
      "images/BOT-MAS-P&A-2.jpg"
    ]
  },
  {
    id: "cor-mas-pl",
    name: "Camisa Corinthians 2026 dryfit Premium P, M, G, e GG",
    category: "Corinthians",
    tag: "Masculino",
    price: 79.90,
    images: [
      "images/COR-MAS-P&L-0.jpg",
      "images/COR-MAS-P&L-1.jpg",
      "images/COR-MAS-P&L-2.jpg",
      "images/COR-MAS-P&L-3.jpg",
      "images/COR-MAS-P&L-4.jpg"
    ]
  },
  {
    id: "cor-inf-pl",
    name: "Conjunto Corinthians Infantil Preta e laranja 2,4,6,8,10 e 12 anos",",
    category: "Corinthians",
    tag: "Infantil",
    price: 69.90,
    images: [
      "images/COR-INF-P&L-1.jpg",
      "images/COR-INF-P&L-2.jpg",
      "images/COR-INF-P&L-3.jpg"
    ]
  },
  {
    id: "sp-inf-bnc",
    name: "Conjunto Sao Paulo Infantil 2,4,6,8,10 e 12 anos",
    category: "São Paulo",
    tag: "Infantil",
    price: 69.90,
    images: [
      "images/SP-INF-BNC-1.jpg",
      "images/SP-INF-BNC-2.jpg",
      "images/SP-INF-BNC-3.jpg"
    ]
  },
  {
    id: "sp-mas-tri",
    name: "Camisa São Paulo 2026 dryfit Premium P, M, G, e GG",
    category: "São Paulo",
    tag: "Masculino",
    price: 79.90,
    images: [
      "images/SP-MAS-TRI-1.jpg",
      "images/SP-MAS-TRI-2.jpg",
      "images/SP-MAS-TRI-3.jpg",
      "images/SP-MAS-TRI-4.jpg"
    ]
  },
  {
    id: "pal-mas-vb",
    name: "Camisa Palmeiras 2026 Dryfit Premium P, M, G e GG",
    category: "Palmeiras",
    tag: "Masculino",
    price: 79.90,
    images: [
      "images/PAL-MAS-V&B-1.jpg",
      "images/PAL-MAS-V&B-2.jpg",
      "images/PAL-MAS-V&B-3.jpg",
      "images/PAL-MAS-V&B-4.jpg",
      "images/PAL-MAS-V&B-5.jpg",
      "images/PAL-MAS-V&B-6.jpg",
      "images/PAL-MAS-V&B-7.jpg",
      "images/PAL-MAS-V&B-8.jpg"
    ]
  },
  {
    id: "cor-mas-pb",
    name: "Conjunto Corinthians Infantil 2,4,6,8,10 e 12 anos",
    category: "Corinthians",
    tag: "Masculino",
    price: 69.90,
    images: [
      "images/COR-MAS-P&B-1.jpg",
      "images/COR-MAS-P&B-2.jpg",
      "images/COR-MAS-P&B-3.jpg",
      "images/COR-MAS-P&B-4.jpg",
      "images/COR-MAS-P&B-5.jpg"
    ]
  },
  {
    id: "vas-inf-bnc",
    name: "Conjunto Vasco Infantil 2,4,6,8,10 e 12 anos",
    category: "Vasco",
    tag: "Infantil",
    price: 69.90,
    images: [
      "images/VAS-INF-BNC-2.jpg",
      "images/VAS-INF-BNC-3.jpg",
      "images/VAS-INF-BNC-4.jpg",
      "images/VAS-INF-BNC-5.jpg"
    ]
  }
];

const state = {
  category: "Todos",
  tag: "Todos",
  search: "",
  activeProductId: null,
  activeImageIndex: 0,
  cart: new Map()
};

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

const categoryFilters = document.querySelector("#categoryFilters");
const tagFilters = document.querySelector("#tagFilters");
const productGrid = document.querySelector("#productGrid");
const resultCount = document.querySelector("#resultCount");
const cartDrawer = document.querySelector("#cartDrawer");
const cartList = document.querySelector("#cartList");
const cartEmpty = document.querySelector("#cartEmpty");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const attendantModal = document.querySelector("#attendantModal");
const productSearch = document.querySelector("#productSearch");
const detailModal = document.querySelector("#detailModal");
const detailMainImage = document.querySelector("#detailMainImage");
const detailThumbs = document.querySelector("#detailThumbs");
const detailCategory = document.querySelector("#detailCategory");
const detailTitle = document.querySelector("#detailTitle");
const detailDescription = document.querySelector("#detailDescription");
const detailPrice = document.querySelector("#detailPrice");
const detailAdd = document.querySelector("#detailAdd");
const detailWhatsapp = document.querySelector("#detailWhatsapp");
const siteMenu = document.querySelector("#siteMenu");
const headerLogoLink = document.querySelector("#headerLogoLink");
const headerLogo = document.querySelector("#headerLogo");
const heroLogo = document.querySelector("#heroLogo");
const heroSection = document.querySelector("#heroSection");
const storeAddress = document.querySelector("#storeAddress");
const drawerStoreName = document.querySelector("#drawerStoreName");

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function customProducts() {
  return loadJson(CUSTOM_PRODUCTS_KEY, []);
}

function productOverrides() {
  return loadJson(PRODUCT_OVERRIDES_KEY, {});
}

function siteSettings() {
  return {
    ...defaultSettings,
    ...loadJson(SETTINGS_KEY, {})
  };
}

function hiddenProductIds() {
  return loadJson(HIDDEN_PRODUCTS_KEY, []);
}

function removedProductIds() {
  return loadJson(REMOVED_PRODUCTS_KEY, []);
}

function allProducts({ includeHidden = false } = {}) {
  const hiddenIds = hiddenProductIds();
  const removedIds = removedProductIds();
  const overrides = productOverrides();

  const editableBaseProducts = baseProducts.map((product) => ({
    ...product,
    ...(overrides[product.id] || {}),
    id: product.id,
    custom: false
  }));

  return [...editableBaseProducts, ...customProducts()]
    .filter((product) => !removedIds.includes(product.id))
    .filter((product) => includeHidden || !hiddenIds.includes(product.id))
    .map((product) => ({
      ...product,
      hidden: hiddenIds.includes(product.id),
      custom: product.custom === true
    }));
}

function findProduct(productId, options) {
  return allProducts(options).find((product) => product.id === productId);
}

function unique(values) {
  return ["Todos", ...new Set(values)];
}

function makeButton(label, active, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `chip${active ? " active" : ""}`;
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function renderFilters() {
  categoryFilters.innerHTML = "";
  tagFilters.innerHTML = "";

  unique(allProducts().map((product) => product.category)).forEach((category) => {
    categoryFilters.append(
      makeButton(category, state.category === category, () => {
        state.category = category;
        render();
      })
    );
  });

  unique(allProducts().map((product) => product.tag)).forEach((tag) => {
    tagFilters.append(
      makeButton(tag, state.tag === tag, () => {
        state.tag = tag;
        render();
      })
    );
  });
}

function filteredProducts() {
  return allProducts().filter((product) => {
    const categoryMatch = state.category === "Todos" || product.category === state.category;
    const tagMatch = state.tag === "Todos" || product.tag === state.tag;
    const searchableText = `${product.name} ${product.description} ${product.category} ${product.tag}`.toLowerCase();
    const searchMatch = !state.search || searchableText.includes(state.search);
    return categoryMatch && tagMatch && searchMatch;
  });
}

function renderProducts() {
  const list = filteredProducts();
  productGrid.innerHTML = "";
  resultCount.textContent = `${list.length} item${list.length === 1 ? "" : "s"}`;

  list.forEach((product) => {
    const card = document.createElement("article");
    card.className = `product-card${productImages(product).length > 1 ? " has-gallery" : ""}`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Ver detalhes de ${product.name}`);

    const images = product.images || (product.image ? [product.image] : []);
    const safeName = escapeHtml(product.name);
    const safeDescription = escapeHtml(product.description);
    const safeCategory = escapeHtml(product.category);
    const mediaContent = images.length
      ? `
        <img class="main-photo" src="${images[0]}" alt="${safeName}" loading="lazy">
        ${images.length > 1 ? `
          <div class="photo-strip" aria-label="Fotos do produto">
            ${images.map((image, index) => `
              <img src="${image}" alt="${safeName} - foto ${index + 1}" loading="lazy">
            `).join("")}
          </div>
        ` : ""}
      `
      : `<div class="photo-placeholder">Inserir foto<br>${safeName}</div>`;

    card.innerHTML = `
      <div class="product-media">
        <span class="tag">${safeCategory}</span>
        <span class="details-badge">Ver detalhes</span>
        ${mediaContent}
      </div>
      <div class="product-body">
        <h4>${safeName}</h4>
        <p>${safeDescription}</p>
        <div class="price-row">
          <span class="price">${currency.format(product.price)}</span>
          <button class="add-button" type="button">Adicionar</button>
        </div>
      </div>
    `;

    card.addEventListener("click", () => openProductDetail(product.id));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProductDetail(product.id);
      }
    });
    card.querySelector(".add-button").addEventListener("click", (event) => {
      event.stopPropagation();
      addToCart(product.id);
    });
    productGrid.append(card);
  });
}

function productImages(product) {
  return product.images || (product.image ? [product.image] : []);
}

function activeProduct() {
  return findProduct(state.activeProductId, { includeHidden: true });
}

function openProductDetail(productId) {
  const product = findProduct(productId, { includeHidden: true });

  if (!product) {
    return;
  }

  state.activeProductId = productId;
  state.activeImageIndex = 0;
  renderProductDetail();
  detailModal.classList.add("open");
}

function closeProductDetail() {
  detailModal.classList.remove("open");
}

function renderProductDetail() {
  const product = activeProduct();

  if (!product) {
    return;
  }

  const images = productImages(product);
  const activeImage = images[state.activeImageIndex] || images[0] || "";

  detailMainImage.src = activeImage;
  detailMainImage.alt = product.name;
  detailCategory.textContent = `${product.category} • ${product.tag}`;
  detailTitle.textContent = product.name;
  detailDescription.textContent = product.description;
  detailPrice.textContent = currency.format(product.price);
  detailThumbs.innerHTML = "";

  images.forEach((image, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `detail-thumb${index === state.activeImageIndex ? " active" : ""}`;
    button.innerHTML = `<img src="${image}" alt="${product.name} - foto ${index + 1}">`;
    button.addEventListener("click", () => {
      state.activeImageIndex = index;
      renderProductDetail();
    });
    detailThumbs.append(button);
  });
}

function addToCart(productId) {
  const current = state.cart.get(productId) || 0;
  state.cart.set(productId, current + 1);
  renderCart();
  cartDrawer.classList.add("open");
}

function updateQty(productId, amount) {
  const current = state.cart.get(productId) || 0;
  const next = current + amount;

  if (next <= 0) {
    state.cart.delete(productId);
  } else {
    state.cart.set(productId, next);
  }

  renderCart();
}

function cartItems() {
  return [...state.cart.entries()]
    .map(([id, quantity]) => {
      const product = findProduct(id, { includeHidden: true });
      return product ? { ...product, quantity } : null;
    })
    .filter(Boolean);
}

function renderCart() {
  const items = cartItems();
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = currency.format(totalPrice);
  cartEmpty.hidden = items.length > 0;
  cartList.innerHTML = "";

  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <p>${item.quantity} x ${currency.format(item.price)} = ${currency.format(item.quantity * item.price)}</p>
      </div>
      <div class="qty">
        <button class="qty-button" type="button" data-action="minus">−</button>
        <strong>${item.quantity}</strong>
        <button class="qty-button" type="button" data-action="plus">+</button>
      </div>
    `;

    row.querySelector('[data-action="minus"]').addEventListener("click", () => updateQty(item.id, -1));
    row.querySelector('[data-action="plus"]').addEventListener("click", () => updateQty(item.id, 1));
    cartList.append(row);
  });
}

function storeName() {
  return siteSettings().storeName || defaultSettings.storeName;
}

function whatsappMessage(attendantName) {
  const items = cartItems();

  if (!items.length) {
    return `Olá, ${attendantName}. Gostaria de fazer um pedido pelo catálogo do ${storeName()}.`;
  }

  const lines = [
    `Olá, ${attendantName}. Quero fazer um pedido pelo catálogo do ${storeName()}:`,
    "",
    ...items.map((item) => {
      return `- ${item.quantity}x ${item.name} | ${currency.format(item.price)} cada | subtotal ${currency.format(item.quantity * item.price)}`;
    }),
    "",
    `Total: ${currency.format(items.reduce((sum, item) => sum + item.price * item.quantity, 0))}`,
    "",
    "Por favor, confirme a disponibilidade."
  ];

  return lines.join("\n");
}

function openAttendantPicker() {
  attendantModal.classList.add("open");
}

function closeAttendantPicker() {
  attendantModal.classList.remove("open");
}

function openWhatsapp(attendantKey) {
  const attendant = attendants[attendantKey];

  if (!attendant) {
    return;
  }

  const url = `https://wa.me/${attendant.phone}?text=${encodeURIComponent(whatsappMessage(attendant.name))}`;
  window.open(url, "_blank", "noopener,noreferrer");
  closeAttendantPicker();
}

function applySiteSettings() {
  const settings = siteSettings();
  document.title = `${settings.storeName} | Catálogo Digital`;
  headerLogo.src = settings.logo;
  headerLogo.alt = settings.storeName;
  heroLogo.src = settings.logo;
  heroLogo.alt = settings.storeName;
  headerLogoLink.setAttribute("aria-label", settings.storeName);
  storeAddress.textContent = settings.address;
  drawerStoreName.textContent = settings.storeName;
  heroSection.style.backgroundImage = `linear-gradient(180deg, rgba(8, 12, 20, 0.38), rgba(8, 12, 20, 0.44)), url("${settings.background}")`;
}

function render() {
  applySiteSettings();
  renderFilters();
  renderProducts();
  renderCart();
}

document.querySelector("#openCart").addEventListener("click", () => cartDrawer.classList.add("open"));
document.querySelector("#openMenu").addEventListener("click", () => siteMenu.classList.toggle("open"));
document.querySelector("#closeCart").addEventListener("click", () => cartDrawer.classList.remove("open"));
document.querySelector("#closeBackdrop").addEventListener("click", () => cartDrawer.classList.remove("open"));
document.querySelector("#sendWhatsapp").addEventListener("click", openAttendantPicker);
document.querySelector("#quickOrder").addEventListener("click", openAttendantPicker);
document.querySelector("#closeAttendant").addEventListener("click", closeAttendantPicker);
document.querySelector("#closeAttendantBackdrop").addEventListener("click", closeAttendantPicker);
document.querySelectorAll("[data-attendant]").forEach((button) => {
  button.addEventListener("click", () => openWhatsapp(button.dataset.attendant));
});
document.querySelector("#closeDetail").addEventListener("click", closeProductDetail);
document.querySelector("#closeDetailBackdrop").addEventListener("click", closeProductDetail);
detailAdd.addEventListener("click", () => {
  const product = activeProduct();

  if (!product) {
    return;
  }

  addToCart(product.id);
  closeProductDetail();
});
detailWhatsapp.addEventListener("click", () => {
  const product = activeProduct();

  if (product && !state.cart.has(product.id)) {
    addToCart(product.id);
    cartDrawer.classList.remove("open");
  }

  closeProductDetail();
  openAttendantPicker();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProductDetail();
    closeAttendantPicker();
    siteMenu.classList.remove("open");
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".header-actions")) {
    siteMenu.classList.remove("open");
  }
});
productSearch.addEventListener("input", () => {
  state.search = productSearch.value.trim().toLowerCase();
  renderProducts();
});
document.querySelector("#clearCart").addEventListener("click", () => {
  state.cart.clear();
  renderCart();
});

render();
