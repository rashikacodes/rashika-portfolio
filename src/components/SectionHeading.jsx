import React from "react";
import BlurText from "../animations/BlurText";
import FadeContent from "../animations/FadeContent";

/**
 * Clean, user-friendly section heading with a small colored eyebrow label.
 */
export const SectionHeading = ({ eyebrow, title, description }) => {
  return (
    <FadeContent className="mb-12 max-w-[65ch]">
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-ide-cyan">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-ide-text sm:text-4xl">
        <BlurText text={title} />
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-ide-muted">
          {description}
        </p>
      )}
    </FadeContent>
  );
};

export default SectionHeading;
