const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const filterTabs = document.querySelectorAll("[data-filter]");
const productGrid = document.querySelector("[data-product-grid]");
const categoryLinks = document.querySelectorAll("[data-category-link]");
const form = document.querySelector("[data-appointment-form]");
const formStatus = document.querySelector("[data-form-status]");

const WHATSAPP_NUMBER = "917792807693";

const fallbackProducts = [
  {
    id: "seed-solstice-ring",
    name: "Solstice Ring",
    category: "rings",
    material: "18k Yellow Gold",
    price: "Rs. 92,000",
    description: "A refined solitaire ring with a warm polished setting.",
    imageUrl:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "seed-luna-pendant",
    name: "Luna Pendant",
    category: "necklaces",
    material: "Freshwater Pearl",
    price: "Rs. 48,500",
    description: "A pearl pendant made for clean everyday styling.",
    imageUrl:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "seed-celeste-drops",
    name: "Celeste Drops",
    category: "earrings",
    material: "White Topaz",
    price: "Rs. 36,000",
    description: "Drop earrings with soft light and a crisp silhouette.",
    imageUrl:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "seed-mirage-chain",
    name: "Mirage Chain",
    category: "necklaces",
    material: "Polished Gold",
    price: "Rs. 64,000",
    description: "A luminous gold chain designed for layering.",
    imageUrl:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80"
  }
];

let activeFilter = "all";
let productData = fallbackProducts;

const updateHeader = () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 24);
};

const createText = (tagName, className, text) => {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text;
  return element;
};

const attachImageFallback = (image) => {
  image.addEventListener("error", () => {
    image.style.opacity = "0";
  });
};

const formatPrice = (price) => {
  if (typeof price === "number") {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(price);
  }

  return price || "Price on request";
};

const normalizeCategory = (category) => {
  if (!category) return "uncategorized";
  if (typeof category === "string") return category.toLowerCase();
  if (category.current) return String(category.current).toLowerCase();
  return String(category).toLowerCase();
};

const getProductImageUrl = (imageUrl) => {
  if (!imageUrl) return "";
  if (imageUrl.includes("cdn.sanity.io")) return `${imageUrl}?auto=format&w=900&q=80`;
  return imageUrl;
};

const buildWhatsAppLink = (product) => {
  const message = [
    `Hi, I am interested in ${product.name}.`,
    `Category: ${product.category}`,
    `Price: ${formatPrice(product.price)}`,
    "Please share more details."
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

const normalizeProduct = (product) => {
  return {
    id: product._id || product.id || product.name,
    name: product.name || "Untitled Jewellery",
    category: normalizeCategory(product.category),
    material: product.material || "",
    price: product.price,
    description: product.description || "",
    imageUrl: getProductImageUrl(product.imageUrl),
    available: product.available !== false
  };
};

const renderProducts = () => {
  if (!productGrid) return;

  const productsToShow = productData
    .map(normalizeProduct)
    .filter((product) => product.available)
    .filter((product) => activeFilter === "all" || product.category === activeFilter);

  productGrid.textContent = "";

  if (!productsToShow.length) {
    productGrid.append(createText("p", "empty-state", "No products in this category yet."));
    return;
  }

  productsToShow.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.category = product.category;

    const media = document.createElement("div");
    media.className = "product-media";

    const image = document.createElement("img");
    image.src = product.imageUrl;
    image.alt = product.name;
    attachImageFallback(image);

    const inquireButton = document.createElement("a");
    inquireButton.className = "quick-add whatsapp-quick-link";
    inquireButton.href = buildWhatsAppLink(product);
    inquireButton.target = "_blank";
    inquireButton.rel = "noopener";
    inquireButton.setAttribute("aria-label", `Inquire about ${product.name} on WhatsApp`);
    inquireButton.innerHTML = '<i data-lucide="message-circle"></i>';

    media.append(image, inquireButton);

    const info = document.createElement("div");
    info.className = "product-info";
    info.append(
      createText("p", "", product.material || product.category),
      createText("h3", "", product.name),
      createText("span", "", formatPrice(product.price))
    );

    if (product.description) {
      info.append(createText("small", "product-description", product.description));
    }

    const inquireLink = document.createElement("a");
    inquireLink.className = "product-inquiry-link";
    inquireLink.href = buildWhatsAppLink(product);
    inquireLink.target = "_blank";
    inquireLink.rel = "noopener";
    inquireLink.innerHTML = '<i data-lucide="message-circle"></i><span>Inquire on WhatsApp</span>';
    info.append(inquireLink);

    card.append(media, info);
    productGrid.append(card);
  });

  if (window.lucide) window.lucide.createIcons();
};

const loadProducts = async () => {
  renderProducts();

  try {
    const response = await fetch("/api/products");
    const data = await response.json();
    if (response.ok && Array.isArray(data.products) && data.products.length) {
      productData = data.products;
      renderProducts();
    }
  } catch (error) {
    renderProducts();
  }
};

const setFilter = (filter = "all") => {
  activeFilter = filter;

  filterTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.filter === filter);
  });

  renderProducts();
};

window.addEventListener("scroll", updateHeader);
updateHeader();

menuToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("open");
  header?.classList.toggle("nav-open", Boolean(isOpen));
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    nav.classList.remove("open");
    header?.classList.remove("nav-open");
  }
});

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => setFilter(tab.dataset.filter));
});

categoryLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const category = link.dataset.categoryLink;
    window.setTimeout(() => setFilter(category), 120);
  });
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const interest = formData.get("interest") || "jewellery";
  const name = formData.get("name") || "a customer";
  const email = formData.get("email") || "";
  const message = `Hi, I am ${name}. I am interested in ${interest}. My email is ${email}. Please help me book a viewing.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  form.reset();
  if (formStatus) {
    formStatus.textContent = "WhatsApp opened with your appointment request.";
  }
});

document.querySelectorAll("img").forEach((image) => {
  attachImageFallback(image);
});

loadProducts();

if (window.lucide) {
  window.lucide.createIcons();
}
