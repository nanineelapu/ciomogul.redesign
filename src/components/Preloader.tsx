'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WORLD_MAP_PATHS } from '@/lib/worldMapPaths';

// Natural Earth coordinates: x = (lon + 180) * 2.5, y = (84 - lat) * 3.105
const GLOBAL_ROUTE =
  'M 265 134.5 Q 357 86 449.8 100.9 Q 519 112 588.3 182.6 Q 610 176 632.3 201.5 Q 671 215 709.5 256.8 Q 755 190 799.3 150';

const ROUTE_NODES: [number, number][] = [
  [265, 134.5], // New York
  [449.8, 100.9], // London
  [588.3, 182.6], // Dubai
  [632.3, 201.5], // Mumbai
  [709.5, 256.8], // Singapore
  [799.3, 150], // Tokyo
];

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => setVisible(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cio-preloader"
          data-lenis-prevent
          aria-label="Loading The CIO Mogul"
          role="status"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] bg-[#0B1A2E] flex flex-col items-center justify-center gap-5 overflow-hidden"
        >
          {/* Subtle Midnight-Sapphire Radial Depth */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(32,72,120,0.42)_0%,rgba(11,26,46,0)_65%)] pointer-events-none"
          />

          {/* Subtle Animated World Map Layer Behind Logo */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 0.72, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          >
            <svg
              viewBox="0 0 900 440"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full max-w-[1400px]"
            >
              <g>
                {WORLD_MAP_PATHS.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    fill="#142C4A"
                    stroke="#2E5A8F"
                    strokeWidth="0.65"
                  />
                ))}
              </g>

              {/* Delicate champagne-gold global route drawing across the map */}
              <motion.path
                d={GLOBAL_ROUTE}
                fill="none"
                stroke="#E8CC82"
                strokeWidth="1.3"
                strokeOpacity="0.88"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Sequential gold & crimson diamond bureau nodes */}
              {ROUTE_NODES.map(([cx, cy], idx) => (
                <motion.rect
                  key={idx}
                  x={cx - 2.8}
                  y={cy - 2.8}
                  width="5.6"
                  height="5.6"
                  fill="#E8CC82"
                  stroke="#8B1538"
                  strokeWidth="0.9"
                  transform={`rotate(45 ${cx} ${cy})`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.25,
                    delay: 0.14 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </svg>
          </motion.div>

          {/* Soft midnight center vignette keeping the logo razor crisp */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(11,26,46,0.72)_0%,rgba(11,26,46,0.22)_56%,rgba(5,12,22,0.82)_100%)] pointer-events-none"
          />

          {/* Clean Centered White Logo + Thin Gold Progress Line */}
          <div className="relative z-10 flex flex-col items-center gap-5">
            <motion.img
              src="/CIO-Mogul-Typo-Black-Cropped.png"
              alt="CIO Mogul"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-8 sm:h-9 w-auto brightness-0 invert"
            />

            <div className="w-44 h-[1.5px] bg-white/15 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-crimson via-gold to-goldLight origin-left"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
