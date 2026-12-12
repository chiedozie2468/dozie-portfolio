"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Cpu,
  Mail,
  Menu,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";

import { Logo } from "@/components/layout/logo";
import { navLinks } from "@/components/layout/nav-links";
import { AnimatedDownloadIcon } from "@/components/motion/animated-icons";
import { useHeroTheme } from "@/components/providers/hero-theme-provider";
import { useSectionFocus } from "@/components/providers/section-focus-provider";
import { downloadPortfolioCv } from "@/lib/download-portfolio-cv";
import { usePortfolioData } from "@/lib/hooks/use-portfolio-data";
import { DEVELOPER_PROFILE } from "@/lib/portfolio-data";
import type { SectionId } from "@/lib/section-accents";
import { smoothScrollToSection } from "@/lib/smooth-scroll";
import { cn } from "@/lib/utils";

function GitHubMark({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      aria-hidden="true"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const SECTION_ICONS: Partial<Record<SectionId, LucideIcon>> = {
  work: Briefcase,
  about: User,
  capabilities: Cpu,
  contact: Mail,
};

interface FlyingNavReveal {
  id: number;
  sectionId: SectionId;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
}

export function Navbar() {
  const pathname = usePathname();
  const { activeSection, setActiveSection } = useSectionFocus();
  const { activeTheme } = useHeroTheme();
  const { projects, siteSettings } = usePortfolioData();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNavId, setHoveredNavId] = useState<SectionId | null>(null);
  const [flyingReveal, setFlyingReveal] = useState<FlyingNavReveal | null>(
    null
  );

  const isHome = pathname === "/";
  const isEditStudio = pathname?.startsWith("/edit");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!flyingReveal) return;
    const timer = window.setTimeout(() => {
      setFlyingReveal((curr) => (curr?.id === flyingReveal.id ? null : curr));
    }, 1280);
    return () => window.clearTimeout(timer);
  }, [flyingReveal]);

  const handleDownloadCv = () => {
    void downloadPortfolioCv({
      activeTheme,
      projects,
      siteSettings,
    });
  };

  const triggerSectionRevealScroll = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    setActiveSection(sectionId);
    if (!isHome) return;

    e.preventDefault();

    const rect = e.currentTarget.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;
    const targetX = window.innerWidth * 0.5;
    const targetY = window.innerHeight * 0.44;

    setFlyingReveal({
      id: Date.now(),
      sectionId,
      startX,
      startY,
      targetX,
      targetY,
    });

    // Smoothly scroll the page down/up (never instant jump!) while the icon arcs & unveils the section
    smoothScrollToSection(sectionId, 68, 1150);
    window.history.replaceState(null, "", "/");
  };

  if (isEditStudio) {
    return null;
  }

  const FlyingIcon = flyingReveal
    ? SECTION_ICONS[flyingReveal.sectionId] || Briefcase
    : Briefcase;

  return (
    <>
      {/* Bubble-free Pure Icon Leap -> Glide -> Section Veil Reveal */}
      <AnimatePresence>
        {flyingReveal && (
          <div
            key={flyingReveal.id}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
          >
            {/* Soft warm light veil that blooms outward right as the icon reveals the arriving section */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.25,
                x: flyingReveal.targetX - 180,
                y: flyingReveal.targetY - 180,
              }}
              animate={{
                opacity: [0, 0.32, 0.16, 0],
                scale: [0.25, 1.35, 2.4, 3.2],
              }}
              transition={{
                delay: 0.52,
                duration: 0.68,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                background:
                  "radial-gradient(circle, rgba(232,107,44,0.34) 0%, rgba(232,107,44,0.12) 45%, transparent 72%)",
              }}
              className="absolute top-0 left-0 size-[360px] rounded-full will-change-transform"
            />

            {/* Pure sculptural icon (NO round bubble!): jumps smoothly UP first, arcs into the page, then blooms open to reveal the section */}
            <motion.div
              initial={{
                x: flyingReveal.startX - 24,
                y: flyingReveal.startY - 24,
                scale: 0.45,
                rotate: -12,
                opacity: 0,
                filter: "blur(0px)",
              }}
              animate={{
                x: [
                  flyingReveal.startX - 24,
                  flyingReveal.startX +
                    (flyingReveal.targetX - flyingReveal.startX) * 0.32 -
                    24,
                  flyingReveal.targetX - 24,
                  flyingReveal.targetX - 24,
                ],
                y: [
                  flyingReveal.startY - 24,
                  Math.max(12, flyingReveal.startY - 48),
                  flyingReveal.targetY - 24,
                  flyingReveal.targetY - 24,
                ],
                scale: [0.45, 1.45, 2.9, 7.2],
                rotate: [-12, 8, -3, 0],
                opacity: [0, 1, 0.96, 0],
                filter: ["blur(0px)", "blur(0px)", "blur(0px)", "blur(12px)"],
              }}
              transition={{
                duration: 1.18,
                times: [0, 0.26, 0.66, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                color: activeTheme.accent,
                filter: "drop-shadow(0 12px 28px rgba(232, 107, 44, 0.48))",
              }}
              className="absolute top-0 left-0 flex size-12 items-center justify-center will-change-[transform,opacity,filter]"
            >
              <FlyingIcon className="size-11" strokeWidth={1.65} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.11] bg-[#0D0B0A]/90 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
            : "bg-transparent py-4 sm:py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
          {/* Left: Circular Home Portrait Icon (mobile: avatar only; desktop: avatar + Chiedozie) */}
          <div
            className={cn(
              "flex items-center rounded-full transition-all duration-300",
              scrolled
                ? "p-0.5 md:px-1 md:py-0.5"
                : "border border-white/[0.12] bg-[#181513]/80 p-1 shadow-lg shadow-black/25 backdrop-blur-xl md:px-3.5 md:py-2"
            )}
          >
            <Logo />
          </div>

          {/* Center: Clean Text-Only Desktop Navigation with Sweet Spring Sliding Switch Pill */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredNavId(null)}
            className={cn(
              "hidden items-center gap-1 rounded-full transition-all duration-300 md:flex",
              scrolled
                ? "border border-white/[0.08] bg-white/[0.04] p-1"
                : "border border-white/[0.12] bg-[#181513]/80 p-1.5 shadow-lg shadow-black/25 backdrop-blur-xl"
            )}
          >
            {navLinks.map((link) => {
              const isActive = isHome
                ? activeSection === link.sectionId
                : link.routeHref === pathname;
              const isHovered = hoveredNavId === link.sectionId;

              return (
                <Link
                  key={link.sectionId}
                  href={link.href}
                  onMouseEnter={() => setHoveredNavId(link.sectionId)}
                  onClick={(e) =>
                    triggerSectionRevealScroll(e, link.sectionId)
                  }
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200",
                    isActive
                      ? "text-white"
                      : "text-[#E5E0D8] hover:text-white"
                  )}
                >
                  {/* Soft gliding hover pill */}
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="navbar-hover-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="pointer-events-none absolute inset-0 rounded-full bg-white/[0.09]"
                    />
                  )}

                  {/* Sweet spring sliding active switch pill */}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 26,
                        mass: 0.8,
                      }}
                      style={{
                        backgroundColor: activeTheme.accent,
                        boxShadow: `0 6px 20px -4px ${activeTheme.accentGlow}`,
                      }}
                      className="pointer-events-none absolute inset-0 rounded-full"
                    />
                  )}

                  <motion.span
                    animate={
                      isActive
                        ? { scale: [1, 1.08, 1] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    style={
                      isActive
                        ? { color: activeTheme.accentBtnText }
                        : undefined
                    }
                    className="relative z-10 inline-block"
                  >
                    {link.label}
                  </motion.span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Desktop shows GitHub + Download CV; Mobile shows ONLY Download CV + Menu icon */}
          <div className="flex items-center gap-2">
            <a
              href={DEVELOPER_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              style={{
                borderColor: "rgba(255, 255, 255, 0.14)",
              }}
              className={cn(
                "group hidden items-center gap-2 rounded-full border px-3.5 py-2 text-[15px] font-medium text-[#E5E0D8] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white md:inline-flex sm:px-4",
                scrolled
                  ? "bg-white/[0.05]"
                  : "bg-[#181513]/85 shadow-lg shadow-black/25 backdrop-blur-xl"
              )}
            >
              <motion.span
                animate={{
                  y: [0, -2.8, 1.8, 0],
                  scale: [0.9, 1.26, 0.96, 0.9],
                  rotate: [0, -10, 8, 0],
                }}
                transition={{
                  duration: 2.7,
                  repeat: Infinity,
                  ease: [0.45, 0.05, 0.55, 0.95],
                }}
                className="inline-flex items-center justify-center will-change-transform"
              >
                <GitHubMark
                  className="size-[18px]"
                  style={{ color: activeTheme.accent }}
                />
              </motion.span>
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={handleDownloadCv}
              style={{
                borderColor: scrolled
                  ? "rgba(232, 107, 44, 0.5)"
                  : "rgba(255, 255, 255, 0.14)",
              }}
              className={cn(
                "relative inline-flex cursor-pointer items-center gap-2 overflow-visible rounded-full border px-3 py-1.5 text-[13px] font-semibold text-[#F7F5F2] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 sm:px-4.5 sm:py-2 sm:text-[15px]",
                scrolled
                  ? "bg-[#E86B2C]/15"
                  : "bg-[#181513]/85 shadow-lg shadow-black/25 backdrop-blur-xl"
              )}
            >
              <AnimatedDownloadIcon
                className="size-4.5 sm:size-5"
                style={{ color: activeTheme.accent }}
              />
              <span>Download CV</span>
            </button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={
                drawerOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={drawerOpen}
              style={{ color: activeTheme.heading }}
              className={cn(
                "flex size-9.5 cursor-pointer items-center justify-center rounded-full border border-white/[0.14] transition-colors hover:border-[#E86B2C]/60 sm:size-10 md:hidden",
                scrolled
                  ? "bg-white/[0.06]"
                  : "bg-[#181513]/85 shadow-lg shadow-black/25 backdrop-blur-xl"
              )}
            >
              <Menu className="size-5" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Top-Right -> Down-Left Radial Wave Reveal Menu (symmetric open & close!) */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-[80] md:hidden">
            {/* Soft dimmed backdrop */}
            <motion.div
              key="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* Full-viewport diagonal radial reveal panel expanding from top-right menu button -> down-left and folding back cleanly */}
            <motion.aside
              key="mobile-menu-panel"
              initial={{
                clipPath: "circle(0% at calc(100% - 34px) 34px)",
                opacity: 0.9,
              }}
              animate={{
                clipPath: "circle(155% at calc(100% - 34px) 34px)",
                opacity: 1,
              }}
              exit={{
                clipPath: "circle(0% at calc(100% - 34px) 34px)",
                opacity: 0.85,
              }}
              transition={{
                duration: 0.62,
                ease: [0.76, 0, 0.24, 1],
              }}
              style={{
                backgroundColor: "#12100F",
              }}
              className="relative flex h-[100dvh] w-full flex-col justify-between overflow-hidden px-6 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.75rem,env(safe-area-inset-bottom))] shadow-2xl will-change-[clip-path]"
            >
              {/* Warm ember diagonal sweep glow from top-right to down-left */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, x: 90, y: -90, scale: 0.7 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 90, y: -90, scale: 0.7 }}
                transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background:
                    "radial-gradient(circle at 88% 10%, rgba(232,107,44,0.32) 0%, rgba(232,107,44,0.08) 42%, transparent 70%), radial-gradient(circle at 12% 88%, rgba(232,107,44,0.18) 0%, transparent 58%)",
                }}
                className="pointer-events-none absolute inset-0"
              />

              {/* Top bar inside revealed menu */}
              <div className="relative z-10 flex items-center justify-between">
                <motion.div
                  initial={{ opacity: 0, x: -24, y: -12 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  exit={{ opacity: 0, x: -20, y: -12 }}
                  transition={{ duration: 0.4, delay: 0.12 }}
                >
                  <Logo />
                </motion.div>

                <motion.button
                  type="button"
                  initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  whileTap={{ scale: 0.88 }}
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  style={{
                    backgroundColor: activeTheme.accent,
                    color: activeTheme.accentBtnText,
                  }}
                  className="flex size-10 cursor-pointer items-center justify-center rounded-full shadow-lg"
                >
                  <X className="size-5" />
                </motion.button>
              </div>

              {/* Center Links: Kinetic top-right -> down-left wave + sweet up & down bounce */}
              <nav className="relative z-10 flex flex-col gap-3 py-6">
                {navLinks.map((link, idx) => {
                  const isActive = isHome
                    ? activeSection === link.sectionId
                    : link.routeHref === pathname;
                  return (
                    <motion.div
                      key={link.sectionId}
                      initial={{ opacity: 0, x: 54, y: -32 }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        y: [12, -5, 0],
                      }}
                      exit={{
                        opacity: 0,
                        x: 42,
                        y: -26,
                        transition: {
                          duration: 0.28,
                          delay: (navLinks.length - 1 - idx) * 0.04,
                          ease: [0.76, 0, 0.24, 1],
                        },
                      }}
                      transition={{
                        duration: 0.52,
                        delay: 0.14 + idx * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={(e) => {
                          setDrawerOpen(false);
                          triggerSectionRevealScroll(e, link.sectionId);
                        }}
                        style={
                          isActive
                            ? {
                                backgroundColor: activeTheme.accent,
                                color: activeTheme.accentBtnText,
                              }
                            : { color: activeTheme.heading }
                        }
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-5 py-4 text-3xl font-semibold tracking-[-0.03em] transition-colors",
                          !isActive && "hover:bg-white/[0.06]"
                        )}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="size-2.5 rounded-full bg-white" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Bottom Actions: Rise smoothly up & fold back down cleanly on close */}
              <motion.div
                initial={{ opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24, transition: { duration: 0.24 } }}
                transition={{
                  duration: 0.45,
                  delay: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10 flex flex-col gap-3"
              >
                <a
                  href={DEVELOPER_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDrawerOpen(false)}
                  style={{
                    borderColor: activeTheme.border,
                    color: activeTheme.heading,
                  }}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full border bg-white/[0.04] py-3.5 text-base font-medium"
                >
                  <motion.span
                    animate={{
                      y: [0, -2.5, 1.5, 0],
                      scale: [0.9, 1.22, 0.94, 0.9],
                      rotate: [0, -9, 7, 0],
                    }}
                    transition={{
                      duration: 2.7,
                      repeat: Infinity,
                      ease: [0.45, 0.05, 0.55, 0.95],
                    }}
                    className="inline-flex items-center justify-center"
                  >
                    <GitHubMark
                      className="size-4.5"
                      style={{ color: activeTheme.accent }}
                    />
                  </motion.span>
                  <span>GitHub</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    handleDownloadCv();
                  }}
                  style={{
                    backgroundColor: activeTheme.accent,
                    color: activeTheme.accentBtnText,
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-visible rounded-full py-3.5 text-base font-semibold"
                >
                  <AnimatedDownloadIcon className="size-5" />
                  <span>Download CV</span>
                </button>
              </motion.div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
