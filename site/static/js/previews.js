// Start the main preview when it comes into view. Only resume a clip if
// we paused it ourselves, leaving the viewer's own pause choice intact.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const clips = document.querySelectorAll('main video');
if ('IntersectionObserver' in window && clips.length) {
  const resume = new WeakSet();
  if (!motion.matches && !navigator.connection?.saveData) {
    for (const clip of document.querySelectorAll('.rig video, .prose video, #preview-0 video')) {
      resume.add(clip);
    }
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const clip = entry.target;
      if (entry.isIntersecting) {
        if (resume.delete(clip)) clip.play().catch(() => {});
      } else if (!clip.paused) {
        if (!clip.closest('[hidden]')) resume.add(clip);
        clip.pause();
      }
    }
  }, { threshold: 0.15 });
  for (const clip of clips) observer.observe(clip);
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    for (const clip of clips) {
      resume.delete(clip);
      clip.pause();
    }
  });
}
