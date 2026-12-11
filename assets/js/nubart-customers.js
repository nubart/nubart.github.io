(() => {
  const toolbar = document.querySelector('#customer-filters');
  const status = document.querySelector('#customer-filter-status');
  const fields = [...toolbar.querySelectorAll('select')];
  const cards = [...document.querySelectorAll('#customer-projects .portfolio-item')];
  const options = new Map();
  for (const field of fields) {
    for (const option of field.options) {
      if (option.value) options.set(option.value, { field, label: option.textContent });
    }
  }

  function show(value) {
    const filter = options.get(value);
    for (const field of fields) field.value = field === filter?.field ? value : '';
    let count = 0;
    for (const card of cards) {
      card.hidden = !!filter && !card.classList.contains(`filter-${value}`);
      if (!card.hidden) count++;
    }
    // Localised pages set data-status-all / -one / -few / -many on #customer-filter-status; {n} and {label} are placeholders.
    // The plural form follows the page language (Intl.PluralRules); 'few' falls back to 'many', and 'one' to the English default.
    const category = new Intl.PluralRules(document.documentElement.lang || 'en').select(count);
    const text = filter
      ? (category === 'one' ? status.dataset.statusOne || '{label}: {n} project'
        : category === 'few' ? status.dataset.statusFew || status.dataset.statusMany || '{label}: {n} projects'
        : status.dataset.statusMany || '{label}: {n} projects')
      : status.dataset.statusAll || 'Showing all {n} projects';
    status.textContent = text.replace('{label}', filter ? filter.label : '').replace('{n}', count);
  }

  function showHash() {
    let value = '';
    try { value = decodeURIComponent(location.hash.slice(1)).toLowerCase(); }
    catch { /* An invalid escape is not a filter. */ }
    show(value);
  }

  // Match the original one-filter behavior and keep shareable links without moving the page.
  for (const field of fields) {
    field.addEventListener('change', () => {
      const value = field.value;
      history.replaceState(history.state, '', `${location.pathname}${location.search}${value ? `#${value}` : ''}`);
      show(value);
    });
  }
  showHash();
  toolbar.hidden = false;
  window.addEventListener('hashchange', showHash);
})();
