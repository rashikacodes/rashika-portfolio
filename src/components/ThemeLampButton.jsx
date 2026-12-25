import React from "react";

/**
 * Creative Desk-Lantern / Candle Lamp Switch Button:
 * - Tactile brass/caramel frame with glowing filament animation
 * - Curved dotted arrow + handwritten callout pointing to the button
 */
export const ThemeLampButton = ({ theme, onToggle, showCallout = true }) => {
  const isLight = theme === "light";

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={onToggle}
        aria-label={
          isLight
            ? "Switch to dark brown mode"
            : "Glow the light — switch to warm light mode"
        }
        aria-pressed={isLight}
        className={`group relative inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
          isLight
            ? "border-[#72513D] bg-[#38271F] text-[#F4EDE2] shadow-[0_2px_10px_rgba(56,39,31,0.28)] hover:bg-[#4B3429]"
            : "border-[#B58B65] bg-[#2D1F18] text-[#F4EDE2] shadow-[0_0_18px_rgba(245,193,120,0.22)] hover:border-[#E6C7A8] hover:shadow-[0_0_24px_rgba(245,193,120,0.38)]"
        }`}
      >
        {/* Warm Lantern / Filament SVG */}
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#1B120E]/50">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
            fill="none"
          >
            <path
              d="M12 2V4M4.9 4.9L6.3 6.3M19.1 4.9L17.7 6.3M2 12H4M20 12H22"
              stroke={isLight ? "#FCD34D" : "#F5C178"}
              strokeWidth="1.8"
              strokeLinecap="round"
              className={`transition-opacity duration-300 ${
                isLight ? "opacity-100" : "opacity-65 group-hover:opacity-100"
              }`}
            />
            <path
              d="M9 17H15M9.5 14C8.2 12.9 7.5 11.4 7.5 9.8C7.5 7.2 9.5 5.2 12 5.2C14.5 5.2 16.5 7.2 16.5 9.8C16.5 11.4 15.8 12.9 14.5 14V15.2C14.5 15.6 14.1 16 13.7 16H10.3C9.9 16 9.5 15.6 9.5 15.2V14Z"
              fill={isLight ? "#FDE68A" : "#B58B65"}
              fillOpacity={isLight ? "0.9" : "0.35"}
              stroke="#F4EDE2"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M10.2 19.5H13.8"
              stroke="#B58B65"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>

        {/* Tactile brass switch track */}
        <span
          aria-hidden="true"
          className="relative hidden sm:inline-flex h-4 w-7 items-center rounded-full border border-[#B58B65]/70 bg-[#1B120E]/60 p-0.5"
        >
          <span
            className={`h-2.5 w-2.5 rounded-full transition-transform duration-300 ${
              isLight
                ? "translate-x-3 bg-[#FDE68A] shadow-[0_0_8px_#FDE68A]"
                : "translate-x-0 bg-[#B58B65]"
            }`}
          />
        </span>
      </button>

      {/* Curved Dotted Arrow + Small Cursive Prompt pointing to the button */}
      {showCallout && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-[calc(100%+3px)] z-50 flex items-start gap-1 select-none"
        >
          <span className="font-cursive-note mt-2 whitespace-nowrap text-[15px] leading-none text-journal-mocha">
            {isLight ? "dim the light" : "glow the light"}
          </span>
          <svg
            viewBox="0 0 38 30"
            className="h-6 w-8 shrink-0 text-journal-caramel"
            fill="none"
          >
            <path
              d="M3 25 C13 25, 25 19, 27 5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="2.5 4"
            />
            <path
              d="M22 9 L27 3.5 L31.5 9.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
};

export default ThemeLampButton;
