import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { useSectionReveal } from '../hooks/useGSAPAnimations';
import { about, profileData, projects, recognition } from '../data/portfolioData';

// Counts derived from the real data — nothing typed in by hand
const stats = [
  { value: projects.length, label: 'Live projects' },
  { value: recognition.filter((r) => r.meta.startsWith('Hackathon')).length, label: 'Hackathons' },
  { value: recognition.filter((r) => r.meta.startsWith('Certificate')).length, label: 'Certificates' },
];

export default function About() {
  const root = useRef(null);
  useSectionReveal(root);

  // Count-up numbers
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray('.stat-value', root.current).forEach((el) => {
        const end = Number(el.dataset.value);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => (el.textContent = String(Math.round(obj.v)).padStart(2, '0')),
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="section about" id="about" ref={root} aria-labelledby="about-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" data-reveal="fade"><span className="num">(01)</span> About me</p>
          <h2 className="sr-only" id="about-title">About Sarthak</h2>
          <p className="about-statement display" data-reveal="words">{about.statement}</p>
        </div>

        <div className="about-grid">
          <figure className="about-figure">
            <div className="about-img" data-reveal="img" data-cursor="view" data-cursor-label="Hi!">
              <div className="about-img-inner" data-parallax="-14">
                <img src={profileData.image} alt="Portrait of Sarthak Khalasi" width="900" height="1350" loading="lazy" decoding="async" />
              </div>
            </div>
            <figcaption className="about-caption muted" data-reveal="fade">
              <span>{profileData.fullName}</span>
              <span>{profileData.location}</span>
            </figcaption>
          </figure>

          <div className="about-copy">
            <h3 className="about-sub" data-reveal="lines">
              A student developer with a <span className="serif accent">designer’s</span> eye.
            </h3>
            <div className="about-bio">
              {about.bio.map((p) => (
                <p key={p} data-reveal="fade">{p}</p>
              ))}
            </div>

            <dl className="about-facts">
              {about.facts.map((f) => (
                <div key={f.label} data-reveal="fade">
                  <dt className="muted">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="about-stats" aria-label="At a glance">
              {stats.map((s) => (
                <li key={s.label} data-reveal="fade">
                  <span className="stat-value display" data-value={s.value}>
                    {String(s.value).padStart(2, '0')}
                  </span>
                  <span className="muted">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="approach">
          <div className="approach-head">
            <p className="eyebrow" data-reveal="fade"><span className="num">(02)</span> What I can do</p>
            <h3 className="section-title display" data-reveal="lines">
              How I <span className="serif">approach</span> the work
            </h3>
          </div>
          <ol className="approach-list">
            {about.approach.map((a, i) => (
              <li className="approach-row" key={a.title} data-reveal="fade">
                <span className="approach-num">0{i + 1}</span>
                <h4 className="approach-title display">{a.title}</h4>
                <p className="approach-text muted">{a.text}</p>
                <ul className="approach-tags">
                  {a.tags.map((t) => <li className="tag" key={t}>{t}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
