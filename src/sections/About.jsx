import React from "react";
import { personalInfo } from "../data/personal";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../animations/SpotlightCard";
import CountUp from "../animations/CountUp";
import FadeContent from "../animations/FadeContent";

export const About = () => {
  return (
    <section id="about" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Introduction"
          title="About Me"
          description="Combining computer science fundamentals with full-stack engineering and applied AI."
        />

        <FadeContent>
          <SpotlightCard>
            <p className="max-w-[65ch] text-base leading-relaxed text-ide-muted sm:text-lg">
              {personalInfo.aboutBio}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {personalInfo.quickStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-ide-border bg-ide-bg/70 px-5 py-4 transition-colors hover:border-ide-violet/40"
                >
                  <div className="text-2xl font-bold text-ide-cyan">
                    {typeof stat.numericValue === "number" ? (
                      <CountUp
                        to={stat.numericValue}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                      />
                    ) : (
                      <span className="text-base font-bold text-ide-amber">
                        {stat.textValue}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-ide-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </FadeContent>
      </div>
    </section>
  );
};

export default About;
