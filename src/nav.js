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

    // Close mobile popover when clicking in-page links and sync active nav highlight on homepage
    const overviewLink = siteMenu.querySelector('a[href="./"], a[href="/"]');
    const viewsLink = siteMenu.querySelector('a[href="#features"]');
    const downloadLink = siteMenu.querySelector('a[href="#download"]');
    const featuresEl = document.getElementById('features');
    const downloadEl = document.getElementById('download');

    siteMenu.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', () => {
        if (!header.classList.contains('is-wide') && siteMenu.matches(':popover-open')) {
          try {
            siteMenu.hidePopover();
          } catch {
            // Ignore
          }
        }
      });
    });

    if (overviewLink && viewsLink && featuresEl) {
      let lockedSection = null;
      let lockTimer = 0;

      const setHomeNavSection = (section) => {
        overviewLink.removeAttribute('aria-current');
        viewsLink.removeAttribute('aria-current');
        downloadLink?.removeAttribute('aria-current');

        if (section === 'views') {
          viewsLink.setAttribute('aria-current', 'location');
        } else if (section === 'download' && downloadLink) {
          downloadLink.setAttribute('aria-current', 'location');
        } else {
          overviewLink.setAttribute('aria-current', 'page');
        }
      };

      const computeSectionFromScroll = () => {
        const triggerY = (header.offsetHeight || 64) + window.innerHeight * 0.35;
        if (downloadEl && downloadEl.getBoundingClientRect().top <= triggerY) {
          return 'download';
        }
        if (featuresEl.getBoundingClientRect().top <= triggerY) {
          return 'views';
        }
        return 'overview';
      };

      const syncHomeNav = () => {
        if (lockedSection) return;
        setHomeNavSection(computeSectionFromScroll());
      };

      const lockSection = (section) => {
        lockedSection = section;
        setHomeNavSection(section);
        clearTimeout(lockTimer);
        lockTimer = window.setTimeout(() => {
          lockedSection = null;
          syncHomeNav();
        }, 900);
      };

      viewsLink.addEventListener('click', () => lockSection('views'));
      downloadLink?.addEventListener('click', () => lockSection('download'));
      overviewLink.addEventListener('click', (e) => {
        e.preventDefault();
        if (window.location.hash) history.replaceState(null, '', './');
        if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'smooth' });
        lockSection('overview');
      });

      window.addEventListener('hashchange', () => {
        if (window.location.hash === '#features') lockSection('views');
        else if (window.location.hash === '#download') lockSection('download');
        else syncHomeNav();
      });

      window.addEventListener('scroll', syncHomeNav, { passive: true });
      if (window.location.hash === '#features') setHomeNavSection('views');
      else if (window.location.hash === '#download') setHomeNavSection('download');
      else syncHomeNav();
    }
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
