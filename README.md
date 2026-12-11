# Sarthak Khalasi — Portfolio v2

A React + GSAP creative-developer portfolio: warm editorial design, cinematic hero, pinned horizontal project showcase, mask reveals, magnetic buttons, custom cursor and Lenis smooth scrolling.

## Run it

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build in dist/
npm run preview   # serve the production build
```

Deploys to Netlify or Vercel as a normal Vite site (build command `npm run build`, publish directory `dist`).

## Edit content

**All text, links and images live in `src/data/portfolioData.js`.** Components only render that data.
Everything in it was taken from the previous portfolio's source (`Sarthak-Khalasi-dev/portfolio`) and the GitHub profile README; nothing was invented.

- Local images: `src/assets/images/` (optimised WebP, converted from the old PNGs).
- Netflix, Nike, hackathon and certificate images still load from the existing Cloudinary URLs.

## Change the colours / fonts

All design tokens are at the top of `src/styles/global.css` (`:root`).
The base colour `#0a0705` is the reference site's own theme colour; the ember accent `#ff6b2c` and the warm off-white text were chosen to sit on it with strong contrast (text 16:1, muted 7:1, accent 6.9:1).

Fonts are bundled locally through `@fontsource` (no Google Fonts request):
Space Grotesk (display), Inter (body), Instrument Serif italic (editorial accents).

## Structure

```
src/
  App.jsx                 page assembly + Lenis provider
  main.jsx                fonts + styles + root
  lib/gsap.js             registers ScrollTrigger, SplitText, useGSAP (one place)
  hooks/
    useLenis.js           Lenis ⇄ ScrollTrigger sync, scroll lock, smooth anchor scroll
    useGSAPAnimations.js  data-attribute driven reveals (lines, words, fade, img mask, parallax)
  components/
    Preloader  Navbar  Hero  Marquee  About  Skills  Projects
    Experience  Recognition  Contact  Footer
    CustomCursor  ScrollProgress  Magnetic
  data/portfolioData.js   ALL content
  styles/global.css       tokens, base, nav, cursor, preloader, marquee
  styles/sections.css     per-section layout
```

### Reusable reveal attributes

Add these to any element inside a section that calls `useSectionReveal(ref)`:

| attribute | effect |
|---|---|
| `data-reveal="lines"` | SplitText masked lines slide up |
| `data-reveal="words"` | words brighten as you scroll (scrubbed) |
| `data-reveal="fade"` | fade + rise, batched stagger |
| `data-reveal="img"` | clip-path mask reveal + inner zoom |
| `data-parallax="-14"` | scrubbed vertical parallax |
| `data-cursor="view"` + `data-cursor-label="Visit"` | cursor turns into a labelled disc |

## Behaviour notes

- **Horizontal projects** pin only at ≥ 900px wide with motion allowed; phones/tablets get a vertical list.
- **Reduced motion** (`prefers-reduced-motion`): no Lenis, no pinning, no reveals. All content is visible immediately.
- **Touch devices**: native scrolling, no custom cursor, no magnetic effect.
- All GSAP work runs inside `useGSAP` (auto-cleanup, Strict-Mode safe). ScrollTriggers refresh after the preloader.
- Contact uses `mailto:` and a copy-email button. The old site's form had placeholder EmailJS keys and never sent mail, so it was not carried over.
