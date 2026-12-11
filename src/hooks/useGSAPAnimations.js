import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';

/**
 * Declarative scroll animations, scoped to a section ref.
 * Mark elements in JSX and this hook animates them:
 *
 *   data-reveal="lines"     → text split into masked lines that slide up
 *   data-reveal="words"     → words brighten as you scroll (scrubbed)
 *   data-reveal="fade"      → fade + rise (siblings with data-stagger animate together)
 *   data-reveal="img"       → clip-path mask reveal from bottom + inner image zoom-out
 *   data-parallax="-12"     → scrubbed yPercent parallax (value = travel in %)
 *
 * Initial hidden states live in CSS (html.motion …) so nothing flashes before JS runs.
 * useGSAP reverts everything on unmount, so this is safe under React Strict Mode.
 */
export function useSectionReveal(scopeRef, deps = []) {
  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope || prefersReducedMotion()) return;
      const q = gsap.utils.selector(scope);

      // Masked line reveals
      q('[data-reveal="lines"]').forEach((el) => {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { visibility: 'visible' });
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.3,
              stagger: 0.09,
              ease: 'expo.out',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            });
          },
        });
      });

      // Word-by-word brightening, tied to scroll position
      q('[data-reveal="words"]').forEach((el) => {
        SplitText.create(el, {
          type: 'words',
          autoSplit: true,
          onSplit(self) {
            return gsap.fromTo(
              self.words,
              { opacity: 0.16 },
              {
                opacity: 1,
                ease: 'none',
                stagger: 0.1,
                scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
              }
            );
          },
        });
      });

      // Fades — batched so items entering together stagger nicely
      const fades = q('[data-reveal="fade"]');
      if (fades.length) {
        ScrollTrigger.batch(fades, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out', overwrite: true }),
        });
      }

      // Image mask reveals
      q('[data-reveal="img"]').forEach((wrap) => {
        const img = wrap.querySelector('img');
        const tl = gsap.timeline({ scrollTrigger: { trigger: wrap, start: 'top 85%', once: true } });
        tl.to(wrap, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' });
        if (img) tl.fromTo(img, { scale: 1.35 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0.1);
      });

      // Parallax
      q('[data-parallax]').forEach((el) => {
        const amount = parseFloat(el.dataset.parallax) || -10;
        gsap.fromTo(
          el,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
    },
    { scope: scopeRef, dependencies: deps }
  );
}
