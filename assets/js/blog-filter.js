/* Blog hub product filter.
   Buttons: .blog-filter-btn[data-filter]; cards: .blog-item[data-product].
   Supports deep links such as /x-blog/#translate. */
document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.blog-filter-btn');
    var items = document.querySelectorAll('.blog-item');
    var status = document.getElementById('blog-filter-status');
    var nativeHidden = document.body.classList.contains('nb-blog');
    if (!buttons.length || !items.length) return;
    var filters = new Set(Array.from(buttons, function (button) { return button.dataset.filter; }));

    function apply(filter, updateHash) {
        var shown = 0;
        items.forEach(function (item) {
            var match = filter === 'all' || item.dataset.product.split(/\s+/).indexOf(filter) !== -1;
            if (nativeHidden) item.hidden = !match;
            else item.classList.toggle('d-none', !match);
            if (match) shown++;
        });
        buttons.forEach(function (btn) {
            btn.setAttribute('aria-pressed', btn.dataset.filter === filter ? 'true' : 'false');
        });
        if (status) {
            /* Translatable via data-one / data-many on #blog-filter-status; {n} = count */
            var tpl = shown === 1 ? (status.dataset.one || 'Showing {n} article.') : (status.dataset.many || 'Showing {n} articles.');
            status.textContent = tpl.replace('{n}', shown);
        }
        if (updateHash && history.replaceState) {
            history.replaceState(history.state, '', location.pathname + location.search + (filter === 'all' ? '' : '#' + filter));
        }
        if (window.AOS) window.AOS.refresh();
    }

    buttons.forEach(function (btn) {
        btn.addEventListener('click', function () { apply(btn.dataset.filter, true); });
    });

    function applyHash() {
        var name;
        try { name = decodeURIComponent(location.hash.slice(1)).toLowerCase(); }
        catch (error) { /* Malformed hash: keep the unfiltered list. */ }
        apply(filters.has(name) ? name : 'all', false);
    }
    applyHash();
    var controls = buttons[0].closest('.blog-filter');
    if (controls) controls.hidden = false;
    window.addEventListener('hashchange', applyHash);
});
