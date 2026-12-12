"use client";

import { motion, useScroll, useTransform } from "framer-motion";

import { useHeroTheme } from "@/components/providers/hero-theme-provider";

/**
 * Fixed whole-screen blurred dark glass ambient backdrop using the text-free
 * Hero portrait + warm studio spotlight at ~30% opacity behind downstream sections.
 * Fades in cleanly as soon as the user scrolls out of the sharp Hero stage.
 */
export function StudioAmbientBg() {
  const { activeTheme } = useHeroTheme();
  const { scrollY } = useScroll();

  // Stay invisible while at top of Hero, then smoothly emerge behind Work / Experience / Capabilities / Contact
  const backdropOpacity = useTransform(scrollY, [220, 620], [0, 1]);
  const portraitScale = useTransform(scrollY, [0, 3200], [1.06, 1.18]);
  const portraitY = useTransform(scrollY, [0, 3200], [0, -36]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        opacity: backdropOpacity,
        backgroundColor: activeTheme.bg,
      }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Matte warm ambient tint (soft, never glaring) */}
      <div
        style={{
          background: `radial-gradient(760px circle at 50% 48%, ${activeTheme.accentGlow}, transparent 70%)`,
        }}
        className="absolute inset-0 opacity-60"
      />

      {/* Blurred Hero portrait (no text) at 30% opacity */}
      <motion.div
        style={{ scale: portraitScale, y: portraitY }}
        className="absolute inset-x-0 bottom-0 flex h-[92svh] items-end justify-center"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/me/hero-portrait.png"
          alt=""
          className="h-full w-auto max-w-none object-contain object-bottom opacity-30 blur-[24px] saturate-75"
        />
      </motion.div>

      {/* Calm dark matte glass veil for effortless readability */}
      <div
        style={{
          background:
            "linear-gradient(180deg, rgba(16, 14, 13, 0.78) 0%, rgba(16, 14, 13, 0.74) 50%, rgba(16, 14, 13, 0.86) 100%)",
        }}
        className="absolute inset-0 backdrop-blur-[18px]"
      />
      <div className="studio-grain absolute inset-0 opacity-35" />
    </motion.div>
  );
}
