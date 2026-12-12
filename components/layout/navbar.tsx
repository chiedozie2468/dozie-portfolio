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
          {/* Left: Brand emblem + mobile menu trigger */}
          <div
            className={cn(
              "flex items-center gap-3.5 rounded-full transition-all duration-300",
              scrolled
                ? "px-1 py-0.5"
                : "border border-white/[0.12] bg-[#181513]/80 px-3.5 py-2 shadow-lg shadow-black/25 backdrop-blur-xl"
            )}
          >
            <Logo />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              style={{ color: activeTheme.heading }}
              className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.06] transition-opacity hover:opacity-80 md:hidden"
            >
              <Menu className="size-4" />
            </button>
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

          {/* Right: ONLY GitHub & Download CV have visible sweet animated icons on the Navbar */}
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
                "group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[15px] font-medium text-[#E5E0D8] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white sm:px-4",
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
              <span className="hidden sm:inline">GitHub</span>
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
                "relative inline-flex cursor-pointer items-center gap-2.5 overflow-visible rounded-full border px-4 py-2 text-[15px] font-semibold text-[#F7F5F2] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 sm:px-4.5",
                scrolled
                  ? "bg-[#E86B2C]/15"
                  : "bg-[#181513]/85 shadow-lg shadow-black/25 backdrop-blur-xl"
              )}
            >
              <AnimatedDownloadIcon
                className="size-5"
                style={{ color: activeTheme.accent }}
              />
              <span>Download CV</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        aria-hidden={!drawerOpen}
        className={cn(
          "fixed inset-0 z-50 md:hidden",
          drawerOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className={cn(
            "absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300",
            drawerOpen ? "opacity-100" : "opacity-0"
          )}
        />
        <aside
          style={{
            backgroundColor: activeTheme.surface,
            borderColor: activeTheme.border,
          }}
          className={cn(
            "absolute top-0 right-0 flex h-full w-[82vw] max-w-xs flex-col justify-between border-l p-6 shadow-2xl transition-transform duration-300 ease-out",
            drawerOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                style={{
                  color: activeTheme.heading,
                  borderColor: activeTheme.border,
                }}
                className="flex size-9 cursor-pointer items-center justify-center rounded-full border"
              >
                <X className="size-4" />
              </button>
            </div>

            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = isHome
                  ? activeSection === link.sectionId
                  : link.routeHref === pathname;
                return (
                  <Link
                    key={link.sectionId}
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
                    className="rounded-xl px-4 py-3 text-base font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={DEVELOPER_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setDrawerOpen(false)}
              style={{
                borderColor: activeTheme.border,
                color: activeTheme.heading,
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full border py-3 text-sm font-medium"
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
                  className="size-4"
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
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold"
            >
              <AnimatedDownloadIcon className="size-4" />
              <span>Download CV</span>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
