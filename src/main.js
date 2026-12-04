import { initSunburstHero } from './sunburst.js';
import { initNavbar, initCopyButtons } from './nav.js';
import { initAppleScrollFX } from './scroll-fx.js';

initNavbar();
initCopyButtons();
initAppleScrollFX();

const sunburstContainer = document.getElementById('sunburst-canvas');
const stageDock = document.getElementById('stage-dock');
let sunburstController = null;

if (sunburstContainer) {
  const btnRainbow = document.getElementById('btn-spectrum');
  const btnWarm = document.getElementById('btn-tonal');
  const btnReset = document.getElementById('btn-reset');
  const btnPlay = document.getElementById('btn-play');

  sunburstController = initSunburstHero({
    container: sunburstContainer,
    hubLabelEl: document.getElementById('center-hub-label'),
    hubNameEl: document.getElementById('hub-name'),
    hubSizeEl: document.getElementById('hub-size'),
    hudSwatchEl: document.getElementById('hud-swatch'),
    hudPathEl: document.getElementById('hud-path'),
    hudMetaEl: document.getElementById('hud-meta'),
    tooltipEl: document.getElementById('canvas-tooltip'),
    breadcrumbsEl: document.getElementById('sunburst-breadcrumbs'),
    dockEl: stageDock,
    onStateChange({ colorMode, isPlaying }) {
      btnRainbow?.setAttribute('aria-pressed', String(colorMode === 'spectrum'));
      btnWarm?.setAttribute('aria-pressed', String(colorMode === 'tonal'));
      if (btnPlay) {
        btnPlay.textContent = isPlaying ? 'Pause' : 'Play';
      }
    }
  });

  btnRainbow?.addEventListener('click', () => sunburstController.setColorMode('spectrum'));
  btnWarm?.addEventListener('click', () => sunburstController.setColorMode('tonal'));
  btnReset?.addEventListener('click', () => sunburstController.resetRoot());
  btnPlay?.addEventListener('click', () => sunburstController.togglePlay());
}

// Compute piecewise scroll progress anchored to actual DOM section centers
// so Band 2, Band 3, Band 4, and Band 5 never desync regardless of screen height or open FAQs.
const anchors = [
  { el: document.querySelector('.flow-hero'), t: 0.0 },
  { el: document.querySelector('.band-left'), t: 0.25 },
  { el: document.querySelector('.band-right'), t: 0.50 },
  { el: document.getElementById('features'), t: 0.75 },
  { el: document.getElementById('download'), t: 1.0 }
].filter((item) => item.el);

function updateAnchoredScroll() {
  if (!sunburstController || anchors.length < 2) return;
  const scrollY = window.scrollY || 0;
  const vh = Math.max(1, window.innerHeight);

  const stops = anchors.map((a, idx) => {
    const rect = a.el.getBoundingClientRect();
    const docTop = rect.top + scrollY;
    // First band anchors at scrollY = 0; others anchor when centered in viewport
    const targetY = idx === 0 ? 0 : Math.max(0, docTop + a.el.offsetHeight * 0.42 - vh * 0.5);
    return { y: targetY, t: a.t };
  });

  let progress = 0;
  if (scrollY <= stops[0].y) {
    progress = stops[0].t;
  } else if (scrollY >= stops[stops.length - 1].y) {
    progress = stops[stops.length - 1].t;
  } else {
    for (let i = 0; i < stops.length - 1; i++) {
      const s0 = stops[i];
      const s1 = stops[i + 1];
      if (scrollY >= s0.y && scrollY <= s1.y) {
        const span = Math.max(1, s1.y - s0.y);
        progress = s0.t + ((scrollY - s0.y) / span) * (s1.t - s0.t);
        break;
      }
    }
  }

  sunburstController.setScrollProgress(progress);

  // Smoothly retract the interactive dock once scrolling enters the Showcase / Download bands
  if (stageDock) {
    const hideDock = progress >= 0.61;
    stageDock.classList.toggle('is-dock-hidden', hideDock);
    stageDock.toggleAttribute('inert', hideDock);
  }
}

window.addEventListener('scroll', updateAnchoredScroll, { passive: true });
window.addEventListener('resize', updateAnchoredScroll, { passive: true });
updateAnchoredScroll();

// Smooth rAF-damped 3D tilt on Mac window showcase
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const macWindow = document.getElementById('mac-window');
if (macWindow && !prefersReducedMotion) {
  let targetRX = 0;
  let targetRY = 0;
  let currentRX = 0;
  let currentRY = 0;
  let tiltRaf = 0;

  function stepTilt() {
    currentRX += (targetRX - currentRX) * 0.14;
    currentRY += (targetRY - currentRY) * 0.14;
    if (Math.abs(targetRX - currentRX) > 0.02 || Math.abs(targetRY - currentRY) > 0.02) {
      macWindow.style.transform = `rotateY(${currentRY.toFixed(2)}deg) rotateX(${currentRX.toFixed(2)}deg)`;
      tiltRaf = requestAnimationFrame(stepTilt);
    } else {
      macWindow.style.transform = targetRX === 0 && targetRY === 0 ? '' : `rotateY(${targetRY.toFixed(2)}deg) rotateX(${targetRX.toFixed(2)}deg)`;
      tiltRaf = 0;
    }
  }

  macWindow.addEventListener('pointermove', (e) => {
    const rect = macWindow.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetRY = nx * 5.5;
    targetRX = -ny * 4.5;
    if (!tiltRaf) tiltRaf = requestAnimationFrame(stepTilt);
  });

  macWindow.addEventListener('pointerleave', () => {
    targetRX = 0;
    targetRY = 0;
    if (!tiltRaf) tiltRaf = requestAnimationFrame(stepTilt);
  });
}

// Plain-language App View Switcher
const VIEWS = {
  sunburst: {
    img: './assets/screenshots/storage-sunburst.png',
    alt: 'Sectr showing Mac disk usage as a colorful Sunburst map',
    isPopover: false,
    title: 'See your whole Mac at a glance',
    desc: 'Every folder is drawn as a colorful ring. Big slices mean big folders—click any slice to zoom straight inside, or hover to see its exact size.',
    bullets: [
      '<strong>Scans in about 30 seconds:</strong> Checks millions of files without slowing your Mac down.',
      '<strong>Numbers match Finder:</strong> Shared file copies are counted once, never twice.',
      '<strong>iCloud stays untouched:</strong> Files stored in iCloud stay in the cloud while Sectr scans.'
    ]
  },
  treemap: {
    img: './assets/screenshots/storage-treemap.png',
    alt: 'Sectr showing storage as nested rectangular blocks',
    isPopover: false,
    title: 'Switch to Block View anytime',
    desc: 'Prefer rectangles over rings? Flip to Block View with one click to compare the biggest folders side by side.',
    bullets: [
      '<strong>Opens right where you left off:</strong> Your last scan loads immediately when you open the app.',
      '<strong>Updates as you clean:</strong> Delete a file and the chart adjusts automatically.',
      '<strong>Find any file fast:</strong> Search across your whole Mac as you type.'
    ]
  },
  bloat: {
    img: './assets/screenshots/dev-bloat.png',
    alt: 'Sectr showing safe caches, old app builds, and large offline downloads',
    isPopover: false,
    title: 'Clear hidden app & download clutter',
    desc: 'Old app builds, forgotten project folders, and huge offline AI downloads quietly eat tens of gigabytes. Sectr finds them and marks what is safe to clear.',
    bullets: [
      '<strong>Clear safety labels:</strong> Safe caches are marked in green; anything sensitive stays separate.',
      '<strong>Spots large downloads:</strong> Easily review old app leftovers and offline models.',
      '<strong>Trash first, always:</strong> Nothing is wiped permanently until you empty your Trash.'
    ]
  },
  diff: {
    img: './assets/screenshots/growth-diff.png',
    alt: 'Sectr showing which folders grew or shrank between two scans',
    isPopover: false,
    title: 'Catch what is eating your space',
    desc: 'Compare today with last week to see the exact folders that grew—so you never wonder where your free space vanished.',
    bullets: [
      '<strong>Spot sudden growth:</strong> Filter to only folders that got bigger or smaller.',
      '<strong>Click straight to Finder:</strong> Jump directly to any growing folder in one click.',
      '<strong>Saved privately on your Mac:</strong> Your scan history never leaves your computer.'
    ]
  },
  menubar: {
    img: './assets/screenshots/menubar-popover.png',
    alt: 'Sectr menu bar dropdown showing free storage space and quick scan buttons',
    isPopover: true,
    title: 'Always one click away in your menu bar',
    desc: 'Keep an eye on your free space right from the top of your screen, with optional daily checks when plugged in.',
    bullets: [
      '<strong>Light on battery:</strong> Daily checks can wait until your MacBook is plugged in.',
      '<strong>One-click quick scan:</strong> Check a single folder or your whole Mac anytime.',
      '<strong>Made for macOS:</strong> Respects Apple privacy controls and never uploads your data.'
    ]
  }
};

const tabs = document.querySelectorAll('.view-tab');
const shotImg = document.getElementById('showcase-img');
const shotTitle = document.getElementById('showcase-title');
const shotDesc = document.getElementById('showcase-desc');
const shotBullets = document.getElementById('showcase-bullets');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.view;
    const data = VIEWS[key];
    if (!data) return;

    tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
    if (shotImg) {
      shotImg.src = data.img;
      shotImg.alt = data.alt;
      shotImg.classList.toggle('is-popover', data.isPopover);
    }
    if (shotTitle) shotTitle.textContent = data.title;
    if (shotDesc) shotDesc.textContent = data.desc;
    if (shotBullets) {
      shotBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');
    }
  });
});
