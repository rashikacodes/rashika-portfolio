import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import useReducedMotion from "../hooks/useReducedMotion";

/**
 * Fixed top scroll progress indicator bar.
 */
export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
      className="fixed top-0 left-0 right-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-ide-violet via-ide-cyan to-ide-green"
    />
  );
};

export default ScrollProgressBar;
