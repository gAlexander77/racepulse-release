// Loop the visible previews in place. Leave the poster in place if autoplay
// is blocked or the visitor has requested reduced motion or data usage.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const clips = document.querySelectorAll('main video');
const visible = new Set();
const stills = new WeakMap();

// A clip waits for its own poster. On a slow connection the video would otherwise download
// alongside the still, and the still is what the visitor sees first.
function stillLoaded(clip) {
  if (!stills.has(clip)) {
    const still = new Image();
    still.src = clip.poster;
    stills.set(clip, still.decode().catch(() => {}));  // a missing poster must not hold the clip
  }
  return stills.get(clip);
}

async function syncPlayback(clip) {
  const wanted = () => visible.has(clip) && !motion.matches && !navigator.connection?.saveData;
  if (!wanted()) return clip.pause();
  await stillLoaded(clip);
  if (!wanted()) return;
  clip.muted = true;
  clip.play().catch(() => {});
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
