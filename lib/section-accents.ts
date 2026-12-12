export type SectionId = "hero" | "work" | "about" | "capabilities" | "contact";

export interface SectionAccentConfig {
  id: SectionId;
  label: string;
  navLabel: string;
  href: string;
  accentHex: string;
  readableTextHex: string;
  darkTextHex: string;
  lightTint: string;
  darkTint: string;
  borderTint: string;
  badgeBg: string;
}

export const SECTION_ACCENTS: Record<SectionId, SectionAccentConfig> = {
  hero: {
    id: "hero",
    label: "Overview",
    navLabel: "Overview",
    href: "#hero",
    accentHex: "#F96D24",
    readableTextHex: "#F96D24",
    darkTextHex: "#FF813E",
    lightTint: "rgba(249, 109, 36, 0.08)",
    darkTint: "rgba(249, 109, 36, 0.08)",
    borderTint: "rgba(249, 109, 36, 0.35)",
    badgeBg: "rgba(249, 109, 36, 0.14)",
  },
  work: {
    id: "work",
    label: "Selected Work",
    navLabel: "Work",
    href: "#work",
    accentHex: "#F96D24",
    readableTextHex: "#F96D24",
    darkTextHex: "#FF813E",
    lightTint: "rgba(249, 109, 36, 0.08)",
    darkTint: "rgba(249, 109, 36, 0.08)",
    borderTint: "rgba(249, 109, 36, 0.35)",
    badgeBg: "rgba(249, 109, 36, 0.14)",
  },
  about: {
    id: "about",
    label: "Experience",
    navLabel: "Experience",
    href: "#about",
    accentHex: "#F96D24",
    readableTextHex: "#F96D24",
    darkTextHex: "#FF813E",
    lightTint: "rgba(249, 109, 36, 0.08)",
    darkTint: "rgba(249, 109, 36, 0.08)",
    borderTint: "rgba(249, 109, 36, 0.35)",
    badgeBg: "rgba(249, 109, 36, 0.14)",
  },
  capabilities: {
    id: "capabilities",
    label: "Capabilities",
    navLabel: "Skills",
    href: "#capabilities",
    accentHex: "#F96D24",
    readableTextHex: "#F96D24",
    darkTextHex: "#FF813E",
    lightTint: "rgba(249, 109, 36, 0.08)",
    darkTint: "rgba(249, 109, 36, 0.08)",
    borderTint: "rgba(249, 109, 36, 0.35)",
    badgeBg: "rgba(249, 109, 36, 0.14)",
  },
  contact: {
    id: "contact",
    label: "Contact",
    navLabel: "Contact",
    href: "#contact",
    accentHex: "#F96D24",
    readableTextHex: "#F96D24",
    darkTextHex: "#FF813E",
    lightTint: "rgba(249, 109, 36, 0.08)",
    darkTint: "rgba(249, 109, 36, 0.08)",
    borderTint: "rgba(249, 109, 36, 0.35)",
    badgeBg: "rgba(249, 109, 36, 0.14)",
  },
};

export const SECTION_ORDER: SectionId[] = [
  "hero",
  "work",
  "about",
  "capabilities",
  "contact",
];
