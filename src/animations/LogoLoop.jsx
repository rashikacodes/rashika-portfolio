import React from "react";

/**
 * LogoLoop (React Bits JS+TW style)
 * Smooth infinite horizontal marquee of technology icons and labels.
 */
export const LogoLoop = ({ items = [], className = "" }) => {
  const duplicated = [...items, ...items];

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-ide-border bg-ide-surface/70 py-4 ${className}`}
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ide-bg to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ide-bg to-transparent"
      />

      <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
        {duplicated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.name}-${idx}`}
              className="inline-flex items-center gap-2.5 rounded-xl border border-ide-border bg-ide-bg/80 px-4 py-2 text-sm font-medium text-ide-muted transition-colors hover:border-ide-violet/50 hover:text-ide-text"
            >
              <Icon className="h-4 w-4 text-ide-cyan shrink-0" />
              <span className="whitespace-nowrap">{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LogoLoop;
