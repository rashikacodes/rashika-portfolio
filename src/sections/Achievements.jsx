import React from "react";
import { achievements } from "../data/achievements";
import SectionHeading from "../components/SectionHeading";
import FadeContent from "../animations/FadeContent";

export const Achievements = () => {
  return (
    <section
      id="achievements"
      className="paper-grain relative z-10 bg-journal-sand py-20 pl-5 pr-9 sm:py-24 sm:pl-[6vw] sm:pr-[8vw]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Achievements"
          title="Little wins worth remembering."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {achievements.map((item, idx) => (
            <FadeContent
              key={item.id}
              delay={idx * 0.05}
              className={idx === achievements.length - 1 ? "md:col-span-2" : ""}
            >
              <div className="journal-postcard h-full p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-journal-mocha">
                    {item.type}
                  </span>
                  <span className="border border-journal-mocha/60 px-2.5 py-0.5 font-mono text-xs text-journal-espresso">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-xl font-bold text-journal-espresso sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-2.5 max-w-[65ch] text-base leading-relaxed text-journal-mocha">
                  {item.detail}
                </p>
              </div>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
