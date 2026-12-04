(() => {
  const figure = document.querySelector('figure.runtime-map');
  const button = figure?.querySelector('.runtime-motion-toggle');
  if (!button) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;

  function render() {
    button.hidden = reducedMotion.matches;
    if (reducedMotion.matches) {
      delete figure.dataset.runtimeMotion;
    } else {
      figure.dataset.runtimeMotion = paused ? 'paused' : 'running';
    }
    button.textContent = paused ? 'Resume animation' : 'Pause animation';
  }

  button.addEventListener('click', () => {
    paused = !paused;
    render();
  });
  reducedMotion.addEventListener('change', render);
  render();
})();
