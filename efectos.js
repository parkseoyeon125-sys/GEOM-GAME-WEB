(() => {
  const $ = s => document.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = v => Math.min(1, Math.max(0, v));

  // Scroll con inercia
  const lenis = !calm && window.Lenis ? new Lenis({ lerp: 0.075, wheelMultiplier: 0.9 }) : null;
  if (lenis) {
    document.querySelectorAll('a[href^="#"]').forEach(a =>
      a.addEventListener('click', e => {
        const target = $(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -76, duration: 1.3 });
      })
    );
  }

  // Animaciones ligadas a la posición del scroll
  const items = [
    ...document.querySelectorAll('.hud, .section-head, .card, .step, .req-panel, .req-item, .cta-strip, .footer-inner'),
  ].map((el, i) => ({ el, delay: (i % 4) * 0.1, v: 0 }));

  if (!calm) items.forEach(o => o.el.classList.add('rv'));
  const topOf = el => {
    let y = 0;
    for (; el; el = el.offsetParent) y += el.offsetTop;
    return y;
  };
  const bar = $('.progress'),
    word = $('.word'),
    art = $('.art'),
    intro = $('.intro'),
    tagline = $('.tagline');

  function frame(time) {
    if (lenis) lenis.raf(time);
    const y = scrollY,
      vh = innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    if (!calm && innerWidth > 820) {
      const h = clamp(y / vh);
      if (word) {
        word.style.translate = `${-h * 14}vw ${y * 0.2}px`;
        word.style.opacity = 1 - h;
      }
      if (art) {
        art.style.translate = `0 ${y * -0.05}px`;
        art.style.scale = 1 + h * 0.06;
      }
      if (intro) intro.style.opacity = 1 - clamp((h - 0.35) * 2);
      if (tagline) tagline.style.opacity = 1 - clamp((h - 0.35) * 2);
    }

    if (!calm) {
      items.forEach(o => {
        const top = topOf(o.el);
        const span = Math.max(1, Math.min(vh * 0.35, max + vh - top));
        const enter = clamp((y + vh - top) / span - o.delay * clamp((max - y) / 200));
        const leave = clamp((top + o.el.offsetHeight - y - 60) / (vh * 0.22));
        o.v += (Math.min(enter, leave) - o.v) * 0.09;
        const e = 1 - Math.pow(1 - o.v, 3);
        o.el.style.opacity = e;
        o.el.style.translate = `0 ${(1 - e) * 60}px`;
        o.el.style.scale = 0.95 + e * 0.05;
      });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
