/* GUIDE features: play each feature's animated GIF in place, in the same frame as its still image.
   The GIF is only requested on click, and pressing the button again returns to the still image.
   Labels default to English; other languages set them on the script tag:
   data-play, data-stop (button text), data-aria-play, data-aria-stop (accessible name, {subject} is replaced),
   data-subject-default (fallback subject). */
(() => {
  const cfg = document.currentScript?.dataset || {};
  const text = {
    play: cfg.play || 'Play Animation',
    stop: cfg.stop || 'Stop Animation',
    ariaPlay: cfg.ariaPlay || 'Play animation: {subject}',
    ariaStop: cfg.ariaStop || 'Stop animation: {subject}',
    subject: cfg.subjectDefault || 'this feature',
  };
  document.querySelectorAll('.nb-features__play[data-nb-gif]').forEach((button) => {
    const img = button.closest('.nb-features__media')?.querySelector('img');
    if (!img) return;
    const still = img.getAttribute('src');
    const gif = button.dataset.nbGif;
    const subject = button.dataset.subject || text.subject;
    const label = (playing) => {
      button.textContent = playing ? text.stop : text.play;
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', (playing ? text.ariaStop : text.ariaPlay).replace('{subject}', subject));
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
