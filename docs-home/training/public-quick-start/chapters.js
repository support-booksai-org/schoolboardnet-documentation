(() => {
  const training = document.querySelector('[data-board-training]');
  if (!training) return;

  const player = training.querySelector('video');
  const starts = new Map([['notifications', 0], ['agenda', 60.8]]);
  const selected = new URLSearchParams(window.location.search).get('chapter');
  if (starts.has(selected)) player.currentTime = starts.get(selected);

  training.querySelectorAll('[data-chapter]').forEach(link => {
    link.addEventListener('click', event => {
      const chapter = link.dataset.chapter;
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey || !starts.has(chapter)) return;

      event.preventDefault();
      player.currentTime = starts.get(chapter);
      player.play().catch(() => {
        // The browser's native Play control is available if playback is blocked.
      });
    });
  });
})();
