import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

/** Thin bar at the very top whose width tracks whole-page scroll progress. */
export default function ScrollProgress() {
  const bar = useRef(null);

  useGSAP(() => {
    gsap.to(bar.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { trigger: document.documentElement, start: 0, end: 'max', scrub: 0.3 },
    });
  });

  return <div className="scroll-progress" ref={bar} aria-hidden="true" />;
}
