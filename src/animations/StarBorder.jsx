import React from "react";

/**
 * StarBorder (React Bits JS+TW)
 * Animated border sweep around primary CTAs.
 */
export const StarBorder = ({
  as: Component = "button",
  className = "",
  color = "#22d3ee",
  speed = "5s",
  children,
  ...rest
}) => {
  return (
    <Component
      className={`relative inline-block overflow-hidden rounded-xl p-[1px] ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute w-[300%] h-[50%] opacity-70 bottom-[-11px] right-[-250%] rounded-full animate-star-movement-bottom z-0"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 12%)`,
          animationDuration: speed,
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute w-[300%] h-[50%] opacity-70 top-[-10px] left-[-250%] rounded-full animate-star-movement-top z-0"
        style={{
          background: `radial-gradient(circle, #8b5cf6, transparent 12%)`,
          animationDuration: speed,
        }}
      />
      <span className="relative z-10 flex items-center justify-center gap-2 rounded-[11px] bg-ide-surface px-5 py-2.5 text-sm font-semibold text-ide-text border border-ide-border transition-colors hover:bg-ide-elevated hover:border-ide-violet/50">
        {children}
      </span>
    </Component>
  );
};

export default StarBorder;
