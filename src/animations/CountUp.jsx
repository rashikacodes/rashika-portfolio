import React, { useEffect, useRef, useState } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

/**
 * CountUp (React Bits JS+TW)
 * Animates from 0 to target number once scrolled into view.
 */
export const CountUp = ({
  to,
  from = 0,
  duration = 1.4,
  decimals = 0,
  suffix = "",
  className = "",
}) => {
  const [value, setValue] = useState(from);
  const ref = useRef(null);
  const hasAnimated = useRef(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setValue(to);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = performance.now();
          const durationMs = duration * 1000;

          const tick = (now) => {
            const progress = Math.min((now - startTime) / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(from + (to - from) * eased);
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setValue(to);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [from, to, duration, reducedMotion]);

  const formatted =
    decimals > 0 ? Number(value).toFixed(decimals) : Math.round(value);

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  );
};

export default CountUp;
