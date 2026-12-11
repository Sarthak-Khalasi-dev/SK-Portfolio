import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { useScrollTo } from '../hooks/useLenis';
import { profileData } from '../data/portfolioData';
import Magnetic from './Magnetic';

function useLocalTime(timeZone) {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Hero({ ready }) {
  const root = useRef(null);
  const scrollTo = useScrollTo();
  const time = useLocalTime(profileData.timezone);

  useGSAP(
    () => {
      if (!ready) return;
      const q = gsap.utils.selector(root);
      gsap.set(q('[data-hero]'), { visibility: 'visible' });
      if (prefersReducedMotion()) return;

      const nameSplit = SplitText.create(q('.hero-name .line'), { type: 'chars', mask: 'chars' });
      const introSplit = SplitText.create(q('.hero-intro'), { type: 'lines', mask: 'lines' });

      /* Entrance — one coordinated timeline */
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from(q('.hero-orb'), { scale: 0.4, opacity: 0, duration: 2.4 }, 0)
        .from(nameSplit.chars, { yPercent: 115, rotate: 8, duration: 1.5, stagger: 0.035 }, 0.1)
        .from(q('.hero-meta > *'), { y: 20, opacity: 0, duration: 1, stagger: 0.08 }, 0.5)
        .fromTo(
          q('.hero-role'),
          { clipPath: 'inset(0% 100% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' },
          0.7
        )
        .from(introSplit.lines, { yPercent: 110, duration: 1.2, stagger: 0.08 }, 0.95)
        .from(q('.hero-ctas > *'), { y: 30, opacity: 0, duration: 1.1, stagger: 0.1 }, 1.1)
        .from(q('.hero-badge'), { scale: 0, rotate: -120, duration: 1.6 }, 1)
        .from(q('.hero-scroll'), { opacity: 0, y: 20, duration: 1 }, 1.3);

      /* Floating badge + orb drift */
      gsap.to(q('.hero-badge-text'), { rotate: 360, duration: 18, ease: 'none', repeat: -1 });
      gsap.to(q('.hero-orb'), { x: '6vw', y: '-4vh', duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1 });

      /* Scroll parallax — name lines drift apart, orb sinks, content fades */
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to(q('.hero-name .line-1'), { xPercent: -10, ease: 'none', scrollTrigger: st });
      gsap.to(q('.hero-name .line-2'), { xPercent: 8, ease: 'none', scrollTrigger: st });
      gsap.to(q('.hero-orb-wrap'), { yPercent: 40, ease: 'none', scrollTrigger: st });
      gsap.to(q('.hero-bottom'), { y: -80, opacity: 0.2, ease: 'none', scrollTrigger: st });
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <section className="hero" id="home" ref={root} aria-labelledby="hero-title">
      <div className="hero-orb-wrap" aria-hidden="true">
        <div className="hero-orb" />
      </div>

      <div className="container hero-inner">
        <div className="hero-meta" data-hero>
          <p className="eyebrow">Hello, I’m</p>
          <p className="hero-where">
            <span className="muted">Currently ·</span> {profileData.location}
            <span className="hero-time muted">{time} IST</span>
          </p>
        </div>

        <h1 className="hero-name display" id="hero-title" data-hero>
          <span className="line line-1">{profileData.firstName}</span>
          <span className="line line-2">
            {profileData.lastName}
            <span className="accent">.</span>
          </span>
        </h1>

        <div className="hero-badge" aria-hidden="true" data-hero>
          <svg className="hero-badge-text" viewBox="0 0 200 200">
            <defs>
              <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text>
              <textPath href="#badge-circle" textLength="486" lengthAdjust="spacing">OPEN TO WORK • FRONTEND DEV • UI/UX •</textPath>
            </text>
          </svg>
          <span className="hero-badge-core">
            <ArrowDown />
          </span>
        </div>

        <div className="hero-bottom" data-hero>
          <p className="hero-role">
            Frontend Developer <span className="serif accent">&amp;</span> UI/UX Designer
          </p>
          <p className="hero-intro muted">{profileData.intro}</p>
          <div className="hero-ctas">
            <Magnetic>
              <a className="btn btn-primary" href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('projects'); }}>
                <span className="roll" data-magnetic-inner><span>View Projects</span><span>View Projects</span></span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}>
                <span className="roll" data-magnetic-inner><span>Contact Me</span><span>Contact Me</span></span>
              </a>
            </Magnetic>
          </div>
        </div>

        <button className="hero-scroll" onClick={() => scrollTo('about')} data-hero>
          <span className="hero-scroll-line" aria-hidden="true" />
          Scroll to explore
        </button>
      </div>
    </section>
  );
}
