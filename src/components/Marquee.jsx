import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';

const Star = () => (
  <svg className="star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
  </svg>
);

/**
 * Infinite typographic marquee. Speeds up with scroll velocity
 * and flips direction with scroll direction.
 */
export default function Marquee({ words, reverse = false }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const track = root.current.querySelector('.marquee-track');
      const group = track.querySelector('.marquee-group');
      const dir = reverse ? 1 : -1;

      // Loop: move exactly one group width, then wrap
      const loop = gsap.to(track, {
        x: () => dir * group.offsetWidth,
        duration: 28,
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: (x) => {
            const w = group.offsetWidth;
            return `${gsap.utils.wrap(-w, 0, parseFloat(x))}px`;
          },
        },
      });

      let direction = 1;
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity();
          if (self.direction !== direction) direction = self.direction;
          const boost = gsap.utils.clamp(1, 5, 1 + Math.abs(v) / 500);
          gsap.to(loop, { timeScale: boost * direction, duration: 0.25, overwrite: true });
          gsap.to(loop, { timeScale: direction, duration: 1.2, delay: 0.25, ease: 'power2.out' });
        },
      });
    },
    { scope: root }
  );

  const group = (hidden) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <span className="marquee-item" key={w}>
          {w} <Star />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee" ref={root}>
      <p className="sr-only">{words.join(', ')}</p>
      <div className="marquee-track" aria-hidden="true">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
