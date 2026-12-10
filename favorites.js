
/* =================================
   ИЗБРАННОЕ BIG GANG
================================= */

const FAVORITES_STORAGE_KEY = "bigGangFavorites";

const favoritesList = document.querySelector("#favorites-list");
const favoritesEmpty = document.querySelector("#favorites-empty");

// СПИСОК ТОВАРОВ МАГАЗИНА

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

// ЗАГРУЗКА ID ИЗБРАННЫХ ТОВАРОВ

function getFavoriteIds() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(FAVORITES_STORAGE_KEY) || "[]"
        );

        if (!Array.isArray(saved)) return [];

        return saved.map(Number).filter(Number.isFinite);
    } catch (error) {
        return [];
    }
}

// СОХРАНЕНИЕ ИЗБРАННОГО

function saveFavoriteIds(ids) {
    localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(ids)
    );
}

// ОТОБРАЖЕНИЕ ТОВАРОВ

function renderFavorites() {
    const favoriteIds = getFavoriteIds();

    const favoriteProducts = products.filter(product =>
        favoriteIds.includes(product.id)
    );

    favoritesEmpty.hidden = favoriteProducts.length > 0;

    if (favoriteProducts.length === 0) {
        favoritesList.innerHTML = "";
        return;
    }

    favoritesList.innerHTML = favoriteProducts.map(product => `
        <div class="product-card" data-product-id="${product.id}">

            <div class="product-image">
                <img
                    class="product-photo"
                    src="${product.image}"
                    alt="${product.brand} ${product.name}"
                >
            </div>

            <div class="product-info">

                <p class="product-category">
                    ${product.category}
                </p>

                <h3>${product.brand} ${product.name}</h3>

                <div class="product-bottom">

                    <span class="product-price">
                        ${product.price.toLocaleString("ru-RU")} ₽
                    </span>

                </div>

                <button
                    type="button"
                    class="favorite-remove"
                    data-remove-favorite="${product.id}"
                >
                    ♥ УБРАТЬ ИЗ ИЗБРАННОГО
                </button>

            </div>

        </div>
    `).join("");
}

// УДАЛЕНИЕ ТОВАРА

favoritesList.addEventListener("click", event => {

    const button = event.target.closest("[data-remove-favorite]");

    if (!button) return;

    const productId = Number(button.dataset.removeFavorite);

    const favoriteIds = getFavoriteIds().filter(
        id => id !== productId
    );

    saveFavoriteIds(favoriteIds);
    renderFavorites();

    showNotification("ТОВАР УДАЛЁН ИЗ ИЗБРАННОГО");
});

// ПЕРВОНАЧАЛЬНАЯ ЗАГРУЗКА

renderFavorites();


// ПЕРЕХОДЫ СО СТРАНИЦЫ ИЗБРАННОГО

const favoritesTransitionScreen = document.querySelector(".transition-screen");

document.addEventListener("click", event => {
    const link = event.target.closest(
        'a[href="index.html"], a[href^="index.html#"], a[href="cart.html"]'
    );

    if (!link || !favoritesTransitionScreen) return;

    event.preventDefault();

    const destination = link.getAttribute("href");

    favoritesTransitionScreen.style.opacity = "1";
    favoritesTransitionScreen.style.visibility = "visible";

    setTimeout(() => {
        window.location.href = destination;
    }, 1500);
});


/* =================================
   ОТКРЫТИЕ ТОВАРА В ИЗБРАННОМ
================================= */

const productModal = document.querySelector("#product-modal");
const modalImage = document.querySelector("#modal-image");
const modalCategory = document.querySelector("#modal-category");
const modalTitle = document.querySelector("#modal-title");
const modalPrice = document.querySelector("#modal-price");
const sizeOptions = document.querySelector("#size-options");
const addToCartButton = document.querySelector("#add-to-cart-button");
const modalMessage = document.querySelector("#modal-message");

const modalFavoriteButton = document.querySelector("#modal-favorite-button");
const modalFavoriteIcon = document.querySelector(".modal-favorite-icon");
const modalFavoriteLabel = document.querySelector(".modal-favorite-label");

let activeProduct = null;
let selectedSize = null;

/* ОТКРЫТИЕ ОКНА ТОВАРА */

function openFavoriteProduct(product) {
    activeProduct = product;
    selectedSize = null;

    modalImage.src = product.image;
    modalImage.alt = product.brand + " " + product.name;

    modalCategory.textContent = product.category;
    modalTitle.textContent = product.brand + " " + product.name;
    modalPrice.textContent = product.price.toLocaleString("ru-RU") + " ₽";

    modalMessage.textContent = "";

    sizeOptions.querySelectorAll("button").forEach(button => {
        button.classList.remove("selected");
    });

    updateFavoriteModalButton();

    productModal.hidden = false;
    document.body.style.overflow = "hidden";
}

/* ОБНОВЛЕНИЕ СЕРДЕЧКА */

function updateFavoriteModalButton() {
    if (!activeProduct || !modalFavoriteButton) return;

    const saved = getFavoriteIds().includes(activeProduct.id);

    modalFavoriteButton.classList.toggle("active", saved);
    modalFavoriteButton.setAttribute("aria-pressed", String(saved));
    modalFavoriteButton.setAttribute(
        "aria-label",
        saved ? "Удалить из избранного" : "Добавить в избранное"
    );

    if (modalFavoriteIcon) {
        modalFavoriteIcon.textContent = saved ? "♥" : "♡";
    }

    if (modalFavoriteLabel) {
        modalFavoriteLabel.textContent = saved
            ? "В ИЗБРАННОМ"
            : "В ИЗБРАННОЕ";
    }
}

/* ЗАКРЫТИЕ ОКНА */

function closeFavoriteProduct() {
    productModal.hidden = true;
    document.body.style.overflow = "";
}

productModal.addEventListener("click", event => {
    if (event.target.closest("[data-close-modal]")) {
        closeFavoriteProduct();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !productModal.hidden) {
        closeFavoriteProduct();
    }
});

/* НАЖАТИЕ НА КАРТОЧКУ */

favoritesList.addEventListener("click", event => {
    if (event.target.closest("[data-remove-favorite]")) return;

    const card = event.target.closest(".product-card");
    if (!card) return;

    const productId = Number(card.dataset.productId);

    const product = products.find(item => item.id === productId);
    if (!product) return;

    openFavoriteProduct(product);
});

/* ВЫБОР РАЗМЕРА */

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

/* ДОБАВЛЕНИЕ В КОРЗИНУ */

addToCartButton.addEventListener("click", () => {
    if (!selectedSize) {
        modalMessage.textContent = "СНАЧАЛА ВЫБЕРИ РАЗМЕР";
        showNotification("Сначала выбери размер", "error");
        return;
    }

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

    cartItems.push({
        productId: activeProduct.id,
        size: selectedSize,
        brand: activeProduct.brand,
        name: activeProduct.name,
        image: activeProduct.image,
        price: activeProduct.price
    });

    localStorage.setItem("bigGangCart", JSON.stringify(cartItems));

    const addedProductName =
        activeProduct.brand + " " + activeProduct.name;

    closeFavoriteProduct();

    showNotification(addedProductName + " добавлен в корзину");
});

/* ДОБАВЛЕНИЕ И УДАЛЕНИЕ ИЗ ИЗБРАННОГО */

if (modalFavoriteButton) {
    modalFavoriteButton.addEventListener("click", () => {
        if (!activeProduct) return;

        let favoriteIds = getFavoriteIds();

        if (favoriteIds.includes(activeProduct.id)) {
            favoriteIds = favoriteIds.filter(
                id => id !== activeProduct.id
            );
        } else {
            favoriteIds.push(activeProduct.id);
        }

        saveFavoriteIds(favoriteIds);
        updateFavoriteModalButton();
        renderFavorites();
    });
}


// =================================
// ПРОФИЛЬ ПОЛЬЗОВАТЕЛЯ В ИЗБРАННОМ
// =================================

const favoritesProfileToggle =
    document.querySelector("#profile-menu-toggle");

const favoritesProfileDropdown =
    document.querySelector("#profile-dropdown");

const favoritesLoginButton =
    document.querySelector("#auth-login-button");

const favoritesRegisterButton =
    document.querySelector("#auth-register-button");

const favoritesLogoutButton =
    document.querySelector("#auth-logout-button");

const favoritesUserName =
    document.querySelector("#auth-user-name");

// ОБНОВЛЕНИЕ СОСТОЯНИЯ ПРОФИЛЯ

function updateFavoritesProfile() {
    let user = null;

    try {
        user = JSON.parse(
            localStorage.getItem("bigGangCurrentUser") || "null"
        );
    } catch (error) {
        user = null;
    }

    const isLoggedIn = Boolean(user && user.name);

    favoritesLoginButton.hidden = isLoggedIn;
    favoritesRegisterButton.hidden = isLoggedIn;
    favoritesUserName.hidden = !isLoggedIn;
    favoritesLogoutButton.hidden = !isLoggedIn;

    if (isLoggedIn) {
        favoritesUserName.textContent = "ПРИВЕТ, " + user.name;
    }
}

// ОТКРЫТИЕ МЕНЮ ПРОФИЛЯ

favoritesProfileToggle.addEventListener("click", () => {
    const isOpening = favoritesProfileDropdown.hidden;

    favoritesProfileDropdown.hidden = !isOpening;

    favoritesProfileToggle.setAttribute(
        "aria-expanded",
        String(isOpening)
    );
});

// ЗАКРЫТИЕ МЕНЮ ПРИ НАЖАТИИ ВНЕ НЕГО

document.addEventListener("click", event => {
    if (!event.target.closest(".profile-menu")) {
        favoritesProfileDropdown.hidden = true;

        favoritesProfileToggle.setAttribute(
            "aria-expanded",
            "false"
        );
    }
});

// ПЕРЕХОД КО ВХОДУ И РЕГИСТРАЦИИ

favoritesLoginButton.addEventListener("click", () => {
    window.location.href = "index.html?auth=login&return=favorites";
});

favoritesRegisterButton.addEventListener("click", () => {
    window.location.href =
        "index.html?auth=login&mode=register&return=favorites";
});

// ВЫХОД ИЗ АККАУНТА

favoritesLogoutButton.addEventListener("click", () => {
    localStorage.removeItem("bigGangCurrentUser");

    favoritesProfileDropdown.hidden = true;

    favoritesProfileToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    updateFavoritesProfile();

    showNotification("ВЫ ВЫШЛИ ИЗ АККАУНТА");
});

// ПРОВЕРКА ПРИ ЗАГРУЗКЕ

updateFavoritesProfile();