"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { HERO_COLOR_THEMES, type HeroColorTheme } from "@/lib/hero-themes";

interface HeroThemeContextValue {
  themeIndex: number;
  activeTheme: HeroColorTheme;
  setThemeIndex: (idx: number | ((prev: number) => number)) => void;
  cycleTheme: () => void;
  themes: readonly HeroColorTheme[];
}

const HeroThemeContext = createContext<HeroThemeContextValue | null>(null);

export function HeroThemeProvider({ children }: { children: ReactNode }) {
  const [themeIndex, setThemeIndex] = useState(0);

  const activeTheme = useMemo(
    () => HERO_COLOR_THEMES[themeIndex % HERO_COLOR_THEMES.length],
    [themeIndex]
  );

  const cycleTheme = useCallback(() => {
    setThemeIndex((prev) => (prev + 1) % HERO_COLOR_THEMES.length);
  }, []);

  // Reflect the active palette across the ENTIRE screen via root CSS custom properties
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--studio-bg", activeTheme.bg);
    root.style.setProperty("--studio-surface", activeTheme.surface);
    root.style.setProperty("--studio-surface-alt", activeTheme.surfaceAlt);
    root.style.setProperty("--studio-heading", activeTheme.heading);
    root.style.setProperty("--studio-body", activeTheme.body);
    root.style.setProperty("--studio-muted", activeTheme.muted);
    root.style.setProperty("--studio-accent", activeTheme.accent);
    root.style.setProperty("--studio-accent-hover", activeTheme.accentHover);
    root.style.setProperty("--studio-accent-glow", activeTheme.accentGlow);
    root.style.setProperty(
      "--studio-accent-glow-soft",
      activeTheme.accentGlowSoft
    );
    root.style.setProperty("--studio-border", activeTheme.border);
    root.style.setProperty("--studio-btn-text", activeTheme.accentBtnText);

    // Also sync standard theme variables so all primitives inherit whole-screen color
    root.style.setProperty("--background", activeTheme.bg);
    root.style.setProperty("--foreground", activeTheme.heading);
    root.style.setProperty("--heading", activeTheme.heading);
    root.style.setProperty("--body", activeTheme.body);
    root.style.setProperty("--surface-secondary", activeTheme.surface);
    root.style.setProperty("--card", activeTheme.surface);
    root.style.setProperty("--card-foreground", activeTheme.heading);
    root.style.setProperty("--border", activeTheme.border);
    root.style.setProperty("--input", activeTheme.border);

    document.body.style.backgroundColor = activeTheme.bg;
    document.body.style.color = activeTheme.heading;
  }, [activeTheme]);

  const value = useMemo(
    () => ({
      themeIndex,
      activeTheme,
      setThemeIndex,
      cycleTheme,
      themes: HERO_COLOR_THEMES,
    }),
    [themeIndex, activeTheme, cycleTheme]
  );

  return (
    <HeroThemeContext.Provider value={value}>
      {children}
    </HeroThemeContext.Provider>
  );
}

export function useHeroTheme(): HeroThemeContextValue {
  const context = useContext(HeroThemeContext);
  if (!context) {
    return {
      themeIndex: 0,
      activeTheme: HERO_COLOR_THEMES[0],
      setThemeIndex: () => {},
      cycleTheme: () => {},
      themes: HERO_COLOR_THEMES,
    };
  }
  return context;
}
