// Each preview section has its own selection. All figures remain available without JS.
for (const section of document.querySelectorAll('.previews')) {
  const choices = section.querySelector('.preview-choices');
  const buttons = choices.querySelectorAll('button');

  function selectClip(selected) {
    for (const button of buttons) {
      const current = button === selected;
      const figure = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-pressed', String(current));
      figure.hidden = !current;
    }
  }

  selectClip(buttons[0]);
  choices.classList.add('ready');
  for (const button of buttons) {
    button.addEventListener('click', () => selectClip(button));
  }
  if (section.id === 'previews') {
    document.querySelector('.hero-actions a[href="#previews"]').addEventListener('click', () => {
      selectClip(buttons[0]);
    });
  }
}

// The stats count up from zero as each one comes on screen. The real numbers are in the
// HTML, so if this never runs they just sit there. ponytail: JS, not a CSS counter, because
// a CSS counter would move the numbers out of the page text.
function countUp(stat) {
  stat.classList.add('counting');
  const text = stat.querySelector('b').firstChild;
  const [, prefix, digits] = text.data.match(/^(\D*)(\d+)/);
  if (!+digits) return;
  const start = performance.now();
  requestAnimationFrame(function tick(now) {
    const t = Math.min((now - start) / 1400, 1);
    text.data = prefix + Math.round(digits * (1 - (1 - t) ** 3));
    if (t < 1) requestAnimationFrame(tick);
  });
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      seen.unobserve(target);
      // On load the stat is still waiting its turn in the intro: start with it, not before.
      const intro = target.getAnimations().find(a => a.animationName === 'rise');
      setTimeout(countUp, intro ? intro.effect.getTiming().delay - (intro.currentTime ?? 0) : 0, target);
    }
  });
  for (const stat of document.querySelectorAll('.stats a')) seen.observe(stat);
}
