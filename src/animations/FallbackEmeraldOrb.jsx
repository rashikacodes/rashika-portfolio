import React from "react";

/**
 * Lightweight CSS fallback for mobile viewports, WebGL-unavailable browsers,
 * or Suspense fallback while the Three.js chunk loads.
 */
export function FallbackEmeraldOrb() {
  return (
    <div className="relative flex h-[300px] w-full items-center justify-center sm:h-[380px]">
      <div className="pointer-events-none absolute h-60 w-60 rounded-full bg-ide-violet/15 blur-3xl" />
      <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-ide-violet/35 bg-ide-surface/85 shadow-[0_0_50px_rgba(139,92,246,0.2)]">
        <div className="h-40 w-40 rounded-full border border-dashed border-ide-cyan/50 animate-spin-slow" />
        <div className="absolute h-28 w-28 rounded-full border border-ide-violet/40 rotate-45" />
        <div className="absolute h-16 w-16 rounded-full border border-ide-green/40 animate-float" />
        <div className="absolute h-3.5 w-3.5 rounded-full bg-ide-cyan shadow-[0_0_18px_#22d3ee]" />
      </div>
    </div>
  );
}

export default FallbackEmeraldOrb;
