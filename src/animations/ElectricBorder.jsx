import React from "react";

/**
 * ElectricBorder (React Bits JS+TW)
 * Hover-reactive glowing electric violet/cyan border for featured project cards.
 */
export const ElectricBorder = ({
  children,
  className = "",
}) => {
  return (
    <div className={`group/eb relative rounded-2xl p-[1px] ${className}`}>
      {/* Hover-only electric gradient ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-ide-violet via-ide-cyan to-ide-green opacity-0 blur-[1px] transition-opacity duration-300 group-hover/eb:opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-ide-border transition-opacity duration-300 group-hover/eb:opacity-0"
      />
      <div className="relative h-full rounded-[15px] bg-ide-surface">
        {children}
      </div>
    </div>
  );
};

export default ElectricBorder;
