import React, { useState, useRef } from "react";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { projects } from "../data/projects";
import SectionHeading from "../components/SectionHeading";
import FadeContent from "../animations/FadeContent";

export const Projects = () => {
  const [index, setIndex] = useState(0);
  const [animatingOut, setAnimatingOut] = useState(false);
  const touchStart = useRef({ x: 0, y: 0 });

  const current = projects[index];

  const go = (delta) => {
    setAnimatingOut(true);
    setTimeout(() => {
      setIndex((prev) => (prev + delta + projects.length) % projects.length);
      setAnimatingOut(false);
    }, 180);
  };

  const handleTouchStart = (e) => {
    touchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      go(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="projects"
      className="paper-grain relative z-10 bg-journal-bg py-12 pl-5 pr-9 sm:py-16 sm:pl-[6vw] sm:pr-[8vw]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Little ideas. Real things. Big ambitions." />

        <FadeContent>
          {/* Interactive 3D Reference Card Deck */}
          <div
            aria-live="polite"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ perspective: 1100 }}
            className="max-w-3xl touch-pan-y"
          >
            <article
              className={`journal-deck-card p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:[transform:rotateX(2deg)_rotateY(-2deg)] ${
                animatingOut ? "-translate-x-10 -rotate-2 opacity-0" : "opacity-100"
              }`}
            >
              {/* Striped Editorial Banner */}
              <div className="journal-stripes mb-5 flex h-40 sm:h-48 items-center justify-center border border-journal-caramel/50 px-4 text-center">
                <span className="font-serif text-4xl italic font-semibold text-journal-espresso sm:text-5xl">
                  {current.title}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-journal-mocha">
                <span>
                  0{index + 1} / 0{projects.length}
                </span>
                <span>{current.period}</span>
              </div>

              <h3 className="mt-2 font-serif text-2xl font-bold text-journal-espresso sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-1 font-medium text-journal-mocha">
                {current.subtitle}
              </p>

              <ul className="mt-4 max-w-[65ch] space-y-2">
                {current.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-base leading-relaxed text-journal-espresso"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-journal-mocha"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {current.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-journal-mocha/60 px-2.5 py-0.5 font-mono text-xs text-journal-espresso"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={current.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-journal-espresso bg-journal-espresso px-5 py-2.5 text-sm font-semibold text-journal-cream transition-colors hover:bg-journal-mocha hover:border-journal-mocha"
                >
                  <FiExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </a>

                <a
                  href={current.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-journal-espresso bg-transparent px-5 py-2.5 text-sm font-semibold text-journal-espresso transition-colors hover:bg-journal-sand"
                >
                  <FaGithub className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </article>
          </div>

          {/* Deck Controls */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              className="inline-flex min-h-[44px] items-center gap-1.5 border border-journal-espresso bg-transparent px-5 py-2 text-sm font-semibold text-journal-espresso transition-colors hover:bg-journal-sand"
            >
              <FiChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={() => go(1)}
              className="inline-flex min-h-[44px] items-center gap-1.5 border border-journal-espresso bg-journal-espresso px-5 py-2 text-sm font-semibold text-journal-cream transition-colors hover:bg-journal-mocha hover:border-journal-mocha"
            >
              <span>Next</span>
              <FiChevronRight className="h-4 w-4" />
            </button>

            <div className="ml-2 flex items-center gap-2">
              {projects.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`min-h-[44px] px-3 text-xs font-mono border transition-colors ${
                    i === index
                      ? "border-journal-mocha bg-journal-mocha text-journal-cream"
                      : "border-journal-caramel bg-journal-paper text-journal-mocha hover:bg-journal-sand"
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
};

export default Projects;
