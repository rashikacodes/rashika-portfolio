import React from "react";
import { personalInfo } from "../data/personal";
import SectionHeading from "../components/SectionHeading";
import FadeContent from "../animations/FadeContent";

export const Education = () => {
  const edu = personalInfo.education;

  return (
    <section
      id="education"
      className="paper-grain relative z-10 bg-journal-bg py-20 pl-5 pr-9 sm:py-24 sm:pl-[6vw] sm:pr-[8vw]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Education"
          title="Where my journey is taking shape."
          subtitle={edu.duration}
        />

        <FadeContent className="max-w-3xl space-y-4">
          <details
            open
            className="bg-journal-paper p-5 sm:p-6 shadow-[2px_5px_12px_rgba(56,39,31,0.14)]"
          >
            <summary className="cursor-pointer font-serif text-xl font-semibold text-journal-espresso sm:text-2xl">
              {edu.institution}
            </summary>

            <div className="mt-3 space-y-3 text-base text-journal-mocha">
              <p>
                <strong className="text-journal-espresso">{edu.degree}</strong>{" "}
                — {edu.location}
              </p>
              <p className="font-mono text-sm text-journal-espresso">
                CGPA: {edu.cgpa} / {edu.maxCgpa} ({edu.duration})
              </p>

              <div className="pt-2 space-y-2.5">
                {edu.campusInvolvement.map((item) => (
                  <details
                    key={item.org}
                    open
                    className="border-l-4 border-journal-caramel bg-journal-cream/70 px-4 py-3 shadow-sm"
                  >
                    <summary className="cursor-pointer font-serif text-base font-semibold text-journal-espresso">
                      {item.org}
                    </summary>
                    <p className="mt-1 text-sm text-journal-mocha">
                      Role: {item.role}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </details>
        </FadeContent>
      </div>
    </section>
  );
};

export default Education;
