import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiMapPin, FiCalendar, FiLock } from "react-icons/fi";
import { experiences } from "../data/experience";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../animations/SpotlightCard";
import FadeContent from "../animations/FadeContent";
import useReducedMotion from "../hooks/useReducedMotion";

export const Experience = () => {
  const timelineRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career & Hackathons"
          title="Experience"
          description="Practical software engineering across hackathons and full-stack product teams."
        />

        <div ref={timelineRef} className="relative ml-3 pl-7 sm:ml-5 sm:pl-10 space-y-8">
          {/* Static subtle background track */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-[2px] bg-ide-border"
          />

          {/* Self-drawing animated timeline line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: reducedMotion ? 1 : lineScaleY,
              originY: 0,
            }}
            className="absolute left-0 top-2 bottom-2 w-[2px] bg-gradient-to-b from-ide-violet via-ide-cyan to-ide-green"
          />

          {experiences.map((exp, idx) => (
            <FadeContent key={exp.id} delay={idx * 0.08} className="relative">
              {/* Timeline Dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[35px] sm:-left-[47px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-ide-cyan bg-ide-bg"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-ide-violet" />
              </span>

              <SpotlightCard>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-ide-text">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-ide-cyan">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ide-muted">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ide-border bg-ide-bg px-3 py-1">
                      <FiMapPin className="h-3.5 w-3.5 text-ide-violet" />
                      {exp.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ide-border bg-ide-bg px-3 py-1 text-ide-text">
                      <FiCalendar className="h-3.5 w-3.5 text-ide-cyan" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 max-w-[65ch] space-y-2.5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-base leading-relaxed text-ide-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ide-cyan"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.note && (
                  <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-ide-border bg-ide-bg/80 px-3 py-1 text-xs font-medium text-ide-amber">
                    <FiLock className="h-3 w-3" />
                    <span>{exp.note}</span>
                  </p>
                )}

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-ide-border bg-ide-bg px-2.5 py-1 font-mono text-xs text-ide-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
