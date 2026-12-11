import { cloneElement, useRef } from 'react';
import { gsap, useGSAP, isTouch, prefersReducedMotion } from '../lib/gsap';

/**
 * Wrap any single element to make it magnetic: it leans toward the pointer
 * and springs back on leave. Inner [data-magnetic-inner] moves further for depth.
 * Disabled on touch devices and for reduced motion.
 */
export default function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);

  useGSAP(
    (ctx, contextSafe) => {
      const el = ref.current;
      if (!el || isTouch() || prefersReducedMotion()) return;
      const inner = el.querySelector('[data-magnetic-inner]');

      const xTo = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'elastic.out(1, 0.35)' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'elastic.out(1, 0.35)' });
      const ixTo = inner && gsap.quickTo(inner, 'x', { duration: 0.9, ease: 'elastic.out(1, 0.35)' });
      const iyTo = inner && gsap.quickTo(inner, 'y', { duration: 0.9, ease: 'elastic.out(1, 0.35)' });

      const move = contextSafe((e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        xTo(dx * strength);
        yTo(dy * strength);
        if (inner) {
          ixTo(dx * strength * 0.5);
          iyTo(dy * strength * 0.5);
        }
      });
      const leave = contextSafe(() => {
        xTo(0); yTo(0);
        if (inner) { ixTo(0); iyTo(0); }
      });

      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    },
    { scope: ref }
  );

  return cloneElement(children, { ref });
}
