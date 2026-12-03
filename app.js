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

const ADMIN_USER = "Cxp";
const ADMIN_PASS = "Co!369963";
const CUSTOM_PRODUCTS_KEY = "coxipoCustomProducts";
const PRODUCT_OVERRIDES_KEY = "coxipoProductOverrides";
const HIDDEN_PRODUCTS_KEY = "coxipoHiddenProducts";
const REMOVED_PRODUCTS_KEY = "coxipoRemovedProducts";
const INVENTORY_KEY = "coxipoInventory";
const SETTINGS_KEY = "coxipoSiteSettings";

const defaultSettings = {
  storeName: "Coxipó Clube",
  logo: "images/coxipo-logo-v2.png",
  background: "images/hero-camisas-brasil.jpeg",
  address: "R. Nossa Sra. Aparecida, 205 - COXIPÓ, Chácara dos Pinheiros, Cuiabá - MT (Residência)"
};

// Troque os itens abaixo pelos produtos reais.
// Para usar foto, coloque o arquivo na mesma pasta e preencha image: "nome-da-foto.jpg".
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
  }
];

const state = {
  category: "Todos",
  tag: "Todos",
  search: "",
  activeProductId: null,
  activeImageIndex: 0,
  editingProductId: null,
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
const loginModal = document.querySelector("#loginModal");
const loginForm = document.querySelector("#loginForm");
const loginError = document.querySelector("#loginError");
const adminModal = document.querySelector("#adminModal");
const adminProductForm = document.querySelector("#adminProductForm");
const adminProductList = document.querySelector("#adminProductList");
const adminPhoto = document.querySelector("#adminPhoto");
const adminTitleInput = document.querySelector("#adminTitleInput");
const adminDescription = document.querySelector("#adminDescription");
const adminPrice = document.querySelector("#adminPrice");
const adminFormTitle = document.querySelector("#adminFormTitle");
const adminFormNote = document.querySelector("#adminFormNote");
const adminSubmit = document.querySelector("#adminSubmit");
const adminCancelEdit = document.querySelector("#adminCancelEdit");
const headerLogoLink = document.querySelector("#headerLogoLink");
const headerLogo = document.querySelector("#headerLogo");
const heroLogo = document.querySelector("#heroLogo");
const heroSection = document.querySelector("#heroSection");
const storeAddress = document.querySelector("#storeAddress");
const drawerStoreName = document.querySelector("#drawerStoreName");
const inventorySummary = document.querySelector("#inventorySummary");
const inventoryTableBody = document.querySelector("#inventoryTableBody");
const settingsForm = document.querySelector("#settingsForm");
const settingsStoreName = document.querySelector("#settingsStoreName");
const settingsLogo = document.querySelector("#settingsLogo");
const settingsBackground = document.querySelector("#settingsBackground");
const settingsAddress = document.querySelector("#settingsAddress");
const resetSettings = document.querySelector("#resetSettings");

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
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

function inventoryData() {
  return loadJson(INVENTORY_KEY, {});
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

function openLoginModal() {
  loginError.hidden = true;
  loginForm.reset();
  loginModal.classList.add("open");
  siteMenu.classList.remove("open");
}

function closeLoginModal() {
  loginModal.classList.remove("open");
}

function openAdminPanel() {
  renderAdminList();
  renderInventoryTable();
  populateSettingsForm();
  switchAdminTab("products");
  adminModal.classList.add("open");
}

function closeAdminPanel() {
  adminModal.classList.remove("open");
  resetAdminForm();
}

function parsePrice(value) {
  const normalized = String(value).replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, "");
  const price = Number.parseFloat(normalized);
  return Number.isFinite(price) ? price : NaN;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function storeName() {
  return siteSettings().storeName || defaultSettings.storeName;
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

function populateSettingsForm() {
  const settings = siteSettings();
  settingsStoreName.value = settings.storeName;
  settingsAddress.value = settings.address;
  settingsLogo.value = "";
  settingsBackground.value = "";
}

function switchAdminTab(tabName) {
  document.querySelectorAll("[data-admin-tab]").forEach((button) => {
    button.classList.toggle("active", button.dataset.adminTab === tabName);
  });
  document.querySelectorAll("[data-admin-panel]").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.adminPanel === tabName);
  });

  if (tabName === "inventory") {
    renderInventoryTable();
  }

  if (tabName === "settings") {
    populateSettingsForm();
  }
}

function inventoryNumber(value) {
  const number = Number.parseFloat(String(value).replace(",", "."));
  return Number.isFinite(number) ? number : 0;
}

function renderInventoryTable() {
  const inventory = inventoryData();
  const productsForInventory = allProducts({ includeHidden: true });
  let totalStockValue = 0;
  let totalEstimatedProfit = 0;
  let totalSoldRevenue = 0;

  inventoryTableBody.innerHTML = "";

  productsForInventory.forEach((product) => {
    const rowData = inventory[product.id] || {};
    const stock = inventoryNumber(rowData.stock);
    const cost = inventoryNumber(rowData.cost);
    const sale = inventoryNumber(rowData.sale || product.price);
    const sold = inventoryNumber(rowData.sold);
    const stockValue = stock * cost;
    const estimatedProfit = sold * (sale - cost);
    const soldRevenue = sold * sale;

    totalStockValue += stockValue;
    totalEstimatedProfit += estimatedProfit;
    totalSoldRevenue += soldRevenue;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${escapeHtml(product.name)}</td>
      <td><input type="number" min="0" step="1" value="${stock}" data-product-id="${product.id}" data-field="stock"></td>
      <td><input type="number" min="0" step="0.01" value="${cost}" data-product-id="${product.id}" data-field="cost"></td>
      <td><input type="number" min="0" step="0.01" value="${sale}" data-product-id="${product.id}" data-field="sale"></td>
      <td><input type="number" min="0" step="1" value="${sold}" data-product-id="${product.id}" data-field="sold"></td>
      <td>${currency.format(stockValue)}</td>
      <td>${currency.format(estimatedProfit)}</td>
    `;
    inventoryTableBody.append(row);
  });

  inventorySummary.innerHTML = `
    <strong>Valor em estoque: ${currency.format(totalStockValue)}</strong>
    <strong>Receita vendida: ${currency.format(totalSoldRevenue)}</strong>
    <strong>Lucro estimado: ${currency.format(totalEstimatedProfit)}</strong>
  `;
}

function updateInventoryField(productId, field, value) {
  const inventory = inventoryData();
  inventory[productId] = {
    ...(inventory[productId] || {}),
    [field]: inventoryNumber(value)
  };
  saveJson(INVENTORY_KEY, inventory);
  renderInventoryTable();
}

function renderAdminList() {
  const productsForAdmin = allProducts({ includeHidden: true });
  adminProductList.innerHTML = "";

  if (!productsForAdmin.length) {
    adminProductList.innerHTML = `<p class="admin-empty">Nenhum produto cadastrado.</p>`;
    return;
  }

  productsForAdmin.forEach((product) => {
    const image = productImages(product)[0] || "";
    const safeName = escapeHtml(product.name);
    const item = document.createElement("div");
    item.className = "admin-item";
    item.innerHTML = `
      <img src="${image}" alt="${safeName}">
      <div>
        <strong>${safeName}</strong>
        <span>${currency.format(product.price)} • ${product.hidden ? "Oculto" : "Ativo"}</span>
      </div>
      <div class="admin-item-actions">
        <button type="button" data-action="toggle">${product.hidden ? "Exibir" : "Ocultar"}</button>
        <button type="button" data-action="edit">Editar</button>
        <button type="button" data-action="remove">Remover</button>
      </div>
    `;

    item.querySelector('[data-action="toggle"]').addEventListener("click", () => toggleProductVisibility(product.id));
    item.querySelector('[data-action="edit"]').addEventListener("click", () => startEditProduct(product.id));
    item.querySelector('[data-action="remove"]').addEventListener("click", () => removeProduct(product.id));
    adminProductList.append(item);
  });
}

function resetAdminForm() {
  state.editingProductId = null;
  adminProductForm.reset();
  adminPhoto.required = true;
  adminFormTitle.textContent = "Adicionar produto";
  adminFormNote.textContent = "Para editar um anúncio, clique em “Editar” na lista.";
  adminSubmit.textContent = "Salvar/Publicar";
  adminCancelEdit.hidden = true;
}

function startEditProduct(productId) {
  const product = findProduct(productId, { includeHidden: true });

  if (!product) {
    return;
  }

  state.editingProductId = productId;
  adminTitleInput.value = product.name;
  adminDescription.value = product.description;
  adminPrice.value = currency.format(product.price).replace("R$", "").trim();
  adminPhoto.value = "";
  adminPhoto.required = false;
  adminFormTitle.textContent = "Editar produto";
  adminFormNote.textContent = "A foto é opcional ao editar. Envie uma nova apenas se quiser substituir a atual.";
  adminSubmit.textContent = "Salvar alterações";
  adminCancelEdit.hidden = false;
  adminProductForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleProductVisibility(productId) {
  const hiddenIds = hiddenProductIds();
  const nextHiddenIds = hiddenIds.includes(productId)
    ? hiddenIds.filter((id) => id !== productId)
    : [...hiddenIds, productId];

  saveJson(HIDDEN_PRODUCTS_KEY, nextHiddenIds);
  render();
  renderAdminList();
  renderInventoryTable();
}

function removeProduct(productId) {
  const custom = customProducts();

  if (custom.some((product) => product.id === productId)) {
    saveJson(CUSTOM_PRODUCTS_KEY, custom.filter((product) => product.id !== productId));
  } else {
    saveJson(REMOVED_PRODUCTS_KEY, [...new Set([...removedProductIds(), productId])]);
  }

  saveJson(HIDDEN_PRODUCTS_KEY, hiddenProductIds().filter((id) => id !== productId));
  state.cart.delete(productId);
  if (state.editingProductId === productId) {
    resetAdminForm();
  }
  render();
  renderAdminList();
  renderInventoryTable();
}

async function createProductFromAdminForm() {
  const file = adminPhoto.files[0];
  const title = adminTitleInput.value.trim();
  const description = adminDescription.value.trim();
  const price = parsePrice(adminPrice.value);
  const editingProduct = state.editingProductId
    ? findProduct(state.editingProductId, { includeHidden: true })
    : null;

  if ((!file && !editingProduct) || !title || !description || !Number.isFinite(price)) {
    return;
  }

  const imageData = file ? await fileToDataUrl(file) : null;

  if (editingProduct) {
    const updatedProduct = {
      ...editingProduct,
      name: title,
      price,
      description,
      images: imageData ? [imageData] : productImages(editingProduct)
    };

    if (editingProduct.custom) {
      saveJson(
        CUSTOM_PRODUCTS_KEY,
        customProducts().map((product) => product.id === editingProduct.id ? updatedProduct : product)
      );
    } else {
      saveJson(PRODUCT_OVERRIDES_KEY, {
        ...productOverrides(),
        [editingProduct.id]: {
          name: updatedProduct.name,
          price: updatedProduct.price,
          description: updatedProduct.description,
          category: updatedProduct.category,
          tag: updatedProduct.tag,
          images: updatedProduct.images
        }
      });
    }

    resetAdminForm();
    render();
    renderAdminList();
    renderInventoryTable();
    document.querySelector("#produtos").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const product = {
    id: `admin-${Date.now()}`,
    name: title,
    price,
    category: "Roupas",
    tag: "Novo",
    description,
    images: [imageData],
    custom: true
  };

  saveJson(CUSTOM_PRODUCTS_KEY, [product, ...customProducts()]);
  resetAdminForm();
  render();
  renderAdminList();
  renderInventoryTable();
  document.querySelector("#produtos").scrollIntoView({ behavior: "smooth", block: "start" });
}

function render() {
  applySiteSettings();
  renderFilters();
  renderProducts();
  renderCart();
}

document.querySelector("#openCart").addEventListener("click", () => cartDrawer.classList.add("open"));
document.querySelector("#openMenu").addEventListener("click", () => siteMenu.classList.toggle("open"));
document.querySelector("#openLogin").addEventListener("click", openLoginModal);
document.querySelector("#closeCart").addEventListener("click", () => cartDrawer.classList.remove("open"));
document.querySelector("#closeBackdrop").addEventListener("click", () => cartDrawer.classList.remove("open"));
document.querySelector("#sendWhatsapp").addEventListener("click", openAttendantPicker);
document.querySelector("#quickOrder").addEventListener("click", openAttendantPicker);
document.querySelector("#closeAttendant").addEventListener("click", closeAttendantPicker);
document.querySelector("#closeAttendantBackdrop").addEventListener("click", closeAttendantPicker);
document.querySelector("#closeLogin").addEventListener("click", closeLoginModal);
document.querySelector("#closeLoginBackdrop").addEventListener("click", closeLoginModal);
document.querySelector("#closeAdmin").addEventListener("click", closeAdminPanel);
document.querySelector("#closeAdminBackdrop").addEventListener("click", closeAdminPanel);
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
    closeLoginModal();
    closeAdminPanel();
    siteMenu.classList.remove("open");
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".header-actions")) {
    siteMenu.classList.remove("open");
  }
});
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const user = document.querySelector("#adminUser").value.trim();
  const pass = document.querySelector("#adminPass").value;

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    closeLoginModal();
    openAdminPanel();
    return;
  }

  loginError.hidden = false;
});
adminProductForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  await createProductFromAdminForm();
});
adminCancelEdit.addEventListener("click", resetAdminForm);
document.querySelectorAll("[data-admin-tab]").forEach((button) => {
  button.addEventListener("click", () => switchAdminTab(button.dataset.adminTab));
});
inventoryTableBody.addEventListener("change", (event) => {
  const input = event.target.closest("input[data-product-id]");

  if (!input) {
    return;
  }

  updateInventoryField(input.dataset.productId, input.dataset.field, input.value);
});
settingsForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const currentSettings = siteSettings();
  const logoFile = settingsLogo.files[0];
  const backgroundFile = settingsBackground.files[0];
  const nextSettings = {
    storeName: settingsStoreName.value.trim() || defaultSettings.storeName,
    address: settingsAddress.value.trim() || defaultSettings.address,
    logo: logoFile ? await fileToDataUrl(logoFile) : currentSettings.logo,
    background: backgroundFile ? await fileToDataUrl(backgroundFile) : currentSettings.background
  };

  saveJson(SETTINGS_KEY, nextSettings);
  applySiteSettings();
  populateSettingsForm();
});
resetSettings.addEventListener("click", () => {
  localStorage.removeItem(SETTINGS_KEY);
  applySiteSettings();
  populateSettingsForm();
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
