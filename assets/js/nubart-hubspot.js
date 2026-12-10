/* Deferred HubSpot request forms; each opted-in page supplies its own form configuration. */
document.querySelectorAll('[data-nb-hubspot]').forEach(area => {
  const target = area.querySelector('[data-nb-hubspot-embed]');
  const status = area.querySelector('[role="status"]');
  const retry = area.querySelector('[data-nb-hubspot-retry]');
  if (!target?.id || !status || !retry || !area.dataset.portal || !area.dataset.form) return;
  let active = false;
  let attempt = 0;
  let timer;
  let script;

  // HubSpot's legacy embed writes a same-origin document, so page CSS does not cascade into it.
  // Load the same foundation there; leave a cross-origin embed to its vendor styles.
  const styleSubmit = () => {
    const frame = target.querySelector('iframe');
    if (frame) frame.title = area.dataset.formTitle || 'Request form';
    const frameDocument = frame?.contentDocument;
    if (frame && !frameDocument?.body) return;
    const scope = frameDocument?.body || target;
    if (frameDocument) {
      const foundation = [...document.querySelectorAll('link[rel~="stylesheet"]')]
        .find(link => new URL(link.href).pathname.endsWith('/nubart.css'));
      if (!foundation) return;
      if (!frameDocument.querySelector('link[data-nb-foundation]')) {
        const stylesheet = frameDocument.createElement('link');
        stylesheet.rel = 'stylesheet';
        stylesheet.href = foundation.href;
        stylesheet.setAttribute('data-nb-foundation', '');
        frameDocument.head.append(stylesheet);
      }
    }
    scope.classList.add('nb-theme', 'nb-embedded-form');
    scope.querySelectorAll('input.hs-button[type="submit"]').forEach(button => button.classList.add('nb-button'));
  };

  const onError = id => {
    if (id !== attempt) return;
    attempt += 1;
    clearTimeout(timer);
    active = false;
    script?.remove();
    target.textContent = '';
    area.setAttribute('aria-busy', 'false');
    status.textContent = area.dataset.formError || 'The request form could not load. Try again.';
    retry.hidden = false;
  };
  const create = id => {
    if (id !== attempt) return;
    if (!window.hbspt?.forms) return onError(id);
    try {
      window.hbspt.forms.create({
        ...(area.dataset.region && { region: area.dataset.region }),
        portalId: area.dataset.portal,
        formId: area.dataset.form,
        target: `#${target.id}`,
        onFormReady: () => {
          if (id !== attempt) return;
          clearTimeout(timer);
          styleSubmit();
          status.hidden = true;
          area.setAttribute('aria-busy', 'false');
        }
      });
    } catch {
      onError(id);
    }
  };
  const load = () => {
    if (active) return;
    active = true;
    const id = ++attempt;
    timer = setTimeout(() => onError(id), 15000);
    area.setAttribute('aria-busy', 'true');
    status.hidden = false;
    status.textContent = area.dataset.formLoading || 'Loading form…';
    retry.hidden = true;
    if (window.hbspt?.forms) return create(id);
    script = document.createElement('script');
    script.src = 'https://js.hsforms.net/forms/embed/v2.js';
    script.onload = () => create(id);
    script.onerror = () => onError(id);
    document.head.append(script);
  };
  retry.addEventListener('click', load);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      load();
    }, { rootMargin: '800px 0px' });
    observer.observe(area);
  } else {
    load();
  }
});
