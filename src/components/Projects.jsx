import { useRef } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { gsap, SplitText, useGSAP } from '../lib/gsap';
import { projects, socials } from '../data/portfolioData';

const github = socials.find((s) => s.label === 'GitHub').href;
const pad = (n) => String(n).padStart(2, '0');

/**
 * Selected work.
 * Desktop: the section pins and vertical scroll drives a horizontal track.
 * Each card reveals through a sliding clip-path mask, its image parallaxes
 * inside the frame, and titles/metadata animate in as the card arrives.
 * Mobile / reduced motion: a plain vertical list with simple reveals.
 */
export default function Projects() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      /* ---------- Desktop: pinned horizontal showcase ---------- */
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const track = q('.work-track')[0];
        const cards = q('.work-card');
        const counter = q('.work-current')[0];
        const distance = () => track.scrollWidth - window.innerWidth;

        const scrollTween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: q('.work-pin')[0],
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              gsap.set(q('.work-progress-bar'), { scaleX: self.progress });
              const i = Math.min(cards.length - 1, Math.floor(self.progress * cards.length * 0.999 + 0.15));
              counter.textContent = pad(i + 1);
            },
          },
        });

        cards.forEach((card) => {
          const media = card.querySelector('.work-media');
          const img = card.querySelector('img');
          const split = SplitText.create(card.querySelector('.work-title'), { type: 'chars', mask: 'chars' });

          // Mask reveal as the card slides into view
          gsap.fromTo(
            media,
            { clipPath: 'inset(0% 0% 0% 100%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'expo.inOut',
              duration: 1.4,
              scrollTrigger: { trigger: card, containerAnimation: scrollTween, start: 'left 92%', toggleActions: 'play none none reverse' },
            }
          );
          // Image parallax + subtle zoom inside the frame while it crosses the screen
          gsap.fromTo(
            img,
            { xPercent: -8, scale: 1.18 },
            {
              xPercent: 8,
              scale: 1.05,
              ease: 'none',
              scrollTrigger: { trigger: card, containerAnimation: scrollTween, start: 'left right', end: 'right left', scrub: true },
            }
          );
          // Title + metadata
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, containerAnimation: scrollTween, start: 'left 70%', toggleActions: 'play none none reverse' },
          });
          tl.from(split.chars, { yPercent: 110, duration: 1, stagger: 0.025, ease: 'expo.out' })
            .from(card.querySelectorAll('.work-anim'), { y: 24, opacity: 0, duration: 0.9, stagger: 0.07, ease: 'expo.out' }, 0.15);
        });

        // Intro panel heading drifts slower than the track for depth
        gsap.to(q('.work-intro-title'), {
          xPercent: 25,
          ease: 'none',
          scrollTrigger: { trigger: q('.work-pin')[0], start: 'top top', end: () => `+=${window.innerWidth}`, scrub: true },
        });
      });

      /* ---------- Mobile: vertical list ---------- */
      mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
        q('.work-card').forEach((card) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 82%', once: true } });
          tl.to(card.querySelector('.work-media'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' })
            .fromTo(card.querySelector('img'), { scale: 1.3 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0.1)
            .from(card.querySelectorAll('.work-title, .work-anim'), { y: 30, opacity: 0, duration: 1, stagger: 0.06, ease: 'expo.out' }, 0.4);
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section className="work" id="projects" ref={root} aria-labelledby="work-title">
      <div className="work-pin">
        <div className="work-hud container" aria-hidden="true">
          <span className="eyebrow"><span className="num">(04)</span> Selected work</span>
          <span className="work-count">
            <span className="work-current">01</span> / {pad(projects.length)}
          </span>
          <span className="work-progress"><span className="work-progress-bar" /></span>
        </div>

        <div className="work-track">
          <div className="work-intro">
            <h2 className="work-intro-title display" id="work-title">
              Selected <br />
              <span className="serif accent">work</span>
              <sup className="work-sup">({pad(projects.length)})</sup>
            </h2>
            <p className="work-intro-text muted">
              Clones and web apps where I practise layout, motion and API work. Scroll to browse
              <ArrowRight aria-hidden="true" />
            </p>
          </div>

          {projects.map((p, i) => (
            <article className={`work-card ${i % 2 ? 'is-low' : 'is-high'}`} key={p.title}>
              <a
                className="work-media"
                href={p.live}
                target="_blank"
                rel="noreferrer"
                data-cursor="view"
                data-cursor-label="Visit"
                aria-label={`Open ${p.title} live site`}
              >
                <img src={p.image} alt={`${p.title} screenshot`} width="1600" height="884" loading="lazy" decoding="async" />
              </a>
              <div className="work-info">
                <span className="work-num display" aria-hidden="true">{pad(i + 1)}</span>
                <div className="work-body">
                  <p className="work-cat muted work-anim">{p.category}</p>
                  <h3 className="work-title display">{p.title}</h3>
                  <p className="work-desc muted work-anim">{p.description}</p>
                  <ul className="work-tags work-anim">
                    {p.tags.map((t) => <li className="tag" key={t}>{t}</li>)}
                  </ul>
                  <div className="work-links work-anim">
                    <a className="link-line" href={p.live} target="_blank" rel="noreferrer">
                      Live demo <ArrowUpRight aria-hidden="true" />
                    </a>
                    {p.github && (
                      <a className="link-line muted" href={p.github} target="_blank" rel="noreferrer">
                        GitHub <ArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}

          <div className="work-end">
            <p className="work-end-text display">
              More code on <span className="serif accent">GitHub</span>
            </p>
            <a className="btn btn-ghost" href={github} target="_blank" rel="noreferrer">
              <span className="roll"><span>Sarthak-Khalasi-dev</span><span>Sarthak-Khalasi-dev</span></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
