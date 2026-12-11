import { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { useSectionReveal } from '../hooks/useGSAPAnimations';
import { profileData, socials } from '../data/portfolioData';
import Magnetic from './Magnetic';

export default function Contact() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);
  useSectionReveal(root);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.set(q('.contact-title'), { visibility: 'visible' });
      if (prefersReducedMotion()) return;
      const split = SplitText.create(q('.contact-title .ln'), { type: 'chars', mask: 'chars' });
      const tl = gsap.timeline({ scrollTrigger: { trigger: q('.contact-title')[0], start: 'top 80%', once: true } });
      tl.from(split.chars, { yPercent: 115, duration: 1.4, stagger: 0.02, ease: 'expo.out' })
        .from(q('.contact-cta'), { scale: 0, rotate: -60, duration: 1.4, ease: 'expo.out' }, 0.5);
      gsap.fromTo(
        q('.contact-glow'),
        { scale: 0.6, opacity: 0.3 },
        { scale: 1.15, opacity: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } }
      );
    },
    { scope: root }
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <section className="section contact" id="contact" ref={root} aria-labelledby="contact-title">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container">
        <p className="eyebrow" data-reveal="fade"><span className="num">(07)</span> Contact</p>

        <div className="contact-top">
          <h2 className="contact-title display" id="contact-title">
            <span className="ln">Let’s build</span>
            <span className="ln">something</span>
            <span className="ln">
              <span className="serif accent">great</span>.
            </span>
          </h2>

          <Magnetic strength={0.45}>
            <a className="contact-cta" href={`mailto:${profileData.email}`} aria-label={`Email ${profileData.email}`}>
              <span data-magnetic-inner className="contact-cta-inner">
                Say hello <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
          </Magnetic>
        </div>

        <div className="contact-grid">
          <div className="contact-col" data-reveal="fade">
            <p className="muted contact-label">Email</p>
            <div className="contact-email">
              <a className="link-line" href={`mailto:${profileData.email}`}>{profileData.email}</a>
              <button className="contact-copy" onClick={copy} aria-label="Copy email address">
                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <p className="muted contact-note">
              Open to new opportunities — internships, freelance work, or interesting collaborations.
            </p>
          </div>

          <ul className="contact-socials" aria-label="Social links">
            {socials.map((s) => (
              <li key={s.label} data-reveal="fade">
                <a href={s.href} target="_blank" rel="noreferrer" className="social-row">
                  <span className="social-label display">{s.label}</span>
                  <span className="social-handle muted">{s.handle}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
