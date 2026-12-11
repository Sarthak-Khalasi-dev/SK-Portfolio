import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { useSectionReveal } from '../hooks/useGSAPAnimations';
import { education, experience } from '../data/portfolioData';

function Group({ label, items }) {
  return (
    <div className="tl-group">
      <h3 className="tl-group-label eyebrow" data-reveal="fade">{label}</h3>
      <ol className="tl-list">
        {items.map((it) => (
          <li className="tl-item" key={it.title}>
            <span className="tl-dot" aria-hidden="true" />
            <p className="tl-period" data-reveal="fade">{it.period}</p>
            <div className="tl-content">
              <h4 className="tl-title display" data-reveal="lines">{it.title}</h4>
              <p className="tl-place accent" data-reveal="fade">{it.place}</p>
              <ul className="tl-points">
                {it.points.map((p) => <li key={p} className="muted" data-reveal="fade">{p}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  const root = useRef(null);
  useSectionReveal(root);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // The timeline rule draws itself as you scroll through the section
      gsap.fromTo(
        '.tl-line-fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.tl-rail', start: 'top 70%', end: 'bottom 60%', scrub: 0.6 } }
      );
      // Dots light up when their item reaches the middle of the screen
      gsap.utils.toArray('.tl-item', root.current).forEach((item) => {
        gsap.to(item.querySelector('.tl-dot'), {
          backgroundColor: '#ff6b2c',
          borderColor: '#ff6b2c',
          scale: 1.3,
          duration: 0.4,
          scrollTrigger: { trigger: item, start: 'top 60%', toggleActions: 'play none none reverse' },
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="section journey" id="journey" ref={root} aria-labelledby="journey-title">
      <div className="container journey-grid">
        <div className="journey-head">
          <div className="journey-sticky">
            <p className="eyebrow" data-reveal="fade"><span className="num">(05)</span> Journey</p>
            <h2 className="section-title display" id="journey-title" data-reveal="lines">
              Experience <span className="serif accent">&amp;</span> Education
            </h2>
          </div>
        </div>

        <div className="tl-rail">
          <span className="tl-line" aria-hidden="true"><span className="tl-line-fill" /></span>
          <Group label="Experience" items={experience} />
          <Group label="Education" items={education} />
        </div>
      </div>
    </section>
  );
}
