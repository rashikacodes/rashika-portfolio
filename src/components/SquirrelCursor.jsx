import React, { useEffect, useRef, useState } from "react";
import useReducedMotion from "../hooks/useReducedMotion";
import useIsTouchDevice from "../hooks/useIsTouchDevice";

/**
 * Journal Squirrel Cursor companion:
 * - Smooth requestAnimationFrame eased following offset from pointer
 * - Faces direction of travel; tail lags slightly; breathes when idle
 * - Hops & twitches ear over links, buttons, and controls
 * - Shows small cursive prompt ONLY when near or hovering/dragging the train on the right
 */
export const SquirrelCursor = () => {
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const wrapperRef = useRef(null);
  const squirrelRef = useRef(null);
  const tailRef = useRef(null);
  const earRef = useRef(null);

  const [visible, setVisible] = useState(false);
  const [speechText, setSpeechText] = useState("pull the train →");
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    if (reducedMotion || isTouch) return;

    const pointer = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let facing = 1;
    let tailAngle = 0;
    let isHoveringInteractive = false;
    let isOverTrain = false;
    let isDraggingTrain = false;
    let hopProgress = 0;
    let lastMoveTime = performance.now();
    let animId;

    const onTrainDrag = (e) => {
      isDraggingTrain = Boolean(e.detail?.dragging);
      if (isDraggingTrain) {
        setSpeechText("pulling!");
        setShowBubble(true);
      } else if (!isOverTrain) {
        setShowBubble(false);
      }
    };

    const onMouseMove = (e) => {
      if (!visible) setVisible(true);
      pointer.x = e.clientX + 18;
      pointer.y = e.clientY + 14;
      lastMoveTime = performance.now();

      const overTrain = Boolean(e.target?.closest?.("[data-train='true']"));
      const nearTrain = e.clientX >= window.innerWidth - 180;
      isOverTrain = overTrain;

      if (isDraggingTrain) {
        setSpeechText("pulling!");
        setShowBubble(true);
      } else if (overTrain) {
        setSpeechText("drag me!");
        setShowBubble(true);
      } else if (nearTrain) {
        setSpeechText("pull the train →");
        setShowBubble(true);
      } else {
        setShowBubble(false);
      }

      const interactive = Boolean(
        e.target?.closest?.(
          "a, button, summary, input, textarea, [role='button'], [tabindex]"
        )
      );
      if (interactive && !isHoveringInteractive) {
        hopProgress = 1;
      }
      isHoveringInteractive = interactive;
    };

    const onMouseLeave = () => {
      setVisible(false);
      setShowBubble(false);
    };

    const tick = (now) => {
      const dx = pointer.x - pos.x;
      const dy = pointer.y - pos.y;

      pos.x += dx * 0.15;
      pos.y += dy * 0.15;

      if (Math.abs(dx) > 0.6) {
        facing = dx > 0 ? 1 : -1;
      }

      const targetTail = Math.max(-22, Math.min(22, -dx * 0.9 - dy * 0.4));
      tailAngle += (targetTail - tailAngle) * 0.12;

      const idle = now - lastMoveTime > 350;
      const breath = idle ? Math.sin(now * 0.004) * 1.8 : 0;

      let hopY = 0;
      if (hopProgress > 0.01) {
        hopY = -Math.sin(hopProgress * Math.PI) * 9;
        hopProgress *= 0.88;
      } else {
        hopProgress = 0;
      }

      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${(
          pos.y +
          breath +
          hopY
        ).toFixed(1)}px, 0)`;
      }

      if (squirrelRef.current) {
        squirrelRef.current.style.transform = `scaleX(${facing})`;
      }

      if (tailRef.current) {
        tailRef.current.style.transform = `rotate(${tailAngle.toFixed(1)}deg)`;
      }

      if (earRef.current) {
        const earTwitch = isHoveringInteractive ? Math.sin(now * 0.025) * 8 : 0;
        earRef.current.style.transform = `rotate(${earTwitch.toFixed(1)}deg)`;
      }

      animId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("portfolio:train-drag", onTrainDrag);
    animId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("portfolio:train-drag", onTrainDrag);
      cancelAnimationFrame(animId);
    };
  }, [reducedMotion, isTouch, visible]);

  if (reducedMotion || isTouch) return null;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-50 transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="relative flex items-center">
        {/* Small cursive text only when near/over the train on the right */}
        {showBubble && (
          <span className="font-cursive-note absolute right-[38px] top-1/2 -translate-y-1/2 whitespace-nowrap text-[15px] leading-none text-journal-mocha drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
            {speechText}
          </span>
        )}

        {/* Squirrel SVG */}
        <div ref={squirrelRef} style={{ width: 34, height: 34 }}>
          <svg
            viewBox="0 0 40 40"
            className="h-full w-full drop-shadow-[0_2px_5px_rgba(0,0,0,0.45)]"
          >
            {/* Fluffy Tail */}
            <g ref={tailRef} style={{ transformOrigin: "12px 26px" }}>
              <path
                d="M12 27 C4 26, 2 15, 8 10 C12 7, 17 10, 15 16 C14 20, 14 24, 13 27 Z"
                fill="#8E6348"
                stroke="#2D1F18"
                strokeWidth="1.2"
              />
              <path
                d="M9 13 C7 15, 7 20, 10 23"
                fill="none"
                stroke="#D5BEA2"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </g>

            {/* Body */}
            <ellipse
              cx="19"
              cy="25"
              rx="7.5"
              ry="8.5"
              fill="#B58B65"
              stroke="#2D1F18"
              strokeWidth="1.2"
            />
            <ellipse cx="22" cy="26" rx="4" ry="5.5" fill="#F4EDE2" />

            {/* Acorn */}
            <circle cx="26" cy="25" r="2.2" fill="#D5A87E" stroke="#2D1F18" strokeWidth="1" />

            {/* Head */}
            <circle
              cx="24"
              cy="15"
              r="6.2"
              fill="#B58B65"
              stroke="#2D1F18"
              strokeWidth="1.2"
            />

            {/* Ear */}
            <g ref={earRef} style={{ transformOrigin: "21px 10px" }}>
              <path
                d="M19 11 L20.5 4.5 L24 9.5 Z"
                fill="#8E6348"
                stroke="#2D1F18"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
            </g>

            {/* Eye & Nose */}
            <circle cx="26.5" cy="14" r="1.25" fill="#1B120E" />
            <circle cx="27" cy="13.5" r="0.4" fill="#FFFAF1" />
            <circle cx="30" cy="15.8" r="1.1" fill="#1B120E" />

            {/* Foot */}
            <ellipse
              cx="19"
              cy="33.5"
              rx="4.2"
              ry="2"
              fill="#8E6348"
              stroke="#2D1F18"
              strokeWidth="1.1"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default SquirrelCursor;
