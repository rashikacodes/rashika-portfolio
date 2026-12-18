import React, { Suspense, lazy, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import ClickSpark from "./animations/ClickSpark";
import Navbar from "./components/Navbar";
import ScrollProgressBar from "./components/ScrollProgressBar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import CodingProfiles from "./sections/CodingProfiles";
import Achievements from "./sections/Achievements";
import ResumeSection from "./sections/ResumeSection";
import Contact from "./sections/Contact";
import useReducedMotion from "./hooks/useReducedMotion";

const LetterGlitch = lazy(() => import("./animations/LetterGlitch"));

export function App() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    window.__lenis = lenis;
    let rafId;

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, [reducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark sparkColor="#22d3ee">
        <div className="relative min-h-screen bg-ide-bg text-ide-text">
          {/* Top animated scroll progress indicator */}
          <ScrollProgressBar />

          {/* Subtle blurred code-matrix backdrop (~12% opacity, desktop only) */}
          <Suspense fallback={null}>
            <LetterGlitch opacity={0.12} glitchSpeed={120} />
          </Suspense>

          {/* Clean Floating Dock Navbar (Desktop) + Mobile Menu */}
          <Navbar />

          {/* Main Sections */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Education />
            <Experience />
            <Projects />
            <Skills />
            <CodingProfiles />
            <Achievements />
            <ResumeSection />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />
        </div>
      </ClickSpark>
    </MotionConfig>
  );
}

export default App;
