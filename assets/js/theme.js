(() => {
  const key = 'xpell.appearance';
  const read = () => {
    try { return localStorage.getItem(key) === 'dark' ? 'dark' : 'light'; }
    catch { return 'light'; }
  };
  let current = read();
  const apply = value => {
    current = value;
    document.documentElement.dataset.theme = value;
  };
  apply(current); // Apply the saved appearance before styles paint.
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('[data-theme-toggle]');
    if (!button) return;
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('focusable', 'false');
    icon.classList.add('site-theme-icon');
    button.append(icon);
    const show = () => {
      const dark = current === 'dark';
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
      icon.innerHTML = dark
        ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42"/>'
        : '<path fill="currentColor" stroke="none" d="M20.9 15.2A9.2 9.2 0 0 1 8.8 3.1 9.3 9.3 0 1 0 20.9 15.2Z"/>';
    };
    show();
    button.hidden = false;
    button.addEventListener('click', () => {
      apply(current === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, current); }
      catch { /* Preference still applies on this page. */ }
      show();
    });
    window.addEventListener('storage', event => {
      if (event.key !== key && event.key !== null) return;
      apply(read());
      show();
    });
  });
})();
