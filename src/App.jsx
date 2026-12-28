import { useState } from 'react';
import FallingPetals from './components/FallingPetals.jsx';
import Nav from './components/Nav.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Experience from './sections/Experience.jsx';
import Projects from './sections/Projects.jsx';
import Skills from './sections/Skills.jsx';
import Education from './sections/Education.jsx';
import Contact from './sections/Contact.jsx';

const prefers = (query) => typeof window !== 'undefined' && window.matchMedia(query).matches;

export default function App() {
  // Fewer petals on phones, none for visitors who ask for reduced motion.
  const [petalCount] = useState(() => {
    if (prefers('(prefers-reduced-motion: reduce)')) return 0;
    return prefers('(max-width: 767px)') ? 12 : 26;
  });

  return (
    <>
      {petalCount > 0 && <FallingPetals count={petalCount} />}
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  );
}
