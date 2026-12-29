import { useEffect } from 'react';

/**
 * Coordinates two GPU-friendly scroll effects across the storefront:
 * 1. IntersectionObserver toggling `.is-in-view` when `[data-reveal]` or
 *    `[data-leaf-seam]` enters or leaves the viewport (fade-in / fade-out).
 * 2. Passive `requestAnimationFrame` scroll progress (`--seam-shift` from -1 to +1)
 *    calculated ONLY for seams currently in view to avoid off-screen layout reads.
 */
export function useScrollChoreography(): void {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal], [data-leaf-seam]')
    );

    if (reduced) {
      revealEls.forEach((el) => el.classList.add('is-in-view'));
      root.style.setProperty('--seam-shift', '0');
      return;
    }

    const activeSeams = new Set<HTMLElement>();
    const vhInit = window.innerHeight || 800;

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vhInit * 0.94 && rect.bottom > vhInit * 0.05) {
        el.classList.add('is-in-view');
        if (el.hasAttribute('data-leaf-seam')) activeSeams.add(el);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          const isSeam = target.hasAttribute('data-leaf-seam');
          if (entry.isIntersecting) {
            target.classList.add('is-in-view');
            if (isSeam) activeSeams.add(target);
          } else {
            if (isSeam) activeSeams.delete(target);
            const rect = entry.boundingClientRect;
            const vh = window.innerHeight || 800;
            if (rect.bottom < -30 || rect.top > vh + 30) {
              target.classList.remove('is-in-view');
            }
          }
        }
      },
      {
        threshold: [0, 0.08, 0.16],
        rootMargin: '40px 0px -6% 0px',
      }
    );

    revealEls.forEach((el) => observer.observe(el));

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      if (activeSeams.size === 0) return;
      const vh = window.innerHeight || 800;
      for (const seam of activeSeams) {
        const rect = seam.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const norm = Math.max(-1.2, Math.min(1.2, (center - vh * 0.5) / (vh * 0.7)));
        seam.style.setProperty('--seam-shift', norm.toFixed(3));
      }
    };

    const onScroll = () => {
      if (!rafId && activeSeams.size > 0) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      activeSeams.clear();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);
}
