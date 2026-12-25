import React, { useEffect, useRef, useState, useCallback } from "react";

const railSections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "coding", label: "Coding" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

/**
 * Realistic interactive railway track & draggable vintage steam locomotive:
 * - Gravel ballast bed, wooden sleepers/ties, twin metallic rails
 * - Dragging/pulling the train scrolls the page smoothly in real time
 * - Clicking any station marker or track position jumps to that scroll position
 */
export const RailProgress = () => {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const scrollToRatio = useCallback((ratio, immediate = false) => {
    const clamped = Math.min(1, Math.max(0, ratio));
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const targetY = clamped * Math.max(0, maxScroll);

    setProgress(clamped);

    if (window.__lenis) {
      window.__lenis.scrollTo(targetY, { immediate });
    } else {
      window.scrollTo({
        top: targetY,
        behavior: immediate ? "auto" : "smooth",
      });
    }
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setProgress(ratio);

      let current = 0;
      railSections.forEach((sec, idx) => {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) {
          current = idx;
        }
      });
      setActiveIdx(current);
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const getRatioFromClientY = (clientY) => {
    if (!trackRef.current) return 0;
    const rect = trackRef.current.getBoundingClientRect();
    if (rect.height <= 0) return 0;
    return Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
  };

  const handleTrainPointerDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    window.dispatchEvent(new CustomEvent("portfolio:train-drag", { detail: { dragging: true } }));

    const onMove = (moveEvent) => {
      const ratio = getRatioFromClientY(moveEvent.clientY);
      scrollToRatio(ratio, true);
    };

    const onUp = () => {
      setIsDragging(false);
      window.dispatchEvent(new CustomEvent("portfolio:train-drag", { detail: { dragging: false } }));
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const handleTrackClick = (e) => {
    const ratio = getRatioFromClientY(e.clientY);
    window.dispatchEvent(new CustomEvent("portfolio:train-used"));
    scrollToRatio(ratio, false);
  };

  const sleeperCount = 44;

  return (
    <div
      ref={trackRef}
      onClick={handleTrackClick}
      data-train="true"
      aria-label="Interactive railway scroll track"
      className="fixed right-1.5 sm:right-3 top-[74px] bottom-5 z-30 w-7 sm:w-9 cursor-pointer select-none"
    >
      {/* Gravel Ballast Bed */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 sm:w-7 rounded-full opacity-85"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, rgba(181,139,101,0.28) 1px, transparent 1.5px), radial-gradient(circle at 70% 65%, rgba(114,81,61,0.35) 1px, transparent 1.5px), linear-gradient(to right, transparent, rgba(56,39,31,0.28) 25%, rgba(56,39,31,0.28) 75%, transparent)",
          backgroundSize: "8px 10px, 9px 11px, 100% 100%",
        }}
      />

      {/* Realistic Wooden Sleepers / Ties */}
      <div
        aria-hidden="true"
        className="absolute inset-y-1 left-1/2 -translate-x-1/2 w-5 sm:w-6 flex flex-col justify-between pointer-events-none"
      >
        {Array.from({ length: sleeperCount }).map((_, idx) => (
          <span
            key={idx}
            className="block h-[3px] w-full rounded-[1px] bg-[#6A4834] shadow-[0_1px_0_rgba(244,237,226,0.12)]"
          />
        ))}
      </div>

      {/* Twin Metallic Rails */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-3.5 sm:w-4 flex justify-between pointer-events-none"
      >
        <span
          className="block h-full w-[2.5px] rounded-full"
          style={{
            background:
              "linear-gradient(to right, #7A5A43, #E6C7A8, #6D4E39)",
          }}
        />
        <span
          className="block h-full w-[2.5px] rounded-full"
          style={{
            background:
              "linear-gradient(to right, #7A5A43, #E6C7A8, #6D4E39)",
          }}
        />
      </div>

      {/* Station Milestone Dots */}
      {railSections.map((sec, idx) => {
        const topPct = (idx / (railSections.length - 1)) * 100;
        const isActive = idx === activeIdx;
        const isPassed = idx <= activeIdx;
        return (
          <button
            key={sec.id}
            type="button"
            title={`Jump to ${sec.label}`}
            aria-label={`Jump to ${sec.label}`}
            onClick={(e) => {
              e.stopPropagation();
              const el = document.getElementById(sec.id);
              if (el) {
                if (window.__lenis) {
                  window.__lenis.scrollTo(`#${sec.id}`, { offset: -56 });
                } else {
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }
            }}
            style={{ top: `${topPct}%` }}
            className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full border transition-all duration-200 ${
              isActive
                ? "scale-150 border-[#FDE68A] bg-[#F5C178] shadow-[0_0_8px_rgba(253,230,138,0.8)]"
                : isPassed
                ? "border-[#B58B65] bg-[#B58B65]"
                : "border-[#72513D] bg-[#2D1F18]"
            }`}
          />
        );
      })}

      {/* Draggable / Pullable Vintage Steam Locomotive */}
      <button
        type="button"
        data-train="true"
        onPointerDown={handleTrainPointerDown}
        onClick={(e) => e.stopPropagation()}
        aria-label="Pull train up or down to scroll page"
        title="Drag me up or down to scroll!"
        style={{
          top: `calc(${progress * 100}% - 24px)`,
          touchAction: "none",
        }}
        className={`group absolute left-1/2 -translate-x-1/2 h-12 w-8 sm:w-9 flex items-center justify-center focus:outline-none ${
          isDragging ? "cursor-grabbing scale-110" : "cursor-grab hover:scale-105"
        } transition-transform duration-150`}
      >
        <svg
          viewBox="0 0 36 52"
          className="h-12 w-8 drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]"
        >
          {/* Warm glowing headlight cone pointing down */}
          <path
            d="M18 45 L10 52 L26 52 Z"
            fill="#FDE68A"
            fillOpacity={isDragging ? "0.65" : "0.35"}
          />

          {/* Wheels riding on rails */}
          <rect x="4" y="10" width="3" height="7" rx="1.5" fill="#38271F" stroke="#B58B65" strokeWidth="0.8" />
          <rect x="29" y="10" width="3" height="7" rx="1.5" fill="#38271F" stroke="#B58B65" strokeWidth="0.8" />
          <rect x="4" y="21" width="3" height="7" rx="1.5" fill="#38271F" stroke="#B58B65" strokeWidth="0.8" />
          <rect x="29" y="21" width="3" height="7" rx="1.5" fill="#38271F" stroke="#B58B65" strokeWidth="0.8" />
          <rect x="4" y="32" width="3" height="6" rx="1.5" fill="#38271F" stroke="#B58B65" strokeWidth="0.8" />
          <rect x="29" y="32" width="3" height="6" rx="1.5" fill="#38271F" stroke="#B58B65" strokeWidth="0.8" />

          {/* Cab */}
          <rect
            x="7"
            y="4"
            width="22"
            height="14"
            rx="3"
            fill="#5C3D2E"
            stroke="#E6C7A8"
            strokeWidth="1.2"
          />
          {/* Cab Roof Windows */}
          <rect x="10" y="7" width="6" height="4" rx="1" fill="#FDE68A" fillOpacity="0.85" />
          <rect x="20" y="7" width="6" height="4" rx="1" fill="#FDE68A" fillOpacity="0.85" />

          {/* Boiler Body */}
          <rect
            x="8"
            y="17"
            width="20"
            height="21"
            rx="4"
            fill="#38271F"
            stroke="#B58B65"
            strokeWidth="1.2"
          />
          {/* Brass Boiler Bands */}
          <line x1="8" y1="23" x2="28" y2="23" stroke="#D5A87E" strokeWidth="1.5" />
          <line x1="8" y1="31" x2="28" y2="31" stroke="#D5A87E" strokeWidth="1.5" />

          {/* Smokestack */}
          <circle cx="18" cy="27" r="4.2" fill="#B58B65" stroke="#241813" strokeWidth="1" />
          <circle cx="18" cy="27" r="2" fill="#1B120E" />

          {/* Steam puffs when dragging */}
          {isDragging && (
            <>
              <circle cx="15" cy="14" r="2.2" fill="#F4EDE2" fillOpacity="0.7" />
              <circle cx="21" cy="11" r="1.7" fill="#F4EDE2" fillOpacity="0.5" />
            </>
          )}

          {/* Cowcatcher & Headlight */}
          <path
            d="M9 38 L27 38 L18 46 Z"
            fill="#72513D"
            stroke="#E6C7A8"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="40" r="2.4" fill="#FDE68A" />
        </svg>
      </button>
    </div>
  );
};

export default RailProgress;
