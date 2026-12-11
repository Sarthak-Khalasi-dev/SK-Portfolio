import { createContext, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';

export const LenisContext = createContext({ current: null });

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
 * Disabled for users who prefer reduced motion and on touch devices (native scroll is better there).
 * `enabled` lets the preloader keep the page locked until it finishes.
 */
export function useLenis(enabled) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const touch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion() || touch) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock scrolling while the preloader runs
  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.add('is-locked');
      lenisRef.current?.stop();
    } else {
      root.classList.remove('is-locked');
      lenisRef.current?.start();
      window.scrollTo(0, 0);
      // Layout may have changed while fonts/images loaded
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [enabled]);

  return lenisRef;
}

/** Smooth-scroll to a section id (works with or without Lenis). */
export function useScrollTo() {
  const lenisRef = useContext(LenisContext);
  return (id) => {
    const el = id === 'home' ? 0 : document.getElementById(id);
    if (el === null) return;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(el, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
    } else if (el === 0) {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    } else {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
    // Move keyboard focus to the section for accessibility
    if (el && el !== 0) {
      el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    }
  };
}
