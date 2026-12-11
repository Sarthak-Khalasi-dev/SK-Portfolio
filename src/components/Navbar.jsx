import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { useScrollTo } from '../hooks/useLenis';
import { navLinks, profileData, socials } from '../data/portfolioData';

export default function Navbar({ ready }) {
  const nav = useRef(null);
  const menu = useRef(null);
  const menuTl = useRef(null);
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const scrollTo = useScrollTo();

  /* Entrance, hide-on-scroll-down, scrolled background, active section tracking */
  useGSAP(
    () => {
      if (!ready) return;
      const reduce = prefersReducedMotion();
      if (!reduce) {
        gsap.from('.nav-inner > *', { y: -30, opacity: 0, duration: 1.2, stagger: 0.08, ease: 'expo.out', delay: 0.5 });
      }

      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const y = self.scroll();
          nav.current.classList.toggle('is-scrolled', y > 40);
          nav.current.classList.toggle('is-hidden', self.direction === 1 && y > 600 && !open);
        },
      });

      navLinks.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (!section) return;
        ScrollTrigger.create({
          trigger: section,
          start: 'top 45%',
          end: 'bottom 45%',
          onToggle: (self) => self.isActive && setActive(id),
        });
      });
    },
    { scope: nav, dependencies: [ready] }
  );

  /* Slide the pill behind the active link */
  useEffect(() => {
    const link = nav.current?.querySelector(`.nav-link[data-id="${active}"]`);
    const pill = nav.current?.querySelector('.nav-pill');
    if (!link || !pill) return;
    gsap.to(pill, {
      x: link.offsetLeft,
      width: link.offsetWidth,
      duration: prefersReducedMotion() ? 0 : 0.7,
      ease: 'expo.out',
    });
  }, [active, ready]);

  /* Mobile menu timeline (built once) */
  useGSAP(
    () => {
      menuTl.current = gsap
        .timeline({ paused: true })
        .set(menu.current, { visibility: 'visible' })
        .to(menu.current, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' })
        .from('.menu-link', { yPercent: 110, duration: 0.9, stagger: 0.06, ease: 'expo.out' }, '-=0.4')
        .from('.menu-foot', { opacity: 0, y: 20, duration: 0.6 }, '-=0.6');
    },
    { scope: menu }
  );

  useEffect(() => {
    const tl = menuTl.current;
    if (!tl) return;
    open ? tl.timeScale(1).play() : tl.timeScale(1.6).reverse();
    document.documentElement.classList.toggle('is-locked', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    // Wait a beat so the menu can start closing before we scroll
    setTimeout(() => scrollTo(id), open ? 350 : 0);
  };

  return (
    <>
      <header className="nav" ref={nav}>
        <div className="nav-bg" />
        <nav className="container nav-inner" aria-label="Primary">
          <a href="#home" className="nav-logo" onClick={(e) => go(e, 'home')} aria-label="Sarthak Khalasi — back to top">
            <span className="mark" aria-hidden="true">S</span>
            <span>
              Sarthak <span className="serif">Khalasi</span>
            </span>
          </a>

          <ul className="nav-links">
            <li className="nav-pill" role="presentation" aria-hidden="true" />
            {navLinks.map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  data-id={id}
                  className={`nav-link ${active === id ? 'is-active' : ''}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={(e) => go(e, id)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-right">
            <span className="nav-status">
              <span className="pulse" aria-hidden="true" /> {profileData.status}
            </span>
            <a className="btn btn-ghost nav-cta" href={profileData.resume} target="_blank" rel="noreferrer">
              <span className="roll"><span>Resume</span><span>Resume</span></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <button
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="bars" aria-hidden="true"><span /><span /></span>
            </button>
          </div>
        </nav>
      </header>

      <div className="menu" id="mobile-menu" ref={menu} aria-hidden={!open} inert={open ? undefined : 'true'}>
        <ul className="menu-list">
          {navLinks.map(({ label, id }, i) => (
            <li className="menu-item" key={id}>
              <a href={`#${id}`} className="menu-link" onClick={(e) => go(e, id)}>
                <small>0{i + 1}</small>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="menu-foot">
          <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
          {socials.slice(0, 3).map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>
          ))}
          <a href={profileData.resume} target="_blank" rel="noreferrer">Resume ↗</a>
        </div>
      </div>
    </>
  );
}
