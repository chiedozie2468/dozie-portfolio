"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { type ReactNode, useRef } from "react";

import { cn } from "@/lib/utils";

interface StudioFoldSheetProps {
  children: ReactNode;
  zIndex?: number;
  className?: string;
  isLast?: boolean;
  variant?: "dark" | "butter";
}

/**
 * Layered Studio Sheet:
 * - Curved top-left & top-right corners sweep cleanly over the previous section
 * - Never shrinks, dims, or clips content on scroll—even when accordions or project previews expand dynamically
 */
export function StudioFoldSheet({
  children,
  zIndex = 20,
  className,
  variant = "dark",
}: StudioFoldSheetProps) {
  const isButter = variant === "butter";

  const surfaceClasses = isButter
    ? "rounded-t-[32px] sm:rounded-t-[44px] bg-[#F7F3E8] text-[#141210] shadow-[0_-20px_60px_rgba(0,0,0,0.48)]"
    : "rounded-t-[32px] sm:rounded-t-[44px] bg-[#12100E]/82 backdrop-blur-md shadow-[0_-20px_60px_rgba(0,0,0,0.68)]";

  return (
    <div style={{ zIndex }} className={cn("relative w-full", className)}>
      <div
        className={cn("relative w-full overflow-x-clip", surfaceClasses)}
      >
        {children}
      </div>
    </div>
  );
}

interface ScrollImageRevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Scroll Image Reveal:
 * Completes 100% reveal cleanly early in viewport so images are never clipped.
 */
export function ScrollImageReveal({
  children,
  className,
}: ScrollImageRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "start 60%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  const clipPath = useTransform(
    smooth,
    [0, 1],
    ["inset(10% 3% 6% 3%)", "inset(0% 0% 0% 0%)"]
  );
  const innerScale = useTransform(smooth, [0, 1], [1.08, 1]);
  const innerY = useTransform(smooth, [0, 1], [14, 0]);
  const innerOpacity = useTransform(smooth, [0, 0.45, 1], [0.65, 0.96, 1]);

  if (prefersReducedMotion) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div
        style={{ clipPath }}
        className="relative size-full overflow-hidden will-change-[clip-path]"
      >
        <motion.div
          style={{
            scale: innerScale,
            y: innerY,
            opacity: innerOpacity,
          }}
          className="relative size-full will-change-transform"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
