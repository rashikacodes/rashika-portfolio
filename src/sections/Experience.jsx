import React from "react";
import { experiences } from "../data/experience";
import SectionHeading from "../components/SectionHeading";
import FadeContent from "../animations/FadeContent";

export const Experience = () => {
  return (
    <section
      id="experience"
      className="paper-grain relative z-10 bg-journal-sand py-20 pl-5 pr-9 sm:py-24 sm:pl-[6vw] sm:pr-[8vw]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="The places where I learned by doing."
        />

        <div className="max-w-3xl space-y-5">
          {experiences.map((exp, idx) => (
            <FadeContent key={exp.id} delay={idx * 0.06}>
              <details
                open
                className={`border-l-[6px] border-journal-caramel bg-journal-paper p-5 sm:p-6 shadow-[2px_6px_14px_rgba(56,39,31,0.14)] transition-transform duration-200 hover:-translate-y-1 ${
                  idx % 2 === 0 ? "sm:-rotate-[0.5deg]" : "sm:rotate-[0.3deg]"
                }`}
              >
                <summary className="cursor-pointer font-serif text-xl font-semibold text-journal-espresso">
                  {exp.company}
                </summary>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-journal-mocha">
                  <span className="font-semibold text-journal-espresso">
                    {exp.role}
                  </span>
                  <span>•</span>
                  <span>{exp.location}</span>
                  <span>•</span>
                  <span>{exp.period}</span>
                </div>

                <ul className="mt-4 max-w-[65ch] space-y-2">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-base leading-relaxed text-journal-espresso"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-journal-mocha"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.note && (
                  <p className="mt-3 font-mono text-xs italic text-journal-mocha">
                    Note: {exp.note}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-journal-mocha/60 px-2.5 py-0.5 font-mono text-xs text-journal-espresso"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </details>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
