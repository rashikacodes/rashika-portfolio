import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useReducedMotion from "../hooks/useReducedMotion";

/**
 * RotatingText (React Bits JS+TW pattern)
 */
export const RotatingText = ({
  texts = [],
  rotationInterval = 2800,
  className = "",
}) => {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (texts.length <= 1 || reducedMotion) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, rotationInterval);
    return () => clearInterval(id);
  }, [texts.length, rotationInterval, reducedMotion]);

  if (!texts.length) return null;

  if (reducedMotion) {
    return <span className={className}>{texts[0]}</span>;
  }

  return (
    <span className={`inline-flex overflow-hidden align-middle ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={texts[index]}
          initial={{ y: "85%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-85%", opacity: 0 }}
          transition={{ type: "spring", damping: 24, stiffness: 260 }}
          className="inline-block"
        >
          {texts[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

export default RotatingText;
