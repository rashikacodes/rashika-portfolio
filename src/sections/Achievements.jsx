import React from "react";
import { FiAward, FiCode, FiUsers, FiCheckCircle } from "react-icons/fi";
import { achievements } from "../data/achievements";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../animations/SpotlightCard";
import FadeContent from "../animations/FadeContent";

const getIcon = (type) => {
  if (type === "Hackathon") return FiAward;
  if (type === "DSA & Problem Solving") return FiCode;
  if (type === "Campus Community") return FiUsers;
  return FiCheckCircle;
};

export const Achievements = () => {
  return (
    <section id="achievements" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Milestones & Certifications"
          title="Achievements"
          description="Hackathon selections, algorithmic practice, certifications, and campus leadership."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {achievements.map((item, idx) => {
            const Icon = getIcon(item.type);
            return (
              <FadeContent
                key={item.id}
                delay={idx * 0.05}
                className={idx === achievements.length - 1 ? "md:col-span-2" : ""}
              >
                <SpotlightCard className="h-full">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ide-border bg-ide-bg text-ide-violet">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-ide-cyan">
                          {item.type}
                        </span>
                        <h3 className="mt-0.5 text-lg font-bold text-ide-text">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full border border-ide-border bg-ide-bg px-3 py-1 text-xs font-medium text-ide-green">
                      {item.badge}
                    </span>
                  </div>

                  <p className="mt-3.5 max-w-[65ch] text-base leading-relaxed text-ide-muted">
                    {item.detail}
                  </p>
                </SpotlightCard>
              </FadeContent>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
