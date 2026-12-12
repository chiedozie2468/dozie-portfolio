"use client";

import { useEffect } from "react";

import { cancelProgrammaticSmoothScroll } from "@/lib/smooth-scroll";

const WHEEL_MULTIPLIER = 0.42;
const MAX_DELTA_PER_EVENT = 76;
const WHEEL_LERP = 0.072;

function isInsideScrollableChild(
  target: EventTarget | null,
  deltaY: number
): boolean {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const tag = el.tagName;
    if (tag === "IFRAME" || tag === "TEXTAREA" || tag === "SELECT") {
      return true;
    }
    if (el.getAttribute("role") === "dialog") {
      return true;
    }
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      el.scrollHeight > el.clientHeight + 2
    ) {
      const canScrollDown =
        deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1;
      const canScrollUp = deltaY < 0 && el.scrollTop > 1;
      if (canScrollDown || canScrollUp) return true;
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Smooth Scroll Engine:
 * - Desktop mouse wheels: Lenis-style damped glide so chunky wheel clicks move smoothly beat-by-beat
 * - Mobile / touch devices: never hijacks touchmove so the device's native 60/120Hz compositor
 *   delivers lag-free, silky rubber-band touch scrolling across iPhone, Samsung & Pixel.
 */
export function SmoothScrollController() {
  useEffect(() => {
    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = 0;
    let isAnimating = false;
    let isProgrammatic = false;

    const getMaxScroll = () =>
      Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

    const step = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.4) {
        currentY = targetY;
        isProgrammatic = true;
        window.scrollTo({
          top: currentY,
          behavior: "instant" as ScrollBehavior,
        });
        isProgrammatic = false;
        isAnimating = false;
        rafId = 0;
        return;
      }

      currentY += diff * WHEEL_LERP;
      isProgrammatic = true;
      window.scrollTo({
        top: currentY,
        behavior: "instant" as ScrollBehavior,
      });
      isProgrammatic = false;
      rafId = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      // Never throttle scrolling on small screens (< 768px) — keep mobile scrolling fast & native
      if (window.innerWidth < 768) return;
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (isInsideScrollableChild(e.target, e.deltaY)) return;

      e.preventDefault();
      cancelProgrammaticSmoothScroll();

      let rawDelta = e.deltaY;
      if (e.deltaMode === 1) rawDelta *= 32;
      else if (e.deltaMode === 2) rawDelta *= window.innerHeight * 0.85;

      const clamped = Math.max(
        -MAX_DELTA_PER_EVENT,
        Math.min(MAX_DELTA_PER_EVENT, rawDelta * WHEEL_MULTIPLIER)
      );

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + clamped));

      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(step);
      }
    };

    // Cancel any programmatic nav scroll the instant a user touches the screen natively
    const onTouchStart = () => {
      cancelProgrammaticSmoothScroll();
      if (isAnimating) {
        cancelAnimationFrame(rafId);
        isAnimating = false;
        rafId = 0;
      }
    };

    const onNativeScroll = () => {
      if (isProgrammatic) return;
      currentY = window.scrollY;
      targetY = window.scrollY;
      if (isAnimating) {
        cancelAnimationFrame(rafId);
        isAnimating = false;
        rafId = 0;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("scroll", onNativeScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}
