import React, { useRef, useState } from "react";
import useReducedMotion from "../hooks/useReducedMotion";
import useIsTouchDevice from "../hooks/useIsTouchDevice";

/**
 * Magnet (React Bits JS+TW)
 * Subtle magnetic cursor pull on desktop social icons.
 */
export const Magnet = ({
  children,
  padding = 40,
  magnetStrength = 3,
  className = "",
}) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const handleMouseMove = (e) => {
    if (reducedMotion || isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distX = Math.abs(centerX - e.clientX);
    const distY = Math.abs(centerY - e.clientY);

    if (distX < rect.width / 2 + padding && distY < rect.height / 2 + padding) {
      setActive(true);
      setPosition({
        x: (e.clientX - centerX) / magnetStrength,
        y: (e.clientY - centerY) / magnetStrength,
      });
    } else {
      setActive(false);
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setActive(false);
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      <div
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          transition: active
            ? "transform 0.2s ease-out"
            : "transform 0.4s ease-in-out",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default Magnet;
