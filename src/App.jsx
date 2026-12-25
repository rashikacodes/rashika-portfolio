import React, { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import RibbonMarquee from "./components/RibbonMarquee";
import RailProgress from "./components/RailProgress";
import SquirrelCursor from "./components/SquirrelCursor";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import CodingProfiles from "./sections/CodingProfiles";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import useReducedMotion from "./hooks/useReducedMotion";

export function App() {
  const reducedMotion = useReducedMotion();

  // Default to Dark Brown mode unless user previously chose light
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("portfolio-theme") || "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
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

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-journal-bg text-journal-espresso transition-colors duration-300">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <Hero />
          <RibbonMarquee />
          <About />
          <Education />
          <Experience />
          <Projects />
          <Skills />
          <CodingProfiles />
          <Achievements />
          <Contact />
        </main>

        <Footer />
        <RailProgress />
        <SquirrelCursor />
      </div>
    </MotionConfig>
  );
}

export default App;
