"use client";

let activeScrollRaf = 0;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function cancelProgrammaticSmoothScroll() {
  if (activeScrollRaf) {
    cancelAnimationFrame(activeScrollRaf);
    activeScrollRaf = 0;
  }
}

/**
 * Guaranteed silky JS-driven smooth scroll (never collapses to an instant jump
 * even when Windows "Animation effects" / prefers-reduced-motion is toggled off).
 */
export function smoothScrollToY(targetY: number, durationMs = 1050) {
  if (typeof window === "undefined") return;

  cancelProgrammaticSmoothScroll();

  // Snappy, responsive scroll duration on small screens (< 768px)
  const effectiveDuration =
    window.innerWidth < 768 ? Math.min(durationMs, 480) : durationMs;

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const clampedTarget = Math.max(0, Math.min(maxScroll, targetY));
  const startY = window.scrollY;
  const distance = clampedTarget - startY;

  if (Math.abs(distance) < 2) return;

  const startTime = performance.now();

  const tick = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / effectiveDuration);
    const eased = easeInOutCubic(progress);
    const nextY = startY + distance * eased;

    window.scrollTo({
      top: nextY,
      behavior: "instant" as ScrollBehavior,
    });

    if (progress < 1) {
      activeScrollRaf = requestAnimationFrame(tick);
    } else {
      activeScrollRaf = 0;
    }
  };

  activeScrollRaf = requestAnimationFrame(tick);
}

export function smoothScrollToSection(
  sectionId: string,
  offsetPx = 68,
  durationMs = 1100
) {
  if (typeof window === "undefined") return;
  if (sectionId === "hero") {
    smoothScrollToY(0, durationMs);
    return;
  }
  const el = document.getElementById(sectionId);
  if (!el) return;
  const targetY = el.getBoundingClientRect().top + window.scrollY - offsetPx;
  smoothScrollToY(targetY, durationMs);
}
