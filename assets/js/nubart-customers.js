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
    status.textContent = filter
      ? `${filter.label}: ${count} ${count === 1 ? 'project' : 'projects'}`
      : `Showing all ${count} projects`;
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
