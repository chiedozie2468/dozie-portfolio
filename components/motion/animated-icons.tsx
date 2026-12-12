"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Loader2 } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

interface AnimatedDownloadIconProps {
  className?: string;
  style?: CSSProperties;
}

/**
 * Infinite sweet & smooth downloading icon animation:
 * - The arrow glides smoothly downnn while growing bigger, cushions into the tray,
 *   then glides sweetly back uppppp in a continuous silky loop (no abrupt fade/snap).
 */
export function AnimatedDownloadIcon({
  className,
  style,
}: AnimatedDownloadIconProps) {
  return (
    <span
      aria-hidden="true"
      style={style}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full overflow-visible"
      >
        {/* Tray base: gently cushions downward slightly past bottom edge when the big arrow lands */}
        <motion.path
          d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
          animate={{
            y: [0, 3.6, 0.8, 0],
            scaleX: [1, 1.18, 0.96, 1],
            scaleY: [1, 1.12, 0.96, 1],
          }}
          transition={{
            duration: 2.35,
            times: [0, 0.48, 0.78, 1],
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "12px 18px" }}
        />

        {/* Arrow: grows bigger smoothly as it glides downnn past the button's lower rim (~5% overhang), then rises sweetly back uppppp */}
        <motion.g
          animate={{
            y: [-4.2, 6.2, 6.2, -4.2],
            scale: [0.82, 1.48, 1.38, 0.82],
          }}
          transition={{
            duration: 2.35,
            times: [0, 0.46, 0.56, 1],
            repeat: Infinity,
            ease: [0.45, 0.05, 0.55, 0.95],
          }}
          style={{ transformOrigin: "12px 10px" }}
        >
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" x2="12" y1="15" y2="3" />
        </motion.g>
      </svg>
    </span>
  );
}

interface LiquidSlideButtonProps {
  label: string;
  loadingLabel?: string;
  isLoading?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  href?: string;
  accentColor: string;
  accentTextColor?: string;
  shadowGlow?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  iconVariant?: "arrow-right" | "arrow-up-right";
}

/**
 * Signature pill CTA with a liquid stretching white capsule:
 * - Measures exact pixel button width via ResizeObserver so Framer Motion interpolates
 *   pure numeric pixel widths at 60fps with zero calc() snapping.
 * - The arrow icon continuously glides smoothly from left end to right end while stretching
 *   the white background across the button, then glides smoothly back to the left as the white
 *   background shrinks cleanly back into its original circle.
 */
export function LiquidSlideButton({
  label,
  loadingLabel = "Sending...",
  isLoading = false,
  disabled = false,
  type = "button",
  onClick,
  href,
  accentColor,
  accentTextColor = "#FFFFFF",
  shadowGlow,
  className,
  size = "md",
  iconVariant = "arrow-right",
}: LiquidSlideButtonProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [btnWidth, setBtnWidth] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const w = Math.round(el.getBoundingClientRect().width);
      if (w > 0) setBtnWidth(w);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [label, loadingLabel, isLoading]);

  const displayLabel = isLoading ? loadingLabel : label;
  const circleSize = size === "lg" ? 36 : size === "sm" ? 30 : 34;
  const insetPx = size === "lg" ? 6 : 5;
  const textPaddingLeft = circleSize + insetPx + 14;
  const expandedWidth = Math.max(circleSize, btnWidth - insetPx * 2);
  const shouldAnimate = !isLoading && !disabled && expandedWidth > circleSize + 8;

  const IconComp = iconVariant === "arrow-up-right" ? ArrowUpRight : ArrowRight;

  const sharedClasses = cn(
    "group relative inline-flex cursor-pointer items-center overflow-hidden rounded-full font-semibold transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105 focus:outline-none disabled:cursor-not-allowed disabled:opacity-65",
    size === "lg"
      ? "h-[48px] pr-13 text-sm sm:text-base"
      : size === "sm"
        ? "h-[40px] pr-11 text-xs sm:text-sm"
        : "h-[44px] pr-12 text-sm sm:text-[15px]",
    className
  );

  const sharedStyle: CSSProperties = {
    backgroundColor: accentColor,
    color: accentTextColor,
    boxShadow: shadowGlow ? `0 12px 32px -8px ${shadowGlow}` : undefined,
  };

  const innerContent = (
    <>
      {/* Base white label (visible whenever uncovered by the stretching white pill) */}
      <span
        style={{ paddingLeft: `${textPaddingLeft}px` }}
        className="relative z-10 pr-2 whitespace-nowrap select-none"
      >
        {displayLabel}
      </span>

      {/* Stretching white pill layer: pure pixel width interpolation left -> right -> left */}
      <motion.span
        key={`${expandedWidth}-${shouldAnimate}`}
        aria-hidden="true"
        initial={{ width: circleSize }}
        animate={
          shouldAnimate
            ? {
                width: [
                  circleSize,
                  expandedWidth,
                  expandedWidth,
                  circleSize,
                  circleSize,
                ],
              }
            : { width: circleSize }
        }
        transition={
          shouldAnimate
            ? {
                duration: 3.6,
                times: [0, 0.36, 0.5, 0.86, 1],
                repeat: Infinity,
                ease: [0.45, 0.02, 0.25, 1],
              }
            : { duration: 0.25 }
        }
        style={{
          left: `${insetPx}px`,
          top: `${insetPx}px`,
          bottom: `${insetPx}px`,
        }}
        className="pointer-events-none absolute z-20 overflow-hidden rounded-full bg-white shadow-sm will-change-[width]"
      >
        {/* Clipped dark label locked to exact same pixel X as base white label */}
        <span
          style={{ left: `${textPaddingLeft - insetPx}px` }}
          className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-semibold text-[#141210] select-none"
        >
          {displayLabel}
        </span>

        {/* Arrow icon pinned to the leading right edge of the stretching white pill */}
        <span
          style={{ width: `${circleSize}px` }}
          className="absolute inset-y-0 right-0 flex items-center justify-center rounded-full bg-white text-[#141210]"
        >
          {isLoading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <motion.span
              animate={
                shouldAnimate
                  ? {
                      scale: [1, 1.18, 1, 0.92, 1],
                      x: [0, 1.5, 0, -1.5, 0],
                    }
                  : undefined
              }
              transition={{
                duration: 3.6,
                times: [0, 0.36, 0.5, 0.86, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex items-center justify-center"
            >
              <IconComp
                className={
                  size === "lg"
                    ? "size-4.5"
                    : size === "sm"
                      ? "size-3.5"
                      : "size-4"
                }
              />
            </motion.span>
          )}
        </span>
      </motion.span>
    </>
  );

  if (href) {
    return (
      <a
        ref={(node) => {
          containerRef.current = node;
        }}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={sharedStyle}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={(node) => {
        containerRef.current = node;
      }}
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      style={sharedStyle}
      className={sharedClasses}
    >
      {innerContent}
    </button>
  );
}
