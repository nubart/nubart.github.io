/* GUIDE features: play each feature's animated GIF in place, in the same frame as its still image.
   The GIF is only requested on click, and pressing the button again returns to the still image. */
(() => {
  document.querySelectorAll('.nb-features__play[data-nb-gif]').forEach((button) => {
    const img = button.closest('.nb-features__media')?.querySelector('img');
    if (!img) return;
    const still = img.getAttribute('src');
    const gif = button.dataset.nbGif;
    const subject = button.dataset.subject || 'this feature';
    const label = (playing) => {
      button.textContent = playing ? 'Stop Animation' : 'Play Animation';
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', `${playing ? 'Stop' : 'Play'} animation: ${subject}`);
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
