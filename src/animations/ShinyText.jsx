import React from "react";

/**
 * ShinyText (React Bits JS+TW)
 * Violet -> crisp white -> cyan sweep reflection.
 */
export const ShinyText = ({
  text,
  disabled = false,
  speed = 4,
  className = "",
}) => {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${
        disabled ? "" : "animate-rb-shine"
      } ${className}`}
      style={{
        "--shine-duration": `${speed}s`,
        backgroundImage:
          "linear-gradient(120deg, rgba(139, 92, 246, 0.85) 0%, rgba(241, 245, 249, 0.98) 50%, rgba(34, 211, 238, 0.85) 100%)",
        backgroundSize: "200% 100%",
      }}
    >
      {text}
    </span>
  );
};

export default ShinyText;
