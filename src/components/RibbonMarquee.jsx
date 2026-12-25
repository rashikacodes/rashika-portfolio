import React from "react";

const words = ["BUILDING", "LEARNING", "RESEARCHING", "CREATING", "EXPLORING"];

/**
 * Roasted espresso marquee ribbon separating Hero and About sections.
 */
export const RibbonMarquee = () => {
  const repeated = [...words, ...words, ...words, ...words];

  return (
    <div
      aria-hidden="true"
      className="journal-ribbon group relative z-10 overflow-hidden py-3.5 border-y border-journal-caramel/50"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap font-sans text-sm font-semibold tracking-[0.2em] group-hover:[animation-play-state:paused]">
        {repeated.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-flex items-center transition-transform duration-200 hover:-translate-y-1 hover:text-journal-caramel"
          >
            <span className="mx-4">{word}</span>
            <span className="text-journal-caramel">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default RibbonMarquee;
