/**
 * Только для stub.html (как history.replaceState в 7244 после заглушки).
 * Ключ localStorage «7617_5» — вариант 7617-5 (у 7617-4 свой ключ «7617_4»).
 * Блокирует «Назад» в рамках этой вкладки на странице заглушки.
 */
(function () {
    history.replaceState(null, '', location.href);
    history.pushState(null, '', location.href);
    window.addEventListener('popstate', function () {
        history.pushState(null, '', location.href);
    });
})();
