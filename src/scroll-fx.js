/**
 * Shared Apple-style scroll choreography across every page:
 * - Shrinking frosted glass header + reading progress bar
 * - Staggered entrance reveals (IntersectionObserver)
 * - Scroll-zoom depth fallback based on top-edge entry (works for tall containers too)
 * - Subpage hero scroll parallax fallback
 */
export function initAppleScrollFX() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');

  let progressBar = null;
  if (header) {
    progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    progressBar.setAttribute('aria-hidden', 'true');
    header.appendChild(progressBar);

    const syncHeaderMetrics = () => {
      const h = header.offsetHeight || 64;
      document.documentElement.style.setProperty('--header-h', `${h}px`);
    };
    new ResizeObserver(syncHeaderMetrics).observe(header);
    syncHeaderMetrics();
  }

  const supportsScrollTimeline =
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

  const supportsViewTimeline =
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

  const subHeroInner = document.querySelector('.subpage-hero-inner');
  const zoomEls = !prefersReducedMotion && !supportsViewTimeline ? [...document.querySelectorAll('[data-scroll-zoom]')] : [];

  function onScroll() {
    const y = window.scrollY || 0;
    if (header) {
      header.classList.toggle('is-scrolled', y > 18);
    }

    if (!supportsScrollTimeline && progressBar) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
    }

    if (!prefersReducedMotion && !supportsScrollTimeline && subHeroInner) {
      const t = Math.min(1, Math.max(0, y / 340));
      subHeroInner.style.transform = `translate3d(0, ${(t * -28).toFixed(1)}px, 0) scale(${(1 - t * 0.03).toFixed(4)})`;
      subHeroInner.style.opacity = String(1 - t * 0.45);
    }

    // Top-edge scroll-zoom progress works reliably even when an element is taller than the viewport
    if (zoomEls.length > 0) {
      const vh = Math.max(1, window.innerHeight);
      for (const el of zoomEls) {
        const top = el.getBoundingClientRect().top;
        const entryProgress = Math.min(1, Math.max(0, (vh * 0.96 - top) / (vh * 0.52)));
        const s = 0.94 + entryProgress * 0.06;
        const o = 0.55 + entryProgress * 0.45;
        el.style.transform = entryProgress >= 0.999 ? 'none' : `scale(${s.toFixed(4)})`;
        el.style.opacity = String(Number(o.toFixed(3)));
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  const revealEls = document.querySelectorAll('[data-reveal]');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
}
