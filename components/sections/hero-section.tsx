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
      className="relative z-10 h-[116svh] w-full"
    >
      {/* Sticky Full-Screen Hero (NO shrinking — softens into frosted blur-glass upward while Work covers it) */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <section
          style={{
            backgroundColor: activeTheme.bg,
            color: activeTheme.heading,
          }}
          className="relative flex h-full w-full flex-col justify-between overflow-hidden pt-20 sm:pt-24"
        >
          {/* Ambient background + portrait layer that turns into blur-glass upward on scroll */}
          <motion.div
            style={{
              filter: heroFilter,
              y: portraitY,
              opacity: portraitOpacity,
            }}
            className="pointer-events-none absolute inset-0 will-change-[transform,filter,opacity]"
          >
            {/* Warm studio ambient spotlight */}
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

            {/* LARGE CENTER PORTRAIT — flush to bottom edge */}
            <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-center select-none">
              <div className="relative flex h-[74svh] w-full items-end justify-center sm:h-[82svh] md:h-[87svh] lg:h-[90svh]">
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

          {/* Subtle bottom scrim so giant white display name pops cleanly */}
          <div
            aria-hidden="true"
            style={{
              background: `linear-gradient(to top, ${activeTheme.bg} 0%, transparent 28%)`,
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-[30%]"
          />

          {/* Foreground Content: Animated Left Role + Larger Right Pitch/CTA (shifted slightly right & down) */}
          <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 pb-3 sm:px-8 sm:pb-5">
            <div className="flex flex-1 flex-col justify-start gap-6 pt-4 md:flex-row md:items-center md:justify-between md:gap-8 md:pb-20">
              {/* LEFT: Animated Role Headline + Stack Line */}
              <motion.div
                style={{ y: sideY, opacity: sideOpacity }}
                className="flex max-w-xs flex-col items-start gap-4 lg:max-w-sm"
              >
                <h2
                  style={{ color: activeTheme.heading }}
                  className="text-3xl leading-[1.06] font-medium tracking-[-0.03em] sm:text-4xl lg:text-[2.8rem]"
                >
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.7,
                        delay: 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block"
                    >
                      Full-Stack
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.7,
                        delay: 0.24,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block"
                    >
                      Software Engineer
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
                  className="text-xs font-medium tracking-[0.07em] uppercase sm:text-[13px]"
                >
                  Next.js · TypeScript · Convex · React Native
                </motion.p>
              </motion.div>

              {/* RIGHT: Enlarged & Animated Senior Pitch + Buttons — nudged right & down */}
              <motion.div
                style={{ y: sideY, opacity: sideOpacity }}
                className="flex max-w-sm flex-col items-start gap-6 md:mt-16 md:max-w-[355px] md:translate-x-4 lg:mt-20 lg:max-w-[400px] lg:translate-x-8"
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
                  className="text-base leading-relaxed sm:text-[17px] lg:text-[1.15rem] lg:leading-[1.6]"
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
                  className="flex flex-wrap items-center gap-3.5"
                >
                  <LiquidSlideButton
                    type="button"
                    size="lg"
                    label="See my works"
                    onClick={scrollToWork}
                    accentColor={activeTheme.accent}
                    accentTextColor={activeTheme.accentBtnText}
                    shadowGlow={activeTheme.accentGlow}
                  />

                  <button
                    type="button"
                    onClick={handleDownloadCv}
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.06)",
                      borderColor: activeTheme.border,
                      color: activeTheme.heading,
                    }}
                    className="inline-flex cursor-pointer items-center gap-2.5 overflow-visible rounded-full border px-6 py-3.5 text-sm font-medium backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 sm:text-base"
                  >
                    <AnimatedDownloadIcon
                      className="size-5"
                      style={{ color: activeTheme.accent }}
                    />
                    <span>CV</span>
                  </button>
                </motion.div>
              </motion.div>
            </div>

            {/* GIANT DISPLAY NAME — rises smoothly UPWARD on scroll while Work comes up to cover Hero! */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                y: titleY,
                opacity: titleOpacity,
              }}
              className="pointer-events-none relative z-20 mt-auto pt-44 will-change-transform select-none sm:pt-52 md:pt-0"
            >
              <h1
                style={{ color: activeTheme.heading }}
                className="w-full text-center font-sans text-[clamp(3.6rem,15.8vw,13.8rem)] leading-[0.84] font-bold tracking-[-0.055em]"
              >
                {displayName}
              </h1>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
