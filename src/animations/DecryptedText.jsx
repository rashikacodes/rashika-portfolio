import React, { useState, useEffect } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

/**
 * DecryptedText (React Bits JS+TW)
 */
export const DecryptedText = ({
  text,
  speed = 38,
  maxIterations = 10,
  sequential = true,
  useOriginalCharsOnly = false,
  characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_<>{}[]",
  className = "",
  parentClassName = "",
  encryptedClassName = "text-ide-cyan/80 font-mono",
  animateOn = "hover",
  ...props
}) => {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const [isScrambling, setIsScrambling] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setDisplayText(text);
      return;
    }

    let interval;
    let currentIteration = 0;

    const runDecryption = () => {
      setIsScrambling(true);
      interval = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              if (currentIteration >= maxIterations) return text[index];
              if (sequential) {
                const threshold = (currentIteration / maxIterations) * text.length;
                if (index < threshold) return text[index];
              }
              const charsToPick = useOriginalCharsOnly
                ? text.replace(/\s+/g, "")
                : characters;
              return charsToPick[Math.floor(Math.random() * charsToPick.length)];
            })
            .join("")
        );

        currentIteration++;
        if (currentIteration > maxIterations) {
          clearInterval(interval);
          setIsScrambling(false);
          setDisplayText(text);
        }
      }, speed);
    };

    if (animateOn === "view" || (animateOn === "hover" && isHovering)) {
      runDecryption();
    } else {
      setDisplayText(text);
    }

    return () => clearInterval(interval);
  }, [
    isHovering,
    text,
    speed,
    maxIterations,
    sequential,
    useOriginalCharsOnly,
    characters,
    animateOn,
    reducedMotion,
  ]);

  return (
    <span
      className={`inline-block ${parentClassName}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      {...props}
    >
      <span className={`${isScrambling ? encryptedClassName : ""} ${className}`}>
        {displayText}
      </span>
    </span>
  );
};

export default DecryptedText;
