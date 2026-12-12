"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/icons/social-icons";
import { useHeroTheme } from "@/components/providers/hero-theme-provider";
import { useSectionFocus } from "@/components/providers/section-focus-provider";
import { usePortfolioData } from "@/lib/hooks/use-portfolio-data";
import { DEVELOPER_PROFILE } from "@/lib/portfolio-data";
import { smoothScrollToSection } from "@/lib/smooth-scroll";

const footerNavLinks = [
  { label: "Home", href: "/", sectionId: "hero" as const },
  { label: "Work", href: "/#work", sectionId: "work" as const },
  { label: "About", href: "/#about", sectionId: "about" as const },
  { label: "Stack", href: "/#capabilities", sectionId: "capabilities" as const },
  { label: "Contact", href: "/#contact", sectionId: "contact" as const },
];

export function FooterContent() {
  const { setActiveSection } = useSectionFocus();
  const { activeTheme } = useHeroTheme();
  const { siteSettings } = usePortfolioData();

  const displayEmail = siteSettings.contactEmail || DEVELOPER_PROFILE.email;
  const displayPhone = siteSettings.contactWhatsapp || DEVELOPER_PROFILE.phone;

  const socialLinks = [
    {
      href: DEVELOPER_PROFILE.whatsappUrl,
      label: "WhatsApp",
      icon: MessageCircle,
    },
    {
      href: DEVELOPER_PROFILE.instagram,
      label: "Instagram",
      icon: InstagramIcon,
    },
    { href: DEVELOPER_PROFILE.github, label: "GitHub", icon: GithubIcon },
    { href: DEVELOPER_PROFILE.linkedin, label: "LinkedIn", icon: LinkedinIcon },
  ];

  return (
    <footer className="relative z-50 w-full shrink-0 px-3 pt-4 pb-4 sm:px-6 sm:pt-6 sm:pb-6">
      {/* Schmidt-inspired Rounded Dark Card Footer with Soft Warm Bottom-Right Copper Glow (image copy 8.png) */}
      <div
        style={{
          borderColor: activeTheme.border,
          backgroundColor: "#12100F",
        }}
        className="relative mx-auto flex w-full max-w-[1440px] flex-col justify-between overflow-hidden rounded-[26px] border sm:rounded-[34px]"
      >
        {/* Warm matte ember-copper bottom gradient matching image copy 8.png (restrained, not overly shiny) */}
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(90% 85% at 86% 108%, rgba(232, 107, 44, 0.58) 0%, rgba(196, 86, 36, 0.28) 38%, rgba(18, 16, 15, 0) 76%), linear-gradient(180deg, rgba(18, 16, 15, 0) 42%, rgba(214, 96, 40, 0.34) 100%)",
          }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Top Row: Left vertical nav links · Right social icons + contact details */}
        <div className="relative z-10 flex flex-col justify-between gap-10 px-7 pt-10 pb-8 sm:flex-row sm:items-start sm:px-12 sm:pt-14 sm:pb-12">
          {/* Left vertical navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-col items-start gap-2.5"
          >
            {footerNavLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  setActiveSection(link.sectionId);
                  if (window.location.pathname === "/") {
                    e.preventDefault();
                    smoothScrollToSection(link.sectionId, 68, 1150);
                    window.history.replaceState(null, "", "/");
                  }
                }}
                style={{ color: activeTheme.heading }}
                className="text-base font-normal tracking-[-0.01em] opacity-90 transition-opacity hover:opacity-100 sm:text-lg"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right icons + right-aligned email, phone, location */}
          <div className="flex flex-col items-start gap-5 sm:items-end">
            <div className="flex items-center gap-3.5">
              {socialLinks.map(({ href, label, icon: Icon }, idx) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    color: activeTheme.heading,
                    animationDelay: `${idx * 0.35}s`,
                  }}
                  className="animate-icon-live opacity-85 transition-all duration-200 hover:-translate-y-0.5 hover:opacity-100"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>

            <div className="flex flex-col items-start gap-1.5 text-sm sm:items-end sm:text-[15px]">
              <a
                href={`mailto:${displayEmail}`}
                style={{ color: activeTheme.heading }}
                className="opacity-85 transition-opacity hover:opacity-100"
              >
                E-mail: {displayEmail}
              </a>
              <a
                href={`tel:${displayPhone}`}
                style={{ color: activeTheme.heading }}
                className="opacity-75 transition-opacity hover:opacity-100"
              >
                {displayPhone}
              </a>
              <span style={{ color: activeTheme.body }} className="opacity-75">
                Lagos, Nigeria
              </span>
            </div>
          </div>
        </div>

        {/* Monumental Soft-Blended Brand Watermark across bottom edge (matching "Schmidt" in image copy 8.png) */}
        <div className="pointer-events-none relative z-10 w-full overflow-hidden px-3 pt-4 pb-1 select-none sm:px-6 sm:pt-8">
          <div
            style={{
              background:
                "linear-gradient(180deg, rgba(255, 226, 204, 0.26) 0%, rgba(255, 226, 204, 0.14) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            className="w-full text-center font-sans text-[clamp(3.6rem,17.2vw,16.5rem)] leading-[0.82] font-semibold tracking-[-0.045em]"
          >
            Chiedozie
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/edit")) {
    return null;
  }
  return <FooterContent />;
}
