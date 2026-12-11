import { useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';

/**
 * Short branded preloader: 0 → 100 counter + progress bar, then the
 * panels lift away in a stagger to reveal the hero (~2s total).
 * Waits for web fonts so the hero's character split measures correctly.
 */
export default function Preloader({ onComplete }) {
  const root = useRef(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const finish = () => {
        setDone(true);
        onComplete();
      };

      if (prefersReducedMotion()) {
        gsap.to(root.current, { autoAlpha: 0, duration: 0.4, delay: 0.2, onComplete: finish });
        return;
      }

      const counter = { v: 0 };
      const countEl = root.current.querySelector('.preloader-count');
      const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

      const tl = gsap.timeline({ paused: true, onComplete: finish });
      tl.from('.preloader-name .chunk', { yPercent: 110, duration: 1, stagger: 0.08, ease: 'expo.out' })
        .from('.preloader-top > *', { opacity: 0, y: 10, duration: 0.8, stagger: 0.05 }, 0.1)
        .to(counter, {
          v: 100,
          duration: 1.4,
          ease: 'power3.inOut',
          onUpdate: () => (countEl.textContent = String(Math.round(counter.v)).padStart(3, '0')),
        }, 0)
        .to('.preloader-bar', { scaleX: 1, duration: 1.4, ease: 'power3.inOut' }, 0)
        .to('.preloader-inner', { yPercent: -8, opacity: 0, duration: 0.7, ease: 'power3.in' }, '+=0.15')
        .to('.preloader-bar', { opacity: 0, duration: 0.3 }, '<')
        .to('.preloader-panels span', { scaleY: 0, duration: 1, stagger: 0.06, ease: 'expo.inOut' }, '-=0.25');

      // Start once fonts are in (cap the wait so a slow network never blocks the site)
      Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1500))]).then(() => tl.play());
    },
    { scope: root }
  );

  if (done) return null;

  return (
    <div className="preloader" ref={root} role="status" aria-live="polite" aria-label="Loading portfolio">
      <div className="preloader-panels" aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>
      <div className="preloader-inner">
        <div className="preloader-top">
          <span>Portfolio ©{new Date().getFullYear()}</span>
          <span>Gujarat, India</span>
        </div>
        <div className="preloader-bottom">
          <p className="preloader-name display">
            <span className="chunk" style={{ display: 'inline-block' }}>Sarthak</span>{' '}
            <span className="chunk serif" style={{ display: 'inline-block' }}>Khalasi</span>
          </p>
          <span className="preloader-count" aria-hidden="true">000</span>
        </div>
      </div>
      <span className="preloader-bar" aria-hidden="true" />
    </div>
  );
}
