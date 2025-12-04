function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

let selectedSize = null;

function renderProductPage() {
  const productId = getQueryParam("id");
  if (!productId) return;

  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const titleKey = `products.${product.id}.name`;
  const translatedTitle =
    typeof getNestedTranslation === "function"
      ? getNestedTranslation(currentLanguage, titleKey) || product.title
      : product.title;

  document.title = translatedTitle + " — CASUALSUA";

  const page = document.getElementById("productPage");
  page.innerHTML = `
    <div class="product-detail">
      <div class="product-detail__image">
        <img src="${product.imageUrl}" alt="${translatedTitle}">
      </div>

      <div class="product-detail__info">
        <h1 class="product-detail__title">${translatedTitle}</h1>
        <div class="product-detail__price">
          ${formatPrice(product.priceEUR)}
        </div>

        <div class="product-detail__sizes">
          <span>Розміри:</span>
          ${product.sizes.map((s) => `<button class="size-btn">${s}</button>`).join("")}
        </div>

        <button class="btn btn--primary btn--full" id="addToCartBtn">
          Додати в кошик
        </button>

        <p class="product-detail__desc">
          ${product.description || "Преміальна якість. Обмежений дроп."}
        </p>
      </div>
    </div>
  `;

  const sizeButtons = page.querySelectorAll(".size-btn");
  sizeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      sizeButtons.forEach((b) => b.classList.remove("size-btn--active"));
      btn.classList.add("size-btn--active");
      selectedSize = btn.textContent.trim();
    });
  });

  const addBtn = document.getElementById("addToCartBtn");
  addBtn.addEventListener("click", () => {
    if (!selectedSize) {
      alert("Оберіть розмір перед додаванням в кошик.");
      return;
    }
    if (typeof addToCart === "function") {
      addToCart(product.id);
    } else {
      console.error("Функция addToCart недоступна");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProductPage();
});
