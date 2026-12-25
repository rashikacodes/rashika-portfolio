import React from "react";
import FadeContent from "../animations/FadeContent";

/**
 * Editorial Serif section heading without redundant eyebrow topic labels.
 */
export const SectionHeading = ({ title, subtitle }) => {
  return (
    <FadeContent className="mb-7 max-w-2xl">
      <h2 className="font-serif text-3xl font-semibold tracking-tight text-journal-espresso sm:text-5xl max-w-[18ch]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 max-w-[60ch] text-base leading-relaxed text-journal-mocha">
          {subtitle}
        </p>
      )}
    </FadeContent>
  );
};

export default SectionHeading;
