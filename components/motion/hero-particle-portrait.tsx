"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const HERO_PORTRAITS = [
  {
    src: "/me/hero-portrait.png",
    alt: "Chiedozie Onyekwelu portrait",
  },
  {
    src: "/me/about-portrait.png",
    alt: "Chiedozie Onyekwelu smiling portrait",
  },
] as const;

interface SampledPoint {
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
  isSpark: boolean;
}

interface Particle {
  x: number;
  y: number;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  cx: number; // control offset for smooth curved swirl path
  cy: number;
  r: number;
  g: number;
  b: number;
  tr: number;
  tg: number;
  tb: number;
  size: number;
  delay: number;
  isSpark: boolean;
}

const PARTICLE_COUNT = 2200;
const INITIAL_ASSEMBLE_MS = 1650;
const MORPH_MS = 1550;
const HOLD_MS = 4600;

/**
 * Computes exact `object-contain object-bottom` draw rect inside a container (w x h).
 */
function getContainBottomRect(
  imgW: number,
  imgH: number,
  boxW: number,
  boxH: number
) {
  const scale = Math.min(boxW / imgW, boxH / imgH);
  const drawW = imgW * scale;
  const drawH = imgH * scale;
  const offsetX = (boxW - drawW) / 2;
  const offsetY = boxH - drawH;
  return { offsetX, offsetY, drawW, drawH };
}

/**
 * Samples evenly distributed opaque pixels from a transparent PNG portrait,
 * mapped into the container's `object-contain object-bottom` coordinates.
 */
function samplePortraitPoints(
  img: HTMLImageElement,
  boxW: number,
  boxH: number,
  targetCount: number
): SampledPoint[] {
  const off = document.createElement("canvas");
  const sampleMax = 220;
  const scale = Math.min(sampleMax / img.naturalWidth, sampleMax / img.naturalHeight);
  const sw = Math.max(1, Math.round(img.naturalWidth * scale));
  const sh = Math.max(1, Math.round(img.naturalHeight * scale));
  off.width = sw;
  off.height = sh;

  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  ctx.clearRect(0, 0, sw, sh);
  ctx.drawImage(img, 0, 0, sw, sh);

  const imgData = ctx.getImageData(0, 0, sw, sh).data;
  const { offsetX, offsetY, drawW, drawH } = getContainBottomRect(
    img.naturalWidth,
    img.naturalHeight,
    boxW,
    boxH
  );

  const candidates: SampledPoint[] = [];
  for (let py = 0; py < sh; py += 2) {
    for (let px = 0; px < sw; px += 2) {
      const idx = (py * sw + px) * 4;
      const a = imgData[idx + 3];
      if (a > 90) {
        const nx = px / sw;
        const ny = py / sh;
        candidates.push({
          x: offsetX + nx * drawW,
          y: offsetY + ny * drawH,
          r: imgData[idx],
          g: imgData[idx + 1],
          b: imgData[idx + 2],
          isSpark: Math.random() < 0.12,
        });
      }
    }
  }

  if (candidates.length === 0) return [];

  // Deterministic-feeling shuffle & exact targetCount sampling
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = candidates[i];
    candidates[i] = candidates[j];
    candidates[j] = tmp;
  }

  const out: SampledPoint[] = [];
  for (let i = 0; i < targetCount; i++) {
    out.push(candidates[i % candidates.length]);
  }
  return out;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * 60fps Canvas Particle Assembly & Multi-Portrait Morph Showcase:
 * - On initial load, studio particles converge from a warm vortex to assemble your portrait
 * - Smoothly holds razor-sharp HD photography, then dissolves into swirling particles that
 *   re-assemble into the next portrait in the 4-photo cycle.
 */
export function HeroParticlePortrait() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [photoOpacity, setPhotoOpacity] = useState(0);

  // Full 60fps particle assembly + desktop-only 2-portrait morph loop
  // (Small screens < 768px stay strictly on /me/hero-portrait.png)
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;

    const loadedImages: HTMLImageElement[] = [];
    let sampledSets: SampledPoint[][] = [];
    let particles: Particle[] = [];
    let boxW = 0;
    let boxH = 0;
    let dpr = 1;
    let currentIdx = 0;

    const isSmallScreen = () => window.innerWidth < 768;

    const mql = window.matchMedia("(max-width: 767px)");
    const onViewportChange = (e: MediaQueryListEvent) => {
      if (e.matches && currentIdx !== 0) {
        currentIdx = 0;
        setActiveIndex(0);
        setPhotoOpacity(1);
      }
    };
    mql.addEventListener("change", onViewportChange);

    const resizeAndResample = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return false;
      boxW = rect.width;
      boxH = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(boxW * dpr);
      canvas.height = Math.round(boxH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (loadedImages.length === HERO_PORTRAITS.length) {
        sampledSets = loadedImages.map((img) =>
          samplePortraitPoints(img, boxW, boxH, PARTICLE_COUNT)
        );
      }
      return true;
    };

    const runAnimation = (
      mode: "assemble" | "morph",
      fromIdx: number,
      toIdx: number,
      onComplete: () => void
    ) => {
      if (cancelled || !sampledSets[toIdx]?.length) {
        setActiveIndex(toIdx);
        setPhotoOpacity(1);
        onComplete();
        return;
      }

      const targets = sampledSets[toIdx];
      const sources = sampledSets[fromIdx] || targets;
      const cxCenter = boxW * 0.5;
      const cyCenter = boxH * 0.52;

      particles = targets.map((t, i) => {
        if (mode === "assemble") {
          // Spawn across a wide warm studio vortex
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.max(boxW, boxH) * (0.35 + Math.random() * 0.52);
          const sx = cxCenter + Math.cos(angle) * radius;
          const sy = cyCenter + Math.sin(angle) * radius * 0.85;
          const swirlAngle = angle + (Math.random() > 0.5 ? 0.65 : -0.65);
          const swirlR = radius * 0.45;
          return {
            x: sx,
            y: sy,
            sx,
            sy,
            tx: t.x,
            ty: t.y,
            cx: cxCenter + Math.cos(swirlAngle) * swirlR,
            cy: cyCenter + Math.sin(swirlAngle) * swirlR,
            r: t.isSpark ? 232 : t.r,
            g: t.isSpark ? 107 : t.g,
            b: t.isSpark ? 44 : t.b,
            tr: t.r,
            tg: t.g,
            tb: t.b,
            size: t.isSpark ? 1.8 + Math.random() * 1.4 : 1.35 + Math.random() * 1.1,
            delay: Math.random() * 0.24,
            isSpark: t.isSpark,
          };
        }

        // Morph from previous portrait pixels -> gentle outward swirl -> next portrait pixels
        const s = sources[i % sources.length];
        const midX = (s.x + t.x) * 0.5 + (Math.random() - 0.5) * boxW * 0.32;
        const midY = (s.y + t.y) * 0.5 + (Math.random() - 0.5) * boxH * 0.24;
        return {
          x: s.x,
          y: s.y,
          sx: s.x,
          sy: s.y,
          tx: t.x,
          ty: t.y,
          cx: midX,
          cy: midY,
          r: s.r,
          g: s.g,
          b: s.b,
          tr: t.r,
          tg: t.g,
          tb: t.b,
          size: t.isSpark ? 1.8 + Math.random() * 1.3 : 1.35 + Math.random() * 1.1,
          delay: Math.random() * 0.16,
          isSpark: t.isSpark,
        };
      });

      const duration = mode === "assemble" ? INITIAL_ASSEMBLE_MS : MORPH_MS;
      const startTime = performance.now();
      let swappedPhoto = false;

      if (mode === "assemble") {
        setActiveIndex(toIdx);
        setPhotoOpacity(0);
      } else {
        // Gently fade out previous HD photo as particles take over
        setPhotoOpacity(0);
      }

      const tick = (now: number) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const rawT = Math.min(1, elapsed / duration);

        // Swap hidden <img> src midway through morph so it's ready to fade in cleanly
        if (mode === "morph" && !swappedPhoto && rawT >= 0.48) {
          swappedPhoto = true;
          setActiveIndex(toIdx);
        }

        // Fade HD photo in smoothly over the final 28% as particles lock into exact position
        if (rawT >= 0.72) {
          const fadeIn = (rawT - 0.72) / 0.28;
          setPhotoOpacity(Math.min(1, fadeIn));
        }

        // Canvas alpha dissolves out cleanly once HD photo reaches full opacity
        const canvasAlpha = rawT > 0.78 ? Math.max(0, 1 - (rawT - 0.78) / 0.22) : 1;

        ctx.clearRect(0, 0, boxW, boxH);

        if (canvasAlpha > 0.01) {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const localRaw = Math.max(
              0,
              Math.min(1, (rawT - p.delay) / (1 - p.delay))
            );
            const t =
              mode === "assemble"
                ? easeOutCubic(localRaw)
                : easeInOutCubic(localRaw);

            // Quadratic Bezier curve from start -> swirl control point -> target pixel
            const inv = 1 - t;
            const px = inv * inv * p.sx + 2 * inv * t * p.cx + t * t * p.tx;
            const py = inv * inv * p.sy + 2 * inv * t * p.cy + t * t * p.ty;

            // Mid-flight ember spark boost for visual magic
            const sparkBoost =
              p.isSpark ? Math.sin(t * Math.PI) : 0;
            const cr = Math.round(
              p.r + (p.tr - p.r) * t + (232 - p.tr) * sparkBoost * 0.85
            );
            const cg = Math.round(
              p.g + (p.tg - p.g) * t + (107 - p.tg) * sparkBoost * 0.85
            );
            const cb = Math.round(
              p.b + (p.tb - p.b) * t + (44 - p.tb) * sparkBoost * 0.85
            );

            const alpha =
              canvasAlpha *
              (mode === "assemble" ? Math.min(1, localRaw * 2.2) : 0.95);

            ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(px, py, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        if (rawT < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, boxW, boxH);
          setPhotoOpacity(1);
          onComplete();
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const scheduleNextCycle = () => {
      if (cancelled) return;
      holdTimer = setTimeout(() => {
        if (cancelled) return;
        // On small screens (< 768px), keep ONLY /me/hero-portrait.png (no second image)
        if (document.hidden || isSmallScreen()) {
          if (isSmallScreen() && currentIdx !== 0) {
            currentIdx = 0;
            setActiveIndex(0);
            setPhotoOpacity(1);
          }
          scheduleNextCycle();
          return;
        }
        const nextIdx = (currentIdx + 1) % HERO_PORTRAITS.length;
        const prevIdx = currentIdx;
        currentIdx = nextIdx;
        runAnimation("morph", prevIdx, nextIdx, scheduleNextCycle);
      }, HOLD_MS);
    };

    // Preload all 4 cutout PNG portraits, then kick off initial particle assembly!
    Promise.all(
      HERO_PORTRAITS.map(
        (item) =>
          new Promise<HTMLImageElement>((resolve) => {
            const img = new window.Image();
            img.onload = () => resolve(img);
            img.onerror = () => resolve(img);
            img.src = item.src;
          })
      )
    ).then((imgs) => {
      if (cancelled) return;
      imgs.forEach((img) => loadedImages.push(img));
      resizeAndResample();
      runAnimation("assemble", 0, 0, scheduleNextCycle);
    });

    const ro = new ResizeObserver(() => {
      resizeAndResample();
    });
    ro.observe(container);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (holdTimer) clearTimeout(holdTimer);
      ro.disconnect();
      mql.removeEventListener("change", onViewportChange);
    };
  }, []);

  const currentPortrait =
    HERO_PORTRAITS[activeIndex % HERO_PORTRAITS.length] ?? HERO_PORTRAITS[0];

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full max-w-[min(92vw,760px)] items-end justify-center"
    >
      {/* Crisp HD Portrait Image (fades in seamlessly as particles lock in) */}
      <motion.img
        key={currentPortrait.src}
        src={currentPortrait.src}
        alt={currentPortrait.alt}
        animate={{ opacity: photoOpacity }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="pointer-events-none relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_28px_52px_rgba(0,0,0,0.62)]"
      />

      {/* 60fps Particle Assembly & Morph Canvas Overlay */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 size-full"
      />
    </div>
  );
}
