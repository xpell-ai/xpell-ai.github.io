(() => {
  const key = 'xpell.appearance';
  const valid = value => value === 'light' || value === 'dark';
  const read = () => {
    try { const value = localStorage.getItem(key); return valid(value) ? value : 'system'; }
    catch { return 'system'; }
  };
  const apply = value => {
    if (valid(value)) document.documentElement.dataset.theme = value;
    else document.documentElement.removeAttribute('data-theme');
  };
  apply(read()); // Before styles paint, including navigation between pages.
  document.addEventListener('DOMContentLoaded', () => {
    const select = document.querySelector('[data-theme-select]');
    if (!select) return;
    select.value = read();
    select.closest('.site-theme').hidden = false;
    select.addEventListener('change', () => {
      const value = select.value;
      apply(value);
      try {
        if (valid(value)) localStorage.setItem(key, value);
        else localStorage.removeItem(key);
      } catch { /* Preference still applies in the current page. */ }
    });
    window.addEventListener('storage', event => {
      if (event.key !== key && event.key !== null) return;
      select.value = read();
      apply(select.value);
    });
  });
})();
