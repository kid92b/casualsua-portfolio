(() => {
  const TELEGRAM_TOKEN = "ВАШ_TOKEN";
  const TELEGRAM_CHAT_ID = "ВАШ_CHAT_ID";
  const EUR_TO_UAH_RATE = 40;

  const products = {
    stone_hoodie_black: {
      id: "stone_hoodie_black",
      priceEUR: 230,
      imageUrl:
        "https://u-niform.com.ua/cdn/shop/files/1_8cc1c070-df4b-4ee8-9721-daf475bef357.png?v=1735549862&width=1200"
    },
    cargo_pants_sand: {
      id: "cargo_pants_sand",
      priceEUR: 190,
      imageUrl:
        "https://u-niform.com.ua/cdn/shop/files/1_e367ba62-e3e7-4f61-a3a2-9e0e269b704f.png?v=1761575208&width=1200"
    },
    logo_tee_white: {
      id: "logo_tee_white",
      priceEUR: 90,
      imageUrl:
        "https://u-niform.com.ua/cdn/shop/files/213123.png?v=1761316794&width=1200"
    },
    tech_jacket_night: {
      id: "tech_jacket_night",
      priceEUR: 320,
      imageUrl:
        "https://u-niform.com.ua/cdn/shop/files/1_3add30d9-4377-40a2-8da1-0d2c14e95647.png?v=1761230363&width=1200"
    }
  };

  const translations = {
    uk: {
      checkout: {
        breadcrumb: "Оформлення замовлення",
        backToShop: "Повернутись до магазину",
        title: "Оформлення замовлення",
        subtitle:
          "Заповніть дані для доставки та оплати. Це демо-версія, замовлення відправляється в Telegram.",
        contact: "Контактні дані",
        delivery: "Доставка",
        payment: "Оплата",
        orderTitle: "Ваше замовлення",
        refresh: "Оновити",
        subtotal: "Сума",
        submit: "Підтвердити замовлення",
        submitLoading: "Відправляємо...",
        note: "Дані надсилаються у Telegram (demo). Без списання коштів.",
        modalTitle: "Дякуємо за замовлення!",
        modalText:
          "Ми отримали ваші дані і звʼяжемося у Telegram чи email для підтвердження.",
        modalClose: "Повернутись до магазину",
        validationError: "Перевірте, будь ласка, обовʼязкові поля.",
        sendError: "Помилка при відправленні. Спробуйте ще раз.",
        qtyLabel: "шт.",
        fields: {
          firstName: "Імʼя",
          lastName: "Прізвище",
          phone: "Телефон",
          email: "Email",
          city: "Місто",
          address: "Адреса / відділення",
          deliveryMethod: "Спосіб доставки",
          paymentMethod: "Спосіб оплати",
          comment: "Коментар"
        },
        placeholders: {
          firstName: "Ваше імʼя",
          lastName: "Ваше прізвище",
          phone: "+380 00 000 00 00",
          email: "you@example.com",
          city: "Київ / Warsaw / Berlin",
          address: "Вулиця, будинок або відділення",
          deliveryMethod: "Оберіть спосіб доставки",
          paymentMethod: "Оберіть спосіб оплати",
          comment: "Бажаний розмір, час доставки, нотатки"
        },
        deliveryOptions: {
          courier: "Курʼєр",
          pickup: "Самовивіз",
          nova: "Нова Пошта / InPost"
        },
        paymentOptions: {
          card: "Карта online",
          cod: "Післяплата",
          paypal: "PayPal / Revolut"
        }
      },
      products: {
        stone_hoodie_black: "Stone Hoodie Black",
        cargo_pants_sand: "Cargo Pants Sand",
        logo_tee_white: "Logo Tee White",
        tech_jacket_night: "Tech Jacket Night"
      }
    },
    en: {
      checkout: {
        breadcrumb: "Checkout",
        backToShop: "Back to shop",
        title: "Checkout",
        subtitle:
          "Fill in delivery and payment details. Demo version sends order to Telegram.",
        contact: "Contact details",
        delivery: "Delivery",
        payment: "Payment",
        orderTitle: "Your order",
        refresh: "Refresh",
        subtotal: "Total",
        submit: "Confirm order",
        submitLoading: "Sending...",
        note: "Order data is sent to Telegram (demo). No charges applied.",
        modalTitle: "Thank you for your order!",
        modalText:
          "We received your details and will reach out via Telegram or email to confirm.",
        modalClose: "Back to shop",
        validationError: "Please check the required fields.",
        sendError: "Error sending order. Please try again.",
        qtyLabel: "pcs",
        fields: {
          firstName: "First name",
          lastName: "Last name",
          phone: "Phone",
          email: "Email",
          city: "City",
          address: "Address / pickup point",
          deliveryMethod: "Delivery method",
          paymentMethod: "Payment method",
          comment: "Comment"
        },
        placeholders: {
          firstName: "Your first name",
          lastName: "Your last name",
          phone: "+48 000 000 000",
          email: "you@example.com",
          city: "Kyiv / Warsaw / Berlin",
          address: "Street, building or pickup point",
          deliveryMethod: "Choose delivery method",
          paymentMethod: "Choose payment method",
          comment: "Preferred size, timing, notes"
        },
        deliveryOptions: {
          courier: "Courier",
          pickup: "Pickup",
          nova: "Nova Poshta / InPost"
        },
        paymentOptions: {
          card: "Card online",
          cod: "Cash on delivery",
          paypal: "PayPal / Revolut"
        }
      },
      products: {
        stone_hoodie_black: "Stone Hoodie Black",
        cargo_pants_sand: "Cargo Pants Sand",
        logo_tee_white: "Logo Tee White",
        tech_jacket_night: "Tech Jacket Night"
      }
    },
    pl: {
      checkout: {
        breadcrumb: "Zamówienie",
        backToShop: "Wróć do sklepu",
        title: "Składanie zamówienia",
        subtitle:
          "Uzupełnij dane dostawy i płatności. Wersja demo wysyła zamówienie do Telegrama.",
        contact: "Dane kontaktowe",
        delivery: "Dostawa",
        payment: "Płatność",
        orderTitle: "Twoje zamówienie",
        refresh: "Odśwież",
        subtotal: "Suma",
        submit: "Potwierdź zamówienie",
        submitLoading: "Wysyłamy...",
        note: "Dane są wysyłane do Telegrama (demo). Bez obciążenia karty.",
        modalTitle: "Dziękujemy za zamówienie!",
        modalText:
          "Otrzymaliśmy Twoje dane i skontaktujemy się przez Telegram lub e-mail w celu potwierdzenia.",
        modalClose: "Wróć do sklepu",
        validationError: "Sprawdź proszę wymagane pola.",
        sendError: "Błąd podczas wysyłki. Spróbuj ponownie.",
        qtyLabel: "szt.",
        fields: {
          firstName: "Imię",
          lastName: "Nazwisko",
          phone: "Telefon",
          email: "Email",
          city: "Miasto",
          address: "Adres / punkt odbioru",
          deliveryMethod: "Sposób dostawy",
          paymentMethod: "Metoda płatności",
          comment: "Komentarz"
        },
        placeholders: {
          firstName: "Twoje imię",
          lastName: "Twoje nazwisko",
          phone: "+48 000 000 000",
          email: "you@example.com",
          city: "Kijów / Warszawa / Berlin",
          address: "Ulica, budynek lub punkt odbioru",
          deliveryMethod: "Wybierz sposób dostawy",
          paymentMethod: "Wybierz metodę płatności",
          comment: "Preferowany rozmiar, czas, uwagi"
        },
        deliveryOptions: {
          courier: "Kurier",
          pickup: "Odbiór osobisty",
          nova: "Nova Poshta / InPost"
        },
        paymentOptions: {
          card: "Karta online",
          cod: "Pobranie",
          paypal: "PayPal / Revolut"
        }
      },
      products: {
        stone_hoodie_black: "Bluza Stone Hoodie Black",
        cargo_pants_sand: "Spodnie Cargo Sand",
        logo_tee_white: "Koszulka Logo White",
        tech_jacket_night: "Kurtka Tech Night"
      }
    }
  };

  let currentLanguage = "uk";
  let cartItems = [];

  const formEl = document.getElementById("checkoutForm");
  const formMessageEl = document.getElementById("formMessage");
  const orderItemsEl = document.getElementById("orderItems");
  const orderTotalEl = document.getElementById("orderTotal");
  const refreshCartBtn = document.getElementById("refreshCart");
  const submitBtn = document.getElementById("submitOrder");
  const modalEl = document.getElementById("checkoutModal");
  const closeModalBtn = document.getElementById("closeModal");

  function applySavedTheme() {
    const saved = localStorage.getItem("theme");
    if (saved) {
      document.body.setAttribute("data-theme", saved);
    }
  }

  function getTranslation(key) {
    const parts = key.split(".");
    let current = translations[currentLanguage];
    for (const part of parts) {
      if (!current || typeof current !== "object") return null;
      current = current[part];
    }
    return typeof current === "string" ? current : null;
  }

  function setLangActive(lang) {
    document
      .querySelectorAll("[data-lang]")
      .forEach((btn) =>
        btn.classList.toggle("lang-switcher__btn--active", btn.dataset.lang === lang)
      );
  }

  function normalizeLang(lang) {
    if (lang === "ua") return "uk";
    return lang;
  }

  function applyTranslations(lang) {
    const normalized = normalizeLang(lang);
    const safeLang = translations[normalized] ? normalized : "uk";
    currentLanguage = safeLang;
    document.documentElement.lang = safeLang;
    localStorage.setItem("language", safeLang);
    setLangActive(safeLang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = getTranslation(key);
      if (value) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const value = getTranslation(key);
      if (value) el.setAttribute("placeholder", value);
    });

    renderOrderSummary();
  }

  function getProductName(id) {
    const key = `products.${id}`;
    return getTranslation(key) || id;
  }

  function readCartStorage() {
    const keys = ["casualsua_cart", "cartItems", "cart"];
    for (const key of keys) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (parsed) return parsed;
      } catch (_e) {
        continue;
      }
    }
    return null;
  }

  function normalizeCartData(raw) {
    const itemsArray = Array.isArray(raw)
      ? raw
      : raw && Array.isArray(raw.items)
      ? raw.items
      : raw && Array.isArray(raw.data)
      ? raw.data
      : [];

    return itemsArray
      .map((item) => {
        const productId = item.productId || item.id || item.slug || item.sku || null;
        const qty = Number(item.qty ?? item.quantity ?? item.count ?? 1) || 1;
        const knownProduct = productId ? products[productId] : null;
        const priceEUR =
          Number(item.priceEUR ?? item.price) ||
          (knownProduct ? knownProduct.priceEUR : 0);
        const title =
          item.title ||
          (productId ? getProductName(productId) : null) ||
          "Item";
        const imageUrl = item.imageUrl || (knownProduct ? knownProduct.imageUrl : "");

        return { productId, qty, priceEUR, title, imageUrl };
      })
      .filter((entry) => entry.productId || entry.title);
  }

  function loadCart() {
    const raw = readCartStorage();
    const normalized = normalizeCartData(raw);
    if (normalized.length) return normalized;

    const fallback = products.stone_hoodie_black;
    return [
      {
        productId: fallback.id,
        qty: 1,
        priceEUR: fallback.priceEUR,
        title: getProductName(fallback.id),
        imageUrl: fallback.imageUrl
      }
    ];
  }

  function formatPrice(priceEUR) {
    if (currentLanguage === "uk") {
      const value = Math.round(priceEUR * EUR_TO_UAH_RATE);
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

  function renderOrderSummary() {
    if (!orderItemsEl || !orderTotalEl) return;
    if (!cartItems.length) {
      orderItemsEl.innerHTML = "";
      orderTotalEl.textContent = formatPrice(0);
      return;
    }

    let totalEUR = 0;
    const qtyLabel = getTranslation("checkout.qtyLabel") || "pcs";
    const itemsHTML = cartItems
      .map((item) => {
        const name = item.productId ? getProductName(item.productId) : item.title;
        const price = formatPrice(item.priceEUR * item.qty);
        totalEUR += item.priceEUR * item.qty;

        return `
          <div class="summary-item">
            <div class="summary-item__thumb">
              <img src="${item.imageUrl || "https://via.placeholder.com/120"}" alt="${name}">
            </div>
            <div class="summary-item__body">
              <p class="summary-item__title">${name}</p>
              <div class="summary-item__meta">
                <span>${item.qty} ${qtyLabel}</span>
                <span class="summary-item__price">${price}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    orderItemsEl.innerHTML = itemsHTML;
    orderTotalEl.textContent = formatPrice(totalEUR);
  }

  function validateEmail(email) {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/i.test(email.trim());
  }

  function validatePhone(phone) {
    const cleaned = phone.replace(/[\\s()-]/g, "");
    const phonePattern = /^\\+?\\d{7,15}$/;
    return phonePattern.test(cleaned);
  }

  function showFormMessage(message) {
    if (!formMessageEl) return;
    formMessageEl.textContent = message;
    formMessageEl.classList.add("form-message--visible");
  }

  function clearFormMessage() {
    if (!formMessageEl) return;
    formMessageEl.textContent = "";
    formMessageEl.classList.remove("form-message--visible");
  }

  function collectFormData() {
    if (!formEl) return null;
    const formData = new FormData(formEl);
    const data = Object.fromEntries(formData.entries());
    return data;
  }

  function validateForm(data) {
    if (!data) return false;
    const requiredFields = [
      "firstName",
      "lastName",
      "phone",
      "email",
      "city",
      "address",
      "deliveryMethod",
      "paymentMethod"
    ];

    for (const field of requiredFields) {
      if (!data[field] || !String(data[field]).trim()) return false;
    }

    if (!validateEmail(data.email)) return false;
    if (!validatePhone(data.phone)) return false;

    return true;
  }

  function buildOrderMessage(data) {
    const itemsText = cartItems
      .map(
        (item) =>
          `${item.productId || item.title} x${item.qty} — ${formatPrice(
            item.priceEUR * item.qty
          )}`
      )
      .join("\\n");

    return [
      "Нове замовлення з сайту CASUALSUA",
      `Мова: ${currentLanguage}`,
      `Імʼя: ${data.firstName}`,
      `Прізвище: ${data.lastName}`,
      `Телефон: ${data.phone}`,
      `Email: ${data.email}`,
      `Місто: ${data.city}`,
      `Адреса/відділення: ${data.address}`,
      `Доставка: ${data.deliveryMethod}`,
      `Оплата: ${data.paymentMethod}`,
      `Коментар: ${data.comment || "-"}`,
      "",
      "Товари:",
      itemsText,
      `Разом: ${orderTotalEl ? orderTotalEl.textContent : ""}`
    ].join("\\n");
  }

  async function sendOrderToTelegram(data) {
    const isDemo =
      TELEGRAM_TOKEN.includes("ВАШ") || TELEGRAM_CHAT_ID.includes("ВАШ");
    if (isDemo) return { ok: true, demo: true };

    const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;
    const payload = {
      chat_id: TELEGRAM_CHAT_ID,
      text: buildOrderMessage(data)
    };

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) throw new Error("Telegram request failed");
    return response.json();
  }

  function toggleModal(show) {
    if (!modalEl) return;
    modalEl.classList.toggle("checkout-modal--visible", show);
    modalEl.setAttribute("aria-hidden", show ? "false" : "true");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    clearFormMessage();
    if (!formEl) return;

    const data = collectFormData();
    if (!validateForm(data)) {
      showFormMessage(getTranslation("checkout.validationError"));
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent =
        getTranslation("checkout.submitLoading") || "Sending...";
    }

    try {
      await sendOrderToTelegram(data);
      toggleModal(true);
      formEl.reset();
    } catch (_err) {
      showFormMessage(
        getTranslation("checkout.sendError") ||
          "Error sending order. Please try again."
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = getTranslation("checkout.submit") || "Submit";
      }
    }
  }

  function initLangSwitcher() {
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => applyTranslations(btn.dataset.lang));
    });
  }

  function initModal() {
    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", () => {
        toggleModal(false);
        window.location.href = "index.html#shop";
      });
    }
    if (modalEl) {
      modalEl.addEventListener("click", (e) => {
        if (e.target === modalEl) toggleModal(false);
      });
    }
  }

  function init() {
    applySavedTheme();
    cartItems = loadCart();
    const savedLang =
      normalizeLang(localStorage.getItem("language")) ||
      normalizeLang(document.documentElement.lang) ||
      "uk";
    applyTranslations(savedLang);
    renderOrderSummary();

    initLangSwitcher();
    initModal();

    if (formEl) {
      formEl.addEventListener("submit", handleSubmit);
    }

    if (refreshCartBtn) {
      refreshCartBtn.addEventListener("click", () => {
        cartItems = loadCart();
        renderOrderSummary();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
