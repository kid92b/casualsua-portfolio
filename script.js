const products = [
  {
    id: "stone_hoodie_black",
    category: "hoodie",
    isNew: true,
    priceEUR: 230,
    sizes: ["S", "M", "L", "XL"],
    imageUrl:
      "https://u-niform.com.ua/cdn/shop/files/1_8cc1c070-df4b-4ee8-9721-daf475bef357.png?v=1735549862&width=2080"
  },
  {
    id: "cargo_pants_sand",
    category: "pants",
    isNew: true,
    priceEUR: 190,
    sizes: ["S", "M", "L"],
    imageUrl:
      "https://u-niform.com.ua/cdn/shop/files/1_e367ba62-e3e7-4f61-a3a2-9e0e269b704f.png?v=1761575208&width=2080"
  },
  {
    id: "logo_tee_white",
    category: "tshirt",
    isNew: false,
    priceEUR: 90,
    sizes: ["M", "L", "XL"],
    imageUrl:
      "https://u-niform.com.ua/cdn/shop/files/213123.png?v=1761316794&width=2080"
  },
  {
    id: "tech_jacket_night",
    category: "outerwear",
    isNew: false,
    priceEUR: 320,
    sizes: ["S", "M", "L"],
    imageUrl:
      "https://u-niform.com.ua/cdn/shop/files/1_3add30d9-4377-40a2-8da1-0d2c14e95647.png?v=1761230363&width=2080"
  }
];

const translations = {
  uk: {
    nav: { home: "Головна", shop: "Магазин", about: "Про бренд", contact: "Контакти" },
    hero: {
      kicker: "Преміальний streetwear з Telegram та Instagram",
      title: "Капсульні дропи, які не носять всі підряд",
      subtitle:
        "CASUALSUA — селекція преміальних брендів, лімітовані позиції та тільки перевірений оригінал. Жодного масмаркету, тільки речі, які хочеться носити роками.",
      cta: "Перейти в магазин",
      secondary: "Дізнатись про бренд",
      meta: {
        shipping: "Відправка з ЄС та України, трек по кожному замовленню",
        limited: "Лімітовані дропи, без дозапуску колекцій"
      },
      imageLabel: "editorial drop",
      curated: "curated selection",
      stat: {
        support: "підтримка в Telegram",
        days: "днів доставка по Європі"
      }
    },
    new: {
      title: "Новий дроп",
      subtitle: "Лімітована капсула худі, тішок та курток у casual-силуетах."
    },
    shop: {
      title: "Магазин",
      subtitle: "Обрані позиції з нашого Telegram та Instagram-каналу."
    },
    filters: {
      category: "Категорія",
      all: "Усе",
      hoodies: "Худі",
      tshirts: "Футболки",
      outerwear: "Куртки",
      pants: "Штани",
      sort: "Сортування",
      sortNew: "Спочатку нові",
      sortLow: "Від дешевших",
      sortHigh: "Від дорожчих"
    },
    about: {
      title: "Про CASUALSUA",
      p1: "CASUALSUA — кураторський проєкт, який переносить атмосферу футбольної casual-культури і преміального streetwear з Telegram на повноцінний сайт.",
      p2: "Кожна річ проходить ручну перевірку, а підбір колекції — це мікс актуальних силуетів, оригінальних матеріалів та чистої класики.",
      p3: "Ми не женемося за логотипами. Нам важливо, як річ сидить у реальному фіті — тому в магазині тільки перевірені позиції.",
      cardTitle: "Де нас знайти",
      item1: "Telegram: @casualsua — актуальні дропи",
      item2: "Instagram: daily looks, архів, фіти",
      item3: "Відправка по Україні та ЄС"
    },
    contact: {
      title: "Замовлення та співпраця",
      subtitle:
        "Напишіть нам у Telegram або скористайтесь формою — ми підберемо розмір, зробимо додаткові фото і допоможемо з замовленням."
    },
    form: {
      name: "Ім'я",
      phone: "Телефон",
      message: "Повідомлення",
      send: "Відправити"
    },
    cart: {
      title: "Кошик",
      empty: "Ваш кошик порожній.",
      total: "Сума",
      checkout: "Оформити замовлення"
    },
    products: {
      stone_hoodie_black: { name: "Stone Hoodie Black" },
      cargo_pants_sand: { name: "Cargo Pants Sand" },
      logo_tee_white: { name: "Logo Tee White" },
      tech_jacket_night: { name: "Tech Jacket Night" }
    }
  },
  en: {
    nav: { home: "Home", shop: "Shop", about: "About", contact: "Contacts" },
    hero: {
      kicker: "Premium streetwear from Telegram and Instagram",
      title: "Capsule drops that not everyone wears",
      subtitle:
        "CASUALSUA is a curated selection of premium brands, limited pieces, and only verified originals. No mass market—just garments you want to wear for years.",
      cta: "Go to shop",
      secondary: "Learn about the brand",
      meta: {
        shipping: "Shipping from EU and Ukraine, tracking for every order",
        limited: "Limited drops, no reruns of collections"
      },
      imageLabel: "editorial drop",
      curated: "curated selection",
      stat: {
        support: "Telegram support",
        days: "days delivery in Europe"
      }
    },
    new: {
      title: "New drop",
      subtitle: "Limited capsule of hoodies, tees, and jackets in casual silhouettes."
    },
    shop: {
      title: "Shop",
      subtitle: "Selected pieces from our Telegram and Instagram channel."
    },
    filters: {
      category: "Category",
      all: "All",
      hoodies: "Hoodies",
      tshirts: "T-shirts",
      outerwear: "Outerwear",
      pants: "Pants",
      sort: "Sort",
      sortNew: "Newest first",
      sortLow: "Price: Low to High",
      sortHigh: "Price: High to Low"
    },
    about: {
      title: "About CASUALSUA",
      p1: "CASUALSUA is a curator project bringing football casual culture and premium streetwear from Telegram to a full website.",
      p2: "Every piece is hand-checked; the collection mix is about current silhouettes, original materials, and pure classics.",
      p3: "We don’t chase logos. Fit in real life matters—only vetted pieces make it to the shop.",
      cardTitle: "Where to find us",
      item1: "Telegram: @casualsua — latest drops",
      item2: "Instagram: daily looks, archive, fits",
      item3: "Shipping across Ukraine and EU"
    },
    contact: {
      title: "Orders and collaborations",
      subtitle:
        "Message us on Telegram or use the form — we’ll help with sizing, extra photos, and placing your order."
    },
    form: {
      name: "Name",
      phone: "Phone",
      message: "Message",
      send: "Send"
    },
    cart: {
      title: "Cart",
      empty: "Your cart is empty.",
      total: "Total",
      checkout: "Checkout"
    },
    products: {
      stone_hoodie_black: { name: "Stone Hoodie Black" },
      cargo_pants_sand: { name: "Cargo Pants Sand" },
      logo_tee_white: { name: "Logo Tee White" },
      tech_jacket_night: { name: "Tech Jacket Night" }
    }
  },
  pl: {
    nav: { home: "Strona główna", shop: "Sklep", about: "O marce", contact: "Kontakt" },
    hero: {
      kicker: "Premium streetwear z Telegrama i Instagrama",
      title: "Kapsułowe dropy, których nie noszą wszyscy",
      subtitle:
        "CASUALSUA to selekcja marek premium, limitowane pozycje i tylko sprawdzony oryginał. Zero mass marketu — tylko rzeczy, które chcesz nosić latami.",
      cta: "Przejdź do sklepu",
      secondary: "Poznaj markę",
      meta: {
        shipping: "Wysyłka z UE i Ukrainy, tracking do każdego zamówienia",
        limited: "Limitowane dropy, bez ponownych kolekcji"
      },
      imageLabel: "editorial drop",
      curated: "curated selection",
      stat: {
        support: "wsparcie w Telegramie",
        days: "dni dostawa w Europie"
      }
    },
    new: {
      title: "Nowy drop",
      subtitle: "Limitowana kapsuła bluz, t-shirtów i kurtek w casualowych sylwetkach."
    },
    shop: {
      title: "Sklep",
      subtitle: "Wybrane pozycje z naszego kanału Telegram i Instagram."
    },
    filters: {
      category: "Kategoria",
      all: "Wszystko",
      hoodies: "Bluzy",
      tshirts: "T-shirty",
      outerwear: "Kurtki",
      pants: "Spodnie",
      sort: "Sortowanie",
      sortNew: "Najnowsze",
      sortLow: "Od najtańszych",
      sortHigh: "Od najdroższych"
    },
    about: {
      title: "O CASUALSUA",
      p1: "CASUALSUA to projekt kuratorski, który przenosi atmosferę football casuals i premium streetwearu z Telegrama na pełnoprawny serwis.",
      p2: "Każdy element przechodzi ręczną weryfikację; dobór kolekcji to miks aktualnych sylwetek, oryginalnych materiałów i czystej klasyki.",
      p3: "Nie gonimy za logotypami. Liczy się dopasowanie w realu — w sklepie są tylko sprawdzone pozycje.",
      cardTitle: "Gdzie nas znaleźć",
      item1: "Telegram: @casualsua — aktualne dropy",
      item2: "Instagram: daily looks, archiwum, fity",
      item3: "Wysyłka na Ukrainę i do UE"
    },
    contact: {
      title: "Zamówienia i współpraca",
      subtitle:
        "Napisz do nas w Telegramie lub użyj formularza — pomożemy z rozmiarem, dodatkowymi zdjęciami i zamówieniem."
    },
    form: {
      name: "Imię",
      phone: "Telefon",
      message: "Wiadomość",
      send: "Wyślij"
    },
    cart: {
      title: "Koszyk",
      empty: "Twój koszyk jest pusty.",
      total: "Suma",
      checkout: "Złóż zamówienie"
    },
    products: {
      stone_hoodie_black: { name: "Bluza Stone Hoodie Black" },
      cargo_pants_sand: { name: "Spodnie Cargo Sand" },
      logo_tee_white: { name: "Koszulka Logo White" },
      tech_jacket_night: { name: "Kurtka Tech Night" }
    }
  }
};

function getNestedTranslation(lang, key) {
  const parts = key.split(".");
  let current = translations[lang];
  for (const part of parts) {
    if (!current || typeof current !== "object") return null;
    current = current[part];
  }
  return typeof current === "string" ? current : null;
}

function applyTranslations(lang) {
  if (!translations[lang]) lang = "uk";
  currentLanguage = lang;
  document.documentElement.lang = lang;
  localStorage.setItem("language", lang);

  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = getNestedTranslation(lang, key);
    if (value) {
      el.textContent = value;
    }
  });

  renderGrids();
}

let currentLanguage = "uk";
let currentCategory = "all";
let currentSort = "new";

let cart = [];
const CART_STORAGE_KEY = "casualsua_cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    cart = raw ? JSON.parse(raw) : [];
  } catch (e) {
    cart = [];
  }
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function getProductById(id) {
  return products.find((p) => p.id === id);
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("toast--visible");
  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
  }
  toastTimeoutId = setTimeout(() => {
    toastEl.classList.remove("toast--visible");
  }, 2200);
}

function addToCart(productId) {
  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ productId, qty: 1 });
  }
  saveCart();
  renderCart();

  const msg =
    currentLanguage === "uk"
      ? "Додано в кошик"
      : currentLanguage === "pl"
      ? "Dodano do koszyka"
      : "Added to cart";

  showToast(msg);
}

function changeCartQty(productId, delta) {
  const item = cart.find((i) => i.productId === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.productId !== productId);
  }
  saveCart();
  renderCart();
}

function openCart() {
  if (!cartDrawer || !cartOverlay) return;
  cartDrawer.classList.add("cart--open");
  cartOverlay.classList.add("cart-overlay--visible");
}

function closeCart() {
  if (!cartDrawer || !cartOverlay) return;
  cartDrawer.classList.remove("cart--open");
  cartOverlay.classList.remove("cart-overlay--visible");
}

function renderCart() {
  if (!cartItemsEl || !cartEmptyEl || !cartTotalEl || !cartCountEl) return;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = "";
    cartEmptyEl.style.display = "block";
    cartTotalEl.textContent = formatPrice(0);
    cartCountEl.textContent = "0";
    return;
  }

  cartEmptyEl.style.display = "none";

  let totalEUR = 0;

  const itemsHtml = cart
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return "";
      totalEUR += product.priceEUR * item.qty;

      const nameKey = `products.${product.id}.name`;
      const title =
        typeof getNestedTranslation === "function"
          ? getNestedTranslation(currentLanguage, nameKey) || product.id
          : product.id;

      return `
        <div class="cart-item">
          <div class="cart-item__image">
            <img src="${product.imageUrl}" alt="${title}">
          </div>
          <div class="cart-item__content">
            <div class="cart-item__title">${title}</div>
            <div class="cart-item__meta">${product.category.toUpperCase()}</div>
            <div class="cart-item__bottom">
              <div class="cart-item__qty">
                <button class="cart-item__btn" data-cart-decrease="${product.id}">−</button>
                <span>${item.qty}</span>
                <button class="cart-item__btn" data-cart-increase="${product.id}">+</button>
              </div>
              <div class="cart-item__price">
                ${formatPrice(product.priceEUR * item.qty)}
              </div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  cartItemsEl.innerHTML = itemsHtml;

  cartTotalEl.textContent = formatPrice(totalEUR);
  cartCountEl.textContent = String(
    cart.reduce((sum, item) => sum + item.qty, 0)
  );

  cartItemsEl.querySelectorAll("[data-cart-decrease]").forEach((btn) => {
    btn.addEventListener("click", () => {
      changeCartQty(btn.getAttribute("data-cart-decrease"), -1);
    });
  });

  cartItemsEl.querySelectorAll("[data-cart-increase]").forEach((btn) => {
    btn.addEventListener("click", () => {
      changeCartQty(btn.getAttribute("data-cart-increase"), 1);
    });
  });
}

function formatPrice(priceEUR) {
  if (currentLanguage === "uk") {
    const value = Math.round(priceEUR * 40); // условный курс для демо
    return value.toLocaleString("uk-UA", {
      style: "currency",
      currency: "UAH",
      maximumFractionDigits: 0
    });
  }

  if (currentLanguage === "pl") {
    return priceEUR.toLocaleString("pl-PL", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0
    });
  }

  return priceEUR.toLocaleString("en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  });
}

function initRevealAnimations() {
  const revealEls = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("reveal--visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16
    }
  );

  revealEls.forEach((el) => {
    if (!el.classList.contains("hero")) {
      observer.observe(el);
    }
  });
}

function renderProductCard(product) {
  const nameKey = `products.${product.id}.name`;
  const title =
    getNestedTranslation(currentLanguage, nameKey) || product.id;
  const price = formatPrice(product.priceEUR);
  const sizesText = product.sizes.join(" / ");
  const badgeText = product.isNew ? "NEW" : "LIMITED";

  return `
    <article class="product-card">
      <a href="product.html?id=${product.id}" class="product-card__link">
        <div class="product-card__image">
          <img src="${product.imageUrl}" alt="${product.id}" loading="lazy" />
          <span class="product-card__badge">${badgeText}</span>
        </div>
        <div class="product-card__body">
          <div class="product-card__top">
            <h3 class="product-card__title">${title}</h3>
            <p class="product-card__brand">CASUALSUA</p>
          </div>
          <div class="product-card__meta">
            <span class="product-card__price">${price}</span>
            <span class="product-card__sizes">${sizesText}</span>
          </div>
        </div>
      </a>
      <div class="product-card__bottom">
        <button
          class="btn btn--outline product-card__btn"
          type="button"
          data-add-to-cart="${product.id}"
        >
          Додати в кошик
        </button>
      </div>
    </article>
  `;
}

function renderGrids() {
  if (!productGridEl && !newGridEl) {
    return;
  }

  if (productGridEl) {
    const filtered = products.filter((product) => {
      if (currentCategory === "all") return true;
      return product.category === currentCategory;
    });

    const sorted = filtered.slice().sort((a, b) => {
      if (currentSort === "priceLow") return a.priceEUR - b.priceEUR;
      if (currentSort === "priceHigh") return b.priceEUR - a.priceEUR;
      if (currentSort === "new") {
        if (a.isNew === b.isNew) return 0;
        return a.isNew ? -1 : 1;
      }
      return 0;
    });

    productGridEl.innerHTML = sorted.map(renderProductCard).join("");
  }

  if (newGridEl) {
    const newItems = products.filter((product) => product.isNew);
    newGridEl.innerHTML = newItems.map(renderProductCard).join("");
  }

  bindAddToCartButtons();

  const productCards = document.querySelectorAll("#productGrid .product-card");
  productCards.forEach((card, index) => {
    card.classList.add("reveal");
    if (index % 3 === 1) {
      card.classList.add("reveal--delay-sm");
    } else if (index % 3 === 2) {
      card.classList.add("reveal--delay-md");
    }
  });

  const newCards = document.querySelectorAll("#newGrid .product-card");
  newCards.forEach((card, index) => {
    card.classList.add("reveal");
    if (index % 2 === 1) {
      card.classList.add("reveal--delay-sm");
    }
  });

  initRevealAnimations();
}

const THEME_KEY = 'theme';
const bodyEl = document.body;
const themeToggleBtn = document.getElementById('themeToggle');
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItemsEl = document.getElementById("cartItems");
const cartEmptyEl = document.getElementById("cartEmpty");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const cartCheckoutBtn = document.getElementById("cartCheckout");
const cartToggleBtn = document.getElementById("cartToggle");
const contactForm = document.getElementById("contactForm");
const toastEl = document.getElementById("toast");
const nav = document.querySelector(".nav");
const navToggleBtn = document.getElementById("navToggle");
const productGridEl = document.getElementById("productGrid");
const newGridEl = document.getElementById("newGrid");
const burger = document.querySelector(".header__burger");
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuOverlay = document.querySelector(".mobile-menu-overlay");
let toastTimeoutId = null;

function bindAddToCartButtons() {
  const buttons = document.querySelectorAll("[data-add-to-cart]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-add-to-cart");
      addToCart(id);
    });
  });
}

function setTheme(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  bodyEl.setAttribute('data-theme', next);
  localStorage.setItem(THEME_KEY, next);
  updateToggleIcon(next);
}

function updateToggleIcon(theme) {
  const icon = theme === 'dark' ? '☀️' : '🌙';
  if (themeToggleBtn) themeToggleBtn.textContent = icon;
}

function loadTheme() {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === 'dark' || stored === 'light') {
    setTheme(stored);
  } else {
    setTheme(bodyEl.getAttribute('data-theme') || 'light');
  }
}

function initThemeToggle() {
  if (!themeToggleBtn) return;
  themeToggleBtn.addEventListener('click', () => {
    const current = bodyEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  initThemeToggle();
  const categoryFilter = document.getElementById("categoryFilter");
  const sortFilter = document.getElementById("sortFilter");
  const langButtons = document.querySelectorAll(".lang-switcher__btn");

  if (categoryFilter) {
    categoryFilter.addEventListener("change", (event) => {
      currentCategory = event.target.value;
      renderGrids();
    });
  }

  if (sortFilter) {
    sortFilter.addEventListener("change", (event) => {
      currentSort = event.target.value;
      renderGrids();
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      applyTranslations(lang);

      langButtons.forEach((b) =>
        b.classList.toggle(
          "lang-switcher__btn--active",
          b === btn
        )
      );
    });
  });

  loadCart();

  const savedLanguage = localStorage.getItem("language") || "uk";
  applyTranslations(savedLanguage);
  langButtons.forEach((b) => {
    const lang = b.getAttribute("data-lang");
    b.classList.toggle("lang-switcher__btn--active", lang === savedLanguage);
  });

  if (productGridEl || newGridEl) {
    renderGrids();
  }
  renderCart();
  initRevealAnimations();

  if (burger && mobileMenu && mobileMenuOverlay) {
    const toggleMenu = (open) => {
      const isOpen = typeof open === "boolean" ? open : !burger.classList.contains("is-open");
      burger.classList.toggle("is-open", isOpen);
      mobileMenu.classList.toggle("mobile-menu--open", isOpen);
      mobileMenuOverlay.classList.toggle("is-visible", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
      burger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      mobileMenu.setAttribute("aria-hidden", isOpen ? "false" : "true");
    };

    burger.addEventListener("click", () => toggleMenu());

    const links = mobileMenu.querySelectorAll("a");
    links.forEach((link) => {
      link.addEventListener("click", () => toggleMenu(false));
    });

    mobileMenuOverlay.addEventListener("click", () => toggleMenu(false));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && burger.classList.contains("is-open")) {
        toggleMenu(false);
      }
    });
  }

  if (cartToggleBtn) {
    cartToggleBtn.addEventListener("click", openCart);
  }

  if (cartClose) {
    cartClose.addEventListener("click", closeCart);
  }

  if (cartOverlay) {
    cartOverlay.addEventListener("click", closeCart);
  }

  if (cartCheckoutBtn) {
    cartCheckoutBtn.addEventListener("click", () => {
      window.location.href = "checkout.html";
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("name");
      const phoneInput = document.getElementById("phone");
      const messageInput = document.getElementById("message");

      let hasError = false;

      [nameInput, phoneInput, messageInput].forEach((input) => {
        const field = input.closest(".field");
        if (!field) return;
        field.classList.remove("field--error");
        const errorEl = field.querySelector(".field__error-text");
        if (errorEl) {
          errorEl.remove();
        }
      });

      function setError(input, message) {
        const field = input.closest(".field");
        if (!field) return;
        field.classList.add("field--error");
        const errorEl = document.createElement("div");
        errorEl.className = "field__error-text";
        errorEl.textContent = message;
        field.appendChild(errorEl);
      }

      if (!nameInput.value.trim()) {
        setError(
          nameInput,
          currentLanguage === "uk"
            ? "Введіть імʼя"
            : currentLanguage === "pl"
            ? "Wpisz imię"
            : "Enter your name"
        );
        hasError = true;
      }

      if (!phoneInput.value.trim()) {
        setError(
          phoneInput,
          currentLanguage === "uk"
            ? "Введіть телефон"
            : currentLanguage === "pl"
            ? "Wpisz numer telefonu"
            : "Enter your phone"
        );
        hasError = true;
      }

      if (!messageInput.value.trim()) {
        setError(
          messageInput,
          currentLanguage === "uk"
            ? "Напишіть запит"
            : currentLanguage === "pl"
            ? "Napisz wiadomość"
            : "Enter your message"
        );
        hasError = true;
      }

      if (hasError) return;

      alert(
        currentLanguage === "uk"
          ? "Дякуємо! Це демо-форма. Для реального замовлення напишіть у Telegram @casualsua."
          : currentLanguage === "pl"
          ? "Dziękujemy! To jest wersja demo. Aby złożyć zamówienie, napisz na Telegram @casualsua."
          : "Thank you! This is a demo form. For real orders, message us on Telegram @casualsua."
      );

      contactForm.reset();
    });
  }
});
