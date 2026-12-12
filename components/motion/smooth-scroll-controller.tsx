"use client";

import { useEffect } from "react";

import {
  cancelProgrammaticSmoothScroll,
  smoothScrollToSection,
} from "@/lib/smooth-scroll";

const WHEEL_MULTIPLIER = 0.42;
const MAX_DELTA_PER_EVENT = 76;
const WHEEL_LERP = 0.072;

const TOUCH_MULTIPLIER = 0.92;
const TOUCH_LERP = 0.14;
const MAX_TOUCH_MOMENTUM = 340;

function isInsideInteractiveOrScrollable(
  target: EventTarget | null,
  deltaY: number,
  isTouch = false
): boolean {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const tag = el.tagName;
    if (tag === "IFRAME" || tag === "TEXTAREA" || tag === "SELECT") {
      return true;
    }
    if (isTouch && tag === "INPUT") {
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
      if (deltaY === 0 || canScrollDown || canScrollUp) return true;
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Lightweight Lenis-style damped scroll engine for BOTH desktop mouse wheel AND mobile touch.
 * Tames fast/jumpy wheels and touch flicks so scrolling glides smoothly beat-by-beat
 * through Hero, Work book-stacking deck, About, Stack, Contact, and Footer.
 */
export function SmoothScrollController() {
  useEffect(() => {
    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let activeLerp = WHEEL_LERP;
    let rafId = 0;
    let isAnimating = false;
    let isProgrammatic = false;

    // Touch gesture tracking
    let touchActive = false;
    let touchBlocked = false;
    let touchScrolling = false;
    let touchStartX = 0;
    let touchStartY = 0;
    let lastTouchY = 0;
    let lastTouchTime = 0;
    let touchVelocity = 0;

    const getMaxScroll = () =>
      Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

    const startRaf = () => {
      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(step);
      }
    };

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

      currentY += diff * activeLerp;
      isProgrammatic = true;
      window.scrollTo({
        top: currentY,
        behavior: "instant" as ScrollBehavior,
      });
      isProgrammatic = false;
      rafId = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (isInsideInteractiveOrScrollable(e.target, e.deltaY, false)) return;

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

      activeLerp = WHEEL_LERP;
      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + clamped));
      startRaf();
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        touchActive = false;
        return;
      }
      if (document.body.style.overflow === "hidden") {
        touchActive = false;
        return;
      }
      const t = e.touches[0];
      touchActive = true;
      touchScrolling = false;
      touchBlocked = isInsideInteractiveOrScrollable(e.target, 0, true);
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      lastTouchY = t.clientY;
      lastTouchTime = performance.now();
      touchVelocity = 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchActive || touchBlocked || e.touches.length !== 1) return;

      const t = e.touches[0];
      const totalDx = t.clientX - touchStartX;
      const totalDy = t.clientY - touchStartY;

      // Determine gesture intent cleanly so taps & horizontal swipes stay native
      if (!touchScrolling) {
        if (Math.abs(totalDx) > 8 && Math.abs(totalDx) > Math.abs(totalDy)) {
          touchBlocked = true;
          return;
        }
        if (Math.abs(totalDy) < 6) return;

        // Preserve native pull-to-refresh when swiping down at top of page
        if (window.scrollY <= 1 && totalDy > 0) {
          touchBlocked = true;
          return;
        }
        touchScrolling = true;
        cancelProgrammaticSmoothScroll();
        if (!isAnimating) {
          currentY = window.scrollY;
          targetY = window.scrollY;
        }
      }

      if (e.cancelable) {
        e.preventDefault();
      }

      const now = performance.now();
      const dt = Math.max(8, now - lastTouchTime);
      const stepDeltaY = (lastTouchY - t.clientY) * TOUCH_MULTIPLIER;

      touchVelocity = stepDeltaY / dt; // px per ms
      lastTouchY = t.clientY;
      lastTouchTime = now;

      activeLerp = TOUCH_LERP;
      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + stepDeltaY));
      startRaf();
    };

    const onTouchEnd = () => {
      if (touchActive && touchScrolling) {
        const swipeDistanceUp = touchStartY - lastTouchY; // positive when user swipes down the page
        const isSmallScreen = window.innerWidth < 768;

        // On small screens, swiping down inside the Hero glides smoothly straight to the Work section
        if (
          isSmallScreen &&
          window.scrollY < window.innerHeight * 0.45 &&
          swipeDistanceUp > 36
        ) {
          if (isAnimating) {
            cancelAnimationFrame(rafId);
            isAnimating = false;
            rafId = 0;
          }
          smoothScrollToSection("work", 60, 820);
          touchActive = false;
          touchScrolling = false;
          touchBlocked = false;
          return;
        }

        // Controlled gentle inertial glide so flicks feel smooth and never skip sections
        const momentum = Math.max(
          -MAX_TOUCH_MOMENTUM,
          Math.min(MAX_TOUCH_MOMENTUM, touchVelocity * 165)
        );
        if (Math.abs(momentum) > 8) {
          activeLerp = 0.085;
          targetY = Math.max(0, Math.min(getMaxScroll(), targetY + momentum));
          startRaf();
        }
      }
      touchActive = false;
      touchScrolling = false;
      touchBlocked = false;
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
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("scroll", onNativeScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}
