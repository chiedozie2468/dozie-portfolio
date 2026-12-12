"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useHeroTheme } from "@/components/providers/hero-theme-provider";
import { useSectionFocus } from "@/components/providers/section-focus-provider";
import { smoothScrollToSection } from "@/lib/smooth-scroll";

export function Logo() {
  const pathname = usePathname();
  const { setActiveSection } = useSectionFocus();
  const { activeTheme } = useHeroTheme();

  return (
    <Link
      href="/"
      onClick={(e) => {
        setActiveSection("hero");
        if (pathname === "/") {
          e.preventDefault();
          smoothScrollToSection("hero", 0, 1050);
          window.history.replaceState(null, "", "/");
        }
      }}
      className="group inline-flex cursor-pointer items-center gap-2.5 focus:outline-none"
    >
      {/* Circular 50% border-radius + 1px border portrait avatar (transparent background) */}
      <span
        style={{ borderColor: "rgba(245, 243, 239, 0.35)" }}
        className="flex size-8 shrink-0 items-end justify-center overflow-hidden rounded-full border transition-transform duration-300 group-hover:scale-105 sm:size-9"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/me/nav-avatar.png"
          alt="Chiedozie"
          className="size-full object-cover object-top"
        />
      </span>
      <span
        style={{ color: activeTheme.heading }}
        className="hidden font-sans text-[17px] font-semibold tracking-[-0.02em] transition-colors duration-300 md:inline sm:text-[18px]"
      >
        Chiedozie
      </span>
    </Link>
  );
}
