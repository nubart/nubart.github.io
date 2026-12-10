/**
 * Zoho Forms Lightbox
 *
 * Opens a Zoho form inside a lightbox overlay on the same page.
 *
 * Usage:
 *   1. Include zoho-lightbox.css in <head>
 *   2. Include this script (defer) before </body>
 *   3. After this script, initialise with the form URL:
 *        <script>ZohoLightbox.init('https://forms.zohopublic.eu/...');</script>
 *   4. On every CTA link/button, add:
 *        onclick="ZohoLightbox.open(); return false;"
 * On pages with multiple forms, call open(url) with the selected form URL instead.
 */

var ZohoLightbox = (function () {
    var formUrl = '';
    var overlayId = 'zf-lightbox-overlay';
    var bodyId = 'zf-lightbox-body';
    var containerId = 'zf-lightbox-container';
    var built = false;

    function build() {
        if (built) return;

        var body = document.createElement('div');
        body.setAttribute('id', bodyId);
        body.setAttribute('class', 'zf-lightbox-body');

        var closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'zf-lightbox-close';
        closeBtn.setAttribute('aria-label', 'Close form');
        closeBtn.addEventListener('click', close);

        var container = document.createElement('div');
        container.setAttribute('id', containerId);
        container.setAttribute('class', 'zf-lightbox-container');
        container.appendChild(body);
        container.appendChild(closeBtn);

        var wrapper = document.createElement('div');
        wrapper.setAttribute('class', 'zf-lightbox-wrapper');
        wrapper.appendChild(container);

        var dimmer = document.createElement('div');
        dimmer.setAttribute('class', 'zf-lightbox-dimmer');
        dimmer.addEventListener('click', close);

        var overlay = document.createElement('div');
        overlay.setAttribute('id', overlayId);
        overlay.style.display = 'none';
        overlay.inert = true;
        overlay.appendChild(wrapper);
        overlay.appendChild(dimmer);

        document.body.appendChild(overlay);
        built = true;
    }

    var formEvents;

    function open(url) {
        if (!url && !formUrl) return;
        build();
        var overlay = document.getElementById(overlayId);
        if (overlay.style.display !== 'none') return;
        var container = document.getElementById(containerId);
        var bodyEl = document.getElementById(bodyId);
        var iframe = document.createElement('iframe');
        // Explicit URLs keep the contact page's original attribution (UTM only).
        iframe.src = url ? appendUtmParams(url) : appendReferrer(appendUtmParams(formUrl));
        iframe.style.border = 'none';
        iframe.style.minWidth = '100%';
        iframe.style.overflow = 'hidden';
        container.style.removeProperty('height');
        bodyEl.replaceChildren(iframe);
        overlay.inert = false;
        overlay.style.display = 'block';
        document.body.style.overflow = 'hidden';

        formEvents = new AbortController();
        window.addEventListener('message', function (event) {
            if (event.source !== iframe.contentWindow || typeof event.data !== 'string') return;
            var parts = event.data.split('|');
            var perma = parts[0];
            var height = parseInt(parts[1], 10);
            if ((parts.length !== 2 && parts.length !== 3) || !perma || !(height > 0)) return;
            if (!new URL(iframe.src).pathname.endsWith('/formperma/' + perma)) return;
            var newHeight = (height + 15) + 'px';
            if (iframe.style.minHeight === newHeight) return;
            var resize = function () {
                if (!iframe.isConnected || overlay.style.display === 'none') return;
                iframe.style.minHeight = newHeight;
                container.style.height = newHeight;
            };
            if (parts.length === 3) {
                iframe.scrollIntoView();
                setTimeout(resize, 500);
            } else {
                resize();
            }
        }, { signal: formEvents.signal });

        // Let the host adapter label the dialog before moving focus into it.
        setTimeout(function () {
            if (!iframe.isConnected || overlay.style.display === 'none') return;
            container.setAttribute('tabindex', '-1');
            container.focus({ preventScroll: true });
        }, 100);
    }

    function close() {
        var overlay = document.getElementById(overlayId);
        if (!overlay || overlay.style.display === 'none') return;
        overlay.inert = true;
        overlay.style.display = 'none';
        document.body.style.overflow = '';
        formEvents?.abort();
        var iframe = document.getElementById(bodyId).querySelector('iframe');
        var fade = overlay.getAnimations().find(function (animation) { return animation.transitionProperty === 'opacity'; });
        // Keep the content visible during the closing fade, then reset the form.
        var reset = function () { iframe?.remove(); };
        if (fade) fade.finished.then(reset, reset);
        else reset();
    }

    function appendUtmParams(src) {
        try {
            if (typeof ZFAdvLead !== 'undefined' && typeof zfutm_zfAdvLead !== 'undefined') {
                for (var i = 0; i < ZFAdvLead.utmPNameArr.length; i++) {
                    var param = ZFAdvLead.utmPNameArr[i];
                    var val = zfutm_zfAdvLead.zfautm_gC_enc(param);
                    if (val && val !== '') {
                        src += (src.indexOf('?') > 0 ? '&' : '?') + param + '=' + val;
                    }
                }
            }
            if (typeof ZFLead !== 'undefined' && typeof zfutm_zfLead !== 'undefined') {
                for (var j = 0; j < ZFLead.utmPNameArr.length; j++) {
                    var param2 = ZFLead.utmPNameArr[j];
                    var val2 = zfutm_zfLead.zfutm_gC_enc(param2);
                    if (val2 && val2 !== '') {
                        src += (src.indexOf('?') > 0 ? '&' : '?') + param2 + '=' + val2;
                    }
                }
            }
        } catch (e) { }
        return src;
    }

    function appendReferrer(src) {
        if (/[?&]referrername=/.test(src)) return src;
        try {
            var rfr = window.location.href;
            try {
                rfr = window.self !== window.top
                    ? window.top.location.href
                    : (/^https?:\/\/[\w.-]+\.[a-zA-Z]{2,}/i.test(rfr) ? rfr : '');
            } catch (e) { }
            if (rfr) {
                if (rfr.length > 1800) {
                    var q = rfr.indexOf('?');
                    if (q > -1) rfr = rfr.substring(0, q);
                    if (rfr.length > 1800) rfr = rfr.substring(0, 1800);
                }
                src += (src.indexOf('?') > 0 ? '&' : '?') + 'referrername=' + encodeURIComponent(rfr);
            }
        } catch (e) { }
        return src;
    }

    function init(url) {
        formUrl = url;
        if (document.readyState === 'complete') {
            build();
        } else {
            window.addEventListener('load', build);
        }
    }

    return {
        init: init,
        open: open,
        close: close
    };
})();
