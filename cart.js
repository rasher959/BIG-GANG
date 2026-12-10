
// ОТДЕЛЬНАЯ СТРАНИЦА КОРЗИНЫ BIG GANG

const CART_KEY = "bigGangCart";

// ЗАГРУЗКА СОХРАНЁННЫХ ТОВАРОВ

let cartItems = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem(CART_KEY) || "[]"
    );

    if (Array.isArray(savedCart)) {
        cartItems = savedCart;
    }
} catch (error) {
    console.error("Не удалось загрузить корзину:", error);
}

// ЭЛЕМЕНТЫ СТРАНИЦЫ

const cartContainer = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const cartCount = document.querySelector("#cart-count");
const checkoutButton = document.querySelector("#checkout-button");
const cartSummary = document.querySelector(".cart-summary");
const backToCatalog = document.querySelector(".back-to-catalog");

// ФОРМАТИРОВАНИЕ ЦЕНЫ

function formatPrice(price) {
    return Number(price).toLocaleString("ru-RU") + " ₽";
}

// СОХРАНЕНИЕ КОРЗИНЫ

function saveCart() {
    localStorage.setItem(
        CART_KEY,
        JSON.stringify(cartItems)
    );
}


 // ОТОБРАЖЕНИЕ ТОВАРОВ

function renderCart() {
    const isEmpty = cartItems.length === 0;

    if (isEmpty) {
        cartContainer.innerHTML = `
            <div class="cart-empty-state">

                <div class="empty-cart-art">
                    <span class="empty-cart-orbit"></span>
                    <span class="empty-cart-spark spark-one">+</span>
                    <span class="empty-cart-spark spark-two">✦</span>

                    <svg class="empty-cart-icon" viewBox="0 0 100 100">
                        <path d="M25 35 H75 L81 88 H19 Z"/>
                        <path d="M36 36 V29 A14 14 0 0 1 64 29 V36"/>
                        <path d="M38 61 H62"/>
                    </svg>
                </div>

                <p class="empty-cart-kicker">
                    BIG GANG / YOUR SELECTION
                </p>

                <h3>
                    ТУТ ПОКА <span>ПУСТО</span>
                </h3>

                <p class="empty-cart-text">
                    ТВОЙ СЛЕДУЮЩИЙ ЛЮБИМЫЙ ОБРАЗ
                    ЖДЁТ ТЕБЯ В КАТАЛОГЕ.
                </p>

                <a href="index.html#catalog" class="empty-cart-button">
                    В КАТАЛОГ <span>↗</span>
                </a>

            </div>
        `;
    } else {
        cartContainer.innerHTML = cartItems.map((item, index) => `
            <div class="cart-item">

                <img
                    class="cart-item-photo"
                    src="${item.image || ""}"
                    alt="${item.name || "Товар"}"
                >

                <div class="cart-item-details">
                    <p class="cart-item-brand">${item.brand || "BIG GANG"}</p>

                    <h3>${item.name || "Товар"}</h3>

                    <p>РАЗМЕР: ${item.size}</p>

                    <strong>${formatPrice(item.price || 0)}</strong>
                </div>

                <button
                    class="cart-remove"
                    data-remove-index="${index}"
                >
                    УДАЛИТЬ
                </button>

            </div>
        `).join("");
    }

    // СКРЫВАЕМ ИЛИ ПОКАЗЫВАЕМ ИТОГИ И ССЫЛКУ НАЗАД

    cartSummary.style.display = isEmpty ? "none" : "";
    backToCatalog.style.display = isEmpty ? "none" : "";

    const total = cartItems.reduce(
        (sum, item) => sum + Number(item.price || 0),
        0
    );

    cartTotal.textContent = formatPrice(total);
    cartCount.textContent = cartItems.length;
    checkoutButton.disabled = isEmpty;
}



// УДАЛЕНИЕ ТОВАРА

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


// ОКНО ОФОРМЛЕНИЯ ЗАКАЗА

const checkoutModal = document.querySelector("#checkout-modal");
const checkoutForm = document.querySelector("#checkout-form");

const checkoutFormWrapper =
    document.querySelector("#checkout-form-wrapper");

const checkoutSuccess =
    document.querySelector("#checkout-success");

const successOrderNumber =
    document.querySelector("#success-order-number");

const finishOrderButton =
    document.querySelector("#finish-order");

// ОТКРЫТИЕ ОФОРМЛЕНИЯ

checkoutButton.addEventListener("click", () => {
    if (cartItems.length === 0) return;

    let currentUser = null;

    try {
        currentUser = JSON.parse(
            localStorage.getItem("bigGangCurrentUser") || "null"
        );
    } catch (error) {
        currentUser = null;
    }

    // ЕСЛИ ПОЛЬЗОВАТЕЛЬ НЕ ВОШЁЛ В АККАУНТ

    if (!currentUser || !currentUser.email) {
    window.location.href = "index.html?auth=login&return=cart";
        return;
    }

    // ЕСЛИ ПОЛЬЗОВАТЕЛЬ УЖЕ АВТОРИЗОВАН

    checkoutFormWrapper.hidden = false;
    checkoutSuccess.hidden = true;

    checkoutModal.hidden = false;
    document.body.style.overflow = "hidden";
});

// ЗАКРЫТИЕ ОФОРМЛЕНИЯ

function closeCheckoutModal() {
    checkoutModal.hidden = true;
    document.body.style.overflow = "";

    checkoutFormWrapper.hidden = false;
    checkoutSuccess.hidden = true;

    checkoutForm.reset();
}

checkoutModal.addEventListener("click", event => {
    if (event.target.closest("[data-close-checkout]")) {
        closeCheckoutModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !checkoutModal.hidden) {
        closeCheckoutModal();
    }
});

// СОЗДАНИЕ ДЕМОНСТРАЦИОННОГО ЗАКАЗА

checkoutForm.addEventListener("submit", event => {
    event.preventDefault();

    if (cartItems.length === 0) return;

    const orderNumber =
        "BG-" + Date.now().toString().slice(-6);

    successOrderNumber.textContent =
        "НОМЕР ВАШЕГО ЗАКАЗА: " + orderNumber;

    checkoutFormWrapper.hidden = true;
    checkoutSuccess.hidden = false;

    // ОЧИЩАЕМ СОХРАНЁННУЮ КОРЗИНУ

    cartItems = [];

    saveCart();
    renderCart();
    showNotification("Заказ успешно создан");
});

// ВОЗВРАТ В МАГАЗИН

finishOrderButton.addEventListener("click", () => {
    closeCheckoutModal();
    window.location.href = "index.html";
});

// ПЕРВОНАЧАЛЬНАЯ ЗАГРУЗКА

renderCart();

// АВТОМАТИЧЕСКОЕ ОТКРЫТИЕ ОФОРМЛЕНИЯ ПОСЛЕ ВХОДА

const checkoutParams = new URLSearchParams(
    window.location.search
);

if (checkoutParams.get("checkout") === "1") {
    // Убираем параметр из адреса, чтобы форма не открывалась повторно
    window.history.replaceState(
        {},
        "",
        window.location.pathname
    );

    if (cartItems.length > 0) {
        checkoutFormWrapper.hidden = false;
        checkoutSuccess.hidden = true;

        checkoutModal.hidden = false;
        document.body.style.overflow = "hidden";
    }
}


// ПЕРЕХОД ИЗ КОРЗИНЫ В КАТАЛОГ С АНИМАЦИЕЙ

const pageTransitionScreen = document.querySelector(".transition-screen");

function showPageTransition() {
    pageTransitionScreen.style.opacity = "1";
    pageTransitionScreen.style.visibility = "visible";
}

document.addEventListener("click", event => {

    const link = event.target.closest(
    'a[href="index.html"], a[href^="index.html#"], a[href="favorites.html"]'
    );

    if (!link) return;

    event.preventDefault();

    const destination = link.getAttribute("href");

    showPageTransition();

    setTimeout(() => {
        window.location.href = destination;
    }, 1500);

});

// =================================
// ПРОФИЛЬ ПОЛЬЗОВАТЕЛЯ В КОРЗИНЕ
// =================================

const cartProfileToggle =
    document.querySelector("#profile-menu-toggle");

const cartProfileDropdown =
    document.querySelector("#profile-dropdown");

const cartLoginButton =
    document.querySelector("#auth-login-button");

const cartRegisterButton =
    document.querySelector("#auth-register-button");

const cartLogoutButton =
    document.querySelector("#auth-logout-button");

const cartUserName =
    document.querySelector("#auth-user-name");

// ОБНОВЛЕНИЕ СОСТОЯНИЯ ПРОФИЛЯ

function updateCartProfile() {
    let user = null;

    try {
        user = JSON.parse(
            localStorage.getItem("bigGangCurrentUser") || "null"
        );
    } catch (error) {
        user = null;
    }

    const isLoggedIn = Boolean(user && user.name);

    cartLoginButton.hidden = isLoggedIn;
    cartRegisterButton.hidden = isLoggedIn;
    cartUserName.hidden = !isLoggedIn;
    cartLogoutButton.hidden = !isLoggedIn;

    if (isLoggedIn) {
        cartUserName.textContent = "ПРИВЕТ, " + user.name;
    }
}

// ОТКРЫТИЕ МЕНЮ

cartProfileToggle.addEventListener("click", () => {
    const isOpening = cartProfileDropdown.hidden;

    cartProfileDropdown.hidden = !isOpening;

    cartProfileToggle.setAttribute(
        "aria-expanded",
        String(isOpening)
    );
});

// ЗАКРЫТИЕ ПРИ НАЖАТИИ ВНЕ МЕНЮ

document.addEventListener("click", event => {
    if (!event.target.closest(".profile-menu")) {
        cartProfileDropdown.hidden = true;

        cartProfileToggle.setAttribute(
            "aria-expanded",
            "false"
        );
    }
});

// ВХОД В АККАУНТ

cartLoginButton.addEventListener("click", () => {
    window.location.href =
        "index.html?auth=login&return=cart-profile";
});

// РЕГИСТРАЦИЯ

cartRegisterButton.addEventListener("click", () => {
    window.location.href =
        "index.html?auth=login&mode=register&return=cart-profile";
});

// ВЫХОД ИЗ АККАУНТА

cartLogoutButton.addEventListener("click", () => {
    localStorage.removeItem("bigGangCurrentUser");

    cartProfileDropdown.hidden = true;

    cartProfileToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    updateCartProfile();

    showNotification("ВЫ ВЫШЛИ ИЗ АККАУНТА");
});

// ПРОВЕРКА ПРИ ЗАГРУЗКЕ

updateCartProfile();