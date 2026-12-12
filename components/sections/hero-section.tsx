"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

import {
  AnimatedDownloadIcon,
  LiquidSlideButton,
} from "@/components/motion/animated-icons";

import { HeroParticlePortrait } from "@/components/motion/hero-particle-portrait";
import { useHeroTheme } from "@/components/providers/hero-theme-provider";
import { downloadPortfolioCv } from "@/lib/download-portfolio-cv";
import type { ConvexConnectionState } from "@/lib/hooks/use-portfolio-data";
import {
  DEFAULT_SITE_SETTINGS,
  type PortfolioProject,
  type PortfolioSiteSettings,
} from "@/lib/portfolio-data";
import { smoothScrollToSection } from "@/lib/smooth-scroll";

interface HeroSectionProps {
  connectionState?: ConvexConnectionState;
  siteSettings?: PortfolioSiteSettings;
  projects?: PortfolioProject[];
}

export function HeroSection({
  siteSettings = DEFAULT_SITE_SETTINGS,
  projects = [],
}: HeroSectionProps) {
  const { activeTheme } = useHeroTheme();
  const runwayRef = useRef<HTMLDivElement | null>(null);

  // Smooth scroll choreography:
  // - Hero does NOT shrink; instead it softens into dark frosted blur-glass upward
  // - Giant "Chiedozie" glides smoothly UPWARD while the Work sheet rises to cover the Hero!
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 72,
    damping: 26,
    mass: 0.65,
  });

  // Soft, barely-perceptible frosted dissolve (NO shrinking!) as Work rises cleanly over Hero
  const heroBlurPx = useTransform(smoothProgress, [0.08, 0.92], [0, 7]);
  const heroFilter = useTransform(heroBlurPx, (v) => `blur(${v.toFixed(1)}px)`);
  const glassVeilOpacity = useTransform(smoothProgress, [0.06, 0.86], [0, 0.64]);

  // Portrait drifts very gently upward while softening into warm dark glass
  const portraitY = useTransform(smoothProgress, [0, 1], [0, -18]);
  const portraitOpacity = useTransform(smoothProgress, [0.18, 0.9], [1, 0.25]);

  // Side texts fade softly & gently upward as Work begins to rise
  const sideY = useTransform(smoothProgress, [0.04, 0.6], [0, -28]);
  const sideOpacity = useTransform(smoothProgress, [0.04, 0.52], [1, 0]);

  // Giant "Chiedozie" glides gently upward and fades completely to 0 before Work reaches the navbar
  const titleY = useTransform(smoothProgress, [0, 0.72], [0, -56]);
  const titleOpacity = useTransform(smoothProgress, [0.08, 0.54], [1, 0]);

  const scrollToWork = () => {
    smoothScrollToSection("work", 68, 1100);
  };

  const handleDownloadCv = () => {
    void downloadPortfolioCv({
      activeTheme,
      projects,
      siteSettings,
    });
  };

  const rawName = (siteSettings.heroDisplayWord || "Chiedozie")
    .replace(/\.+$/, "")
    .trim();
  const displayName =
    rawName.length > 0
      ? rawName.charAt(0).toUpperCase() + rawName.slice(1)
      : "Chiedozie";

  const heroIntro =
    siteSettings.heroDescription &&
    siteSettings.heroDescription !== DEFAULT_SITE_SETTINGS.heroDescription
      ? siteSettings.heroDescription.replace(
          /shipping production web apps/gi,
          "building production-ready web applications"
        )
      : "Hi, I'm Chiedozie Onyekwelu — a full-stack engineer building production-ready web applications, booking engines, and real-time systems with Next.js, TypeScript & Convex.";

  return (
    <div
      ref={runwayRef}
      id="hero"
      data-section-id="hero"
      className="relative z-10 h-[100svh] w-full touch-pan-y md:h-[116svh]"
    >
      {/* Direct fast scroll into Work on small screens; sticky frosted blur-glass on desktop */}
      <div className="relative h-[100svh] w-full overflow-hidden md:sticky md:top-0">
        <section
          style={{
            backgroundColor: activeTheme.bg,
            color: activeTheme.heading,
          }}
          className="relative flex h-full w-full flex-col justify-between overflow-hidden pt-20 sm:pt-24"
        >
          {/* Warm studio ambient spotlight + grain */}
          <motion.div
            style={{
              filter: heroFilter,
              y: portraitY,
              opacity: portraitOpacity,
            }}
            className="pointer-events-none absolute inset-0 z-0 will-change-[transform,filter,opacity]"
          >
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(760px circle at 50% 48%, ${activeTheme.accentGlow}, transparent 68%), radial-gradient(960px circle at 15% 22%, ${activeTheme.accentGlowSoft}, transparent 65%), radial-gradient(840px circle at 85% 75%, ${activeTheme.accentGlowSoft}, transparent 65%)`,
              }}
              className="absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="studio-grain absolute inset-0 opacity-45"
            />
          </motion.div>

          {/* LARGE PORTRAIT (z-10 — extreme right edge on mobile overlapping only the right end of "Software Engineer"; centered on desktop) */}
          <motion.div
            style={{
              filter: heroFilter,
              y: portraitY,
              opacity: portraitOpacity,
            }}
            className="pointer-events-none absolute inset-0 z-10 will-change-[transform,filter,opacity]"
          >
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-center select-none">
              <div className="relative flex h-[min(74svh,560px)] w-full translate-x-[38%] items-end justify-center sm:h-[80svh] sm:translate-x-[32%] md:h-[87svh] md:translate-x-0 lg:h-[90svh]">
                <div
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(closest-side, ${activeTheme.accentGlow}, transparent 72%)`,
                  }}
                  className="pointer-events-none absolute top-[12%] bottom-[8%] w-[min(78vw,560px)] rounded-full blur-3xl"
                />
                <HeroParticlePortrait />
              </div>
            </div>
          </motion.div>

          {/* Frosted dark blur-glass veil that smoothly rises on scroll */}
          <motion.div
            aria-hidden="true"
            style={{
              opacity: glassVeilOpacity,
            }}
            className="pointer-events-none absolute inset-0 z-15 bg-[#0D0B0A]/80 backdrop-blur-md"
          />

          {/* Bottom-to-top dark fading scrim behind giant Chiedozie display name (richer cinematic fade on big screens) */}
          <div
            aria-hidden="true"
            style={{
              background: `linear-gradient(to top, ${activeTheme.bg} 0%, transparent 32%)`,
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-[30%] md:hidden"
          />
          <div
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(to top, #0D0B0A 0%, rgba(13, 11, 10, 0.94) 24%, rgba(13, 11, 10, 0.68) 52%, rgba(13, 11, 10, 0.24) 78%, transparent 100%)",
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-15 hidden h-[44%] md:block"
          />

          {/* Foreground Content (no z-index on wrapper so Role stays z-[8] behind mobile portrait while Bio/CTAs/Name stay z-20 in front!) */}
          <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end pr-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pl-[7px] md:justify-between md:px-8 md:pb-5">
            <div className="flex flex-1 flex-col justify-end md:flex-row md:items-center md:justify-between md:gap-8 md:pb-20">
              {/* LEFT: Role Headline + Stack Line — 34px above "Hi, I'm Chiedozie..." on mobile (behind portrait at z-[8]); original desktop left at md:z-20 */}
              <motion.div
                style={{ y: sideY, opacity: sideOpacity }}
                className="pointer-events-none relative z-[8] mb-[34px] flex flex-col items-start gap-2.5 md:z-20 md:mb-0 md:max-w-xs md:gap-4 lg:max-w-sm"
              >
                <h2
                  style={{ color: activeTheme.heading }}
                  className="text-[clamp(2rem,8.2vw,3rem)] leading-[1.04] font-extrabold tracking-[-0.035em] md:text-4xl md:leading-[1.08] md:font-medium lg:text-[2.8rem]"
                >
                  <span className="block overflow-hidden py-0.5 whitespace-nowrap">
                    <motion.span
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.75,
                        delay: 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block whitespace-nowrap"
                    >
                      <motion.span
                        animate={{
                          y: [0, -3.5, 0],
                          x: [0, 3, 0],
                        }}
                        transition={{
                          duration: 3.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="hero-role-shimmer inline-block whitespace-nowrap will-change-transform"
                      >
                        Full-Stack
                      </motion.span>
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden py-0.5 whitespace-nowrap">
                    <motion.span
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.75,
                        delay: 0.24,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block whitespace-nowrap"
                    >
                      <motion.span
                        animate={{
                          y: [0, 3, 0],
                          x: [0, -3, 0],
                        }}
                        transition={{
                          duration: 3.8,
                          repeat: Infinity,
                          delay: 0.45,
                          ease: "easeInOut",
                        }}
                        className="hero-role-shimmer hero-role-shimmer-delayed inline-block whitespace-nowrap will-change-transform"
                      >
                        Software Engineer
                      </motion.span>
                    </motion.span>
                  </span>
                </h2>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ color: activeTheme.muted }}
                  className="max-w-[64vw] text-[11px] font-medium tracking-[0.06em] uppercase sm:text-xs md:max-w-none md:text-[13px]"
                >
                  Next.js · TypeScript · Convex · React Native
                </motion.p>
              </motion.div>

              {/* RIGHT (Desktop) / LOWER-LEFT (All Phones): Bio + See my works & CV */}
              <motion.div
                style={{ y: sideY, opacity: sideOpacity }}
                className="relative z-20 mb-6 flex max-w-[92vw] flex-col items-start gap-6 sm:mb-7 sm:max-w-[78vw] sm:gap-7 md:mt-16 md:mb-0 md:max-w-[355px] md:translate-x-4 md:gap-6 lg:mt-20 lg:max-w-[400px] lg:translate-x-8"
              >
                <motion.p
                  initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.72,
                    delay: 0.32,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ color: activeTheme.body }}
                  className="max-w-[64vw] text-[clamp(13.5px,3.8vw,16.5px)] leading-relaxed sm:max-w-[60vw] md:max-w-none md:text-[17px] lg:text-[1.15rem] lg:leading-[1.6]"
                >
                  {heroIntro}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.48,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-nowrap items-center gap-2 sm:flex-wrap sm:gap-3.5"
                >
                  <LiquidSlideButton
                    type="button"
                    size="md"
                    label="See my works"
                    onClick={scrollToWork}
                    accentColor={activeTheme.accent}
                    accentTextColor={activeTheme.accentBtnText}
                    shadowGlow={activeTheme.accentGlow}
                    className="md:h-[48px] md:pr-13 md:text-base"
                  />

                  <button
                    type="button"
                    onClick={handleDownloadCv}
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.06)",
                      borderColor: activeTheme.border,
                      color: activeTheme.heading,
                    }}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-2 overflow-visible rounded-full border px-4 py-2.5 text-xs font-medium backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-base"
                  >
                    <AnimatedDownloadIcon
                      className="size-4.5 sm:size-5"
                      style={{ color: activeTheme.accent }}
                    />
                    <span>CV</span>
                  </button>
                </motion.div>
              </motion.div>
            </div>

            {/* GIANT ANIMATED COMIC DISPLAY NAME — wider presence + letter-by-letter masked rise & live wave */}
            <motion.div
              style={{
                y: titleY,
                opacity: titleOpacity,
              }}
              className="pointer-events-none relative z-20 pt-0 will-change-transform select-none"
            >
              <h1
                aria-label={displayName}
                style={{
                  color: activeTheme.heading,
                  fontFamily:
                    'var(--font-comic), "Comic Sans MS", "Chalkboard SE", cursive, sans-serif',
                }}
                className="flex w-full items-baseline justify-between overflow-hidden px-0.5 text-[clamp(3.9rem,17.2vw,14.5rem)] leading-[0.88] font-bold tracking-[0.01em]"
              >
                {Array.from(displayName).map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.78,
                      delay: 0.14 + idx * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    <motion.span
                      animate={{
                        y: [0, -7, 0],
                        color: [
                          activeTheme.heading,
                          idx % 3 === 0 ? "#FFD7C2" : activeTheme.heading,
                          activeTheme.heading,
                        ],
                      }}
                      transition={{
                        duration: 3.4,
                        repeat: Infinity,
                        delay: 1.0 + idx * 0.14,
                        ease: "easeInOut",
                      }}
                      className="inline-block will-change-transform"
                    >
                      {char}
                    </motion.span>
                  </motion.span>
                ))}
              </h1>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
