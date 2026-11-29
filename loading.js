// ЭКРАН ПЕРВОЙ ЗАГРУЗКИ BIG GANG

const siteLoader = document.querySelector("#site-loader");

if (
    siteLoader &&
    document.documentElement.classList.contains("show-site-loader")
) {
    // Показываем заставку 2,2 секунды

    setTimeout(() => {
        siteLoader.classList.add("is-hiding");

        // Удаляем экран после плавного исчезновения

        setTimeout(() => {
            siteLoader.remove();

            document.documentElement.classList.remove(
                "show-site-loader"
            );
        }, 700);

    }, 1200);

} else if (siteLoader) {
    // Если заставка уже показывалась, убираем её

    siteLoader.remove();
}