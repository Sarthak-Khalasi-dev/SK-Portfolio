import { useRef } from 'react';
import { gsap, useGSAP, isTouch, prefersReducedMotion } from '../lib/gsap';
import { useSectionReveal } from '../hooks/useGSAPAnimations';
import { skillGroups } from '../data/portfolioData';

export default function Skills() {
  const root = useRef(null);
  useSectionReveal(root);

  useGSAP(
    (ctx, contextSafe) => {
      const q = gsap.utils.selector(root);
      if (!prefersReducedMotion()) {
        // Giant outlined word drifting sideways behind the grid
        gsap.fromTo(
          q('.skills-ghost'),
          { xPercent: 10 },
          { xPercent: -25, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } }
        );
      }
      if (isTouch()) return;

      // Spotlight that follows the pointer inside each card
      const cards = q('.skill-card');
      const handlers = cards.map((card) => {
        const move = contextSafe((e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
        card.addEventListener('pointermove', move);
        return [card, move];
      });
      return () => handlers.forEach(([c, m]) => c.removeEventListener('pointermove', m));
    },
    { scope: root }
  );

  return (
    <section className="section skills" id="skills" ref={root} aria-labelledby="skills-title">
      <p className="skills-ghost display" aria-hidden="true">Toolkit</p>
      <div className="container">
        <div className="section-head skills-head">
          <p className="eyebrow" data-reveal="fade"><span className="num">(03)</span> Skills &amp; technologies</p>
          <h2 className="section-title display" id="skills-title" data-reveal="lines">
            The tools I use to <span className="serif accent">build</span> &amp; design.
          </h2>
        </div>

        <div className="skills-grid">
          {skillGroups.map((g, i) => (
            <article className="skill-card" key={g.title} data-reveal="fade">
              <header className="skill-card-head">
                <span className="skill-index">0{i + 1}</span>
                <span className="muted">{g.skills.length} skills</span>
              </header>
              <h3 className="skill-title display">{g.title}</h3>
              <ul className="skill-list">
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <span className="skill-name">{s.name}</span>
                    {s.level && <span className="skill-level">{s.level}</span>}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
