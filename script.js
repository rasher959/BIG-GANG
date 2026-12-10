const transitionScreen = document.querySelector(".transition-screen");

function showTransition() {
    transitionScreen.style.opacity = "1";
    transitionScreen.style.visibility = "visible";
}

function hideTransition() {
    transitionScreen.style.opacity = "0";
    transitionScreen.style.visibility = "hidden";
}



// ПЕРЕХОДЫ МЕЖДУ РАЗДЕЛАМИ

const navigationLinks = document.querySelectorAll(".navigation a");



navigationLinks.forEach(link => {
    link.addEventListener("click", event => {
        const href = link.getAttribute("href");

        // ПЕРЕХОД НА ОТДЕЛЬНУЮ СТРАНИЦУ КОРЗИНЫ
        if (href === "cart.html") {
            event.preventDefault();

            showTransition();

            setTimeout(() => {
                window.location.href = href;
            }, 1500);

            return;
        }
         
        // ПЕРЕХОД НА СТРАНИЦУ ИЗБРАННОГО

if (href === "favorites.html") {
    event.preventDefault();

    showTransition();

    setTimeout(() => {
        window.location.href = href;
    }, 1500);

    return;
}

        // ОБЫЧНЫЕ ПЕРЕХОДЫ МЕЖДУ РАЗДЕЛАМИ
        if (!href || !href.startsWith("#")) {
            return;
        }

        const target = document.querySelector(href);

        if (!target) return;

        event.preventDefault();

        showTransition();

        setTimeout(() => {
            target.scrollIntoView({ behavior: "smooth" });

            setTimeout(() => {
                hideTransition();
            }, 500);

        }, 1500);
    });
});



 
// КНОПКА СМОТРЕТЬ КАТАЛОГ

const catalogButton = document.querySelector(".catalog-button");
const catalogSection = document.querySelector("#catalog");

if (catalogButton && catalogSection) {
    let scrollFrame = null;

    catalogButton.addEventListener("click", () => {
        if (scrollFrame) {
            cancelAnimationFrame(scrollFrame);
        }

        const startY = window.scrollY;
        const targetY =
            catalogSection.getBoundingClientRect().top + window.scrollY;

        const distance = targetY - startY;
        const duration = 1000;

        let startTime = null;

        function smoothScroll(timestamp) {
            if (startTime === null) {
                startTime = timestamp;
            }

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            // Плавный разгон и торможение
            const easing = 0.5 - Math.cos(progress * Math.PI) / 2;

            window.scrollTo(
                0,
                startY + distance * easing
            );

            if (progress < 1) {
                scrollFrame = requestAnimationFrame(smoothScroll);
            } else {
                scrollFrame = null;
            }
        }

        scrollFrame = requestAnimationFrame(smoothScroll);
    });
}



// КАТАЛОГ ТОВАРОВ

const products = [
    {
        id: 1,
        brand: "ABUSE",
        name: "Футболка чёрная",
        category: "ФУТБОЛКИ",
        price: 3000,
        image: "images/abuse-tshirt-black.webp"
    },
    {
        id: 2,
        brand: "BALENCIAGA",
        name: "Худи серое",
        category: "ХУДИ",
        price: 94300,
        image: "images/balenciaga-hoodie-gray.jpg"
    },
    {
        id: 3,
        brand: "BALENCIAGA",
        name: "Куртка чёрная",
        category: "КУРТКИ",
        price: 208888,
        image: "images/balenciaga-jacket-black.jpg"
    },
    {
        id: 4,
        brand: "BALENCIAGA",
        name: "Футболка белая",
        category: "ФУТБОЛКИ",
        price: 52400,
        image: "images/balenciaga-tshirt-white.jpg"
    },
    {
        id: 5,
        brand: "BIG GANG",
        name: "Худи BIG GANG",
        category: "ХУДИ",
        price: 5000,
        image: "images/big-gang-hoodie.png"
    },
    {
        id: 6,
        brand: "BIG GANG",
        name: "Брюки BIG GANG",
        category: "БРЮКИ",
        price: 5000,
        image: "images/big-gang-pants.png"
    },
    {
        id: 7,
        brand: "CASHER",
        name: "Худи чёрное",
        category: "ХУДИ",
        price: 8000,
        image: "images/casher-hoodie-black.webp"
    },
    {
        id: 8,
        brand: "CASHER",
        name: "Джерси Racing",
        category: "ДЖЕРСИ",
        price: 5555,
        image: "images/casher-jacket-racing.webp"
    },
    {
        id: 9,
        brand: "CASHER",
        name: "Джерси Pink",
        category: "ДЖЕРСИ",
        price: 4250,
        image: "images/casher-jersey-pink.webp"
    },
    {
        id: 10,
        brand: "CASHER",
        name: "Пуховик чёрный",
        category: "КУРТКИ",
        price: 17000,
        image: "images/casher-puffer-black.webp"
    },
    {
        id: 11,
        brand: "GAP",
        name: "Худи бежевое",
        category: "ХУДИ",
        price: 2400,
        image: "images/gap-hoodie-beige.jpeg"
    },
    {
        id: 12,
        brand: "GUCCI",
        name: "Футболка чёрная",
        category: "ФУТБОЛКИ",
        price: 45500,
        image: "images/gucci-tshirt-black.jpg"
    },
    {
        id: 13,
        brand: "GUCCI",
        name: "Футболка белая",
        category: "ФУТБОЛКИ",
        price: 50000,
        image: "images/gucci-tshirt-white.jpg"
    },
    {
        id: 14,
        brand: "GLORY SEASON",
        name: "Дублёнка коричневая",
        category: "КУРТКИ",
        price: 12000,
        image: "images/russia-jacket-brown.jpeg"
    },
    {
        id: 15,
        brand: "СЕЗОН СЛАВЫ",
        name: "Футболка чёрная",
        category: "ФУТБОЛКИ",
        price: 3000,
        image: "images/sezon-slavy-tshirt-black.png"
    },
    {
        id: 16,
        brand: "SWAGCLUB",
        name: "Семейники",
        category: "НИЖНЕЕ БЕЛЬЁ",
        price: 3200,
        image: "images/swagclub-shorts-pink.jpg"
    },
    {
        id: 17,
        brand: "SWAGCLUB",
        name: "Жилет чёрный",
        category: "ЖИЛЕТЫ",
        price: 4444,
        image: "images/swagclub-vest-black.jpg"
    }
];


/* =================================
   ПОИСК И СОРТИРОВКА ТОВАРОВ
================================= */

const productsList = document.querySelector("#products-list");
const productSearch = document.querySelector("#product-search");
const productSort = document.querySelector("#product-sort");

// =================================
// СОХРАНЕНИЕ ИЗБРАННОГО
// =================================

const FAVORITES_STORAGE_KEY = "bigGangFavorites";

let favoriteIds = [];

try {
    const savedFavorites = JSON.parse(
        localStorage.getItem(FAVORITES_STORAGE_KEY) || "[]"
    );

    if (Array.isArray(savedFavorites)) {
        favoriteIds = savedFavorites
            .map(Number)
            .filter(Number.isFinite);
    }
} catch (error) {
    favoriteIds = [];
}

// ПРОВЕРКА: ЕСТЬ ЛИ ТОВАР В ИЗБРАННОМ

function isFavorite(productId) {
    return favoriteIds.includes(Number(productId));
}

// СОХРАНЕНИЕ ИЗБРАННОГО

function saveFavorites() {
    localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(favoriteIds)
    );
}

// ОБНОВЛЕНИЕ СЧЁТЧИКА

function updateFavoritesCount() {
    const counter = document.querySelector("#favorites-count");

    if (counter) {
        counter.textContent = favoriteIds.length;
    }
}

// ДОБАВЛЕНИЕ ИЛИ УДАЛЕНИЕ ТОВАРА

function toggleFavorite(productId) {
    const id = Number(productId);

    if (isFavorite(id)) {
        favoriteIds = favoriteIds.filter(item => item !== id);
    } else {
        favoriteIds.push(id);
    }

    saveFavorites();
    updateFavoritesCount();

    renderProducts();
    renderFavorites();
}

// ОТОБРАЖЕНИЕ ТОВАРОВ

function renderProducts() {
    if (!productsList) return;

    const searchQuery = productSearch
        ? productSearch.value.trim().toLowerCase()
        : "";

    const sortOrder = productSort
        ? productSort.value
        : "default";

    // ПОИСК ПО НАЗВАНИЮ, БРЕНДУ И КАТЕГОРИИ

    let filteredProducts = products.filter(product => {
        const searchableText = `
            ${product.brand}
            ${product.name}
            ${product.category}
        `.toLowerCase();

        return searchableText.includes(searchQuery);
    });

    // СОРТИРОВКА ПО ЦЕНЕ

    if (sortOrder === "ascending") {
        filteredProducts.sort((a, b) => {
            if (a.price == null) return 1;
            if (b.price == null) return -1;

            return a.price - b.price;
        });
    }

    if (sortOrder === "descending") {
        filteredProducts.sort((a, b) => {
            if (a.price == null) return 1;
            if (b.price == null) return -1;

            return b.price - a.price;
        });
    }

    // ЕСЛИ НИЧЕГО НЕ НАЙДЕНО

    if (filteredProducts.length === 0) {
        productsList.innerHTML = `
            <p class="catalog-no-results">
                ПО ВАШЕМУ ЗАПРОСУ НИЧЕГО НЕ НАЙДЕНО
            </p>
        `;
        return;
    }

    // ВЫВОД КАРТОЧЕК

    productsList.innerHTML = filteredProducts.map((product, index) => {
        const priceLabel = product.price === null
            ? "ЦЕНА УТОЧНЯЕТСЯ"
            : `${product.price.toLocaleString("ru-RU")} ₽`;

        return `
            <div class="product-card">

                <div class="product-image">
                    <img
                        class="product-photo"
                        src="${product.image}"
                        alt="${product.brand} ${product.name}"
                    >

                    <span class="product-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>
                  
                </div>

                <div class="product-info">
                    <p class="product-category">${product.category}</p>

                    <h3>${product.brand} ${product.name}</h3>

                    <div class="product-bottom">
                        <span class="product-price">
                            ${priceLabel}
                        </span>

                        <button
                            class="product-button"
                            data-product-id="${product.id}"
                        >
                            СМОТРЕТЬ →
                        </button>
                    </div>
                </div>

            </div>
        `;
    }).join("");
}

// ПОИСК ПРИ ВВОДЕ КАЖДОЙ БУКВЫ

if (productSearch) {
    productSearch.addEventListener("input", renderProducts);
}

// СОРТИРОВКА ПРИ ВЫБОРЕ ВАРИАНТА

if (productSort) {
    productSort.addEventListener("change", renderProducts);
}

// ПЕРВОНАЧАЛЬНЫЙ ВЫВОД КАТАЛОГА

renderProducts();


// =================================
// ОТОБРАЖЕНИЕ ИЗБРАННОГО
// =================================

const favoritesList = document.querySelector("#favorites-list");
const favoritesEmpty = document.querySelector("#favorites-empty");

// ВЫВОД СОХРАНЁННЫХ ТОВАРОВ

function renderFavorites() {

    if (!favoritesList || !favoritesEmpty) return;

    const favoriteProducts = products.filter(product =>
        isFavorite(product.id)
    );

    favoritesEmpty.hidden = favoriteProducts.length > 0;

    if (favoriteProducts.length === 0) {
        favoritesList.innerHTML = "";
        return;
    }

    favoritesList.innerHTML = favoriteProducts.map((product, index) => {

        const priceLabel = product.price === null
            ? "ЦЕНА УТОЧНЯЕТСЯ"
            : `${product.price.toLocaleString("ru-RU")} ₽`;

        return `
            <div class="product-card">

                <div class="product-image">

                    <img
                        class="product-photo"
                        src="${product.image}"
                        alt="${product.brand} ${product.name}"
                    >

                    <button
                        type="button"
                        class="favorite-button active"
                        data-favorite-id="${product.id}"
                        aria-label="Убрать из избранного"
                        aria-pressed="true"
                    >
                        ♥
                    </button>

                </div>

                <div class="product-info">

                    <p class="product-category">
                        ${product.category}
                    </p>

                    <h3>${product.brand} ${product.name}</h3>

                    <div class="product-bottom">

                        <span class="product-price">
                            ${priceLabel}
                        </span>

                        <button
                            class="product-button"
                            data-product-id="${product.id}"
                        >
                            СМОТРЕТЬ →
                        </button>

                    </div>

                    <button
                        type="button"
                        class="favorite-remove"
                        data-favorite-id="${product.id}"
                    >
                        УБРАТЬ ИЗ ИЗБРАННОГО
                    </button>

                </div>

            </div>
        `;
    }).join("");
}

// НАЖАТИЯ В РАЗДЕЛЕ ИЗБРАННОГО

if (favoritesList) {
    favoritesList.addEventListener("click", event => {

        const favoriteButton = event.target.closest(".favorite-button");
        const removeButton = event.target.closest(".favorite-remove");

        if (favoriteButton || removeButton) {
            const button = favoriteButton || removeButton;

            toggleFavorite(Number(button.dataset.favoriteId));
            return;
        }

        const card = event.target.closest(".product-card");

        if (!card) return;

        const productButton = card.querySelector(".product-button");

        if (!productButton) return;

        const productId = Number(productButton.dataset.productId);
        const product = products.find(item => item.id === productId);

        if (product) {
            openProduct(product);
        }
    });
}

// ОБНОВЛЯЕМ ИЗБРАННОЕ ПРИ ЗАГРУЗКЕ

updateFavoritesCount();
renderFavorites();


// ОТКРЫТИЕ КАРТОЧКИ ТОВАРА И РАБОТА КОРЗИНЫ

const productModal = document.querySelector("#product-modal");
const modalImage = document.querySelector("#modal-image");
const modalCategory = document.querySelector("#modal-category");
const modalTitle = document.querySelector("#modal-title");
const modalPrice = document.querySelector("#modal-price");
const sizeOptions = document.querySelector("#size-options");
const addToCartButton = document.querySelector("#add-to-cart-button");

// СЕРДЕЧКО В ОКНЕ ТОВАРА

const modalFavoriteButton = document.querySelector("#modal-favorite-button");
const modalFavoriteIcon = document.querySelector(".modal-favorite-icon");
const modalFavoriteLabel = document.querySelector(".modal-favorite-label");
const modalMessage = document.querySelector("#modal-message");

const cartContainer = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const checkoutButton = document.querySelector("#checkout-button");

let activeProduct = null;
let selectedSize = null;


// ЗАГРУЗКА СОХРАНЁННОЙ КОРЗИНЫ

let cartItems = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("bigGangCart") || "[]"
    );

    if (Array.isArray(savedCart)) {
        cartItems = savedCart;
    }
} catch (error) {
    cartItems = [];
}

// СОХРАНЕНИЕ КОРЗИНЫ

function saveCart() {
    localStorage.setItem(
        "bigGangCart",
        JSON.stringify(cartItems)
    );
}

// ФОРМАТИРОВАНИЕ ЦЕНЫ
function formatPrice(price) {
    return price.toLocaleString("ru-RU") + " ₽";
}

// ОТКРЫТИЕ КАРТОЧКИ
function openProduct(product) {
    activeProduct = product;
    selectedSize = null;

    modalImage.src = product.image;
    modalImage.alt = product.brand + " " + product.name;

    modalCategory.textContent = product.category;
    modalTitle.textContent = product.brand + " " + product.name;
    modalPrice.textContent = formatPrice(product.price);

    modalMessage.textContent = "";
    updateModalFavoriteButton();

    sizeOptions.querySelectorAll("button").forEach(button => {
        button.classList.remove("selected");
    });

    productModal.hidden = false;
    document.body.style.overflow = "hidden";
}

// ЗАКРЫТИЕ КАРТОЧКИ
function closeProductModal() {
    productModal.hidden = true;
    document.body.style.overflow = "";
}

// ОБНОВЛЕНИЕ СЕРДЕЧКА

function updateModalFavoriteButton() {
    if (!activeProduct) return;

    const saved = isFavorite(activeProduct.id);

    modalFavoriteButton.classList.toggle("active", saved);

    modalFavoriteButton.setAttribute(
        "aria-pressed",
        String(saved)
    );

    modalFavoriteButton.setAttribute(
        "aria-label",
        saved ? "Убрать из избранного" : "Добавить в избранное"
    );

    modalFavoriteIcon.textContent = saved ? "♥" : "♡";

    modalFavoriteLabel.textContent = saved
        ? "В ИЗБРАННОМ"
        : "В ИЗБРАННОЕ";
}

// НАЖАТИЕ НА СЕРДЕЧКО

modalFavoriteButton.addEventListener("click", () => {
    if (!activeProduct) return;

    toggleFavorite(activeProduct.id);

    updateModalFavoriteButton();
});

productsList.addEventListener("click", event => {

    // НАЖАТИЕ НА СЕРДЕЧКО

    const favoriteButton = event.target.closest(".favorite-button");

    if (favoriteButton) {
        event.stopPropagation();

        toggleFavorite(
            Number(favoriteButton.dataset.favoriteId)
        );

        return;
    }

    // ОТКРЫТИЕ КАРТОЧКИ ТОВАРА

    const card = event.target.closest(".product-card");

    if (!card) return;

    const button = card.querySelector(".product-button");

    if (!button) return;

    const productId = Number(button.dataset.productId);

    const product = products.find(item => item.id === productId);

    if (product) {
        openProduct(product);
    }

});



// ЗАКРЫТИЕ ПО КРЕСТИКУ ИЛИ ФОНУ
productModal.addEventListener("click", event => {
    if (event.target.closest("[data-close-modal]")) {
        closeProductModal();
    }
});

// ЗАКРЫТИЕ ПО КЛАВИШЕ ESC
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !productModal.hidden) {
        closeProductModal();
    }
});

// ВЫБОР РАЗМЕРА
sizeOptions.addEventListener("click", event => {
    const button = event.target.closest("button[data-size]");

    if (!button) return;

    selectedSize = button.dataset.size;

    sizeOptions.querySelectorAll("button").forEach(sizeButton => {
        sizeButton.classList.remove("selected");
    });

    button.classList.add("selected");

    modalMessage.textContent = "";
});

// ОТОБРАЖЕНИЕ КОРЗИНЫ
function renderCart() {
    if (cartItems.length === 0) {
        cartContainer.innerHTML =
            '<p class="cart-empty">КОРЗИНА ПОКА ПУСТА</p>';
    } else {
        cartContainer.innerHTML = cartItems.map((item, index) => {
            const product = products.find(
                product => product.id === item.productId
            );

            return `
                <div class="cart-item">
                    <img
                        class="cart-item-photo"
                        src="${product.image}"
                        alt="${product.name}"
                    >

                    <div class="cart-item-details">
                        <p class="cart-item-brand">${product.brand}</p>
                        <h3>${product.name}</h3>
                        <p>РАЗМЕР: ${item.size}</p>
                        <strong>${formatPrice(product.price)}</strong>
                    </div>

                    <button
                        class="cart-remove"
                        data-remove-index="${index}"
                    >
                        УДАЛИТЬ
                    </button>
                </div>
            `;
        }).join("");
    }

    const total = cartItems.reduce((sum, item) => {
        const product = products.find(
            product => product.id === item.productId
        );

        return sum + product.price;
    }, 0);

    cartTotal.textContent = formatPrice(total);
    checkoutButton.disabled = cartItems.length === 0;
    const cartCount = document.querySelector("#cart-count");

if (cartCount) {
    cartCount.textContent = cartItems.length;
}
}


// ДОБАВЛЕНИЕ В КОРЗИНУ

addToCartButton.addEventListener("click", () => {

    if (!selectedSize) {
        modalMessage.textContent = "СНАЧАЛА ВЫБЕРИ РАЗМЕР";

        showNotification("Сначала выбери размер", "error");

        return;
    }

    cartItems.push({
        productId: activeProduct.id,
        size: selectedSize,
        brand: activeProduct.brand,
        name: activeProduct.name,
        image: activeProduct.image,
        price: activeProduct.price
    });

    saveCart();

    renderCart();
    closeProductModal();

    showNotification(
        `${activeProduct.brand} ${activeProduct.name} добавлен в корзину`
    );

});


// УДАЛЕНИЕ ИЗ КОРЗИНЫ

cartContainer.addEventListener("click", event => {

    const button = event.target.closest(".cart-remove");

    if (!button) return;

    const index = Number(button.dataset.removeIndex);
    const removedItem = cartItems[index];

    if (!removedItem) return;

    cartItems.splice(index, 1);

    saveCart();
    renderCart();

    showNotification(`Удалено: ${removedItem.name || "Товар"}`);

});


// УДАЛЕНИЕ ИЗ КОРЗИНЫ
cartContainer.addEventListener("click", event => {
    const button = event.target.closest(".cart-remove");

    if (!button) return;

    const index = Number(button.dataset.removeIndex);

    cartItems.splice(index, 1);

    renderCart();
    renderCart();
});

// ПЕРВОНАЧАЛЬНОЕ ОТОБРАЖЕНИЕ КОРЗИНЫ
renderCart();



// ОФОРМЛЕНИЕ ЗАКАЗА

const checkoutModal = document.querySelector("#checkout-modal");
const checkoutForm = document.querySelector("#checkout-form");

const checkoutFormWrapper = document.querySelector("#checkout-form-wrapper");
const checkoutSuccess = document.querySelector("#checkout-success");

const successOrderNumber = document.querySelector("#success-order-number");
const finishOrderButton = document.querySelector("#finish-order");

// ОТКРЫТИЕ ОФОРМЛЕНИЯ ЗАКАЗА

checkoutButton.addEventListener("click", () => {
    if (cartItems.length === 0) {
        return;
    }

    checkoutFormWrapper.hidden = false;
    checkoutSuccess.hidden = true;

    checkoutModal.hidden = false;
    document.body.style.overflow = "hidden";
});

// ЗАКРЫТИЕ ОКНА ЗАКАЗА

function closeCheckoutModal() {
    checkoutModal.hidden = true;
    document.body.style.overflow = "";

    checkoutFormWrapper.hidden = false;
    checkoutSuccess.hidden = true;

    checkoutForm.reset();
}

// ЗАКРЫТИЕ ПО КРЕСТИКУ ИЛИ ФОНУ

checkoutModal.addEventListener("click", event => {
    if (event.target.closest("[data-close-checkout]")) {
        closeCheckoutModal();
    }
});

// ЗАКРЫТИЕ ПО ESC

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !checkoutModal.hidden) {
        closeCheckoutModal();
    }
});

// СОЗДАНИЕ ЗАКАЗА

checkoutForm.addEventListener("submit", event => {
    event.preventDefault();

    if (cartItems.length === 0) {
        return;
    }

    // Генерация номера демонстрационного заказа
    const orderNumber = "BG-" + Date.now().toString().slice(-6);

    successOrderNumber.textContent =
        "НОМЕР ВАШЕГО ЗАКАЗА: " + orderNumber;

    // Показываем успешное оформление
    checkoutFormWrapper.hidden = true;
    checkoutSuccess.hidden = false;

    // Очищаем корзину
    cartItems.length = 0;
    saveCart();
    renderCart();
    showNotification("Заказ успешно создан");
});

// ВОЗВРАТ В МАГАЗИН

finishOrderButton.addEventListener("click", () => {
    closeCheckoutModal();
});


/* =========================================
   РЕГИСТРАЦИЯ И АВТОРИЗАЦИЯ BIG GANG
========================================= */

const AUTH_USERS_KEY = "bigGangUsers";
const AUTH_CURRENT_KEY = "bigGangCurrentUser";

// ЭЛЕМЕНТЫ ОКНА

const authModal = document.querySelector("#auth-modal");
const authForm = document.querySelector("#auth-form");

const authLoginButton = document.querySelector("#auth-login-button");
const authRegisterButton = document.querySelector("#auth-register-button");
const authLogoutButton = document.querySelector("#auth-logout-button");

const authUserName = document.querySelector("#auth-user-name");

const authModalTitle = document.querySelector("#auth-modal-title");
const authNameField = document.querySelector("#auth-name-field");
const authNameInput = document.querySelector("#auth-name");
const authEmailInput = document.querySelector("#auth-email");
const authPasswordInput = document.querySelector("#auth-password");

const authMessage = document.querySelector("#auth-message");
const authSubmitButton = document.querySelector("#auth-submit");
const authSwitchButton = document.querySelector("#auth-switch-button");


let authMode = "login";

// ПОЛУЧЕНИЕ СПИСКА ПОЛЬЗОВАТЕЛЕЙ

function getAuthUsers() {
    try {
        const users = JSON.parse(
            localStorage.getItem(AUTH_USERS_KEY) || "[]"
        );

        return Array.isArray(users) ? users : [];
    } catch (error) {
        return [];
    }
}

// СОХРАНЕНИЕ ПАРОЛЯ В ВИДЕ SHA-256 ХЕША

async function hashAuthPassword(password, salt) {
    if (!crypto.subtle) {
        throw new Error("Браузер не поддерживает безопасное хеширование");
    }

    const data = new TextEncoder().encode(salt + ":" + password);

    const hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// СОЗДАНИЕ СЛУЧАЙНОЙ СОЛИ

function createAuthSalt() {
    const bytes = crypto.getRandomValues(new Uint8Array(16));

    return Array.from(bytes)
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// ТЕКУЩИЙ ПОЛЬЗОВАТЕЛЬ

function getCurrentAuthUser() {
    try {
        return JSON.parse(
            localStorage.getItem(AUTH_CURRENT_KEY) || "null"
        );
    } catch (error) {
        return null;
    }
}

// ОБНОВЛЕНИЕ ШАПКИ

function updateAuthHeader() {
    const user = getCurrentAuthUser();

    if (user && user.name) {
        authLoginButton.hidden = true;
        authRegisterButton.hidden = true;

        authUserName.hidden = false;
        authUserName.textContent = "ПРИВЕТ, " + user.name;

        authLogoutButton.hidden = false;
    } else {
        authLoginButton.hidden = false;
        authRegisterButton.hidden = false;

        authUserName.hidden = true;
        authLogoutButton.hidden = true;
    }
}

// ОТКРЫТИЕ ОКНА

function openAuthModal(mode) {
    authMode = mode;

    authModal.hidden = false;
    document.body.style.overflow = "hidden";

    authForm.reset();
    authMessage.textContent = "";

    const isRegister = authMode === "register";

    authModalTitle.textContent = isRegister
        ? "РЕГИСТРАЦИЯ"
        : "ВХОД";

    authSubmitButton.textContent = isRegister
        ? "СОЗДАТЬ АККАУНТ"
        : "ВОЙТИ";

    authNameField.hidden = !isRegister;
    authNameInput.required = isRegister;
    authSwitchButton.textContent = isRegister
    ? "УЖЕ ЕСТЬ АККАУНТ? ВОЙТИ"
    : "НЕТ АККАУНТА? ЗАРЕГИСТРИРОВАТЬСЯ";
}

// ЗАКРЫТИЕ ОКНА АВТОРИЗАЦИИ

function closeAuthModal() {
    authModal.hidden = true;
    document.body.style.overflow = "";

    authForm.reset();
    authMessage.textContent = "";

    closeProfileDropdown();
}


// МЕНЮ ПРОФИЛЯ

const profileMenuToggle = document.querySelector("#profile-menu-toggle");
const profileDropdown = document.querySelector("#profile-dropdown");

// ЗАКРЫТИЕ МЕНЮ

function closeProfileDropdown() {
    profileDropdown.hidden = true;
    profileMenuToggle.setAttribute("aria-expanded", "false");
}

// ОТКРЫТИЕ И ЗАКРЫТИЕ ПО ЧЕЛОВЕЧКУ

profileMenuToggle.addEventListener("click", () => {
    const isOpening = profileDropdown.hidden;

    profileDropdown.hidden = !isOpening;

    profileMenuToggle.setAttribute(
        "aria-expanded",
        String(isOpening)
    );
});

// ЗАКРЫТИЕ ПРИ НАЖАТИИ ВНЕ МЕНЮ

document.addEventListener("click", event => {
    if (!event.target.closest(".profile-menu")) {
        closeProfileDropdown();
    }
});

// КНОПКА ВХОДА

authLoginButton.addEventListener("click", () => {
    closeProfileDropdown();
    openAuthModal("login");
});

// КНОПКА РЕГИСТРАЦИИ

authRegisterButton.addEventListener("click", () => {
    closeProfileDropdown();
    openAuthModal("register");
});

// ПЕРЕКЛЮЧЕНИЕ МЕЖДУ ВХОДОМ И РЕГИСТРАЦИЕЙ

authSwitchButton.addEventListener("click", () => {
    openAuthModal(
        authMode === "login" ? "register" : "login"
    );
});

// ЗАКРЫТИЕ ПО КРЕСТИКУ И ФОНУ

document.querySelectorAll("[data-close-auth]").forEach(button => {
    button.addEventListener("click", event => {
        event.preventDefault();
        closeAuthModal();
    });
});

// ЗАКРЫТИЕ ВСЕХ МЕНЮ ПО ESC

document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;

    if (!authModal.hidden) {
        closeAuthModal();
    }

    if (!profileDropdown.hidden) {
        closeProfileDropdown();
    }
});

// ВОЗВРАТ НА НУЖНУЮ СТРАНИЦУ ПОСЛЕ АВТОРИЗАЦИИ

function returnToCartAfterAuth() {
    const params = new URLSearchParams(
        window.location.search
    );

    const returnPage = params.get("return");

    // ОФОРМЛЕНИЕ ЗАКАЗА
    if (returnPage === "cart") {
        window.location.href = "cart.html?checkout=1";
        return;
    }

    // ОБЫЧНЫЙ ВХОД ЧЕРЕЗ ПРОФИЛЬ В КОРЗИНЕ
    if (returnPage === "cart-profile") {
        window.location.href = "cart.html";
        return;
    }

    // ВХОД ИЗ ИЗБРАННОГО
    if (returnPage === "favorites") {
        window.location.href = "favorites.html";
    }
}


// РЕГИСТРАЦИЯ И ВХОД

authForm.addEventListener("submit", async event => {
    event.preventDefault();

    const email = authEmailInput.value.trim().toLowerCase();
    const password = authPasswordInput.value;

    authMessage.textContent = "";
    authSubmitButton.disabled = true;

    try {
        const users = getAuthUsers();

        // РЕГИСТРАЦИЯ

        if (authMode === "register") {
            const name = authNameInput.value.trim();

            if (name.length < 2) {
                authMessage.textContent = "ВВЕДИ ИМЯ (МИНИМУМ 2 СИМВОЛА)";
                return;
            }

            if (password.length < 6) {
                authMessage.textContent =
                    "ПАРОЛЬ ДОЛЖЕН БЫТЬ НЕ КОРОЧЕ 6 СИМВОЛОВ";
                return;
            }

            const existingUser = users.find(
                user => user.email === email
            );

            if (existingUser) {
                authMessage.textContent =
                    "АККАУНТ С ТАКОЙ ПОЧТОЙ УЖЕ СУЩЕСТВУЕТ";
                return;
            }

            const salt = createAuthSalt();
            const passwordHash = await hashAuthPassword(
                password,
                salt
            );

            const newUser = {
                name: name,
                email: email,
                salt: salt,
                passwordHash: passwordHash
            };

            users.push(newUser);

            localStorage.setItem(
                AUTH_USERS_KEY,
                JSON.stringify(users)
            );

            localStorage.setItem(
                AUTH_CURRENT_KEY,
                JSON.stringify({
                    name: name,
                    email: email
                })
            );

            updateAuthHeader();
            closeAuthModal();

            showNotification("АККАУНТ УСПЕШНО СОЗДАН");
            returnToCartAfterAuth();

            return;
        }

        // АВТОРИЗАЦИЯ

        const user = users.find(
            item => item.email === email
        );

        if (!user) {
            authMessage.textContent = "АККАУНТ НЕ НАЙДЕН";
            return;
        }

        const enteredHash = await hashAuthPassword(
            password,
            user.salt
        );

        if (enteredHash !== user.passwordHash) {
            authMessage.textContent = "НЕВЕРНЫЙ ПАРОЛЬ";
            return;
        }

        localStorage.setItem(
            AUTH_CURRENT_KEY,
            JSON.stringify({
                name: user.name,
                email: user.email
            })
        );

        updateAuthHeader();
        closeAuthModal();

        showNotification("ВЫ УСПЕШНО ВОШЛИ В АККАУНТ");
        returnToCartAfterAuth();

    } catch (error) {
        console.error("Ошибка авторизации:", error);

        authMessage.textContent =
            "НЕ УДАЛОСЬ ВЫПОЛНИТЬ ОПЕРАЦИЮ. ПОПРОБУЙ ЕЩЁ РАЗ.";
    } finally {
        authSubmitButton.disabled = false;
    }
});

// ВЫХОД ИЗ АККАУНТА

authLogoutButton.addEventListener("click", () => {
    localStorage.removeItem(AUTH_CURRENT_KEY);

    updateAuthHeader();
    closeProfileDropdown();

    showNotification("ВЫ ВЫШЛИ ИЗ АККАУНТА");
});

// ПРОВЕРКА СОХРАНЁННОГО АККАУНТА ПРИ ЗАГРУЗКЕ

updateAuthHeader();

// АВТОМАТИЧЕСКОЕ ОТКРЫТИЕ ОКНА ВХОДА

const authPageParams = new URLSearchParams(
    window.location.search
);

if (authPageParams.get("auth") === "login") {

    const requestedMode =
        authPageParams.get("mode") === "register"
            ? "register"
            : "login";

    openAuthModal(requestedMode);
}
