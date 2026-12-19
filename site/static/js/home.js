// The poster and native player work without scripting. Layer on controls that
// leave the telemetry at the bottom of the game recording unobstructed.
const rig = document.querySelector('.rig');
const stage = rig.querySelector('.rig-stage');
const demo = rig.querySelector('video');
const playback = rig.querySelector('.playback');
const expand = rig.querySelector('.expand');

function showPlaybackState() {
  playback.classList.toggle('playing', !demo.paused);
  playback.setAttribute('aria-label', demo.paused ? 'Play preview' : 'Pause preview');
}
demo.addEventListener('play', showPlaybackState);
demo.addEventListener('pause', showPlaybackState);
playback.addEventListener('click', () => {
  if (demo.paused) demo.play().catch(() => { demo.controls = true; });
  else demo.pause();
});
if (demo.requestFullscreen && document.fullscreenEnabled) {
  expand.hidden = false;
  expand.addEventListener('click', () => {
    demo.requestFullscreen().catch(() => { demo.controls = true; });
  });
  demo.addEventListener('fullscreenchange', () => {
    demo.controls = document.fullscreenElement === demo;
  });
} else if (demo.webkitEnterFullscreen) {
  expand.hidden = false;
  expand.addEventListener('click', () => demo.webkitEnterFullscreen());
}
demo.controls = false;
rig.querySelector('.rig-controls').hidden = false;

const canTilt = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
rig.addEventListener('pointermove', event => {
  if (!canTilt.matches) return;
  const bounds = rig.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  stage.style.setProperty('--yaw', (-15 + x * 9) + 'deg');
  stage.style.setProperty('--pitch', (5 - y * 7) + 'deg');
});
rig.addEventListener('pointerleave', () => {
  stage.style.removeProperty('--yaw');
  stage.style.removeProperty('--pitch');
});

// Without JS the figures stay in reading order, each with its native controls.
const choices = document.querySelector('.preview-choices');
const buttons = choices.querySelectorAll('button');
function selectClip(selected, play) {
  for (const button of buttons) {
    const current = button === selected;
    const figure = document.getElementById(button.getAttribute('aria-controls'));
    const video = figure.querySelector('video');
    button.setAttribute('aria-pressed', current);
    figure.hidden = !current;
    if (!current) video.pause();
    else if (play) video.play().catch(() => {});
  }
}
selectClip(buttons[0], false);
choices.hidden = false;
for (const button of buttons) {
  button.addEventListener('click', () => selectClip(button, true));
}
document.querySelector('.hero-actions a[href="#previews"]').addEventListener('click', () => {
  selectClip(buttons[0], true);
});
