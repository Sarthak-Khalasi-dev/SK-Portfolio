import { useRef } from 'react';
import { gsap, useGSAP, isTouch, prefersReducedMotion } from '../lib/gsap';

/**
 * Two-part cursor: a fast dot and a lagging ring.
 * - grows over links/buttons            (.is-hover)
 * - becomes a filled "View" disc over [data-cursor="view"] elements (project images)
 * Desktop pointers only.
 */
export default function CustomCursor() {
  const root = useRef(null);

  useGSAP(() => {
    if (isTouch() || prefersReducedMotion()) return;
    const el = root.current;
    const dot = el.querySelector('.cursor-dot');
    const ring = el.querySelector('.cursor-ring');
    const label = el.querySelector('.cursor-label');
    document.documentElement.classList.add('has-cursor');

    gsap.set([dot, ring], { xPercent: 0, yPercent: 0, x: -100, y: -100 });
    const dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power3.out' });
    const ry = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power3.out' });

    const onMove = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      const target = e.target.closest?.('[data-cursor], a, button, [role="button"], input, textarea');
      const view = target?.closest('[data-cursor="view"]');
      el.classList.toggle('is-view', Boolean(view));
      el.classList.toggle('is-hover', Boolean(target) && !view);
      if (view) label.textContent = view.dataset.cursorLabel || 'View';
    };
    const onLeave = () => el.classList.add('is-hidden');
    const onEnter = () => el.classList.remove('is-hidden');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('pointerenter', onEnter);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('pointerenter', onEnter);
    };
  });

  return (
    <div className="cursor" ref={root} aria-hidden="true">
      <span className="cursor-dot" />
      <span className="cursor-ring">
        <span className="cursor-label">View</span>
      </span>
    </div>
  );
}
