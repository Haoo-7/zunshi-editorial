export {};

interface ViewerItem {
  file: string;
  id: string;
  title: string;
  caption: string;
  stageName: string;
  storySlug?: string;
  source?: string;
  note?: string;
  pages?: { file: string; label: string }[];
}

let cleanup: (() => void) | undefined;

function initArchiveViewer() {
  cleanup?.();

  const dialog = document.querySelector<HTMLDialogElement>('#archive-viewer');
  const dataNode = document.querySelector('#archive-data');
  const image = document.querySelector<HTMLImageElement>('#viewer-image');
  const imageArea = document.querySelector<HTMLElement>('#viewer-image-area');
  const zoomButton = document.querySelector<HTMLButtonElement>('#viewer-zoom');
  const originalLink = document.querySelector<HTMLAnchorElement>('#viewer-original');
  const storyLink = document.querySelector<HTMLAnchorElement>('#viewer-story');
  const prevButton = document.querySelector<HTMLButtonElement>('#viewer-prev');
  const nextButton = document.querySelector<HTMLButtonElement>('#viewer-next');
  const closeButton = document.querySelector<HTMLButtonElement>('#viewer-close');
  const pageSelect = document.querySelector<HTMLSelectElement>('#viewer-page-select');
  const pagePrev = document.querySelector<HTMLButtonElement>('#viewer-page-prev');
  const pageNext = document.querySelector<HTMLButtonElement>('#viewer-page-next');
  if (!dialog || !dataNode || !image || !imageArea || !zoomButton || !originalLink || !storyLink || !prevButton || !nextButton || !closeButton || !pageSelect || !pagePrev || !pageNext) {
    cleanup = undefined;
    return;
  }
  const viewerDialog = dialog;
  const archiveImage = image;
  const viewerImageArea = imageArea;
  const viewerZoom = zoomButton;
  const viewerOriginal = originalLink;
  const viewerStory = storyLink;
  const viewerPrev = prevButton;
  const viewerNext = nextButton;
  const viewerPageSelect = pageSelect;
  const viewerPagePrev = pagePrev;
  const viewerPageNext = pageNext;

  const controller = new AbortController();
  const { signal } = controller;
  const items: ViewerItem[] = JSON.parse(dataNode.textContent || '[]');
  let sequence: ViewerItem[] = items;
  let currentIndex = 0;
  let pageIndex = 0;
  let opener: HTMLElement | null = null;

  function resetZoom() {
    viewerImageArea.classList.remove('is-zoomed');
    viewerImageArea.scrollTo(0, 0);
    viewerZoom.setAttribute('aria-pressed', 'false');
    viewerZoom.setAttribute('aria-label', '放大图片');
    viewerZoom.title = '放大图片';
    const icon = viewerZoom.querySelector('i');
    if (icon) icon.className = 'ph ph-magnifying-glass-plus';
  }

  function render() {
    const item = sequence[currentIndex];
    if (!item) return;
    const pages = item.pages || [{ file: item.file, label: item.title }];
    const page = pages[pageIndex];
    if (!page) return;
    resetZoom();
    archiveImage.src = `/archive/${page.file}`;
    archiveImage.alt = `${item.title} · ${pageIndex + 1} / ${pages.length}`;
    viewerOriginal.href = archiveImage.src;
    document.querySelector('#viewer-id')!.textContent = item.id;
    document.querySelector('#viewer-title')!.textContent = item.title;
    document.querySelector('#viewer-caption')!.textContent = item.caption;
    document.querySelector('#viewer-source')!.textContent = item.source || '';
    const note = document.querySelector<HTMLElement>('#viewer-note')!;
    note.textContent = item.note || '';
    note.hidden = !item.note;
    document.querySelector('#viewer-stage')!.textContent = item.stageName;
    document.querySelector('#viewer-count')!.textContent = `档案 ${currentIndex + 1} / ${sequence.length}`;
    viewerPageSelect.replaceChildren(...pages.map((entry, index) => new Option(`${index + 1} / ${pages.length} · ${entry.label}`, String(index))));
    viewerPageSelect.value = String(pageIndex);
    viewerPagePrev.disabled = pageIndex === 0;
    viewerPageNext.disabled = pageIndex === pages.length - 1;
    document.querySelector<HTMLElement>('#viewer-pages')!.hidden = pages.length <= 1;
    viewerStory.hidden = !item.storySlug;
    viewerStory.href = item.storySlug ? `/story/#${item.storySlug}` : '/story/';
    viewerPrev.disabled = sequence.length <= 1;
    viewerNext.disabled = sequence.length <= 1;
  }

  function open(file: string, trigger: HTMLElement | null = null) {
    const visibleFiles = [...document.querySelectorAll<HTMLElement>('.archive-entry:not([hidden])')]
      .map((entry) => entry.querySelector<HTMLElement>('[data-archive]')?.dataset.archive)
      .filter((value): value is string => Boolean(value));
    sequence = visibleFiles.length ? items.filter((item) => visibleFiles.includes(item.file)) : items;
    const containsFile = (item: ViewerItem) => item.file === file || item.pages?.some((page) => page.file === file);
    currentIndex = sequence.findIndex(containsFile);
    if (currentIndex < 0) {
      sequence = items;
      currentIndex = items.findIndex(containsFile);
    }
    if (currentIndex < 0) return;
    pageIndex = Math.max(0, sequence[currentIndex].pages?.findIndex((page) => page.file === file) ?? 0);
    opener = trigger;
    render();
    if (!viewerDialog.open) viewerDialog.showModal();
  }

  function move(direction: number) {
    currentIndex = (currentIndex + direction + sequence.length) % sequence.length;
    pageIndex = 0;
    render();
  }

  function movePage(direction: number) {
    const pages = sequence[currentIndex].pages || [];
    const nextIndex = pageIndex + direction;
    if (nextIndex < 0 || nextIndex >= pages.length) return;
    pageIndex = nextIndex;
    render();
  }

  function close() {
    if (viewerDialog.open) viewerDialog.close();
  }

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const trigger = target.closest<HTMLElement>('[data-archive]');
    if (trigger?.dataset.archive) open(trigger.dataset.archive, trigger);
  }, { signal });
  closeButton.addEventListener('click', close, { signal });
  viewerPrev.addEventListener('click', () => move(-1), { signal });
  viewerNext.addEventListener('click', () => move(1), { signal });
  viewerPagePrev.addEventListener('click', () => movePage(-1), { signal });
  viewerPageNext.addEventListener('click', () => movePage(1), { signal });
  viewerPageSelect.addEventListener('change', () => {
    pageIndex = Number(viewerPageSelect.value);
    render();
    viewerPageSelect.focus();
  }, { signal });
  viewerZoom.addEventListener('click', () => {
    const zoomed = viewerImageArea.classList.toggle('is-zoomed');
    viewerZoom.setAttribute('aria-pressed', String(zoomed));
    viewerZoom.setAttribute('aria-label', zoomed ? '适应窗口' : '放大图片');
    viewerZoom.title = zoomed ? '适应窗口' : '放大图片';
    const icon = viewerZoom.querySelector('i');
    if (icon) icon.className = `ph ph-${zoomed ? 'arrows-in' : 'magnifying-glass-plus'}`;
  }, { signal });
  viewerDialog.addEventListener('keydown', (event) => {
    if (event.target instanceof HTMLSelectElement) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
    if (event.key === 'ArrowUp') { event.preventDefault(); movePage(-1); }
    if (event.key === 'ArrowDown') { event.preventDefault(); movePage(1); }
  }, { signal });
  viewerDialog.addEventListener('click', (event) => {
    if (event.target !== viewerDialog) return;
    const rect = viewerDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
  }, { signal });
  viewerDialog.addEventListener('close', () => {
    resetZoom();
    opener?.focus({ preventScroll: true });
    opener = null;
    const url = new URL(location.href);
    if (url.searchParams.has('item')) {
      url.searchParams.delete('item');
      history.replaceState(null, '', url);
    }
  }, { signal });

  const initialFile = new URL(location.href).searchParams.get('item');
  if (initialFile) open(initialFile);

  cleanup = () => {
    if (viewerDialog.open) viewerDialog.close();
    controller.abort();
  };
}

document.addEventListener('astro:before-swap', () => cleanup?.());
document.addEventListener('astro:page-load', initArchiveViewer);
initArchiveViewer();
