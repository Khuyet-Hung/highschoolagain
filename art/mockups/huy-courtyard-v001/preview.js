'use strict';
(() => {
  const scene = document.querySelector('.scene');
  const sprites = [...document.querySelectorAll('.sprite')];
  const buttons = [...document.querySelectorAll('[data-pick]')];
  const scale = document.querySelector('#scale');
  const position = document.querySelector('#position');
  const text = document.querySelector('#sample-text');
  const showDialogue = document.querySelector('#show-dialogue');
  const cycle = document.querySelector('#cycle');
  let index = 0;
  let timer = null;
  function select(next) {
    index = (next + sprites.length) % sprites.length;
    sprites.forEach((sprite, i) => {
      sprite.classList.toggle('active', i === index);
      sprite.setAttribute('aria-hidden', String(i !== index));
    });
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    document.querySelector('#status').textContent = buttons[index].textContent;
    scene.dataset.expression = sprites[index].dataset.expression;
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    cycle.setAttribute('aria-pressed', 'false');
    cycle.textContent = 'Tự chuyển biểu cảm';
  }
  function updateLayout() {
    scene.style.setProperty('--sprite-height', `${scale.value}%`);
    scene.style.setProperty('--sprite-x', `${position.value}%`);
    document.querySelector('#scale-value').textContent = `${scale.value}%`;
    document.querySelector('#position-value').textContent = `${position.value}%`;
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => { stop(); select(i); }));
  scale.addEventListener('input', updateLayout);
  position.addEventListener('input', updateLayout);
  text.addEventListener('input', () => { document.querySelector('#dialogue-text').textContent = text.value; });
  showDialogue.addEventListener('change', () => { document.querySelector('.dialogue').hidden = !showDialogue.checked; });
  cycle.addEventListener('click', () => {
    if (timer) return stop();
    timer = setInterval(() => select(index + 1), 900);
    cycle.setAttribute('aria-pressed', 'true');
    cycle.textContent = 'Dừng chuyển';
  });
  document.querySelector('#reset').addEventListener('click', () => {
    stop(); select(0); scale.value = '108'; position.value = '50'; updateLayout();
    text.value = '...'; text.dispatchEvent(new Event('input'));
    showDialogue.checked = true; showDialogue.dispatchEvent(new Event('change'));
  });
  document.addEventListener('keydown', event => {
    if (event.target.closest('input, textarea, button, select')) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault(); stop(); select(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  const query = new URLSearchParams(location.search);
  if (query.has('capture')) document.body.classList.add('capture');
  const requested = sprites.findIndex(sprite => sprite.dataset.expression === query.get('expression'));
  select(requested >= 0 ? requested : 0);
  updateLayout();
  // All six PNGs decode before automatic switching can start, avoiding load flashes.
  cycle.disabled = true;
  Promise.all([...document.images].map(image => image.decode())).then(() => {
    cycle.disabled = false;
    document.documentElement.dataset.ready = 'true';
  }).catch(() => {
    document.querySelector('.asset-error').hidden = false;
    document.documentElement.dataset.ready = 'error';
  });
})();
