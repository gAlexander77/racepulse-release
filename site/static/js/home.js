// All preview figures are present in the HTML. The selector shows one at a time.
const choices = document.querySelector('.preview-choices');
const buttons = choices.querySelectorAll('button');
function selectClip(selected) {
  for (const button of buttons) {
    const current = button === selected;
    const figure = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-pressed', current);
    figure.hidden = !current;
  }
}
selectClip(buttons[0]);
choices.classList.add('ready');
for (const button of buttons) {
  button.addEventListener('click', () => selectClip(button));
}
document.querySelector('.hero-actions a[href="#previews"]').addEventListener('click', () => {
  selectClip(buttons[0]);
});
