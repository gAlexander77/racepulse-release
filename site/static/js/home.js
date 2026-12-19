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
