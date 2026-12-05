const player = document.querySelector('#player');

if (player && typeof player.showModal === 'function') {
  const title = player.querySelector('h2');
  const frame = player.querySelector('iframe');
  const youtube = player.querySelector('.player-bottom a');
  let trigger;

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-video]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const video = new URL(link.href).searchParams.get('v');
    if (!/^[a-zA-Z0-9_-]{11}$/.test(video)) return;

    event.preventDefault();
    trigger = link;
    title.textContent = link.dataset.video;
    frame.title = link.dataset.video;
    youtube.href = link.href;
    player.showModal();
    frame.src = 'https://www.youtube-nocookie.com/embed/' + video + '?autoplay=1&playsinline=1&rel=0';
  });

  player.addEventListener('close', () => {
    frame.removeAttribute('src');
    trigger?.focus();
  });
}
