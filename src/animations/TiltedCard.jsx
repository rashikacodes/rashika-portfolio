import React, { useRef, useState } from "react";
import useReducedMotion from "../hooks/useReducedMotion";
import useIsTouchDevice from "../hooks/useIsTouchDevice";

/**
 * TiltedCard (React Bits JS+TW)
 * Slight 3D perspective tilt on hover (max 6 degrees); disabled on mobile/reduced motion.
 */
export const TiltedCard = ({
  children,
  className = "",
  rotateAmplitude = 6,
}) => {
  const ref = useRef(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg)"
  );
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const handleMouseMove = (e) => {
    if (reducedMotion || isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-y * rotateAmplitude * 2).toFixed(2);
    const rotateY = (x * rotateAmplitude * 2).toFixed(2);
    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`
    );
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)");
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={className}
    >
      {children}
    </div>
  );
};

export default TiltedCard;
