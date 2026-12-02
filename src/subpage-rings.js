/**
 * Lightweight scroll-choreographed Sectr ring backdrop for subpages
 * (/privacy/, /support/, /terms/, /changelog/, 404).
 * Pans gently left/right, rotates, and expands concentric sectors as you scroll.
 */
export function initSubpageRings() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.createElement('canvas');
  canvas.className = 'subpage-rings-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const wedges = [
    { ring: 0, start: 0.1, span: 1.45, color: 'rgba(246, 199, 68, 0.34)' },
    { ring: 0, start: 1.68, span: 1.32, color: 'rgba(255, 112, 72, 0.34)' },
    { ring: 0, start: 3.12, span: 1.40, color: 'rgba(44, 199, 137, 0.30)' },
    { ring: 0, start: 4.65, span: 1.42, color: 'rgba(41, 151, 255, 0.34)' },
    { ring: 1, start: 0.2, span: 0.85, color: 'rgba(245, 184, 65, 0.24)' },
    { ring: 1, start: 1.15, span: 0.95, color: 'rgba(244, 71, 91, 0.24)' },
    { ring: 1, start: 2.25, span: 0.72, color: 'rgba(203, 69, 150, 0.24)' },
    { ring: 1, start: 3.15, span: 1.15, color: 'rgba(44, 199, 137, 0.24)' },
    { ring: 1, start: 4.45, span: 0.92, color: 'rgba(142, 108, 255, 0.24)' },
    { ring: 1, start: 5.50, span: 0.65, color: 'rgba(41, 151, 255, 0.24)' }
  ];

  let w = 0;
  let h = 0;
  let dpr = 1;
  let targetP = 0;
  let currentP = 0;
  let rafId = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function updateScroll() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetP = Math.min(1, Math.max(0, (window.scrollY || 0) / max));
  }

  function draw() {
    rafId = requestAnimationFrame(draw);
    currentP += (targetP - currentP) * 0.08;
    const p = prefersReducedMotion ? 0 : currentP;

    ctx.clearRect(0, 0, w, h);

    // Pan smoothly from top-right -> left -> centered expansion
    const cx = w * (0.76 - Math.sin(p * Math.PI) * 0.44);
    const cy = h * (0.28 + p * 0.35);
    const baseR = Math.min(w, h) * (0.26 + p * 0.24);
    const explode = Math.sin(p * Math.PI) * 34;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(p * 1.15);

    for (const seg of wedges) {
      const rIn = baseR * (seg.ring === 0 ? 0.55 : 1.08) + seg.ring * explode;
      const rOut = baseR * (seg.ring === 0 ? 0.98 : 1.54) + seg.ring * explode;
      ctx.beginPath();
      ctx.arc(0, 0, rOut, seg.start, seg.start + seg.span, false);
      ctx.arc(0, 0, rIn, seg.start + seg.span, seg.start, true);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();
    }

    ctx.restore();
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('scroll', updateScroll, { passive: true });
  resize();
  updateScroll();
  rafId = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('scroll', updateScroll);
  };
}
