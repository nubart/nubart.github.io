/* Nubart shared chrome: native navigation, controlled accordions, and existing media/form adapters. */
(() => {
  // Accessible exclusive accordion groups use real heading/button controls and linked panels.
  const setAccordionItem = (group, selectedTrigger, open) => {
    group.querySelectorAll(':scope > .nb-accordion__item').forEach((item) => {
      const itemTrigger = item.querySelector(':scope > .nb-accordion__heading > .nb-accordion__trigger');
      const itemPanelId = itemTrigger?.getAttribute('aria-controls');
      const itemPanel = itemPanelId ? document.getElementById(itemPanelId) : null;
      if (!itemTrigger || !itemPanel || !group.contains(itemPanel)) return;
      const expanded = open && itemTrigger === selectedTrigger;
      itemTrigger.setAttribute('aria-expanded', String(expanded));
      itemPanel.hidden = !expanded;
    });
  };
  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    // In-page links to controlled answers open first and restore trigger focus after fragment navigation.
    const link = target.closest('a[href^="#"]');
    if (link) {
      const panelId = link.hash.slice(1);
      const panel = panelId ? document.getElementById(panelId) : null;
      const group = panel?.closest('[data-nb-accordion]');
      if (group) {
        const linkedTrigger = [...group.querySelectorAll('.nb-accordion__trigger')]
          .find((item) => item.getAttribute('aria-controls') === panelId);
        if (linkedTrigger) {
          setAccordionItem(group, linkedTrigger, true);
          setTimeout(() => linkedTrigger.focus({ preventScroll: true }), 0);
          return;
        }
      }
    }
    const trigger = target.closest('[data-nb-accordion] .nb-accordion__trigger');
    if (!trigger) return;
    const group = trigger.closest('[data-nb-accordion]');
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!group || !panel || !group.contains(panel)) return;
    setAccordionItem(group, trigger, trigger.getAttribute('aria-expanded') !== 'true');
  });

  const root = document.querySelector('.nb-chrome');
  const header = root?.querySelector('.nb-site-header');
  if (!header) return;

  const menu = header.querySelector('.nb-site-nav');
  const toggle = header.querySelector('.nb-menu-toggle');
  if (!menu || !toggle) return;
  const disclosures = [...menu.querySelectorAll('details')];
  const mobile = matchMedia('(max-width: 47.99rem)');
  const canHover = matchMedia('(any-hover: hover)');
  let hoverOpened;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const backToTop = document.querySelector('.nb-back-top');
  const zone = document.querySelector('.nb-scroll-marker');
  const backToTopThreshold = root.querySelector('[data-nb-back-top-threshold], .nb-hero, #hero');
  const setMenu = (open) => {
    header.toggleAttribute('data-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('[data-menu-icon]').toggleAttribute('hidden', open);
    toggle.querySelector('[data-close-icon]').toggleAttribute('hidden', !open);
    if (!open) {
      hoverOpened = undefined;
      disclosures.forEach((item) => { item.open = false; });
    }
  };

  toggle.hidden = false;
  toggle.addEventListener('click', () => setMenu(!header.hasAttribute('data-menu-open')));
  mobile.addEventListener('change', () => setMenu(false));
  for (const item of disclosures) {
    const summary = item.querySelector('summary');
    item.addEventListener('pointerenter', event => {
      if (mobile.matches || !canHover.matches || event.pointerType !== 'mouse' || item.open) return;
      // Don't remove a keyboard user from an already focused submenu.
      if (disclosures.some(other => other !== item && other.open && other.querySelector('.nb-site-nav__panel').contains(document.activeElement))) return;
      hoverOpened = item;
      item.open = true;
    });
    item.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse' || hoverOpened !== item) return;
      hoverOpened = undefined;
      if (!item.querySelector('.nb-site-nav__panel').contains(document.activeElement)) item.open = false;
    });
    summary.addEventListener('click', event => {
      // Do not close a menu just because the mouse clicks after opening it by hovering.
      if (event.pointerType === 'mouse' && hoverOpened === item && item.open) event.preventDefault();
    });
  }
  menu.addEventListener('focusin', (event) => {
    disclosures.forEach((item) => {
      if (item.open && !item.contains(event.target)) item.open = false;
    });
  });
  document.addEventListener('click', (event) => {
    if (!header.contains(event.target) || event.target.closest('.nb-site-nav a')) setMenu(false);
  });
  header.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const focusInHeader = header.contains(document.activeElement);
    const open = disclosures.find(item => item.open && (focusInHeader || item === hoverOpened));
    if (open) {
      event.preventDefault();
      hoverOpened = undefined;
      open.open = false;
      if (focusInHeader) open.querySelector('summary').focus();
    } else if (header.hasAttribute('data-menu-open')) {
      event.preventDefault();
      setMenu(false);
      toggle.focus();
    }
  });
  // Secondary product disclosures are shared by pages that have related-page dropdowns.
  const productNav = root.querySelector('.nb-product-nav');
  if (productNav?.querySelector('details')) {
    const closeProductMenus = () => productNav.querySelectorAll('details[open]').forEach(item => { item.open = false; });
    document.addEventListener('click', event => { if (!productNav.contains(event.target)) closeProductMenus(); });
    productNav.addEventListener('focusout', event => {
      if (event.relatedTarget && !productNav.contains(event.relatedTarget)) closeProductMenus();
    });
    productNav.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      const open = productNav.querySelector('details[open]');
      if (!open) return;
      event.preventDefault();
      open.open = false;
      open.querySelector('summary').focus();
    });
  }
  const past = (entry) => !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
  if (zone) new IntersectionObserver(([entry]) => header.toggleAttribute('data-scrolled', past(entry))).observe(zone);
  if (backToTop && backToTopThreshold) {
    new IntersectionObserver(([entry]) => { backToTop.hidden = !past(entry); }).observe(backToTopThreshold);
    backToTop.addEventListener('click', () => {
      header.querySelector('.nb-site-header__brand').focus({ preventScroll: true });
    });
  }

  // Reuse the existing lightbox but only initialize the interactions present here.
  if (typeof GLightbox === 'function') {
    const mediaLightbox = GLightbox({
      selector: '.glightbox',
      openEffect: reducedMotion ? 'none' : 'fade',
      closeEffect: reducedMotion ? 'none' : 'fade',
      autoplayVideos: !reducedMotion
    });
    mediaLightbox.on('open', () => {
      const dialog = document.querySelector('#glightbox-body[role="dialog"]');
      if (dialog && !dialog.hasAttribute('aria-label') && !dialog.hasAttribute('aria-labelledby')) {
        dialog.setAttribute('aria-label', root.dataset.nbMediaLabel || 'Nubart media viewer');
      }
    });
  }

  // Accessibility adapter for the shared Zoho widget; no change to the form or its submission.
  const inertZones = [header, root.querySelector('main'), root.querySelector('footer'), backToTop, root.querySelector('.nb-skip')].filter(Boolean);
  const formLabel = root.dataset.nbFormLabel || 'Nubart request';
  const closeLabel = root.dataset.nbFormClose || 'Close form';
  let formTrigger;
  let formOverlay;
  let active = false;
  const syncTrial = () => {
    if (!formOverlay) {
      formOverlay = document.querySelector('#zf-lightbox-overlay');
      if (!formOverlay) return;
      new MutationObserver(syncTrial).observe(formOverlay, { attributes: true, attributeFilter: ['style'] });
    }
    const open = formOverlay.style.display !== 'none';
    if (open) {
      const dialog = formOverlay.querySelector('#zf-lightbox-container');
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      const label = formTrigger?.dataset.nbZoho || formLabel;
      dialog.setAttribute('aria-label', label);
      formOverlay.querySelector('iframe')?.setAttribute('title', `${label} request form`);
      const close = formOverlay.querySelector('.zf-lightbox-close');
      close.setAttribute('role', 'button');
      close.setAttribute('aria-label', closeLabel);
    }
    if (active === open) return;
    active = open;
    inertZones.forEach(el => { el.inert = open; });
    if (!open && formTrigger?.getClientRects().length) {
      formTrigger.focus({ preventScroll: true });
    } else if (!open && mobile.matches) {
      toggle.focus({ preventScroll: true });
    }
  };
  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-nb-trial], [data-nb-quote], a[data-nb-zoho]');
    if (!link) return;
    if (link.hasAttribute('data-nb-zoho')) {
      // Preserve the real destination for modified clicks and when the widget is unavailable.
      if (typeof ZohoLightbox === 'undefined' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      ZohoLightbox.open(link.href);
    }
    formTrigger = link;
    // Legacy pages keep their inline handlers; synchronize after those handlers run.
    setTimeout(syncTrial, 0);
  }, true);
  document.addEventListener('keydown', (event) => {
    if (!active || event.key !== 'Escape') return;
    event.preventDefault();
    formOverlay.querySelector('.zf-lightbox-close').click();
  });
})();
