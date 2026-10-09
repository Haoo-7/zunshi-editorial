export {};

let cleanup: (() => void) | undefined;

function initArchiveFilter() {
  cleanup?.();

  const search = document.querySelector<HTMLInputElement>('#archive-search');
  const stage = document.querySelector<HTMLSelectElement>('#archive-stage');
  const clear = document.querySelector<HTMLButtonElement>('#clear-search');
  const countNode = document.querySelector<HTMLElement>('#result-count');
  const emptyState = document.querySelector<HTMLElement>('#archive-empty');
  const reset = document.querySelector<HTMLButtonElement>('#reset-filters');
  if (!search || !stage || !clear || !countNode || !emptyState || !reset) {
    cleanup = undefined;
    return;
  }
  const searchInput = search;
  const stageSelect = stage;
  const clearButton = clear;
  const resultCount = countNode;
  const empty = emptyState;
  const resetButton = reset;

  const controller = new AbortController();
  const { signal } = controller;
  const entries = [...document.querySelectorAll<HTMLElement>('.archive-entry')];
  const params = new URL(location.href).searchParams;
  searchInput.value = params.get('q') || '';
  const initialStage = params.get('stage');
  if (initialStage && [...stageSelect.options].some((option) => option.value === initialStage)) stageSelect.value = initialStage;

  function applyFilters(updateUrl = true) {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let count = 0;
    entries.forEach((entry) => {
      const matches = (stageSelect.value === 'all' || entry.dataset.stage === stageSelect.value)
        && (!query || entry.dataset.search?.toLocaleLowerCase().includes(query));
      entry.hidden = !matches;
      if (matches) count += 1;
    });
    clearButton.hidden = !searchInput.value;
    resultCount.textContent = `${count} 件档案`;
    empty.hidden = count > 0;
    if (updateUrl) {
      const url = new URL(location.href);
      if (query) url.searchParams.set('q', searchInput.value.trim());
      else url.searchParams.delete('q');
      if (stageSelect.value !== 'all') url.searchParams.set('stage', stageSelect.value);
      else url.searchParams.delete('stage');
      history.replaceState(null, '', url);
    }
  }

  searchInput.addEventListener('input', () => applyFilters(), { signal });
  stageSelect.addEventListener('change', () => applyFilters(), { signal });
  clearButton.addEventListener('click', () => {
    searchInput.value = '';
    applyFilters();
    searchInput.focus();
  }, { signal });
  resetButton.addEventListener('click', () => {
    searchInput.value = '';
    stageSelect.value = 'all';
    applyFilters();
    searchInput.focus();
  }, { signal });
  applyFilters(false);

  cleanup = () => controller.abort();
}

document.addEventListener('astro:page-load', initArchiveFilter);
initArchiveFilter();
