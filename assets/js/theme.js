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
    const control = select.closest('.site-theme');
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('focusable', 'false');
    icon.classList.add('site-theme-icon');
    const shapes = {
      system: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
      light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42"/>',
      dark: '<path fill="currentColor" stroke="none" d="M20.9 15.2A9.2 9.2 0 0 1 8.8 3.1 9.3 9.3 0 1 0 20.9 15.2Z"/>'
    };
    const show = value => {
      icon.innerHTML = shapes[value];
      select.title = 'Theme: ' + select.selectedOptions[0].textContent.trim();
    };
    select.value = read();
    show(select.value);
    control.append(icon);
    control.classList.add('site-theme-icon-control');
    control.hidden = false;
    select.addEventListener('change', () => {
      const value = select.value;
      apply(value);
      show(value);
      try {
        if (valid(value)) localStorage.setItem(key, value);
        else localStorage.removeItem(key);
      } catch { /* Preference still applies in the current page. */ }
    });
    window.addEventListener('storage', event => {
      if (event.key !== key && event.key !== null) return;
      select.value = read();
      apply(select.value);
      show(select.value);
    });
  });
})();
