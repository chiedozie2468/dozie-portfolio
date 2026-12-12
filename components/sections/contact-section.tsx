"use client";

import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
} from "lucide-react";
import { useEffect, useState } from "react";

import { LiquidSlideButton } from "@/components/motion/animated-icons";

import { useHeroTheme } from "@/components/providers/hero-theme-provider";
import { usePortfolioData } from "@/lib/hooks/use-portfolio-data";
import { DEVELOPER_PROFILE } from "@/lib/portfolio-data";

const FIRST_NAME_PHRASES = ["Alex", "Sarah", "David", "Tunde"];
const LAST_NAME_PHRASES = ["Morgan", "Chen", "Okafor", "Bennett"];
const EMAIL_PHRASES = [
  "you@company.com",
  "alex@stripe.com",
  "hiring@vercel.com",
  "founder@startup.io",
];
const MESSAGE_PHRASES = [
  "Tell me about the role, team, or product you'd like to build...",
  "We're hiring a Full-Stack Engineer for our Next.js & TypeScript team...",
  "Let's build a fast real-time web or mobile platform together...",
];

/**
 * Smooth typewriter hook: types a phrase, pauses briefly, deletes it, then cycles to the next phrase.
 * Automatically pauses when the input is focused or has user text.
 */
function useTypewriterPlaceholder(
  phrases: string[],
  active: boolean,
  typingSpeed = 62,
  deletingSpeed = 34,
  pauseMs = 1500,
  startDelayMs = 0
): string {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [started, setStarted] = useState(startDelayMs === 0);

  useEffect(() => {
    if (startDelayMs === 0) return;
    const t = setTimeout(() => setStarted(true), startDelayMs);
    return () => clearTimeout(t);
  }, [startDelayMs]);

  useEffect(() => {
    if (!active || !started) return;

    const current = phrases[phraseIdx % phrases.length];
    let delay = deleting ? deletingSpeed : typingSpeed;

    if (!deleting && charCount === current.length) {
      delay = pauseMs;
    } else if (deleting && charCount === 0) {
      delay = 360;
    }

    const timer = setTimeout(() => {
      if (!deleting) {
        if (charCount < current.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setDeleting(false);
          setPhraseIdx((i) => (i + 1) % phrases.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [
    active,
    started,
    phrases,
    phraseIdx,
    charCount,
    deleting,
    typingSpeed,
    deletingSpeed,
    pauseMs,
  ]);

  const current = phrases[phraseIdx % phrases.length];
  return `${current.slice(0, charCount)}${active ? "|" : ""}`;
}

export function ContactSection() {
  const { activeTheme } = useHeroTheme();
  const { siteSettings } = usePortfolioData();

  const displayPhone = siteSettings.contactPhone || DEVELOPER_PROFILE.phoneRaw;
  const displayEmail = siteSettings.contactEmail || DEVELOPER_PROFILE.email;
  const displayAddress =
    siteSettings.contactAddress || "Lagos, Nigeria · Remote Worldwide";

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Sweet staggered typing-and-deleting placeholders on every field
  const firstNamePlaceholder = useTypewriterPlaceholder(
    FIRST_NAME_PHRASES,
    !firstName && focusedField !== "firstName",
    75,
    40,
    1700,
    0
  );
  const lastNamePlaceholder = useTypewriterPlaceholder(
    LAST_NAME_PHRASES,
    !lastName && focusedField !== "lastName",
    75,
    40,
    1700,
    450
  );
  const emailPlaceholder = useTypewriterPlaceholder(
    EMAIL_PHRASES,
    !email && focusedField !== "email",
    58,
    30,
    1800,
    900
  );
  const messagePlaceholder = useTypewriterPlaceholder(
    MESSAGE_PHRASES,
    !message && focusedField !== "message",
    42,
    20,
    2100,
    1200
  );

  const [submitState, setSubmitState] = useState<{
    status: "idle" | "submitting" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(displayEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    if (fullName.length < 2) {
      setSubmitState({
        status: "error",
        message: "Please enter your name.",
      });
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setSubmitState({
        status: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }
    if (message.trim().length < 10) {
      setSubmitState({
        status: "error",
        message: "Please write a message of at least 10 characters.",
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName,
          email: email.trim(),
          subject: `Portfolio Inquiry from ${fullName}`,
          projectType: "Hiring / Project Inquiry",
          message: message.trim(),
          honeypot,
        }),
      });

      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        setSubmitState({
          status: "error",
          message:
            payload.error ||
            "Could not send your message. Please try again or email directly.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message: "Message received! I will get back to you promptly.",
      });
      setFirstName("");
      setLastName("");
      setEmail("");
      setMessage("");
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending. Please reach out directly via email or WhatsApp.",
      });
    }
  };

  return (
    <section
      id="contact"
      data-section-id="contact"
      style={{ color: activeTheme.heading }}
      className="relative w-full overflow-hidden px-6 py-20 sm:px-10 sm:py-28 lg:px-14"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
        {/* LEFT: Minimal Editorial Headline + Clean Hairline Direct Contact Rows */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-10 lg:col-span-5"
        >
          <div className="flex flex-col gap-4">
            <h2
              style={{ color: activeTheme.heading }}
              className="text-3xl leading-[1.06] font-medium tracking-[-0.035em] sm:text-5xl lg:text-[3.25rem]"
            >
              Let&apos;s build something{" "}
              <span style={{ color: activeTheme.accent }}>worth shipping.</span>
            </h2>
            <p
              style={{ color: activeTheme.body }}
              className="max-w-md text-sm leading-relaxed sm:text-base"
            >
              Open to full-time engineering roles and high-impact product
              builds. Send a message or reach out directly below.
            </p>
          </div>

          <div
            style={{ borderColor: activeTheme.border }}
            className="flex flex-col divide-y border-y"
          >
            {/* Email */}
            <div
              style={{ borderColor: activeTheme.border }}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div className="min-w-0">
                <span
                  style={{ color: activeTheme.muted }}
                  className="block font-mono text-[13px] uppercase"
                >
                  Email
                </span>
                <a
                  href={`mailto:${displayEmail}`}
                  style={{ color: activeTheme.heading }}
                  className="mt-0.5 block truncate text-[17px] font-medium hover:underline sm:text-[19px]"
                >
                  {displayEmail}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                style={{
                  borderColor: activeTheme.border,
                  color: activeTheme.body,
                }}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors hover:text-white"
              >
                {copiedEmail ? (
                  <>
                    <Check
                      className="size-3.5"
                      style={{ color: activeTheme.accent }}
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="animate-icon-pop size-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* WhatsApp */}
            <a
              href={DEVELOPER_PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ borderColor: activeTheme.border }}
              className="group flex items-center justify-between gap-4 py-4"
            >
              <div>
                <span
                  style={{ color: activeTheme.muted }}
                  className="block font-mono text-[13px] uppercase"
                >
                  WhatsApp
                </span>
                <span
                  style={{ color: activeTheme.heading }}
                  className="mt-0.5 block text-[17px] font-medium sm:text-[19px]"
                >
                  {DEVELOPER_PROFILE.whatsapp}
                </span>
              </div>
              <ArrowUpRight
                className="animate-icon-diagonal size-5 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                style={{ color: activeTheme.accent }}
              />
            </a>

            {/* Phone */}
            <a
              href={`tel:${displayPhone}`}
              style={{ borderColor: activeTheme.border }}
              className="group flex items-center justify-between gap-4 py-4"
            >
              <div>
                <span
                  style={{ color: activeTheme.muted }}
                  className="block font-mono text-[13px] uppercase"
                >
                  Phone
                </span>
                <span
                  style={{ color: activeTheme.heading }}
                  className="mt-0.5 block text-[17px] font-medium sm:text-[19px]"
                >
                  {displayPhone}
                </span>
              </div>
              <ArrowUpRight
                className="animate-icon-diagonal size-5 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                style={{ color: activeTheme.accent }}
              />
            </a>

            {/* Location */}
            <div style={{ borderColor: activeTheme.border }} className="py-4">
              <span
                style={{ color: activeTheme.muted }}
                className="block font-mono text-[13px] uppercase"
              >
                Location
              </span>
              <span
                style={{ color: activeTheme.body }}
                className="mt-0.5 block text-[17px] sm:text-[19px]"
              >
                {displayAddress}
              </span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT: Minimal Borderless Editorial Form with Sweet Live Typewriter Placeholders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 lg:pl-6"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-first-name"
                  style={{ color: activeTheme.muted }}
                  className="font-mono text-[14px] tracking-wider uppercase"
                >
                  First Name
                </label>
                <input
                  id="contact-first-name"
                  type="text"
                  required
                  value={firstName}
                  onFocus={() => setFocusedField("firstName")}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder={firstNamePlaceholder}
                  style={{
                    borderColor: activeTheme.border,
                    color: activeTheme.heading,
                  }}
                  className="w-full border-b bg-transparent pb-3 text-[18px] placeholder:text-white/35 outline-none transition-colors focus:border-[#E86B2C]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-last-name"
                  style={{ color: activeTheme.muted }}
                  className="font-mono text-[14px] tracking-wider uppercase"
                >
                  Last Name
                </label>
                <input
                  id="contact-last-name"
                  type="text"
                  value={lastName}
                  onFocus={() => setFocusedField("lastName")}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder={lastNamePlaceholder}
                  style={{
                    borderColor: activeTheme.border,
                    color: activeTheme.heading,
                  }}
                  className="w-full border-b bg-transparent pb-3 text-[18px] placeholder:text-white/35 outline-none transition-colors focus:border-[#E86B2C]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-email"
                style={{ color: activeTheme.muted }}
                className="font-mono text-[14px] tracking-wider uppercase"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={emailPlaceholder}
                style={{
                  borderColor: activeTheme.border,
                  color: activeTheme.heading,
                }}
                className="w-full border-b bg-transparent pb-3 text-[18px] placeholder:text-white/35 outline-none transition-colors focus:border-[#E86B2C]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-message"
                style={{ color: activeTheme.muted }}
                className="font-mono text-[14px] tracking-wider uppercase"
              >
                Role or Project Details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onFocus={() => setFocusedField("message")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={messagePlaceholder}
                style={{
                  borderColor: activeTheme.border,
                  color: activeTheme.heading,
                }}
                className="w-full resize-none border-b bg-transparent pb-3 text-[18px] placeholder:text-white/35 outline-none transition-colors focus:border-[#E86B2C]"
              />
            </div>

            {submitState.status === "error" && (
              <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-400">
                <AlertCircle className="size-4 shrink-0" />
                <span>{submitState.message}</span>
              </div>
            )}

            {submitState.status === "success" && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-400">
                <CheckCircle2 className="size-4 shrink-0" />
                <span>{submitState.message}</span>
              </div>
            )}

            <div className="pt-2">
              <LiquidSlideButton
                type="submit"
                label="Send Message"
                loadingLabel="Sending..."
                isLoading={submitState.status === "submitting"}
                accentColor={activeTheme.accent}
                accentTextColor={activeTheme.accentBtnText}
                shadowGlow={activeTheme.accentGlow}
                className="w-full justify-start sm:w-fit"
              />
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
