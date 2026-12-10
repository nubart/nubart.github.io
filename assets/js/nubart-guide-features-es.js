/* GUIDE features (Spanish): same behavior as nubart-guide-features.js, with Spanish button and screen-reader labels. */
(() => {
  document.querySelectorAll('.nb-features__play[data-nb-gif]').forEach((button) => {
    const img = button.closest('.nb-features__media')?.querySelector('img');
    if (!img) return;
    const still = img.getAttribute('src');
    const gif = button.dataset.nbGif;
    const subject = button.dataset.subject || 'esta función';
    const label = (playing) => {
      button.textContent = playing ? 'Detener animación' : 'Reproducir animación';
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', `${playing ? 'Detener' : 'Reproducir'} animación: ${subject}`);
    };
    label(false);
    button.addEventListener('click', () => {
      const playing = button.getAttribute('aria-pressed') !== 'true';
      // Setting the source again restarts the GIF from its first frame.
      img.src = playing ? gif : still;
      label(playing);
    });
  });
})();
