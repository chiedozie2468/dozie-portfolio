"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { AnimatedDownloadIcon } from "@/components/motion/animated-icons";
import { useHeroTheme } from "@/components/providers/hero-theme-provider";
import { downloadPortfolioCv } from "@/lib/download-portfolio-cv";
import { usePortfolioData } from "@/lib/hooks/use-portfolio-data";
import { DEVELOPER_PROFILE } from "@/lib/portfolio-data";
import { smoothScrollToSection } from "@/lib/smooth-scroll";
import { cn } from "@/lib/utils";

interface AboutAccordionItem {
  id: string;
  title: string;
  lead: string;
  details: string[];
}

export function AboutSection() {
  const { activeTheme } = useHeroTheme();
  const { projects, siteSettings } = usePortfolioData();

  // Strictly ONE item open at a time — starts closed so all 4 big animated titles align
  // seamlessly from top to bottom with the portrait column; clicking opens one & shrinks others
  const [openId, setOpenId] = useState<string | null>(null);
  const allClosed = openId === null;

  const items: AboutAccordionItem[] = [
    {
      id: "about-me",
      title: "About Me",
      lead:
        siteSettings.aboutProfileLead ||
        "Full-Stack & Frontend Engineer building, scaling, and deploying user-centric web and mobile apps with React, Next.js, TypeScript, Node.js, GraphQL, Docker & AWS.",
      details: [
        siteSettings.aboutProfileSub ||
          "Adept at microservices, REST/GraphQL APIs, automated testing (Jest, Cypress), CI/CD pipelines, and delivering reliable end-to-end digital products.",
        `Based in ${DEVELOPER_PROFILE.location} · English (Fluent).`,
      ],
    },
    {
      id: "education",
      title: "Education",
      lead:
        "B.Sc. in Computer Science — Miva Open University, Nigeria (May 2025 – December 2028).",
      details: [
        siteSettings.aboutEducationSecondary ||
          "Secondary School: Community High School, Enugu State.",
        siteSettings.aboutEducationPrimary ||
          "Primary School: Community Primary School, Enugu State.",
      ],
    },
    {
      id: "experience",
      title: "Experience",
      lead:
        "Full-stack web development, JSAP portal engineering (10,000+ candidates), cloud CI/CD deployments, and client-facing delivery.",
      details: DEVELOPER_PROFILE.experience.map(
        (exp) =>
          `${exp.period} — ${exp.role} (${exp.organization}): ${exp.description}`
      ),
    },
    {
      id: "highlights",
      title: "Highlights",
      lead:
        "Cut client load times by up to 35%, maintained 99.9% production uptime on Docker & AWS, and served 10,000+ candidates on NogaData JSAP.",
      details: [
        "Boosted Followpoint client engagement by 45%+, improved KollaTunez checkout completion by 30%, and saved admin staff ~15 hours weekly.",
        "Elevated automated test coverage to 85%+ with Jest & Cypress and delivered 100% of milestones on or ahead of deadline.",
      ],
    },
  ];

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const scrollToContact = () => {
    smoothScrollToSection("contact", 68, 1100);
  };

  const handleDownloadCv = () => {
    void downloadPortfolioCv({
      activeTheme,
      projects,
      siteSettings,
    });
  };

  return (
    <section
      id="about"
      data-section-id="about"
      style={{ color: activeTheme.heading }}
      className="relative w-full overflow-hidden px-6 pt-10 pb-20 sm:px-10 sm:pt-14 sm:pb-24 lg:px-14 lg:pt-12 lg:pb-24"
    >
      <div
        className={cn(
          "mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14",
          allClosed ? "lg:items-stretch" : "lg:items-start"
        )}
      >
        {/* LEFT COLUMN: Mobile big portrait with 30% frosted blur-glass overlay & centered buttons; desktop clean split */}
        <div className="flex flex-col justify-between gap-0 lg:col-span-5 lg:gap-4">
          <motion.div
            initial={{ opacity: 0, x: -72, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full items-start justify-center overflow-hidden rounded-2xl lg:rounded-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/me/about-portrait.png"
              alt="Chiedozie Onyekwelu"
              className="h-[58svh] min-h-[390px] max-h-[520px] w-full object-cover object-top drop-shadow-[0_24px_40px_rgba(0,0,0,0.48)] lg:h-auto lg:min-h-0 lg:max-h-[min(365px,46svh)] lg:object-contain xl:max-h-[min(420px,50svh)]"
            />
          </motion.div>

          {/* Mobile-only 30% overlapping frosted blur-glass panel; desktop clean transparent stack */}
          <div className="relative z-10 -mt-[17.5svh] flex flex-col gap-5 rounded-2xl border border-white/[0.1] bg-[#12100E]/60 px-5 py-6 text-center shadow-[0_-14px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:mt-0 lg:gap-3.5 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:text-left lg:shadow-none lg:backdrop-blur-none">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col gap-1.5"
            >
              <p
                style={{ color: activeTheme.heading }}
                className="text-2xl leading-[1.16] font-semibold tracking-[-0.025em] sm:text-3xl lg:text-[1.15rem] lg:leading-snug lg:font-medium lg:tracking-[-0.02em]"
              >
                Building thoughtful, dependable software from schema to interface.
              </p>
              <p
                style={{ color: activeTheme.body }}
                className="hidden text-xs leading-relaxed sm:text-sm lg:block lg:text-[15px]"
              >
                Select any topic on the right to explore my background, education,
                and experience.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <button
                type="button"
                onClick={scrollToContact}
                style={{
                  borderColor: "rgba(245, 243, 239, 0.25)",
                  color: activeTheme.heading,
                }}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors duration-200 hover:border-[#E86B2C] hover:bg-white/[0.04] lg:px-4 lg:py-2"
              >
                <span>Get in touch</span>
                <ArrowRight className="animate-icon-nudge size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={handleDownloadCv}
                style={{
                  borderColor: activeTheme.border,
                  color: activeTheme.body,
                }}
                className="inline-flex cursor-pointer items-center gap-2.5 overflow-visible rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors duration-200 hover:text-white lg:px-4 lg:py-2"
              >
                <AnimatedDownloadIcon
                  className="size-5"
                  style={{ color: activeTheme.accent }}
                />
                <span>CV</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* RIGHT COLUMN: Full-height big animated titles when all closed; shrinks closed rows cleanly when one opens */}
        <div
          className={cn(
            "flex flex-col lg:col-span-7",
            allClosed && "lg:h-full"
          )}
        >
          <div
            style={{ borderColor: activeTheme.border }}
            className={cn(
              "flex flex-col divide-y border-y",
              allClosed && "flex-1 justify-between"
            )}
          >
            {items.map((item, idx) => {
              const isOpen = openId === item.id;
              const isShrunk = openId !== null && !isOpen;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: 48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    layout: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.55, delay: idx * 0.09 },
                    x: {
                      duration: 0.65,
                      delay: idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  style={{ borderColor: activeTheme.border }}
                  className={cn(
                    "flex flex-col justify-center transition-[padding] duration-300",
                    allClosed
                      ? "flex-1 py-4 sm:py-5 lg:py-3"
                      : isOpen
                        ? "py-4 sm:py-5"
                        : "py-2 sm:py-2.5"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left focus:outline-none"
                  >
                    {/* Animated BIG Title */}
                    <motion.span
                      layout="position"
                      animate={
                        allClosed
                          ? {
                              x: [0, 10, 0],
                              opacity: [0.88, 1, 0.88],
                              scale: [1, 1.022, 1],
                            }
                          : {
                              x: 0,
                              opacity: isOpen ? 1 : 0.56,
                              scale: 1,
                            }
                      }
                      transition={
                        allClosed
                          ? {
                              duration: 3.8,
                              repeat: Infinity,
                              delay: idx * 0.48,
                              ease: "easeInOut",
                            }
                          : {
                              duration: 0.32,
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                      style={{
                        color: activeTheme.heading,
                        transformOrigin: "left center",
                      }}
                      className={cn(
                        "block font-medium tracking-[-0.035em] transition-colors duration-300 group-hover:text-[#E86B2C] will-change-transform",
                        allClosed
                          ? "text-3xl leading-[1.02] sm:text-4xl lg:text-[2.95rem] xl:text-[3.5rem]"
                          : isShrunk
                            ? "text-lg sm:text-xl lg:text-2xl"
                            : "text-2xl sm:text-3xl lg:text-[2.5rem]"
                      )}
                    >
                      {item.title}
                    </motion.span>

                    {/* Infinite Sculptural Turning / Curving / Growing Icon */}
                    <motion.span
                      animate={
                        isOpen
                          ? {
                              rotate: 90,
                              scale: [1, 1.2, 0.96, 1],
                              x: 0,
                              y: 0,
                              color: activeTheme.accent,
                            }
                          : {
                              rotate: [0, 38, 16, -18, 0],
                              scale: allClosed
                                ? [0.88, 1.38, 1.06, 1.22, 0.88]
                                : [0.76, 0.96, 0.8, 0.76],
                              x: [0, 6, 2, -3, 0],
                              y: [0, -6, 3, 1, 0],
                              color: activeTheme.accent,
                            }
                      }
                      transition={
                        isOpen
                          ? {
                              rotate: {
                                duration: 0.32,
                                ease: [0.22, 1, 0.36, 1],
                              },
                              scale: {
                                duration: 2.6,
                                repeat: Infinity,
                                ease: "easeInOut",
                              },
                            }
                          : {
                              duration: 3.4,
                              repeat: Infinity,
                              delay: idx * 0.42,
                              ease: [0.45, 0.05, 0.55, 0.95],
                            }
                      }
                      className="inline-flex shrink-0 items-center justify-center will-change-transform"
                    >
                      <ArrowUpRight
                        className={cn(
                          "transition-all duration-300",
                          allClosed
                            ? "size-7 sm:size-9 lg:size-10"
                            : isShrunk
                              ? "size-5"
                              : "size-6 sm:size-7"
                        )}
                        strokeWidth={1.6}
                      />
                    </motion.span>
                  </button>

                  {/* Animated Accordion Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`${item.id}-body`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: {
                            duration: 0.38,
                            ease: [0.22, 1, 0.36, 1],
                          },
                          opacity: { duration: 0.26 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-3 pt-4 pr-4 sm:pr-8">
                          <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.4,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{ color: activeTheme.heading }}
                            className="text-base leading-relaxed font-medium sm:text-lg"
                          >
                            {item.lead}
                          </motion.p>
                          <ul className="flex flex-col gap-2">
                            {item.details.map((detail, dIdx) => (
                              <motion.li
                                key={detail}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.36,
                                  delay: 0.08 + dIdx * 0.06,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                style={{ color: activeTheme.body }}
                                className="text-sm leading-relaxed sm:text-[15.5px]"
                              >
                                {detail}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
