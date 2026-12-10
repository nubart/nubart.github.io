/* GUIDE features (Japanese): same behavior as nubart-guide-features.js, with Japanese button and screen-reader labels. */
(() => {
  document.querySelectorAll('.nb-features__play[data-nb-gif]').forEach((button) => {
    const img = button.closest('.nb-features__media')?.querySelector('img');
    if (!img) return;
    const still = img.getAttribute('src');
    const gif = button.dataset.nbGif;
    const subject = button.dataset.subject || 'この機能';
    const label = (playing) => {
      button.textContent = playing ? 'アニメーションを停止' : 'アニメーションを再生';
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', `${subject}のアニメーションを${playing ? '停止' : '再生'}`);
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
