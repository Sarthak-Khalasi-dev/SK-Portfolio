import { useState } from 'react';
import { LenisContext, useLenis } from './hooks/useLenis';
import { marqueeWords } from './data/portfolioData';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Recognition from './components/Recognition';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  const [ready, setReady] = useState(false);
  const lenisRef = useLenis(ready);

  return (
    <LenisContext.Provider value={lenisRef}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Preloader onComplete={() => setReady(true)} />
      <ScrollProgress />
      <CustomCursor />
      <Navbar ready={ready} />

      <main id="main">
        <Hero ready={ready} />
        <Marquee words={marqueeWords} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Recognition />
        <Contact />
      </main>

      <Footer />
      <div className="grain" aria-hidden="true" />
    </LenisContext.Provider>
  );
}
