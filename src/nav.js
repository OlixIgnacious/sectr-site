// Shared accessible responsive navbar + clipboard helper
export function initNavbar() {
  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js');
  }

  const header = document.querySelector('.site-header');
  const headerInner = header?.querySelector('.header-inner');
  const siteMenu = document.getElementById('site-menu');
  let collapsedWidth = 0;

  function updateNavbarLayout() {
    if (!header || !headerInner || !siteMenu) return;

    const wasOpen = !header.classList.contains('is-wide') && siteMenu.matches(':popover-open');
    if (!header.classList.contains('is-wide') && header.clientWidth <= collapsedWidth) {
      return;
    }

    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    siteMenu.removeAttribute('popover');

    const fits = headerInner.scrollWidth <= headerInner.clientWidth;
    if (!fits) {
      header.classList.remove('is-wide');
      siteMenu.setAttribute('popover', 'auto');
      collapsedWidth = header.clientWidth;
      if (wasOpen) {
        try {
          siteMenu.showPopover();
        } catch {
          // Ignore if browser rejects re-opening mid-resize
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  }

  if (header && headerInner && siteMenu) {
    const navObserver = new ResizeObserver(updateNavbarLayout);
    navObserver.observe(header);
    navObserver.observe(siteMenu);
    updateNavbarLayout();
  }
}

export function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch {
        btn.textContent = 'Copy failed';
      }
    });
  });
}
