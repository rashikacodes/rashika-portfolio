import React from "react";
import FadeContent from "../animations/FadeContent";

/**
 * Editorial Serif section heading inspired by the warm brown journal reference.
 */
export const SectionHeading = ({ eyebrow, title, subtitle }) => {
  return (
    <FadeContent className="mb-10 max-w-2xl">
      {eyebrow && (
        <p className="font-hand text-2xl font-semibold text-journal-mocha">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-journal-espresso sm:text-5xl max-w-[18ch]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-journal-mocha">
          {subtitle}
        </p>
      )}
    </FadeContent>
  );
};

export default SectionHeading;
