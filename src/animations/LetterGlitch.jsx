import React, { useRef, useEffect } from "react";
import useReducedMotion from "../hooks/useReducedMotion";
import useIsTouchDevice from "../hooks/useIsTouchDevice";

/**
 * Subtle ambient code-matrix backdrop (~12% opacity, slow movement, soft blur
 * behind a dark radial overlay so foreground text always reads effortlessly).
 */
export const LetterGlitch = ({
  glitchColors = ["#8b5cf6", "#22d3ee", "#4ade80"],
  glitchSpeed = 120,
  characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
  opacity = 0.12,
}) => {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  useEffect(() => {
    if (isTouch) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const fontSize = 14;
    const charWidth = 18;
    const charHeight = 26;
    let columns = 0;
    let rows = 0;
    let letters = [];
    let animationId;
    let lastTime = 0;

    const charList = Array.from(characters);
    const pickChar = () => charList[Math.floor(Math.random() * charList.length)];
    const pickColor = () =>
      glitchColors[Math.floor(Math.random() * glitchColors.length)];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.ceil(w / charWidth);
      rows = Math.ceil(h / charHeight);
      letters = Array.from({ length: columns * rows }, () => ({
        char: pickChar(),
        color: pickColor(),
        alpha: 0.25 + Math.random() * 0.55,
      }));
    };

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.font = `400 ${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = "top";

      for (let i = 0; i < letters.length; i++) {
        const x = (i % columns) * charWidth;
        const y = Math.floor(i / columns) * charHeight;
        const cell = letters[i];
        ctx.globalAlpha = cell.alpha;
        ctx.fillStyle = cell.color;
        ctx.fillText(cell.char, x, y);
      }
      ctx.globalAlpha = 1;
    };

    const update = (now) => {
      if (now - lastTime >= glitchSpeed) {
        const count = Math.max(1, Math.floor(letters.length * 0.02));
        for (let i = 0; i < count; i++) {
          const idx = Math.floor(Math.random() * letters.length);
          letters[idx].char = pickChar();
          letters[idx].color = pickColor();
          letters[idx].alpha = 0.2 + Math.random() * 0.6;
        }
        draw();
        lastTime = now;
      }
      animationId = requestAnimationFrame(update);
    };

    resize();
    draw();

    if (!reducedMotion) {
      animationId = requestAnimationFrame(update);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [glitchColors, glitchSpeed, characters, reducedMotion, isTouch]);

  if (isTouch) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ opacity }}
    >
      <canvas ref={canvasRef} className="block h-full w-full blur-[1.5px]" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(10,11,15,0.45) 0%, rgba(10,11,15,0.95) 80%)",
        }}
      />
    </div>
  );
};

export default LetterGlitch;
