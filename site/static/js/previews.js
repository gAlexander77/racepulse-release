// Loop the visible previews in place. Leave the poster in place if autoplay
// is blocked or the visitor has requested reduced motion or data usage.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const clips = document.querySelectorAll('main video');
const visible = new Set();

function syncPlayback(clip) {
  if (visible.has(clip) && !motion.matches && !navigator.connection?.saveData) {
    clip.muted = true;
    clip.play().catch(() => {});
  } else {
    clip.pause();
  }
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
      syncPlayback(target);
    }
  });
  for (const clip of clips) observer.observe(clip);
} else {
  for (const clip of clips) {
    visible.add(clip);
    syncPlayback(clip);
  }
}
motion.addEventListener('change', () => visible.forEach(syncPlayback));

const stage = document.querySelector('.rig-stage');
if (stage) {
  const footage = stage.querySelector('video');
  footage.addEventListener('playing', () => stage.classList.add('playing'));
  footage.addEventListener('pause', () => stage.classList.remove('playing'));
}
