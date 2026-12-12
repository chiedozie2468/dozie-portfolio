export interface HeroColorTheme {
  id: string;
  label: string;
  bg: string;
  surface: string;
  surfaceAlt: string;
  heading: string;
  body: string;
  muted: string;
  accent: string;
  accentHover: string;
  accentGlow: string;
  accentGlowSoft: string;
  border: string;
  ringTrack: string;
  ringArc: string;
  swatchBorder: string;
  cardBg: string;
  cardBorder: string;
  cardHoverBorder: string;
  accentBtnBg: string;
  accentBtnText: string;
  subtleBadgeBg: string;
  isDark: boolean;
}

export const STUDIO_THEME: HeroColorTheme = {
  id: "ember-noir",
  label: "Ember Studio",
  bg: "#100E0D",
  surface: "#161412",
  surfaceAlt: "#1D1A17",
  heading: "#F5F3EF",
  body: "#B0A9A1",
  muted: "#7D766F",
  accent: "#E86B2C",
  accentHover: "#F27B3F",
  accentGlow: "rgba(232, 107, 44, 0.16)",
  accentGlowSoft: "rgba(232, 107, 44, 0.06)",
  border: "rgba(255, 248, 240, 0.09)",
  ringTrack: "rgba(255, 255, 255, 0.12)",
  ringArc: "#E86B2C",
  swatchBorder: "rgba(232, 107, 44, 0.40)",
  cardBg: "#161412",
  cardBorder: "rgba(255, 248, 240, 0.09)",
  cardHoverBorder: "rgba(232, 107, 44, 0.35)",
  accentBtnBg: "#E86B2C",
  accentBtnText: "#FFFFFF",
  subtleBadgeBg: "rgba(232, 107, 44, 0.11)",
  isDark: true,
};

export const HERO_COLOR_THEMES: HeroColorTheme[] = [STUDIO_THEME];
