for (const card of document.querySelectorAll('.partner-package')) {
  const summary = card.querySelector('summary');
  const panel = card.querySelector('.partner-reveal');
  let animation;
  let expanding = card.open;

  summary.addEventListener('click', event => {
    if (!panel.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    expanding = animation ? !expanding : !card.open;
    const from = card.open ? panel.getBoundingClientRect().height : 0;
    animation?.cancel();
    card.open = true;
    card.classList.toggle('is-closing', !expanding);
    const to = expanding ? panel.scrollHeight : 0;
    animation = panel.animate([{height: from + 'px'}, {height: to + 'px'}], {
      duration: 320, easing: 'ease-in-out'
    });
    animation.onfinish = () => {
      card.open = expanding;
      card.classList.remove('is-closing');
      animation = null;
    };
  });
}
