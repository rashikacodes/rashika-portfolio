import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useReducedMotion from "../hooks/useReducedMotion";
import useIsTouchDevice from "../hooks/useIsTouchDevice";

const noteRotations = [-4, 3, -2, 4, -3, 2, -4, 3, -2, 3, -3];
const noteYOffsets = [0, -3, 2, -2, 3, -1, 2, -3, 1, -2, 2];

/**
 * FolderFloat — 3D floating interactive folder in warm journal tones.
 * - Idle gentle 3D bobbing/sway + pointer-reactive 3D tilt
 * - On hover (or tap on touch), the 3D flap swings open and inner skill notes
 *   pop out into a clean, collision-free scattered cluster above the folder
 */
export const FolderFloat = ({
  items = [],
  label = "",
  sublabel = "",
  isAnyOpen = false,
  isOpenExternal,
  onOpenChange,
  onSelect,
  clusterAlignClass = "left-1/2 -translate-x-1/2",
  physics = true,
  drift = 0.6,
  folderColor = "var(--j-folder-back)",
  frontColor = "var(--j-folder-front)",
  tabColor = "var(--j-folder-tab)",
  paperColor = "var(--j-folder-paper)",
  itemColor = "var(--j-folder-paper)",
  itemTextColor = "var(--j-folder-paper-text)",
  labelColor = "#F4EDE2",
  width = 224,
  height = 148,
  radius = 14,
  flapAngle = 40,
  restAngle = 12,
  openDuration = 460,
  stagger = 35,
  bounce = 0.32,
  baseRotate = 0,
  floatDelay = 0,
}) => {
  const [hovered, setHovered] = useState(false);
  const [tappedOpen, setTappedOpen] = useState(false);
  const [tiltDeg, setTiltDeg] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const isOpen =
    typeof isOpenExternal === "boolean"
      ? isOpenExternal
      : isTouch
      ? tappedOpen
      : hovered;

  const isDimmed = isAnyOpen && !isOpen;

  const springTransition = reducedMotion
    ? { duration: 0.01 }
    : {
        type: "spring",
        duration: openDuration / 1000,
        bounce,
      };

  const handleMouseMove = (e) => {
    if (reducedMotion || isTouch || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltDeg({
      x: Number((-ny * 16).toFixed(2)),
      y: Number((nx * 16).toFixed(2)),
    });
  };

  const handleMouseEnter = () => {
    if (isTouch) return;
    setHovered(true);
    onOpenChange?.(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTiltDeg({ x: 0, y: 0 });
    onOpenChange?.(false);
  };

  const activeFlapAngle = isOpen ? flapAngle : restAngle;

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      className={`relative inline-flex items-center justify-center transition-opacity duration-200 ${
        isOpen ? "z-50 opacity-100" : isDimmed ? "z-10 opacity-30" : "z-10 opacity-100"
      }`}
      style={{ width, height, perspective: 1000 }}
    >
      {/* Collision-Free Scattered Skill Notes Cluster above Folder */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.92 }}
            transition={springTransition}
            aria-label={`${label} skills`}
            className={`pointer-events-auto absolute bottom-[84%] z-50 flex w-[268px] sm:w-[330px] flex-wrap items-center justify-center gap-2 pb-3 ${clusterAlignClass}`}
          >
            {items.map((item, idx) => {
              const itemText = typeof item === "string" ? item : item.name;
              const ItemIcon = typeof item === "object" ? item.icon : null;
              const rot = noteRotations[idx % noteRotations.length];
              const yOff = noteYOffsets[idx % noteYOffsets.length];

              return (
                <motion.button
                  key={itemText}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect?.(itemText, idx);
                  }}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 18, scale: 0.75, rotate: 0 }
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: rot,
                    y:
                      physics && !reducedMotion
                        ? [yOff, yOff - 3.5 * drift, yOff]
                        : yOff,
                  }}
                  transition={{
                    opacity: { duration: 0.18, delay: (idx * stagger) / 1000 },
                    scale: {
                      type: "spring",
                      duration: openDuration / 1000,
                      bounce,
                      delay: (idx * stagger) / 1000,
                    },
                    rotate: {
                      type: "spring",
                      duration: openDuration / 1000,
                      bounce,
                      delay: (idx * stagger) / 1000,
                    },
                    y:
                      physics && !reducedMotion
                        ? {
                            duration: 2.6 + (idx % 3) * 0.4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: (idx * stagger) / 1000,
                          }
                        : { duration: 0.2 },
                  }}
                  whileHover={
                    reducedMotion ? undefined : { scale: 1.07, rotate: 0, y: yOff - 3 }
                  }
                  style={{
                    backgroundColor: itemColor,
                    color: itemTextColor,
                  }}
                  className="inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-journal-caramel px-3 py-1.5 font-mono text-xs font-medium shadow-[0_8px_18px_rgba(0,0,0,0.38)] focus:outline-none"
                >
                  {ItemIcon && (
                    <ItemIcon className="h-3.5 w-3.5 text-journal-mocha shrink-0" />
                  )}
                  <span>{itemText}</span>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Idle 3D Floating & Pointer-Reactive 3D Folder */}
      <motion.button
        type="button"
        onClick={() => {
          if (isTouch) {
            const next = !tappedOpen;
            setTappedOpen(next);
            onOpenChange?.(next);
          }
        }}
        onFocus={() => {
          setHovered(true);
          onOpenChange?.(true);
        }}
        onBlur={() => {
          setHovered(false);
          onOpenChange?.(false);
        }}
        aria-expanded={isOpen}
        aria-label={`${label} folder — ${sublabel}. Hover or focus to pop out skills.`}
        animate={
          reducedMotion
            ? undefined
            : isOpen
            ? {
                y: -4,
                rotateZ: 0,
                rotateX: tiltDeg.x,
                rotateY: tiltDeg.y,
                scale: 1.03,
              }
            : {
                y: [0, -7, 0],
                rotateZ: [baseRotate, baseRotate + 1.2, baseRotate],
                rotateX: [2, -2, 2],
                rotateY: [-3, 3, -3],
                scale: isDimmed ? 0.96 : 1,
              }
        }
        transition={
          isOpen
            ? { type: "spring", stiffness: 260, damping: 20 }
            : {
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: floatDelay,
              }
        }
        style={{
          width,
          height,
          transformStyle: "preserve-3d",
        }}
        className="relative cursor-pointer select-none text-left focus:outline-none"
      >
        {/* Top Folder Tab */}
        <span
          aria-hidden="true"
          style={{
            backgroundColor: tabColor,
            borderTopLeftRadius: Math.max(8, radius - 4),
            borderTopRightRadius: Math.max(8, radius - 4),
            transform: "translateZ(-4px)",
          }}
          className="absolute left-0 top-0 h-6 w-[45%] border-t border-x border-journal-caramel/55"
        />

        {/* Back Folder Sheet */}
        <span
          aria-hidden="true"
          style={{
            backgroundColor: folderColor,
            borderRadius: radius,
            transform: "translateZ(0px)",
          }}
          className="absolute inset-x-0 bottom-0 top-3 border border-journal-caramel/60 shadow-[0_14px_28px_rgba(0,0,0,0.34)]"
        />

        {/* Peeking Inner Paper Sheets */}
        <motion.span
          aria-hidden="true"
          animate={{
            y: isOpen ? -16 : -4,
            rotateZ: isOpen ? -4 : -1.5,
          }}
          transition={springTransition}
          style={{
            backgroundColor: paperColor,
            transform: "translateZ(6px)",
          }}
          className="absolute left-3 right-6 top-5 h-16 rounded-md border border-journal-caramel/45 opacity-85 shadow-sm"
        />
        <motion.span
          aria-hidden="true"
          animate={{
            y: isOpen ? -20 : -6,
            rotateZ: isOpen ? 4 : 1.5,
          }}
          transition={springTransition}
          style={{
            backgroundColor: paperColor,
            transform: "translateZ(10px)",
          }}
          className="absolute left-6 right-3 top-6 h-16 rounded-md border border-journal-caramel/45 opacity-95 shadow-sm"
        />

        {/* Front 3D Hinged Flap */}
        <motion.span
          animate={{ rotateX: -activeFlapAngle }}
          transition={springTransition}
          style={{
            backgroundColor: frontColor,
            borderRadius: radius,
            transformOrigin: "bottom center",
            transform: "translateZ(18px)",
            color: labelColor,
          }}
          className="absolute inset-x-0 bottom-0 top-7 flex flex-col justify-between border border-journal-caramel/80 p-4 shadow-[0_-4px_14px_rgba(0,0,0,0.22)]"
        >
          <span className="flex items-center justify-between gap-2">
            <span className="inline-block h-1.5 w-8 rounded-full bg-journal-caramel/75" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#E6C7A8]">
              {isOpen ? "open" : isTouch ? "tap" : "hover"}
            </span>
          </span>

          <span>
            <span className="block font-serif text-lg font-bold leading-snug text-[#F4EDE2]">
              {label}
            </span>
            {sublabel && (
              <span className="mt-0.5 block font-mono text-xs text-[#D5BEA2]">
                {sublabel}
              </span>
            )}
          </span>
        </motion.span>
      </motion.button>
    </div>
  );
};

export default FolderFloat;
