export function initProjectsFilter() {
  const search = document.querySelector<HTMLInputElement>('#project-search');
  const chips = document.querySelectorAll<HTMLButtonElement>('.filter-chip');
  const cards = document.querySelectorAll<HTMLElement>('.project-card');
  const empty = document.querySelector<HTMLElement>('#empty-state');
  const count = document.querySelector<HTMLElement>('#result-count');
  const params = new URLSearchParams(location.search);

  function apply() {
    const lang = params.get('lang') ?? '';
    const q = (params.get('q') ?? '').toLowerCase().trim();
    let shown = 0;

    cards.forEach((card) => {
      const matchLang = !lang || card.dataset.language === lang;
      const matchQ = !q || (card.dataset.search ?? '').includes(q);
      const visible = matchLang && matchQ;
      card.hidden = !visible;
      if (visible) shown++;
    });

    chips.forEach((chip) => {
      const active = (chip.dataset.lang ?? '') === lang;
      chip.setAttribute('aria-pressed', String(active));
    });

    if (search) search.value = q;
    if (count) count.textContent = String(shown);
    if (empty) empty.hidden = shown !== 0;
  }

  chips.forEach((chip) => chip.addEventListener('click', () => {
    const lang = chip.dataset.lang ?? '';
    lang ? params.set('lang', lang) : params.delete('lang');
    history.replaceState(null, '', `${location.pathname}?${params}`);
    apply();
  }));

  search?.addEventListener('input', () => {
    const q = search.value.trim();
    q ? params.set('q', q) : params.delete('q');
    history.replaceState(null, '', `${location.pathname}?${params}`);
    apply();
  });

  apply();
}