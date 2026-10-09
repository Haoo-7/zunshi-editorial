export {};

let cleanup: (() => void) | undefined;
let pendingTraverseHash: string | undefined;
let previousPaperTop = 0;

document.addEventListener('astro:before-swap', () => {
  previousPaperTop = document.querySelector('.paper')?.getBoundingClientRect().top ?? 0;
});

document.addEventListener('astro:before-preparation', (event) => {
  const navigation = event as Event & { navigationType?: string; to?: URL };
  pendingTraverseHash = navigation.navigationType === 'traverse' ? navigation.to?.hash || undefined : undefined;
});

document.addEventListener('astro:after-swap', () => {
  if (pendingTraverseHash) {
    const targetId = decodeURIComponent(pendingTraverseHash.slice(1));
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'instant', block: 'start', inline: 'nearest' });
    pendingTraverseHash = undefined;
  }

  const paper = document.querySelector('.paper')?.getBoundingClientRect();
  if (!paper) return;
  const style = document.documentElement.style;
  style.setProperty('--paper-snapshot-left', `${paper.left}px`);
  style.setProperty('--paper-snapshot-width', `${paper.width}px`);
  style.setProperty('--paper-old-top', `${previousPaperTop}px`);
  style.setProperty('--paper-new-top', `${paper.top}px`);
  style.setProperty('--paper-old-origin', `${-previousPaperTop + innerHeight * .2}px`);
  style.setProperty('--paper-new-origin', `${-paper.top + innerHeight * .2}px`);
});

function initSite() {
  cleanup?.();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cover = document.querySelector<HTMLElement>('.cover-art');
  const controller = new AbortController();
  const { signal } = controller;
  let ticking = false;

  function updateReadingPosition() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    document.documentElement.style.setProperty('--reading-progress', String(scrollable > 0 ? window.scrollY / scrollable : 0));
    if (cover && !reduceMotion.matches) {
      const shift = Math.min(window.scrollY, 500);
      cover.style.setProperty('--glyph-y', `${shift * -0.055}px`);
      cover.style.setProperty('--photo-y', `${shift * 0.024}px`);
    }
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(updateReadingPosition);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true, signal });
  window.addEventListener('resize', updateReadingPosition, { signal });
  reduceMotion.addEventListener('change', () => {
    cover?.style.removeProperty('--glyph-y');
    cover?.style.removeProperty('--photo-y');
    updateReadingPosition();
  }, { signal });

  document.querySelector('[data-back-top]')?.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    const target = document.querySelector<HTMLElement>('.masthead-name');
    target?.setAttribute('tabindex', '-1');
    target?.focus({ preventScroll: true });
  }, { signal });

  const sections = document.querySelectorAll<HTMLElement>('[data-reading-section]');
  const observer = sections.length
    ? new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        document.querySelectorAll('.story-index nav a').forEach((link) => {
          if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    }, { rootMargin: '-12% 0px -65% 0px', threshold: 0 })
    : undefined;
  sections.forEach((section) => observer?.observe(section));

  cleanup = () => {
    controller.abort();
    observer?.disconnect();
  };
  updateReadingPosition();
}

document.addEventListener('astro:page-load', initSite);
initSite();
