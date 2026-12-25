import React from "react";
import { personalInfo } from "../data/personal";
import SectionHeading from "../components/SectionHeading";
import CountUp from "../animations/CountUp";
import FadeContent from "../animations/FadeContent";

export const About = () => {
  return (
    <section
      id="about"
      className="paper-grain relative z-10 bg-journal-sand py-20 pl-5 pr-9 sm:py-24 sm:pl-[6vw] sm:pr-[8vw]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="A little more about the person behind the code."
        />

        <FadeContent className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="max-w-[60ch] text-base leading-relaxed text-journal-espresso sm:text-[17px]">
              {personalInfo.aboutBio}
            </p>

            <div className="flex flex-wrap gap-5 pt-2 text-sm font-semibold text-journal-mocha">
              <a
                href={personalInfo.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-journal-caramel underline-offset-4 hover:text-journal-espresso"
              >
                GitHub ↗
              </a>
              <a
                href={personalInfo.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-journal-caramel underline-offset-4 hover:text-journal-espresso"
              >
                LinkedIn ↗
              </a>
              <a
                href={personalInfo.socials.leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-journal-caramel underline-offset-4 hover:text-journal-espresso"
              >
                LeetCode ↗
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {personalInfo.quickStats.map((stat) => (
                <div
                  key={stat.label}
                  className="journal-postcard p-4 text-center"
                >
                  <div className="font-serif text-2xl font-bold text-journal-espresso sm:text-3xl">
                    {typeof stat.numericValue === "number" ? (
                      <CountUp
                        to={stat.numericValue}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                      />
                    ) : (
                      <span className="text-base leading-snug block">
                        {stat.textValue}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-xs text-journal-mocha">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
};

export default About;
