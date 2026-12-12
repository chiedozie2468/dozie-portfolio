"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Check, ChevronRight, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { LiquidSlideButton } from "@/components/motion/animated-icons";

import { useHeroTheme } from "@/components/providers/hero-theme-provider";
import {
  normalizePortfolioProject,
  type PortfolioProject,
} from "@/lib/portfolio-data";
import { smoothScrollToY } from "@/lib/smooth-scroll";
import { cn } from "@/lib/utils";

interface SelectedWorkSectionProps {
  projects: PortfolioProject[];
}

/**
 * 6 stepped warm butter-to-caramel book-page tones (~20% richer per card)
 * with 1px dark top border along the curved top-left & top-right corners.
 */
const WORK_ROW_TONES = [
  "#EFE6D2", // 1 — KollaTunez Tours
  "#E7D9BE", // 2 — Followpoint
  "#DECAA6", // 3 — TechFasta
  "#D4BA8E", // 4 — NogaData JSAP
  "#C9A776", // 5 — The Bridge
  "#BE9560", // 6 — Workason
  "#B2834B", // 7 — BloomieSleekStyle
] as const;

const PEEK_TAB_HEIGHT = 40;
const READ_FRACTION = 0.48; // First 48% of each project's beat scrolls & reveals ALL details cleanly
const LAST_CARD_WEIGHT = 0.56; // Final project gets its own reveal scroll before exiting Work

/**
 * Single full-height book page inside the pinned scroll-stacking deck.
 * - Starts peeking at the bottom edge of the viewport
 * - When active at y = 0, its inner content first scrolls smoothly upward so 100% of its details,
 *   "What I Built & Fixed", tech stack, and live preview are revealed ABOVE the peeking tabs
 * - Only AFTER all details are shown does the next project smoothly glide up to cover it
 * - Keeps its live /api/preview iframe mounted so scrolling or clicking never reloads
 */
function PinnedBookCard({
  project,
  index,
  total,
  openStartIndex,
  rowBg,
  accent,
  scrollYProgress,
  stageHeight,
  isTopmostVisible,
  onJumpToIndex,
  onClose,
}: {
  project: PortfolioProject;
  index: number;
  total: number;
  openStartIndex: number;
  rowBg: string;
  accent: string;
  scrollYProgress: MotionValue<number>;
  stageHeight: number;
  isTopmostVisible: boolean;
  onJumpToIndex: (targetIdx: number) => void;
  onClose: () => void;
}) {
  const innerMeasureRef = useRef<HTMLDivElement | null>(null);
  const [innerContentHeight, setInnerContentHeight] = useState(0);

  useEffect(() => {
    const el = innerMeasureRef.current;
    if (!el) return;
    const measure = () => setInnerContentHeight(el.scrollHeight || 0);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const hasUploadedImage =
    Boolean(project.imageUrl) &&
    !project.imageUrl?.startsWith("/images/work-") &&
    !project.imageUrl?.startsWith("/images/hero-");

  const previewProxySrc = project.liveUrl
    ? `/api/preview?url=${encodeURIComponent(project.liveUrl)}`
    : undefined;

  const visibleCount = Math.max(1, total - openStartIndex);
  const stepIndex = index - openStartIndex;
  const isLast = index === total - 1;
  const totalUnits = Math.max(
    LAST_CARD_WEIGHT,
    (visibleCount - 1) * 1 + LAST_CARD_WEIGHT
  );

  // Compact bottom peeking stack height so more of the active project is visible immediately
  const totalPeekingCards = Math.max(0, visibleCount - 1);
  const maxPeekTotal = Math.min(
    stageHeight * 0.27,
    totalPeekingCards * PEEK_TAB_HEIGHT
  );
  const effectivePeekStep =
    totalPeekingCards > 0 ? maxPeekTotal / totalPeekingCards : PEEK_TAB_HEIGHT;

  // Resting Y when waiting at the bottom as a peeking tab
  const cardsFromBottom = total - index;
  const restingBottomY = Math.max(
    110,
    stageHeight - cardsFromBottom * effectivePeekStep
  );

  // Height occupied by cards still peeking below THIS card while THIS card is active
  const remainingBelowThisCard = Math.max(0, total - 1 - index);
  const bottomCoveredByTabs = remainingBelowThisCard * effectivePeekStep;
  const unobstructedHeight = Math.max(
    260,
    stageHeight - bottomCoveredByTabs - 20
  );
  // How many px of THIS card's content must scroll up so the user sees every line & stack item cleanly
  const contentOverflowPx = Math.max(0, innerContentHeight - unobstructedHeight);

  // 1) Rise phase: this card glides from restingBottomY -> 0 AFTER previous card finished reading
  const riseStart =
    stepIndex <= 0 ? 0 : (stepIndex - 1 + READ_FRACTION) / totalUnits;
  const riseEnd = stepIndex <= 0 ? 0.001 : stepIndex / totalUnits;

  const y = useTransform(
    scrollYProgress,
    stepIndex <= 0 ? [0, 1] : [0, riseStart, riseEnd, 1],
    stepIndex <= 0 ? [0, 0] : [restingBottomY, restingBottomY, 0, 0]
  );

  // 2) Inner read-reveal scroll phase: scrolls THIS card's content smoothly from 0 -> -contentOverflowPx
  const readStart = stepIndex / totalUnits;
  const readEnd = Math.min(
    1,
    (stepIndex + (isLast ? LAST_CARD_WEIGHT * 0.92 : READ_FRACTION * 0.96)) /
      totalUnits
  );

  const contentScrollY = useTransform(
    scrollYProgress,
    contentOverflowPx > 0 ? [0, readStart, readEnd, 1] : [0, 1],
    contentOverflowPx > 0
      ? [0, 0, -contentOverflowPx, -contentOverflowPx]
      : [0, 0]
  );

  // 3) Gentle depth tuck once the NEXT card rises to cover this one
  const nextRiseStart = (stepIndex + READ_FRACTION) / totalUnits;
  const nextRiseEnd = Math.min(1, (stepIndex + 1) / totalUnits);
  const scale = useTransform(
    scrollYProgress,
    isLast ? [0, 1] : [0, nextRiseStart, nextRiseEnd, 1],
    isLast ? [1, 1] : [1, 1, 0.972, 0.972]
  );

  // Crossfade between compact peeking bar & full 2-column content smoothly as card rises
  const contentOpacity = useTransform(
    scrollYProgress,
    stepIndex <= 0
      ? [0, 1]
      : [riseStart, riseStart + (riseEnd - riseStart) * 0.45, riseEnd],
    stepIndex <= 0 ? [1, 1] : [0, 0.3, 1]
  );
  const tabOpacity = useTransform(
    scrollYProgress,
    stepIndex <= 0
      ? [0, 1]
      : [riseStart, riseStart + (riseEnd - riseStart) * 0.35],
    stepIndex <= 0 ? [0, 0] : [1, 0]
  );

  if (index < openStartIndex) {
    return null;
  }

  return (
    <motion.article
      style={{
        y,
        scale,
        zIndex: index + 10,
        backgroundColor: rowBg,
        borderTopColor: "#141210",
        transformOrigin: "50% 0%",
      }}
      className="absolute inset-0 flex w-full flex-col overflow-hidden rounded-t-[28px] border-t border-x-0 border-b-0 shadow-[0_-16px_42px_rgba(20,18,16,0.16)] will-change-transform sm:rounded-t-[38px]"
    >
      {/* Peeking Bottom Tab Strip (visible & clickable while waiting at the bottom) */}
      {stepIndex > 0 && (
        <motion.button
          type="button"
          onClick={() => onJumpToIndex(index)}
          style={{ opacity: tabOpacity, height: `${Math.max(34, effectivePeekStep)}px` }}
          className={cn(
            "absolute inset-x-0 top-0 z-30 flex w-full cursor-pointer items-center justify-between px-6 text-left focus:outline-none sm:px-10 lg:px-14",
            isTopmostVisible && "pointer-events-none"
          )}
        >
          <span className="truncate text-sm font-semibold tracking-[-0.025em] text-[#141210] sm:text-base">
            {project.title}
          </span>
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#141210] text-white sm:size-7">
            <ChevronRight
              style={{ animationDelay: `${index * 0.25}s` }}
              className="animate-icon-nudge size-3.5"
            />
          </span>
        </motion.button>
      )}

      {/* Full Opened 2-Column Project Showcase — scrolls smoothly upward during its Read Beat before next card rises! */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative flex-1 overflow-hidden"
      >
        <motion.div
          ref={innerMeasureRef}
          style={{ y: contentScrollY }}
          className="flex flex-col px-6 pt-5 pb-10 will-change-transform sm:px-10 sm:pt-7 sm:pb-12 lg:px-14 lg:pt-8"
        >
          {/* Top Controls: on small screen Visit Live Site sits cleanly on the RIGHT (X on left); on desktop Visit Live Site + X on right */}
          <div className="mb-4 flex shrink-0 items-center justify-between gap-3 sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${project.title}`}
              title="Close project"
              style={{ backgroundColor: accent }}
              className="order-first flex size-10 cursor-pointer items-center justify-center rounded-full text-white transition-transform duration-200 hover:scale-105 sm:order-last sm:size-11"
            >
              <X className="animate-icon-pop size-5" />
            </button>

            {project.liveUrl && (
              <LiquidSlideButton
                href={project.liveUrl}
                size="sm"
                iconVariant="arrow-up-right"
                label="Visit Live Site"
                accentColor="#141210"
                accentTextColor="#F7F3E8"
                className="ml-auto sm:ml-0"
              />
            )}
          </div>

          {/* Balanced 2-Column Content */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* LEFT HALF */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="inline-flex w-full max-w-full flex-col sm:w-fit sm:min-w-[min(100%,26rem)]">
                <h3 className="text-4xl leading-[0.98] font-bold tracking-[-0.045em] text-[#141210] sm:text-5xl lg:text-[4rem] xl:text-[4.5rem]">
                  {project.title}
                </h3>

                <div className="mt-4 flex w-full flex-col gap-3 sm:w-0 sm:min-w-full">
                  <p className="text-base leading-snug font-semibold text-[#181512] sm:text-lg lg:text-xl">
                    {project.subtitle}
                  </p>
                  <p className="text-sm leading-relaxed text-[#35302A] sm:text-[15px]">
                    {project.summary}
                  </p>

                  {/* Plain-English "What I Built & Fixed" */}
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="mt-2 flex flex-col gap-2">
                      <span
                        style={{ color: accent }}
                        className="font-mono text-xs font-bold tracking-wider uppercase"
                      >
                        What I Built &amp; Fixed
                      </span>
                      <ul className="flex flex-col gap-2">
                        {project.metrics.slice(0, 3).map((item, mIdx) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed font-medium text-[#1F1B17] sm:text-base lg:text-[1.03rem]"
                          >
                            <Check
                              className="animate-icon-pop mt-1 size-4.5 shrink-0"
                              style={{
                                color: accent,
                                animationDelay: `${mIdx * 0.35}s`,
                              }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Clean Stack Items (NO dots, NO background, 3–4 columns) */}
              <div className="grid w-full grid-cols-3 gap-x-5 gap-y-2.5 border-t border-[#141210]/18 pt-4 sm:grid-cols-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="truncate text-sm font-semibold tracking-[-0.015em] text-[#141210] sm:text-base lg:text-[1.05rem]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* RIGHT HALF: Persistent Preloaded Live Preview */}
            <div className="flex flex-col lg:col-span-6">
              <div className="relative aspect-[16/10] max-h-[410px] w-full overflow-hidden rounded-2xl border border-[#141210]/20 bg-[#141210] shadow-xl">
                {hasUploadedImage ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="size-full object-cover object-top"
                  />
                ) : previewProxySrc ? (
                  <iframe
                    src={previewProxySrc}
                    title={`${project.title} live preview`}
                    className="pointer-events-none size-full border-0 bg-white md:pointer-events-auto"
                    loading="eager"
                  />
                ) : null}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.article>
  );
}

/**
 * Scroll-driven pinned showcase stage when a project is opened.
 * Each project first scrolls its own full details cleanly into view BEFORE the next project glides
 * up from the bottom to cover it:
 * KollaTunez -> Followpoint -> TechFasta -> NogaData JSAP -> The Bridge -> Workason.
 */
function OpenScrollBookDeck({
  projects,
  openStartIndex,
  accent,
  onClose,
}: {
  projects: PortfolioProject[];
  openStartIndex: number;
  accent: string;
  onClose: () => void;
}) {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageHeight, setStageHeight] = useState(720);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [activeBeatIdx, setActiveBeatIdx] = useState(openStartIndex);

  useEffect(() => {
    const check = () => setIsSmallScreen(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const visibleCount = Math.max(1, projects.length - openStartIndex);
  const totalUnits = Math.max(
    LAST_CARD_WEIGHT,
    (visibleCount - 1) * 1 + LAST_CARD_WEIGHT
  );
  // Snappier runway on phones (~78svh/project) vs generous cinematic runway on desktop (~135svh/project)
  const perProjectVh = isSmallScreen ? 78 : 135;
  const runwayHeightVh = Math.round(100 + totalUnits * perProjectVh);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: isSmallScreen ? 170 : 82,
    damping: 26,
    mass: isSmallScreen ? 0.28 : 0.55,
  });

  useMotionValueEvent(smoothProgress, "change", (val) => {
    const unitPos = val * totalUnits;
    const step = Math.floor(unitPos + 0.12);
    setActiveBeatIdx(Math.min(projects.length - 1, openStartIndex + step));
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setStageHeight(el.clientHeight || 720);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Scroll cleanly to the top of the runway when first opened
  useEffect(() => {
    const el = runwayRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 68;
    smoothScrollToY(Math.max(0, top), 750);
  }, [openStartIndex]);

  const handleJumpToIndex = (targetIdx: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const step = Math.max(0, targetIdx - openStartIndex);
    const ratio = Math.min(1, step / totalUnits);
    const startY = el.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = Math.max(
      0,
      el.offsetHeight - window.innerHeight
    );
    smoothScrollToY(startY + ratio * scrollableDistance, 950);
  };

  return (
    <div
      ref={runwayRef}
      style={{ height: `${runwayHeightVh}svh` }}
      className="relative w-full"
    >
      <div
        ref={stageRef}
        className="sticky top-[68px] h-[calc(100svh-68px)] w-full overflow-hidden"
      >
        {projects.map((project, index) => {
          const rowId = project._id || project.slug;
          const rowBg = WORK_ROW_TONES[index % WORK_ROW_TONES.length];

          return (
            <PinnedBookCard
              key={rowId}
              project={project}
              index={index}
              total={projects.length}
              openStartIndex={openStartIndex}
              rowBg={rowBg}
              accent={accent}
              scrollYProgress={smoothProgress}
              stageHeight={stageHeight}
              isTopmostVisible={activeBeatIdx >= index}
              onJumpToIndex={handleJumpToIndex}
              onClose={onClose}
            />
          );
        })}
      </div>
    </div>
  );
}

export function SelectedWorkSection({ projects }: SelectedWorkSectionProps) {
  const { activeTheme } = useHeroTheme();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openStartIndex, setOpenStartIndex] = useState<number | null>(null);

  const hasOpenCard = openStartIndex !== null;

  const normalizedProjects = useMemo(
    () => projects.map(normalizePortfolioProject),
    [projects]
  );

  return (
    <section
      id="work"
      data-section-id="work"
      className="relative w-full overflow-x-clip bg-[#F7F3E8] pb-0 text-[#141210]"
    >
      {/* Full-Width Butter-Cream Editorial Header (Download CV & GitHub live solely in Navbar) */}
      <div
        className={cn(
          "flex w-full flex-col justify-between gap-4 px-6 transition-all duration-300 sm:px-10 lg:px-14",
          hasOpenCard
            ? "pt-10 pb-6 sm:pt-12 sm:pb-7"
            : "pt-16 pb-12 sm:pt-22 sm:pb-16"
        )}
      >
        <div className="flex max-w-4xl flex-col gap-3">
          <h2
            className={cn(
              "leading-[1.06] font-medium tracking-[-0.035em] text-[#141210] transition-all duration-300",
              hasOpenCard
                ? "text-xl sm:text-2xl lg:text-3xl"
                : "text-3xl sm:text-5xl lg:text-[3.5rem]"
            )}
          >
            Real platforms engineered from schema to{" "}
            <span style={{ color: activeTheme.accent }}>live production.</span>
          </h2>
          {!hasOpenCard && (
            <p className="max-w-xl text-sm leading-relaxed text-[#57524A] sm:text-base">
              Selected work and production engineering shipped end-to-end across
              booking systems, CRM workflows, enterprise portals, and high-speed
              web apps.
            </p>
          )}
        </div>
      </div>

      {/* CLOSED 6-CARD BOOK STACK vs OPEN PINNED SCROLL-STACKING DECK */}
      {hasOpenCard ? (
        <OpenScrollBookDeck
          projects={normalizedProjects}
          openStartIndex={openStartIndex}
          accent={activeTheme.accent}
          onClose={() => setOpenStartIndex(null)}
        />
      ) : (
        <div className="flex w-full flex-col">
          {normalizedProjects.map((project, index) => {
            const rowId = project._id || project.slug;
            const isHovered = hoveredId === rowId;
            const isLastRow = index === normalizedProjects.length - 1;
            const rowBg = WORK_ROW_TONES[index % WORK_ROW_TONES.length];

            return (
              <motion.article
                key={rowId}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{
                  y: -7,
                  transition: { type: "spring", stiffness: 300, damping: 25 },
                }}
                transition={{
                  opacity: { duration: 0.45, delay: index * 0.05 },
                  y: {
                    duration: 0.52,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                onMouseEnter={() => setHoveredId(rowId)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  backgroundColor: rowBg,
                  zIndex: index + 1,
                  borderTopColor: "#141210",
                }}
                className={cn(
                  "group relative w-full overflow-hidden rounded-t-[28px] border-t border-x-0 border-b-0 shadow-[0_-10px_28px_rgba(20,18,16,0.08)] sm:rounded-t-[38px]",
                  index > 0 && "-mt-7 sm:-mt-9"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenStartIndex(index)}
                  aria-expanded={false}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between gap-6 px-6 text-left transition-all duration-300 focus:outline-none sm:px-10 lg:px-14",
                    isLastRow
                      ? "pt-9 pb-20 sm:pt-11 sm:pb-24"
                      : "pt-9 pb-16 sm:pt-11 sm:pb-20"
                  )}
                >
                  <motion.h3
                    animate={{ x: isHovered ? 8 : 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 26,
                    }}
                    className="text-3xl leading-none font-semibold tracking-[-0.035em] text-[#141210] sm:text-5xl lg:text-[3.5rem]"
                  >
                    {project.title}
                  </motion.h3>

                  <motion.span
                    animate={{
                      x: isHovered ? 4 : 0,
                      backgroundColor: isHovered
                        ? activeTheme.accent
                        : "#141210",
                    }}
                    transition={{ duration: 0.25 }}
                    className="flex size-11 shrink-0 items-center justify-center rounded-full text-white transition-all duration-300 sm:size-13"
                  >
                    <ChevronRight
                      style={{ animationDelay: `${index * 0.28}s` }}
                      className="animate-icon-nudge size-5 sm:size-6"
                    />
                  </motion.span>
                </button>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
