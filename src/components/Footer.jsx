import { useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { useScrollTo } from '../hooks/useLenis';
import { profileData, socials } from '../data/portfolioData';
import Magnetic from './Magnetic';

export default function Footer() {
  const root = useRef(null);
  const scrollTo = useScrollTo();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const split = SplitText.create(root.current.querySelector('.footer-word'), { type: 'chars', mask: 'chars' });
      gsap.from(split.chars, {
        yPercent: 100,
        stagger: 0.03,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
      });
    },
    { scope: root }
  );

  return (
    <footer className="footer" ref={root}>
      <div className="container">
        <div className="footer-top">
          <nav aria-label="Social">
            <ul className="footer-socials">
              {socials.map((s) => (
                <li key={s.label}>
                  <a className="link-line" href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <Magnetic>
            <button className="footer-top-btn" onClick={() => scrollTo('home')} aria-label="Back to top">
              <span data-magnetic-inner><ArrowUp /></span>
            </button>
          </Magnetic>
        </div>

        <p className="footer-word display" aria-hidden="true">
          {profileData.firstName} {profileData.lastName}
        </p>

        <div className="footer-bottom muted">
          <span>© {new Date().getFullYear()} {profileData.fullName}. All rights reserved.</span>
          <span>Designed &amp; built with React + GSAP</span>
          <span>{profileData.location}</span>
        </div>
      </div>
    </footer>
  );
}
