(() => {
  const views = [...document.querySelectorAll('[data-view]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  const description = document.querySelector('.view-description');
  const dialog = document.querySelector('.image-dialog');
  const dialogImage = dialog?.querySelector('.dialog-image');
  const dialogTitle = document.getElementById('image-dialog-title');
  let lastTrigger;

  function setView(view) {
    panels.forEach(panel => { panel.hidden = panel.dataset.panel !== view; });
    views.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
    description.textContent = view === 'website'
      ? 'Actual website captures, anonymized, alongside working redesign concepts. Select a concept to explore it.'
      : 'Original advertising layouts, anonymized, alongside a new creative direction.';
  }

  views.forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
  document.documentElement.classList.add('has-portfolio-js');
  setView('ad');

  if (dialog && typeof dialog.showModal === 'function') {
    document.querySelectorAll('[data-enlarge]').forEach(button => {
      button.addEventListener('click', () => {
        const image = button.querySelector('img');
        lastTrigger = button;
        dialogImage.src = image.currentSrc || image.src;
        dialogImage.alt = image.alt;
        const name = button.closest('.case-study').querySelector('h3').textContent;
        const state = button.closest('.comparison-card').classList.contains('after') ? 'After' : 'Before';
        dialogTitle.textContent = `${name} — ${state}`;
        dialog.showModal();
        dialog.scrollTop = 0;
      });
    });
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      const bounds = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
    });
    dialog.addEventListener('close', () => {
      dialogImage.removeAttribute('src');
      lastTrigger?.focus({preventScroll: true});
    });
  }
  document.getElementById('current-year').textContent = String(new Date().getFullYear());
})();
