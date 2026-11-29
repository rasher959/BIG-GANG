
// УВЕДОМЛЕНИЯ BIG GANG

let notificationTimer;

function showNotification(message, type = "success") {
    let notification = document.querySelector(".site-notification");

    // СОЗДАЁМ ОКНО УВЕДОМЛЕНИЯ
    if (!notification) {
        notification = document.createElement("div");

        notification.className = "site-notification";
        notification.setAttribute("role", "status");
        notification.setAttribute("aria-live", "polite");

        document.body.appendChild(notification);
    }

    // ОБНОВЛЯЕМ ТЕКСТ И ТИП
    notification.textContent = message;

    notification.classList.remove("success", "error", "show");
    notification.classList.add(type);

    // ПОКАЗЫВАЕМ УВЕДОМЛЕНИЕ
    requestAnimationFrame(() => {
        notification.classList.add("show");
    });

    // УБИРАЕМ ПРЕДЫДУЩИЙ ТАЙМЕР
    clearTimeout(notificationTimer);

    // СКРЫВАЕМ ЧЕРЕЗ 2,8 СЕКУНДЫ
    notificationTimer = setTimeout(() => {
        notification.classList.remove("show");
    }, 2800);
}
