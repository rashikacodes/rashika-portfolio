import React from "react";
import { FiBookOpen, FiMapPin, FiCalendar } from "react-icons/fi";
import { personalInfo } from "../data/personal";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../animations/SpotlightCard";
import CountUp from "../animations/CountUp";
import FadeContent from "../animations/FadeContent";

export const Education = () => {
  const edu = personalInfo.education;

  return (
    <section id="education" className="relative z-10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          description="Undergraduate coursework and technical community involvement."
        />

        <FadeContent>
          <SpotlightCard>
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-ide-cyan">
                  <FiBookOpen className="h-4 w-4 text-ide-violet" />
                  <span>{edu.degree}</span>
                </div>

                <h3 className="text-xl font-bold text-ide-text sm:text-2xl">
                  {edu.institution}
                </h3>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-ide-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <FiMapPin className="h-4 w-4 text-ide-violet" />
                    {edu.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiCalendar className="h-4 w-4 text-ide-cyan" />
                    {edu.duration}
                  </span>
                </div>
              </div>

              <div className="self-start rounded-2xl border border-ide-border bg-ide-bg/80 px-5 py-3.5 text-left md:text-right">
                <span className="block text-xs font-semibold uppercase tracking-wider text-ide-subtle">
                  Current CGPA
                </span>
                <div className="mt-1 text-2xl font-bold text-ide-green">
                  <CountUp to={9.62} decimals={2} />
                  <span className="text-sm font-medium text-ide-subtle">
                    {" "}
                    / {edu.maxCgpa}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-ide-border pt-5">
              <p className="mb-3 text-sm font-semibold text-ide-text">
                Campus Involvement
              </p>
              <div className="flex flex-wrap gap-3">
                {edu.campusInvolvement.map((item) => (
                  <div
                    key={item.org}
                    className="inline-flex items-center gap-2 rounded-xl border border-ide-border bg-ide-bg/70 px-4 py-2 text-sm"
                  >
                    <span className="font-semibold text-ide-cyan">{item.org}</span>
                    <span className="text-ide-subtle">•</span>
                    <span className="text-ide-muted">{item.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </FadeContent>
      </div>
    </section>
  );
};

export default Education;
