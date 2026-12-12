"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface TextParticle {
  x: number;
  y: number;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  cx: number;
  cy: number;
  dx: number;
  dy: number;
  size: number;
  color: string;
  delay: number;
  alpha: number;
}

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Full-screen kinetic Studio Splash Screen:
 * - Portrait softly breathing behind an animated frosted blur-glass backdrop
 * - 1,400+ luminous ivory & ember particles swirl across the screen to assemble into "CHIEDOZIE"
 * - Left-to-right color blocks sweep cleanly across to reveal "FULL-STACK SOFTWARE ENGINEER"
 * - Particles burst smoothly outward as the blur-glass curtain lifts into the live Hero page
 */
export function StudioSplashScreen() {
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<"assemble" | "reveal" | "disperse">(
    "assemble"
  );
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<"assemble" | "reveal" | "disperse">("assemble");

  // Lock vertical scroll cleanly while splash is active
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  // Choreograph beats: 0ms assemble -> 1150ms block-wipe reveal -> 2450ms particle disperse -> 2950ms lift curtain
  useEffect(() => {
    if (!visible) return;
    const tReveal = window.setTimeout(() => {
      phaseRef.current = "reveal";
      setPhase("reveal");
    }, 1120);
    const tDisperse = window.setTimeout(() => {
      phaseRef.current = "disperse";
      setPhase("disperse");
    }, 2480);
    const tDone = window.setTimeout(() => {
      setVisible(false);
    }, 3050);

    return () => {
      window.clearTimeout(tReveal);
      window.clearTimeout(tDisperse);
      window.clearTimeout(tDone);
    };
  }, [visible]);

  // 60fps HTML5 Canvas Particle-to-Word Engine ("CHIEDOZIE")
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Render target word onto an offscreen canvas & sample opaque pixels
    const off = document.createElement("canvas");
    off.width = width;
    off.height = height;
    const offCtx = off.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    const fontSize = Math.max(54, Math.min(width * 0.145, 196));
    const centerY = height * 0.44;
    offCtx.clearRect(0, 0, width, height);
    offCtx.fillStyle = "#FFFFFF";
    offCtx.textAlign = "center";
    offCtx.textBaseline = "middle";
    offCtx.font = `800 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    offCtx.fillText("CHIEDOZIE", width / 2, centerY);

    const imgData = offCtx.getImageData(0, 0, width, height).data;
    const step = width < 640 ? 4 : 5;
    const targets: Array<{ x: number; y: number }> = [];

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const a = imgData[(y * width + x) * 4 + 3];
        if (a > 128) {
          targets.push({ x, y });
        }
      }
    }

    // Cap to ~1500 crisp particles for effortless 60fps
    const maxParticles = 1500;
    const stride = Math.max(1, Math.floor(targets.length / maxParticles));
    const sampled: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < targets.length; i += stride) {
      sampled.push(targets[i]);
    }

    const palette = ["#F5F3EF", "#F5F3EF", "#F7F3E8", "#E86B2C", "#FF9359"];

    const particles: TextParticle[] = sampled.map((pt, idx) => {
      // Spawn particles from wide edges & diagonals so the whole page comes together into the word
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.max(width, height) * (0.45 + Math.random() * 0.45);
      const sx = width / 2 + Math.cos(angle) * radius;
      const sy = centerY + Math.sin(angle) * radius;

      // Smooth curved arc control offset
      const midAngle = angle + (Math.random() > 0.5 ? 0.85 : -0.85);
      const cx =
        (sx + pt.x) * 0.5 + Math.cos(midAngle) * (80 + Math.random() * 140);
      const cy =
        (sy + pt.y) * 0.5 + Math.sin(midAngle) * (60 + Math.random() * 120);

      // Gentle upward-outward dispersion vector
      const dAngle = Math.random() * Math.PI * 2;
      const dDist = 140 + Math.random() * 260;

      // Subtle left-to-right assembly wave stagger
      const normX = Math.max(0, Math.min(1, pt.x / width));
      const delay = normX * 260 + (idx % 7) * 14;

      const isAccent = (idx + Math.floor(pt.x)) % 5 === 0;

      return {
        x: sx,
        y: sy,
        sx,
        sy,
        tx: pt.x,
        ty: pt.y,
        cx,
        cy,
        dx: pt.x + Math.cos(dAngle) * dDist,
        dy: pt.y + Math.sin(dAngle) * dDist - 90,
        size: isAccent ? 2.6 : width < 640 ? 1.9 : 2.3,
        color: isAccent
          ? palette[3 + (idx % 2)]
          : palette[idx % 3],
        delay,
        alpha: 0.78 + Math.random() * 0.22,
      };
    });

    const startMs = performance.now();
    let disperseStartMs: number | null = null;

    const render = (now: number) => {
      const elapsed = now - startMs;
      ctx.clearRect(0, 0, width, height);

      const currentPhase = phaseRef.current;
      if (currentPhase === "disperse" && disperseStartMs === null) {
        disperseStartMs = now;
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let px = p.tx;
        let py = p.ty;
        let alpha = p.alpha;

        if (disperseStartMs !== null) {
          const dt = Math.min(1, (now - disperseStartMs) / 560);
          const e = easeInOutCubic(dt);
          px = p.tx + (p.dx - p.tx) * e;
          py = p.ty + (p.dy - p.ty) * e;
          alpha = p.alpha * (1 - e);
        } else {
          const local = Math.max(0, elapsed - p.delay);
          const t = Math.min(1, local / 980);
          const e = easeOutExpo(t);
          const inv = 1 - e;

          // Quadratic Bezier swirl from outer screen into crisp letterform
          px = inv * inv * p.sx + 2 * inv * e * p.cx + e * e * p.tx;
          py = inv * inv * p.sy + 2 * inv * e * p.cy + e * e * p.ty;

          // Subtle breathing shimmer once settled
          if (t >= 1) {
            const wave = Math.sin(now * 0.0045 + i * 0.15) * 0.9;
            py += wave;
          }
          alpha = p.alpha * Math.min(1, local / 260);
        }

        if (alpha <= 0.01) continue;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="studio-splash"
          initial={{ y: "0%", opacity: 1 }}
          exit={{
            y: "-100%",
            borderBottomLeftRadius: 48,
            borderBottomRightRadius: 48,
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-[#0E0C0B] select-none"
        >
          {/* Portrait Layer Behind Animated Frosted Blur-Glass */}
          <motion.div
            initial={{ scale: 1.12, opacity: 0 }}
            animate={{
              scale: phase === "disperse" ? 1.04 : 1.0,
              opacity: 0.44,
            }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 flex items-end justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/me/hero-portrait.png"
              alt=""
              aria-hidden="true"
              className="h-[88svh] w-auto max-w-none object-contain object-bottom"
            />
          </motion.div>

          {/* Animated Blur-Glass Atmospheric Veil + Moving Warm Ember Spotlight */}
          <motion.div
            aria-hidden="true"
            initial={{ backdropFilter: "blur(28px)", opacity: 0.92 }}
            animate={{
              backdropFilter:
                phase === "assemble"
                  ? "blur(22px)"
                  : phase === "reveal"
                    ? "blur(14px)"
                    : "blur(26px)",
              opacity: phase === "reveal" ? 0.84 : 0.9,
            }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-0 bg-[#100E0D]/72"
          />

          <motion.div
            aria-hidden="true"
            animate={{
              scale: [1, 1.12, 1],
              opacity: [0.45, 0.7, 0.45],
            }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              background:
                "radial-gradient(640px circle at 50% 45%, rgba(232,107,44,0.28) 0%, rgba(232,107,44,0.06) 45%, transparent 72%)",
            }}
            className="pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="studio-grain pointer-events-none absolute inset-0 opacity-45"
          />

          {/* 60fps Particle Word Canvas ("CHIEDOZIE") */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
          />

          {/* Left-to-Right Color Block Wipe Reveals Beneath Particle Word */}
          <div className="relative z-20 mt-[24svh] flex flex-col items-center gap-3.5 px-6 text-center sm:mt-[28svh]">
            {/* Primary Role Line with Left-to-Right Ember Color Block Reveal */}
            <div className="relative inline-block overflow-hidden rounded-sm px-2 py-0.5">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{
                  opacity: phase === "reveal" ? 1 : phase === "disperse" ? 0 : 0,
                }}
                transition={{ duration: 0.25, delay: phase === "reveal" ? 0.24 : 0 }}
                className="block font-sans text-sm font-semibold tracking-[0.26em] text-[#F5F3EF] uppercase sm:text-base md:text-lg"
              >
                Full-Stack Software Engineer
              </motion.span>

              {/* Left-to-right Ember Orange Block Wipe */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0, transformOrigin: "0% 50%" }}
                animate={
                  phase === "reveal"
                    ? {
                        scaleX: [0, 1, 1, 0],
                        transformOrigin: [
                          "0% 50%",
                          "0% 50%",
                          "100% 50%",
                          "100% 50%",
                        ],
                      }
                    : { scaleX: 0 }
                }
                transition={{
                  duration: 0.85,
                  times: [0, 0.42, 0.54, 1],
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="pointer-events-none absolute inset-0 bg-[#E86B2C]"
              />
            </div>

            {/* Secondary Tagline with Staggered Left-to-Right Cream Block Wipe */}
            <div className="relative inline-block overflow-hidden rounded-sm px-2 py-0.5">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{
                  opacity: phase === "reveal" ? 1 : 0,
                }}
                transition={{ duration: 0.25, delay: phase === "reveal" ? 0.42 : 0 }}
                className="block font-mono text-xs tracking-[0.14em] text-[#B5AFA8] uppercase sm:text-[13px]"
              >
                Next.js · TypeScript · Convex · React Native
              </motion.span>

              {/* Left-to-right Warm Butter Cream Block Wipe */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0, transformOrigin: "0% 50%" }}
                animate={
                  phase === "reveal"
                    ? {
                        scaleX: [0, 1, 1, 0],
                        transformOrigin: [
                          "0% 50%",
                          "0% 50%",
                          "100% 50%",
                          "100% 50%",
                        ],
                      }
                    : { scaleX: 0 }
                }
                transition={{
                  delay: 0.18,
                  duration: 0.85,
                  times: [0, 0.42, 0.54, 1],
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="pointer-events-none absolute inset-0 bg-[#F7F3E8]"
              />
            </div>

            {/* Subtle Left-to-Right Ember Progress Bar */}
            <div className="mt-3 h-[2px] w-44 overflow-hidden rounded-full bg-white/12 sm:w-56">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.75, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full bg-[#E86B2C]"
              />
            </div>
          </div>

          {/* Subtle Skip Button */}
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute right-6 bottom-6 z-30 cursor-pointer rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-medium tracking-wider text-[#B5AFA8] uppercase backdrop-blur-md transition-colors hover:border-[#E86B2C]/60 hover:text-white"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
