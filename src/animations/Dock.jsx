import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";

function DockItem({
  item,
  mouseX,
  spring,
  distance,
  magnification,
  baseItemSize,
  isActive,
}) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const mouseDistance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: baseItemSize };
    return val - rect.x - rect.width / 2;
  });

  const targetSize = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [baseItemSize, magnification, baseItemSize]
  );
  const size = useSpring(targetSize, spring);

  return (
    <motion.a
      ref={ref}
      href={item.href}
      onClick={item.onClick}
      aria-label={item.label}
      style={{ width: size, height: size }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={`relative inline-flex items-center justify-center rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan ${
        isActive
          ? "border-ide-violet/60 bg-ide-violet/20 text-ide-cyan"
          : "border-ide-border bg-ide-elevated/90 text-ide-muted hover:border-ide-violet/45 hover:text-ide-text"
      }`}
    >
      <span className="flex items-center justify-center">{item.icon}</span>

      {isActive && (
        <span className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-ide-cyan" />
      )}

      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 8 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute top-full z-50 whitespace-nowrap rounded-lg border border-ide-border bg-ide-surface px-2.5 py-1 text-xs font-medium text-ide-text shadow-lg"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.a>
  );
}

/**
 * Dock (React Bits JS+TW)
 * macOS-style floating navigation dock with cursor magnification.
 */
export const Dock = ({
  items = [],
  activeId = "",
  className = "",
  spring = { mass: 0.1, stiffness: 180, damping: 14 },
  magnification = 52,
  distance = 120,
  baseItemSize = 38,
}) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={`flex items-center gap-2 rounded-2xl border border-ide-border bg-ide-surface/90 px-3 py-1.5 backdrop-blur-xl ${className}`}
      role="navigation"
      aria-label="Primary IDE Dock Navigation"
    >
      {items.map((item) => (
        <DockItem
          key={item.id}
          item={item}
          mouseX={mouseX}
          spring={spring}
          distance={distance}
          magnification={magnification}
          baseItemSize={baseItemSize}
          isActive={activeId === item.id}
        />
      ))}
    </motion.div>
  );
};

export default Dock;
