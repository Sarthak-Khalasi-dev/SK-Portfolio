import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP, isTouch, prefersReducedMotion } from '../lib/gsap';
import { useSectionReveal } from '../hooks/useGSAPAnimations';
import { recognition } from '../data/portfolioData';

/**
 * Hackathons & certificates as an editorial list.
 * On desktop a preview image follows the pointer and swaps per row.
 */
export default function Recognition() {
  const root = useRef(null);
  useSectionReveal(root);

  useGSAP(
    (ctx, contextSafe) => {
      if (isTouch() || prefersReducedMotion()) return;
      const list = root.current.querySelector('.rec-list');
      const preview = root.current.querySelector('.rec-preview');
      const imgs = gsap.utils.toArray('.rec-preview img', root.current);
      const xTo = gsap.quickTo(preview, 'x', { duration: 0.7, ease: 'power3.out' });
      const yTo = gsap.quickTo(preview, 'y', { duration: 0.7, ease: 'power3.out' });
      const rTo = gsap.quickTo(preview, 'rotate', { duration: 0.9, ease: 'power3.out' });
      let lastX = 0;

      const move = contextSafe((e) => {
        const r = list.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
        rTo(gsap.utils.clamp(-10, 10, (e.clientX - lastX) * 0.6));
        lastX = e.clientX;
      });
      const enterRow = contextSafe((i) => {
        imgs.forEach((img, j) => gsap.to(img, { opacity: j === i ? 1 : 0, scale: j === i ? 1 : 1.15, duration: 0.5 }));
        gsap.to(preview, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'expo.out' });
      });
      const leave = contextSafe(() => gsap.to(preview, { clipPath: 'inset(50% 50% 50% 50%)', duration: 0.5, ease: 'expo.out' }));

      const rows = gsap.utils.toArray('.rec-row', root.current);
      const offs = rows.map((row, i) => {
        const fn = () => enterRow(i);
        row.addEventListener('pointerenter', fn);
        return [row, fn];
      });
      list.addEventListener('pointermove', move);
      list.addEventListener('pointerleave', leave);
      return () => {
        offs.forEach(([row, fn]) => row.removeEventListener('pointerenter', fn));
        list.removeEventListener('pointermove', move);
        list.removeEventListener('pointerleave', leave);
      };
    },
    { scope: root }
  );

  return (
    <section className="section recognition" id="recognition" ref={root} aria-labelledby="rec-title">
      <div className="container">
        <div className="section-head rec-head">
          <p className="eyebrow" data-reveal="fade"><span className="num">(06)</span> Hackathons &amp; certificates</p>
          <h2 className="section-title display" id="rec-title" data-reveal="lines">
            Learning in <span className="serif accent">public</span>
          </h2>
        </div>

        <div className="rec-list">
          <div className="rec-preview" aria-hidden="true">
            {recognition.map((r) => (
              <img key={r.title} src={r.image} alt="" loading="lazy" decoding="async" />
            ))}
          </div>
          <ul>
            {recognition.map((r, i) => (
              <li key={r.title} data-reveal="fade">
                <a className="rec-row" href={r.href} target="_blank" rel="noreferrer">
                  <span className="rec-idx muted">0{i + 1}</span>
                  <span className="rec-title display">{r.title}</span>
                  <span className="rec-meta muted">{r.meta}</span>
                  <span className="rec-year muted">{r.year}</span>
                  <ArrowUpRight className="rec-arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
