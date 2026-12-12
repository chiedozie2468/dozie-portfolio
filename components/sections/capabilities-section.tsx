"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Box,
  Cloud,
  Code2,
  Cpu,
  CreditCard,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Radio,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  TestTube2,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { useHeroTheme } from "@/components/providers/hero-theme-provider";
import { type CapabilityGroup } from "@/lib/portfolio-data";

interface CapabilitiesSectionProps {
  capabilities?: CapabilityGroup[];
}

interface StackItem {
  name: string;
  icon: LucideIcon;
}

interface StackBand {
  id: string;
  label: string;
  bandIcon: LucideIcon;
  trackClass: string;
  items: StackItem[];
}

const STACK_BANDS: StackBand[] = [
  {
    id: "frontend",
    label: "Frontend Engineering",
    bandIcon: Code2,
    trackClass: "animate-stack-left",
    items: [
      { name: "JavaScript (ES6+)", icon: FileCode2 },
      { name: "TypeScript", icon: Code2 },
      { name: "React.js", icon: Cpu },
      { name: "Next.js", icon: Globe },
      { name: "React Native", icon: Smartphone },
      { name: "Redux Toolkit", icon: Layers },
      { name: "React Query", icon: Radio },
      { name: "Tailwind CSS", icon: Sparkles },
      { name: "HTML5/CSS3", icon: FileCode2 },
      { name: "Web Vitals Optimization", icon: Activity },
      { name: "Accessibility (a11y)", icon: ShieldCheck },
    ],
  },
  {
    id: "backend",
    label: "Backend & Cloud Infrastructure",
    bandIcon: Server,
    trackClass: "animate-stack-right",
    items: [
      { name: "Node.js", icon: Server },
      { name: "Express", icon: Zap },
      { name: "RESTful APIs", icon: Globe },
      { name: "GraphQL", icon: Workflow },
      { name: "PostgreSQL", icon: Database },
      { name: "MongoDB", icon: Database },
      { name: "Firebase", icon: Flame },
      { name: "Convex", icon: Radio },
      { name: "Docker", icon: Box },
      { name: "AWS (S3, EC2, CloudFront)", icon: Cloud },
      { name: "Redis", icon: Zap },
      { name: "Authentication (OAuth, JWT)", icon: Lock },
      { name: "Payment Gateways (Paystack, Stripe)", icon: CreditCard },
    ],
  },
  {
    id: "devops",
    label: "DevOps, Testing & Tooling",
    bandIcon: Wrench,
    trackClass: "animate-stack-left-slow",
    items: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub Actions", icon: Workflow },
      { name: "CI/CD Pipelines", icon: Activity },
      { name: "Jest", icon: TestTube2 },
      { name: "React Testing Library", icon: ShieldCheck },
      { name: "Cypress", icon: TestTube2 },
      { name: "Vite", icon: Zap },
      { name: "Webpack", icon: Box },
      { name: "Vercel", icon: Globe },
      { name: "Cloudflare", icon: Cloud },
      { name: "Postman", icon: Terminal },
    ],
  },
];

export function CapabilitiesSection({}: CapabilitiesSectionProps) {
  const { activeTheme } = useHeroTheme();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <section
      id="capabilities"
      data-section-id="capabilities"
      style={{ color: activeTheme.heading }}
      className="relative w-full overflow-hidden py-18 sm:py-24"
    >
      {/* BIG bold title — only the title is large! */}
      <div className="flex w-full flex-col justify-between gap-4 px-6 pb-10 sm:flex-row sm:items-end sm:px-10 sm:pb-12 lg:px-14">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          style={{ color: activeTheme.heading }}
          className="text-5xl leading-[0.95] font-bold tracking-[-0.045em] sm:text-7xl lg:text-8xl"
        >
          Technical Stack
        </motion.h2>

        <div className="inline-flex items-center gap-2.5">
          <span className="relative flex size-2">
            <span
              style={{ backgroundColor: activeTheme.accent }}
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
            />
            <span
              style={{ backgroundColor: activeTheme.accent }}
              className="relative inline-flex size-2 rounded-full"
            />
          </span>
          <span
            style={{ color: activeTheme.body }}
            className="text-xs font-medium sm:text-sm"
          >
            {hoveredItem
              ? hoveredItem
              : "Hover any row to pause & inspect"}
          </span>
        </div>
      </div>

      {/* FULL-WIDTH LIVE MARQUEE TRACKS — refined, compact tool pills so all 3 rows read effortlessly at once */}
      <div
        style={{ borderColor: activeTheme.border }}
        className="flex w-full flex-col divide-y border-y"
      >
        {STACK_BANDS.map((band, bandIdx) => {
          const BandIcon = band.bandIcon;
          const loopItems = [...band.items, ...band.items];

          return (
            <div
              key={band.id}
              style={{ borderColor: activeTheme.border }}
              className="stack-track relative flex w-full flex-col gap-3.5 py-6 sm:py-7"
            >
              {/* Category label bar */}
              <div className="flex items-center justify-between px-6 sm:px-10 lg:px-14">
                <div className="inline-flex items-center gap-2">
                  <motion.span
                    animate={{
                      rotate: [0, 8, -6, 0],
                      scale: [1, 1.08, 1],
                    }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      delay: bandIdx * 0.6,
                      ease: "easeInOut",
                    }}
                    style={{
                      backgroundColor: activeTheme.subtleBadgeBg,
                      color: activeTheme.accent,
                    }}
                    className="flex size-6 items-center justify-center rounded-full"
                  >
                    <BandIcon className="size-3.5" />
                  </motion.span>
                  <h3
                    style={{ color: activeTheme.body }}
                    className="text-xs font-semibold tracking-wider uppercase"
                  >
                    {band.label}
                  </h3>
                </div>

                <span
                  style={{ color: activeTheme.muted }}
                  className="font-mono text-[11px] uppercase"
                >
                  {band.items.length} tools
                </span>
              </div>

              {/* Edge-to-edge scrolling marquee with compact, crisp items */}
              <div className="relative w-full overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#12100E] to-transparent sm:w-20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#12100E] to-transparent sm:w-20"
                />

                <div className={`flex w-max items-center ${band.trackClass}`}>
                  {loopItems.map((item, idx) => {
                    const ItemIcon = item.icon;
                    const isHovered = hoveredItem === item.name;
                    return (
                      <div
                        key={`${band.id}-${item.name}-${idx}`}
                        onMouseEnter={() => setHoveredItem(item.name)}
                        onMouseLeave={() => setHoveredItem(null)}
                        className="flex shrink-0 items-center"
                      >
                        <div
                          style={{
                            borderColor: isHovered
                              ? activeTheme.accent
                              : activeTheme.border,
                            backgroundColor: isHovered
                              ? activeTheme.subtleBadgeBg
                              : "rgba(255, 255, 255, 0.03)",
                            color: isHovered
                              ? activeTheme.accent
                              : activeTheme.heading,
                          }}
                          className="group mx-2 inline-flex cursor-default items-center gap-2.5 rounded-full border px-3.5 py-2 transition-colors duration-200 sm:mx-2.5 sm:px-4 sm:py-2"
                        >
                          <span
                            style={{
                              color: activeTheme.accent,
                              animationDelay: `${(idx % 6) * 0.35}s`,
                            }}
                            className="animate-icon-live flex shrink-0 items-center justify-center"
                          >
                            <ItemIcon className="size-3.5 sm:size-4" />
                          </span>

                          <span className="font-sans text-sm font-medium tracking-[-0.01em] whitespace-nowrap sm:text-base">
                            {item.name}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
