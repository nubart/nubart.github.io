// ---- Nubart LIVE Cost Calculator — ES ----
const LIVE_RATE = 39;
const LIVE_PYO_SETUP = 79;
const LIVE_PYO_PER_CODE = 1.5;
const LIVE_BASIC_PRICE = 599;
const LIVE_MEDIA_FIRST = 500;
const LIVE_MEDIA_EXTRA = 250;

function liveCustomPrice(qty) {
    if (qty <= 3000) return 3500;
    if (qty <= 5000) return 5000;
    if (qty <= 10000) return 8500;
    return null;
}

let liveCalcState = {
    pkg: null, pkgQty: 0,
    media: false, mediaQty: 0,
    translate: false, guides: 1, hours: 0
};

function liveCalcGoToStep(n) {
    [1,2,3,4].forEach(i => {
        document.getElementById('live-calc-step-' + i).classList.add('d-none');
    });
    const step = document.getElementById('live-calc-step-' + n);
    step.classList.remove('d-none');
    const heading = step.querySelector('h3');
    if (heading) {
        heading.tabIndex = -1;
        heading.focus();
    }
}

// ---- Paso 1: Paquete de tarjetas ----
function liveCalcSetPackage(pkg) {
    liveCalcState.pkg = pkg;
    ['pyo','basic','custom'].forEach(p => {
        const btn = document.getElementById('btn-pkg-' + p);
        btn.classList.toggle('btn-primary', p === pkg);
        btn.classList.toggle('btn-outline-secondary', p !== pkg);
        btn.setAttribute('aria-pressed', String(p === pkg));
    });
    document.getElementById('live-calc-pyo-form').classList.toggle('d-none', pkg !== 'pyo');
    document.getElementById('live-calc-basic-form').classList.toggle('d-none', pkg !== 'basic');
    document.getElementById('live-calc-custom-form').classList.toggle('d-none', pkg !== 'custom');
    document.getElementById('live-calc-custom-hint').textContent = '';
}

// ---- Whole-number validation: counts such as cards, guides or videos can't be fractional ----
function liveWholeError(el, show) {
    let fb = document.getElementById(el.id + '-whole-error');
    if (!fb) {
        fb = document.createElement('div');
        fb.id = el.id + '-whole-error';
        fb.className = 'invalid-feedback';
        el.insertAdjacentElement('afterend', fb);
    }
    if (show) {
        fb.textContent = 'Solo se pueden introducir números enteros (sin decimales).';
        el.classList.add('is-invalid');
        el.setAttribute('aria-describedby', fb.id);
    } else {
        fb.textContent = '';
        el.removeAttribute('aria-describedby');
    }
}

// Returns an integer, NaN if empty, or null if not a whole number (error shown).
function liveReadWhole(el) {
    const raw = String(el.value).trim();
    if (el.validity && el.validity.badInput) { liveWholeError(el, true); return null; }
    if (raw === '') { liveWholeError(el, false); return NaN; }
    if (!/^\d+$/.test(raw)) { liveWholeError(el, true); return null; }
    liveWholeError(el, false);
    return parseInt(raw, 10);
}

function liveAttachWholeGuard(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.setAttribute('inputmode', 'numeric');
    el.addEventListener('keydown', function (e) {
        if (['.', ',', 'e', 'E', '+', '-'].includes(e.key)) {
            e.preventDefault();
            liveWholeError(el, true);
        }
    });
    el.addEventListener('input', function () {
        const v = liveReadWhole(el);
        if (v !== null) el.classList.remove('is-invalid');
    });
}

document.addEventListener('DOMContentLoaded', function () {
    ['live-calc-pyo-qty', 'live-calc-basic-qty', 'live-calc-custom-qty', 'live-calc-media-qty', 'live-calc-guides'].forEach(liveAttachWholeGuard);
});

function liveCalcStep1Next() {
    const pkg = liveCalcState.pkg;
    if (!pkg) return;

    if (pkg === 'pyo') {
        const el = document.getElementById('live-calc-pyo-qty');
        const qty = liveReadWhole(el);
        if (!qty || qty < 50) { el.classList.add('is-invalid'); return; }
        el.classList.remove('is-invalid');
        liveCalcState.pkgQty = qty;
    } else if (pkg === 'basic') {
        const el = document.getElementById('live-calc-basic-qty');
        const qty = liveReadWhole(el);
        if (!qty || qty < 1) { el.classList.add('is-invalid'); return; }
        el.classList.remove('is-invalid');
        liveCalcState.pkgQty = qty;
    } else if (pkg === 'custom') {
        const el = document.getElementById('live-calc-custom-qty');
        const qty = liveReadWhole(el);
        const hint = document.getElementById('live-calc-custom-hint');
        if (qty === null) { hint.textContent = ''; return; }
        if (!qty || qty < 3000) {
            hint.textContent = 'El pedido mínimo para tarjetas Custom es de 3.000.';
            hint.style.color = '#dc3545';
            el.classList.add('is-invalid'); return;
        }
        if (qty % 1000 !== 0) {
            hint.textContent = 'Por favor, introduce un múltiplo de 1.000 (ej. 3000, 4000, 5000…).';
            hint.style.color = '#dc3545';
            el.classList.add('is-invalid'); return;
        }
        if (qty > 10000) {
            hint.innerHTML = 'Para pedidos de más de 10.000 tarjetas, <a href="../../contact.html">contacta con nuestro equipo comercial</a> para recibir un presupuesto personalizado.';
            hint.style.color = '#0d6efd';
            el.classList.remove('is-invalid'); return;
        }
        hint.textContent = '';
        el.classList.remove('is-invalid');
        liveCalcState.pkgQty = qty;
    }
    liveCalcGoToStep(2);
}

// ---- Paso 2: Biblioteca multimedia ----
function liveCalcSetMedia(yes) {
    liveCalcState.media = yes;
    document.getElementById('btn-media-no').classList.toggle('btn-primary', !yes);
    document.getElementById('btn-media-no').classList.toggle('btn-outline-secondary', yes);
    document.getElementById('btn-media-yes').classList.toggle('btn-primary', yes);
    document.getElementById('btn-media-yes').classList.toggle('btn-outline-secondary', !yes);
    document.getElementById('btn-media-no').setAttribute('aria-pressed', String(!yes));
    document.getElementById('btn-media-yes').setAttribute('aria-pressed', String(yes));
    document.getElementById('live-calc-media-form').classList.toggle('d-none', !yes);
}

function liveCalcStep2Next() {
    if (liveCalcState.media) {
        const el = document.getElementById('live-calc-media-qty');
        const qty = liveReadWhole(el);
        if (!qty || qty < 1) { el.classList.add('is-invalid'); return; }
        el.classList.remove('is-invalid');
        liveCalcState.mediaQty = qty;
    } else {
        liveCalcState.mediaQty = 0;
    }
    liveCalcGoToStep(3);
}

// ---- Paso 3: Traducción IA ----
function liveCalcSetTranslation(yes) {
    liveCalcState.translate = yes;
    document.getElementById('btn-translate-no').classList.toggle('btn-primary', !yes);
    document.getElementById('btn-translate-no').classList.toggle('btn-outline-secondary', yes);
    document.getElementById('btn-translate-yes').classList.toggle('btn-primary', yes);
    document.getElementById('btn-translate-yes').classList.toggle('btn-outline-secondary', !yes);
    document.getElementById('btn-translate-no').setAttribute('aria-pressed', String(!yes));
    document.getElementById('btn-translate-yes').setAttribute('aria-pressed', String(yes));
    document.getElementById('live-calc-translate-form').classList.toggle('d-none', !yes);
}

function liveCalcStep3Next() {
    if (liveCalcState.translate) {
        const gEl = document.getElementById('live-calc-guides');
        const hEl = document.getElementById('live-calc-hours');
        const g = liveReadWhole(gEl);
        const h = parseFloat(hEl.value);
        let ok = true;
        if (!g || g < 1) { gEl.classList.add('is-invalid'); ok = false; } else { gEl.classList.remove('is-invalid'); }
        if (!h || h <= 0) { hEl.classList.add('is-invalid'); ok = false; } else { hEl.classList.remove('is-invalid'); }
        if (!ok) return;
        liveCalcState.guides = g;
        liveCalcState.hours = h;
    } else {
        liveCalcState.guides = 0;
        liveCalcState.hours = 0;
    }
    liveCalcCompute();
    liveCalcGoToStep(4);
}

// ---- Paso 4: Cálculo y resultado ----
function liveCalcCompute() {
    const s = liveCalcState;

    let cardCost = 0, cardLabel = '';
    if (s.pkg === 'pyo') {
        cardCost = LIVE_PYO_SETUP + (s.pkgQty * LIVE_PYO_PER_CODE);
        cardLabel = 'Print-Your-Own (tarifa de configuración + ' + s.pkgQty + ' códigos)';
    } else if (s.pkg === 'basic') {
        cardCost = s.pkgQty * LIVE_BASIC_PRICE;
        cardLabel = s.pkgQty === 1 ? 'Basic (500 tarjetas)' : 'Basic (' + s.pkgQty + ' \u00d7 500 tarjetas)';
    } else if (s.pkg === 'custom') {
        cardCost = liveCustomPrice(s.pkgQty) || 0;
        cardLabel = 'Custom (' + s.pkgQty.toLocaleString('es') + ' tarjetas)';
    }

    let mediaCost = 0;
    if (s.media && s.mediaQty > 0) {
        mediaCost = LIVE_MEDIA_FIRST + Math.max(0, s.mediaQty - 1) * LIVE_MEDIA_EXTRA;
    }

    let totalStreamHours = 0, translationCost = 0;
    if (s.translate) {
        totalStreamHours = Math.ceil(s.hours) * s.guides;
        translationCost = totalStreamHours * LIVE_RATE;
    }

    const total = cardCost + mediaCost + translationCost;
    document.getElementById('live-calc-result-total').textContent = '\u20ac' + total.toLocaleString('de-DE');

    // Desglose
    let rows = '';
    rows += '<li class="d-flex justify-content-between border-bottom pb-1 mb-1"><span class="text-muted">' + cardLabel + '</span><strong>\u20ac' + cardCost.toLocaleString('de-DE') + '</strong></li>';

    if (s.media && s.mediaQty > 0) {
        const ml = s.mediaQty === 1 ? 'Biblioteca multimedia (1)' : 'Bibliotecas multimedia (' + s.mediaQty + ')';
        rows += '<li class="d-flex justify-content-between border-bottom pb-1 mb-1"><span class="text-muted">' + ml + '</span><strong>\u20ac' + mediaCost.toLocaleString('de-DE') + '</strong></li>';
    }

    if (s.translate) {
        rows += '<li class="d-flex justify-content-between border-bottom pb-1 mb-1"><span class="text-muted">Traducción (' + totalStreamHours + ' stream-h \u00d7 \u20ac' + LIVE_RATE + ')</span><strong>\u20ac' + (totalStreamHours * LIVE_RATE).toLocaleString('de-DE') + '</strong></li>';
    }
    document.getElementById('live-calc-result-breakdown').innerHTML = rows;

    // Chips
    const cs = 'background:#e9f9f7;color:#065f46;border:1px solid #2ec4b6;border-radius:2rem;padding:0.25rem 0.75rem;font-size:0.78rem;font-weight:600;';
    let ch = '<span style="' + cs + '">' + cardLabel + '</span>';
    if (s.media && s.mediaQty > 0) ch += '<span style="' + cs + '">' + (s.mediaQty > 1 ? s.mediaQty + ' bibliotecas multimedia' : '1 biblioteca multimedia') + '</span>';
    if (s.translate) ch += '<span style="' + cs + '">' + s.guides + ' guía' + (s.guides > 1 ? 's' : '') + ' \u00b7 ' + s.hours + ' h traducción</span>';
    else ch += '<span style="' + cs + '">Sin traducción</span>';
    document.getElementById('live-calc-summary-chips').innerHTML = ch;

    // Mostrar/ocultar nota de traducción
    document.getElementById('live-calc-translation-note').classList.toggle('d-none', !s.translate);
}

// ---- Solicitud de presupuesto ----
function liveCalcRequestQuote() {
    const s = liveCalcState;
    const total = (document.getElementById('live-calc-result-total') || {}).textContent || '\u2014';

    let cardLine = '';
    if (s.pkg === 'pyo') cardLine = 'Print-Your-Own (' + s.pkgQty + ' códigos)';
    else if (s.pkg === 'basic') cardLine = 'Basic (' + s.pkgQty + ' \u00d7 500 tarjetas)';
    else if (s.pkg === 'custom') cardLine = 'Custom (' + s.pkgQty.toLocaleString('es') + ' tarjetas)';

    const mediaLine = (s.media && s.mediaQty > 0)
        ? 'Sí (' + (s.mediaQty > 1 ? s.mediaQty + ' bibliotecas multimedia' : '1 biblioteca multimedia') + ')'
        : 'No';

    let translationLine;
    if (s.translate) {
        translationLine = 'Sí (' + s.guides + ' guía' + (s.guides > 1 ? 's' : '') + ' \u00d7 ' + s.hours + ' h c/u)';
    } else {
        translationLine = 'No';
    }

    const subject = 'Solicitud de presupuesto \u2013 Nubart LIVE (aprox. ' + total + ')';
    const body = 'Hola,\n\nHe usado la calculadora de costes de vuestra web y me gustaría recibir un presupuesto oficial para Nubart LIVE:\n\n- Paquete de tarjetas: ' + cardLine + '\n- Biblioteca multimedia: ' + mediaLine + '\n- Traducción IA: ' + translationLine + '\n- Total estimado (calculadora): ' + total + ' sin IVA\n\nPor favor, enviadme un presupuesto oficial a nombre de mi empresa.\n\n[Añade aquí tu nombre, nombre de empresa y número de IVA]\n\nGracias';

    const mailtoLink = 'mailto:info@nubart.eu?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

    document.getElementById('live-calc-quote-subject').textContent = subject;
    document.getElementById('live-calc-quote-body').textContent = body;
    document.getElementById('live-calc-quote-mailto').href = mailtoLink;

    const copyBtn = document.getElementById('live-calc-quote-copy');
    copyBtn.onclick = function() {
        const fullText = 'Para: info@nubart.eu\nAsunto: ' + subject + '\n\n' + body;
        navigator.clipboard.writeText(fullText).then(function() {
            var btn = document.getElementById('live-calc-quote-copy');
            var original = btn.textContent;
            var copiedText = btn.getAttribute('data-copied-text') || '\u2713 ¡Copiado!';
            btn.textContent = copiedText;
            btn.classList.add('btn-success');
            btn.classList.remove('btn-outline-secondary');
            setTimeout(function() {
                btn.textContent = original;
                btn.classList.remove('btn-success');
                btn.classList.add('btn-outline-secondary');
            }, 2500);
        });
    };

    document.getElementById('live-calc-quote-panel').classList.remove('d-none');
    const panel = document.getElementById('live-calc-quote-panel');
    const heading = panel.querySelector('h3');
    if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
    }
    panel.scrollIntoView({ block: 'nearest' });
}

function liveCalcCloseQuotePanel() {
    document.getElementById('live-calc-quote-panel').classList.add('d-none');
    document.querySelector('[data-live-quote-trigger]')?.focus();
}
