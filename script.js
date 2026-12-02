"use strict";

const IMAGE_BASE = "assets/images/Google_Flow_Images";

const categories = [
  { name: "Traditional Sweets", description: "Timeless favorites, made for sharing.", art: "traditional", file: "category-traditional-sweets.webp" },
  { name: "Milk Sweets", description: "Soft, milky bites for sweet moments.", art: "milk", file: "category-milk-sweets.webp" },
  { name: "Dry Fruit Sweets", description: "A nutty little something to enjoy.", art: "dryfruit", file: "category-dry-fruit-sweets.webp" },
  { name: "Bengali Sweets", description: "Delicate treats with a celebratory feel.", art: "bengali", file: "category-bengali-sweets.webp" },
  { name: "Festival Specials", description: "A festive table starts right here.", art: "festival", file: "category-festival-sweets.webp" },
  { name: "Sweet Gift Boxes", description: "Thoughtful treats, ready to gift.", art: "gifts", file: "category-sweet-gift-boxes.webp" }
];

const products = [
  { id: "kaju-katli", name: "Kaju Katli", price: 499, weight: 500, category: "Dry Fruit Sweets", art: "kaju", file: "product-kaju-katli.webp", rating: "4.9", badge: "Bestseller", description: "A much-loved diamond-shaped sweet for sharing on special days." },
  { id: "motichoor-laddu", name: "Motichoor Laddu", price: 349, weight: 500, category: "Traditional Sweets", art: "laddu", file: "product-motichoor-laddu.webp", rating: "4.8", badge: "Popular", description: "A festive round of sweetness and a favorite at every gathering." },
  { id: "gulab-jamun", name: "Gulab Jamun", price: 299, weight: 500, category: "Milk Sweets", art: "gulab", file: "product-gulab-jamun.webp", rating: "4.9", badge: "", description: "A rich, soft classic made for memorable dessert moments." },
  { id: "mysore-pak", name: "Mysore Pak", price: 399, weight: 500, category: "Traditional Sweets", art: "pak", file: "category-traditional-sweets.webp", rating: "4.7", badge: "", description: "A golden South Indian favorite with a celebratory feel." },
  { id: "dry-fruit-laddu", name: "Dry Fruit Laddu", price: 599, weight: 500, category: "Dry Fruit Sweets", art: "dry", file: "product-dry-fruit-laddu.webp", rating: "4.8", badge: "Rich pick", description: "A hearty little treat for anyone who loves a nutty bite." },
  { id: "rasgulla", name: "Rasgulla", price: 249, weight: 500, category: "Bengali Sweets", art: "rasgulla", file: "product-rasgulla.webp", rating: "4.8", badge: "", description: "A light and lovely Bengali-inspired sweet for the dessert table." },
  { id: "badam-halwa", name: "Badam Halwa", price: 449, weight: 500, category: "Milk Sweets", art: "halwa", file: "product-badam-halwa.webp", rating: "4.7", badge: "Sweet pick", description: "A rich, spoonable favorite to make a gathering feel special." },
  { id: "assorted-mithai", name: "Assorted Mithai Box", price: 799, weight: 1000, category: "Sweet Gift Boxes", art: "assorted", file: "product-assorted-mithai.webp", rating: "5.0", badge: "Gift favorite", description: "A joyful mix of sweet favorites, thoughtfully gathered in one box." },
  { id: "pista-roll", name: "Pista Rose Roll", price: 429, weight: 500, category: "Dry Fruit Sweets", art: "new", file: "hero-indian-sweets (1).webp", rating: "4.8", badge: "New", description: "A pretty little roll for a table that calls for something different." },
  { id: "kesar-peda", name: "Kesar Peda", price: 379, weight: 500, category: "Milk Sweets", art: "pak", file: "sweet-specialties.webp", rating: "4.7", badge: "New", description: "A festive, bite-sized favorite for sharing with friends and family." },
  { id: "cham-cham", name: "Cham Cham", price: 329, weight: 500, category: "Bengali Sweets", art: "rasgulla", file: "new-sweet-04.webp", rating: "4.8", badge: "New", description: "A cheerful Bengali-inspired treat for a sweet occasion." },
  { id: "anjeer-bites", name: "Anjeer Bites", price: 649, weight: 500, category: "Dry Fruit Sweets", art: "dry", file: "category-dry-fruit-sweets.webp", rating: "4.9", badge: "New", description: "A naturally inspired fruit-and-nut style bite for sharing." },
  { id: "festival-assortment", name: "Festival Assortment", price: 899, weight: 1000, category: "Festival Specials", art: "assorted", file: "new-sweet-03.webp", rating: "4.9", badge: "New", description: "An abundant mix to make your next gathering feel more festive." },
  { id: "coconut-barfi", name: "Coconut Barfi", price: 299, weight: 500, category: "Traditional Sweets", art: "new", file: "category-milk-sweets.webp", rating: "4.6", badge: "New", description: "A familiar square-shaped treat for a little everyday sweetness." }
];

const gifts = [
  { name: "Celebration Gift Box", tag: "A happy little surprise", description: "A colorful assortment to make birthdays, visits, and gatherings feel special.", file: "gift-box-celebration.webp" },
  { name: "Premium Dry Fruit Hamper", tag: "A thoughtful gesture", description: "A polished collection for the people you want to make feel remembered.", file: "category-sweet-gift-boxes.webp" },
  { name: "Traditional Mithai Collection", tag: "Made for sharing", description: "Bring familiar favorites together for a table full of conversation.", file: "gift-box-traditional.webp" }
];

const cart = new Map();
const wishlist = new Set();
let activeCategory = "All";
let wishlistOnly = false;
let searchTerm = "";
let toastTimer;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const formatPrice = value => `₹${Math.round(value).toLocaleString("en-IN")}`;
const getProduct = id => products.find(product => product.id === id);
const getUnitPrice = (product, weight) => product.price * weight / product.weight;
const getVariantPrice = (product, weight) => Math.round(getUnitPrice(product, weight));
const artElement = (product, extraClass = "", eager = false) => {
  if (product.file) {
    return `<div class="product-art product-art--photo ${extraClass}">
      <img src="${IMAGE_BASE}/${product.file}" alt="${product.name}"${eager ? "" : ' loading="lazy"'}>
    </div>`;
  }
  return `<div class="product-art art-${product.art} ${extraClass}" role="img" aria-label="Illustrated placeholder for ${product.name}">
    <span class="art-object"></span><span class="art-sparkle sparkle-one">✦</span><span class="art-sparkle sparkle-two">✳</span>
  </div>`;
};

function renderCategories() {
  $("#categoryGrid").innerHTML = categories.map(category => `
    <article class="category-card">
      <div class="category-art category-art--photo">
        <img src="${IMAGE_BASE}/${category.file}" alt="${category.name} collection" loading="lazy">
      </div>
      <div class="category-card-copy"><h3>${category.name}</h3><p>${category.description}</p><a href="#bestsellers" data-category-link="${category.name}">Shop Now →</a></div>
    </article>`).join("");
  $("#filterChips").innerHTML = `<button class="filter-chip active" type="button" data-filter="All">All sweets</button>
    ${categories.map(category => `<button class="filter-chip" type="button" data-filter="${category.name}">${category.name}</button>`).join("")}
    <button class="filter-chip wishlist-filter" type="button" data-filter="Wishlist">♡ Wishlist</button>`;
  $("#giftGrid").innerHTML = gifts.map((gift, index) => `
    <article class="gift-card">
      ${gift.file
        ? `<div class="gift-art gift-art--photo"><img src="${IMAGE_BASE}/${gift.file}" alt="${gift.name}" loading="lazy"></div>`
        : `<div class="gift-art art-gift-${index + 1}" role="img" aria-label="Illustrated placeholder for ${gift.name}"><div class="gift-box-illustration"></div><span class="gift-mini"></span></div>`}
      <div class="gift-card-copy"><p>${gift.tag}</p><h3>${gift.name}</h3><span>${gift.description}</span><a class="text-link" href="#bestsellers" data-gift-link>Shop Collection <span aria-hidden="true">→</span></a></div>
    </article>`).join("");
}

function productCard(product) {
  const defaultWeight = product.weight;
  const saved = wishlist.has(product.id);
  return `<article class="product-card" data-product-card="${product.id}" data-category="${product.category}" data-name="${product.name.toLowerCase()}">
    <div class="product-visual">
      ${artElement(product)}
    </div>
    <div class="product-info">
      <div class="product-topline">
        <h3>${product.name}</h3>
        <button class="wishlist-button ${saved ? "is-active" : ""}" type="button" data-wishlist="${product.id}" aria-label="${saved ? "Remove" : "Add"} ${product.name} ${saved ? "from" : "to"} wishlist" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button>
      </div>
      <div class="product-meta">
        <p class="product-category">${product.category}</p>
        <span class="product-rating" aria-label="${product.rating} out of 5 demo rating">★ ${product.rating} <span>(demo)</span></span>
      </div>
      ${product.badge ? `<span class="product-badge ${product.badge === "New" ? "sale" : ""}">${product.badge}</span>` : ""}
      <p class="product-price" data-price-for="${product.id}">${formatPrice(product.price)} <small>/ ${product.weight >= 1000 ? `${product.weight / 1000}kg` : `${product.weight}g`}</small></p>
      <label class="sr-only" for="weight-${product.id}">Choose weight for ${product.name}</label>
      <select class="variant-select" id="weight-${product.id}" data-weight-select="${product.id}" aria-label="Choose weight for ${product.name}">
        ${[250, 500, 1000].map(weight => `<option value="${weight}" ${weight === defaultWeight ? "selected" : ""}>${weight >= 1000 ? `${weight / 1000}kg` : `${weight}g`} · ${formatPrice(getVariantPrice(product, weight))}</option>`).join("")}
      </select>
      <div class="product-actions">
        <button class="add-cart-button" type="button" data-add-cart="${product.id}">Add to Cart · <span data-add-price="${product.id}">${formatPrice(product.price)}</span></button>
        <button class="quick-view-button" type="button" data-quick-view="${product.id}">Quick view</button>
      </div>
    </div>
  </article>`;
}

function renderProducts() {
  const best = products.slice(0, 8);
  const arrivals = products.slice(8);
  $("#bestSellerGrid").innerHTML = best.map(productCard).join("");
  $("#newArrivalGrid").innerHTML = arrivals.map(productCard).join("");
  applyFilters();
}

function updateVariant(productId, select) {
  const product = getProduct(productId);
  if (!product) return;
  const price = getVariantPrice(product, Number(select.value));
  const card = select.closest(".product-card");
  const priceEl = $(`[data-price-for="${productId}"]`, card);
  const addPrice = $(`[data-add-price="${productId}"]`, card);
  priceEl.innerHTML = `${formatPrice(price)} <small>/ ${Number(select.value) >= 1000 ? `${Number(select.value) / 1000}kg` : `${select.value}g`}</small>`;
  addPrice.textContent = formatPrice(price);
}

function applyFilters() {
  const sortBy = $("#sortProducts").value;
  const allCards = $$(".product-card");
  let visibleBest = 0;
  let visibleProducts = 0;
  allCards.forEach(card => {
    const product = getProduct(card.dataset.productCard);
    const matchesText = !searchTerm || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(searchTerm);
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesWishlist = !wishlistOnly || wishlist.has(product.id);
    const visible = matchesText && matchesCategory && matchesWishlist;
    card.hidden = !visible;
    if (visible) visibleProducts++;
    if (visible && card.closest("#bestSellerGrid")) visibleBest++;
  });
  const bestGrid = $("#bestSellerGrid");
  const order = [...bestGrid.querySelectorAll(".product-card")];
  if (sortBy !== "featured") {
    order.sort((a, b) => {
      const pa = getProduct(a.dataset.productCard);
      const pb = getProduct(b.dataset.productCard);
      if (sortBy === "price-low") return pa.price / pa.weight - pb.price / pb.weight;
      if (sortBy === "price-high") return pb.price / pb.weight - pa.price / pa.weight;
      return pa.name.localeCompare(pb.name);
    }).forEach(card => bestGrid.append(card));
  } else {
    order.sort((a, b) => products.findIndex(p => p.id === a.dataset.productCard) - products.findIndex(p => p.id === b.dataset.productCard)).forEach(card => bestGrid.append(card));
  }
  $("#emptyProducts").hidden = visibleProducts > 0;
  $$(".filter-chip").forEach(chip => {
    chip.classList.toggle("active", chip.dataset.filter === (wishlistOnly ? "Wishlist" : activeCategory));
    if (chip.dataset.filter === "Wishlist") chip.setAttribute("aria-pressed", String(wishlistOnly));
  });
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function renderCart() {
  const cartItems = $("#cartItems");
  const entries = [...cart.values()];
  const itemCount = entries.reduce((sum, item) => sum + item.quantity, 0);
  const total = entries.reduce((sum, item) => sum + item.price * item.quantity, 0);
  $("#cartCount").textContent = itemCount;
  $("#drawerCartCount").textContent = `(${itemCount})`;
  $("#cartTotal").textContent = formatPrice(total);
  const checkoutTotal = $("#checkoutTotal");
  const checkoutLines = $("#checkoutLines");
  if (checkoutTotal) checkoutTotal.textContent = formatPrice(total);
  if (checkoutLines) checkoutLines.textContent = entries.map(item => `${item.name} (${item.weight >= 1000 ? `${item.weight / 1000}kg` : `${item.weight}g`}) × ${item.quantity}`).join(" · ");
  $("#cartEmpty").classList.toggle("is-visible", entries.length === 0);
  $("#cartFooter").classList.toggle("is-hidden", entries.length === 0);
  cartItems.innerHTML = entries.map(item => {
    const product = getProduct(item.id);
    const artMarkup = product && product.file
      ? `<div class="cart-item-art cart-item-art--photo"><img src="${IMAGE_BASE}/${product.file}" alt="${item.name}" loading="lazy"></div>`
      : `<div class="cart-item-art ${product ? `art-${product.art}` : ""}" role="img" aria-label="Illustrated ${item.name} placeholder"><span></span></div>`;
    return `<article class="cart-item" data-cart-key="${item.key}">
      ${artMarkup}
      <div class="cart-item-info"><h3>${item.name}</h3><p>${item.weight >= 1000 ? `${item.weight / 1000}kg` : `${item.weight}g`} · ${formatPrice(item.price)} each</p>
        <div class="quantity-control"><button type="button" data-quantity="-1" data-key="${item.key}" aria-label="Decrease ${item.name} quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="1" data-key="${item.key}" aria-label="Increase ${item.name} quantity">+</button></div>
      </div>
      <div class="cart-item-end"><span>${formatPrice(item.price * item.quantity)}</span><button type="button" class="remove-item" data-remove="${item.key}">Remove</button></div>
    </article>`;
  }).join("");
}

function openCart() {
  $("#overlay").classList.add("is-visible");
  $("#cartDrawer").classList.add("is-open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  $("#drawerClose")?.focus();
}

function closeCart() {
  $("#overlay").classList.remove("is-visible");
  $("#cartDrawer").classList.remove("is-open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
  if (!$(".modal-layer.is-open")) document.body.classList.remove("no-scroll");
}

function openModal(layer) {
  layer.classList.add("is-open");
  layer.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  const closeButton = $(".modal-close", layer);
  if (closeButton) closeButton.focus();
}

function closeModal(layer) {
  layer.classList.remove("is-open");
  layer.setAttribute("aria-hidden", "true");
  if (!$(".modal-layer.is-open") && !$("#cartDrawer").classList.contains("is-open")) document.body.classList.remove("no-scroll");
}

function openQuickView(id) {
  const product = getProduct(id);
  if (!product) return;
  const layer = $("#quickViewLayer");
  $("#quickViewContent").innerHTML = `<div class="quick-view-content">
    ${artElement(product, "", true)}
    <div class="quick-view-copy"><p class="eyebrow">A sweet favorite</p><h2 id="quickViewTitle">${product.name}</h2><p class="product-category">${product.category} · ★ ${product.rating} demo rating</p><p>${product.description}</p><p class="product-price" data-quick-price>${formatPrice(product.price)} <small>/ ${product.weight >= 1000 ? `${product.weight / 1000}kg` : `${product.weight}g`}</small></p>
    <label class="sr-only" for="quickWeight">Choose weight</label><select class="variant-select" id="quickWeight">${[250, 500, 1000].map(weight => `<option value="${weight}" ${weight === product.weight ? "selected" : ""}>${weight >= 1000 ? `${weight / 1000}kg` : `${weight}g`} · ${formatPrice(getVariantPrice(product, weight))}</option>`).join("")}</select>
    <button class="add-cart-button" type="button" data-add-cart="${product.id}" data-quick-add="${product.id}">Add to Cart · <span data-quick-add-price>${formatPrice(product.price)}</span></button></div></div>`;
  openModal(layer);
}

function addToCart(productId, weight) {
  const product = getProduct(productId);
  if (!product) return;
  const key = `${productId}:${weight}`;
  const existing = cart.get(key);
  cart.set(key, { key, id: productId, name: product.name, weight, price: getVariantPrice(product, weight), quantity: existing ? existing.quantity + 1 : 1 });
  renderCart();
  showToast(`${product.name} added to your demo cart`);
}

function setCategory(category) {
  wishlistOnly = false;
  activeCategory = category;
  applyFilters();
}

function setSearch(value) {
  searchTerm = value.trim().toLowerCase();
  applyFilters();
}

renderCategories();
renderProducts();
renderCart();

$("#menuToggle").addEventListener("click", event => {
  const isOpen = event.currentTarget.getAttribute("aria-expanded") === "true";
  event.currentTarget.setAttribute("aria-expanded", String(!isOpen));
  event.currentTarget.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  $("#primaryNav").classList.toggle("is-open", !isOpen);
});

$$(".primary-nav a").forEach(link => link.addEventListener("click", () => {
  $("#primaryNav").classList.remove("is-open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
  $("#menuToggle").setAttribute("aria-label", "Open navigation menu");
}));

$("#searchToggle").addEventListener("click", () => {
  const search = $("#headerSearch");
  const opening = !search.classList.contains("is-open");
  search.classList.toggle("is-open", opening);
  if (opening) $("#searchInput").focus();
  else setSearch("");
});
$("#searchClose").addEventListener("click", () => {
  $("#headerSearch").classList.remove("is-open");
  $("#searchInput").value = "";
  setSearch("");
  $("#searchToggle").focus();
});
$("#headerSearch").addEventListener("submit", event => {
  event.preventDefault();
  setSearch($("#searchInput").value);
  $("#bestsellers").scrollIntoView({ behavior: "smooth" });
  $("#headerSearch").classList.remove("is-open");
});
$("#searchInput").addEventListener("input", event => setSearch(event.currentTarget.value));
$("#accountButton").addEventListener("click", () => showToast("Demo account interface — no sign-in is available."));
$("#whatsappButton").addEventListener("click", () => showToast("WhatsApp chat is not connected in this demo."));
$("#wishlistShortcut").addEventListener("click", () => {
  if (wishlist.size === 0) {
    showToast("Tap the heart on a sweet to add it to your wishlist.");
    $("#bestsellers").scrollIntoView({ behavior: "smooth" });
    return;
  }
  wishlistOnly = true;
  activeCategory = "All";
  applyFilters();
  $("#bestsellers").scrollIntoView({ behavior: "smooth" });
});
$("#cartToggle").addEventListener("click", openCart);
$("#overlay").addEventListener("click", closeCart);
$$("[data-close-drawer]").forEach(button => button.addEventListener("click", closeCart));
$("#cartItems").addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) {
    const item = cart.get(quantityButton.dataset.key);
    if (!item) return;
    item.quantity += Number(quantityButton.dataset.quantity);
    if (item.quantity <= 0) cart.delete(item.key);
    renderCart();
  }
  if (removeButton) {
    cart.delete(removeButton.dataset.remove);
    renderCart();
  }
});

document.addEventListener("click", event => {
  const filter = event.target.closest("[data-filter]");
  const categoryLink = event.target.closest("[data-category-link]");
  const giftLink = event.target.closest("[data-gift-link]");
  const wishlistButton = event.target.closest("[data-wishlist]");
  const quickViewButton = event.target.closest("[data-quick-view]");
  const addButton = event.target.closest("[data-add-cart]");
  const closeButton = event.target.closest("[data-close-modal]");
  if (filter) {
    if (filter.dataset.filter === "Wishlist") {
      wishlistOnly = !wishlistOnly;
      activeCategory = "All";
      if (wishlistOnly && wishlist.size === 0) showToast("Your wishlist is empty. Tap a heart to save a sweet.");
      applyFilters();
    } else setCategory(filter.dataset.filter);
  }
  if (categoryLink) {
    setCategory(categoryLink.dataset.categoryLink);
    if (categoryLink.closest(".primary-nav")) {
      $("#primaryNav").classList.remove("is-open");
      $("#menuToggle").setAttribute("aria-expanded", "false");
    }
  }
  if (giftLink) setCategory("Sweet Gift Boxes");
  if (wishlistButton) {
    const id = wishlistButton.dataset.wishlist;
    if (wishlist.has(id)) wishlist.delete(id);
    else wishlist.add(id);
    const product = getProduct(id);
    $$(`[data-wishlist="${id}"]`).forEach(button => {
      const saved = wishlist.has(id);
      button.classList.toggle("is-active", saved);
      button.textContent = saved ? "♥" : "♡";
      button.setAttribute("aria-pressed", String(saved));
      button.setAttribute("aria-label", `${saved ? "Remove" : "Add"} ${product.name} ${saved ? "from" : "to"} wishlist`);
    });
    applyFilters();
  }
  if (quickViewButton) openQuickView(quickViewButton.dataset.quickView);
  if (addButton) {
    const id = addButton.dataset.addCart;
    const select = addButton.closest(".product-card")?.querySelector(`[data-weight-select="${id}"]`) || $("#quickWeight");
    const product = getProduct(id);
    addToCart(id, select ? Number(select.value) : product.weight);
  }
  if (closeButton) closeModal(closeButton.closest(".modal-layer"));
  const layer = event.target.classList?.contains("modal-layer") ? event.target : null;
  if (layer) closeModal(layer);
});

document.addEventListener("change", event => {
  if (event.target.matches("[data-weight-select]")) updateVariant(event.target.dataset.weightSelect, event.target);
  if (event.target.id === "sortProducts") applyFilters();
  if (event.target.id === "quickWeight") {
    const productId = $("[data-quick-add]")?.dataset.quickAdd;
    const product = getProduct(productId);
    if (!product) return;
    const price = getVariantPrice(product, Number(event.target.value));
    $("[data-quick-price]").innerHTML = `${formatPrice(price)} <small>/ ${Number(event.target.value) >= 1000 ? `${Number(event.target.value) / 1000}kg` : `${event.target.value}g`}</small>`;
    $("[data-quick-add-price]").textContent = formatPrice(price);
  }
});

$("#checkoutButton").addEventListener("click", () => {
  closeCart();
  $("#checkoutContent").innerHTML = `<p class="eyebrow">A demo experience</p><h2 id="checkoutTitle">Demo checkout</h2><p class="checkout-intro">No payment is collected and no real order is placed.</p><form id="checkoutForm"><label>Customer name<input name="name" autocomplete="name" required></label><div class="form-row"><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Phone<input name="phone" type="tel" autocomplete="tel" required></label></div><label>Delivery address<textarea name="address" rows="3" autocomplete="street-address" required></textarea></label><div class="checkout-summary"><span>Demo order summary</span><b id="checkoutTotal">${formatPrice([...cart.values()].reduce((sum, item) => sum + item.price * item.quantity, 0))}</b><small id="checkoutLines">${[...cart.values()].map(item => `${item.name} (${item.weight >= 1000 ? `${item.weight / 1000}kg` : `${item.weight}g`}) × ${item.quantity}`).join(" · ")}</small></div><button class="button checkout-submit" type="submit">Place demo order <span>→</span></button></form>`;
  openModal($("#checkoutLayer"));
});

$("#checkoutLayer").addEventListener("submit", event => {
  if (event.target.id !== "checkoutForm") return;
  event.preventDefault();
  if (!event.target.reportValidity()) return;
  const total = [...cart.values()].reduce((sum, item) => sum + item.price * item.quantity, 0);
  $("#checkoutContent").innerHTML = `<div class="order-success"><span class="order-success-icon">✓</span><p class="eyebrow">Demo order complete</p><h2 id="checkoutTitle">Thanks for playing along!</h2><p>Your illustrative order total was <b>${formatPrice(total)}</b>. No order or payment has been processed.</p><button class="button" type="button" data-finish-order>Continue exploring</button></div>`;
  cart.clear();
  renderCart();
});

document.addEventListener("click", event => {
  if (event.target.closest("[data-finish-order]")) closeModal($("#checkoutLayer"));
});

$("#newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  $("#newsletterMessage").textContent = "Thanks! Your demo subscription is confirmed.";
  form.reset();
});

$("#contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  $("#contactMessage").textContent = "Thank you! Your demo message has been recorded on this page only.";
  form.reset();
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if ($("#cartDrawer").classList.contains("is-open")) closeCart();
  $$(".modal-layer.is-open").forEach(closeModal);
  $("#primaryNav").classList.remove("is-open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
  if ($("#headerSearch").classList.contains("is-open")) $("#searchClose").click();
});

