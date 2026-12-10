/* English TRANSLATE only: focus and accessible labels for the existing calculator. */
(() => {
  // Keep keyboard focus in the calculator as the existing script swaps steps.
  const pricing = document.querySelector('.nb-translate #pricing');
  if (!pricing) return;
  pricing.addEventListener('click', (event) => {
    const previous = event.target.closest('button')?.closest('[id^="calc-step-"]');
    if (!previous?.classList.contains('d-none')) return;
    const heading = pricing.querySelector('[id^="calc-step-"]:not(.d-none) h3');
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'nearest' });
  });
  pricing.addEventListener('input', (event) => {
    if (event.target.id !== 'calc-room-count') return;
    const rows = pricing.querySelectorAll('#calc-room-table-wrap tbody tr');
    rows.forEach((row) => {
      const template = pricing.dataset.rowLabel || 'Hours for {room}';
      row.querySelector('input').setAttribute('aria-label', template.replace('{room}', row.cells[0].textContent.trim()));
    });
  });
})();

/* Customer logo carousel: fades between slides, pauses on hover and focus, and does not start
   by itself when the visitor prefers reduced motion. */
(() => {
  document.querySelectorAll('[data-nb-carousel]').forEach((root) => {
    const slides = [...root.querySelectorAll('.nb-carousel__slide')];
    const dots = [...root.querySelectorAll('.nb-carousel__dot')];
    const toggle = root.querySelector('.nb-carousel__toggle');
    if (slides.length < 2 || !toggle) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0;
    let timer = null;
    let userPaused = reduced.matches;
    let hovering = false;
    const show = (next) => {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle('is-active', i === index);
        slide.setAttribute('aria-hidden', i === index ? 'false' : 'true');
      });
      dots.forEach((dot, i) => {
        if (i === index) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const sync = () => {
      stop();
      root.dataset.paused = String(userPaused);
      toggle.setAttribute('aria-label', toggle.dataset[userPaused ? 'labelPlay' : 'labelPause']);
      root.querySelector('.nb-carousel__slides').setAttribute('aria-live', userPaused ? 'polite' : 'off');
      if (!userPaused && !hovering && !document.hidden) timer = setInterval(() => show(index + 1), 2500);
    };
    // Hover and keyboard focus pause the rotation, but a mouse click on a control must not leave it
    // stuck: only keyboard focus pauses, and pressing play overrides hover until the pointer leaves.
    let playOverride = false;
    dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); sync(); }));
    toggle.addEventListener('click', () => {
      userPaused = !userPaused;
      playOverride = !userPaused;
      if (playOverride) hovering = false;
      sync();
    });
    root.addEventListener('mouseenter', () => { hovering = !playOverride; sync(); });
    root.addEventListener('mouseleave', () => { hovering = false; playOverride = false; sync(); });
    root.addEventListener('focusin', (event) => { if (event.target.matches(':focus-visible')) { hovering = true; sync(); } });
    root.addEventListener('focusout', () => { hovering = false; sync(); });
    document.addEventListener('visibilitychange', sync);
    root.dataset.ready = '';
    show(0);
    sync();
  });
})();
