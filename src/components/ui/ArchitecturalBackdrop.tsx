"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { useAccessibility } from "@/contexts/AccessibilityContext";

interface GridWave {
  x: number;
  y: number;
  startTime: number;
  maxRadius: number;
  duration: number;
}

/**
 * Architectural precision 40px drafting grid rendered on a lightweight fixed canvas.
 * - Idle: draws static grid once (0% CPU/battery overhead!)
 * - Background click: propagates a slow (~2.8s), ultra-translucent, organic 3D surface wave
 *   that physically bends & refracts the architectural grid lines like calm water / fabric.
 */
export default function ArchitecturalBackdrop() {
  const { resolvedTheme } = useTheme();
  const { reduceMotion } = useAccessibility();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = resolvedTheme !== "light";
    const CELL = 40;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let waves: GridWave[] = [];
    let rafId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(performance.now());
    };

    const getDisplacedPoint = (gx: number, gy: number, now: number) => {
      let dxTotal = 0;
      let dyTotal = 0;
      let energy = 0;

      for (let i = 0; i < waves.length; i++) {
        const w = waves[i];
        const progress = (now - w.startTime) / w.duration;
        if (progress <= 0 || progress >= 1) continue;

        // Smooth decelerating ease-out wave front
        const eased = 1 - Math.pow(1 - progress, 2.2);
        const frontRadius = eased * w.maxRadius;

        const vx = gx - w.x;
        const vy = gy - w.y;
        const dist = Math.hypot(vx, vy);
        if (dist < 1) continue;

        const delta = dist - frontRadius;
        const bandWidth = 175;
        if (Math.abs(delta) > bandWidth * 1.8) continue;

        // Gaussian-windowed organic sinusoidal water crest
        const envelope = Math.exp(-(delta * delta) / (2 * (bandWidth * 0.48) ** 2));
        // Gentle fade in & slow organic decay out
        const lifeFade = Math.sin(Math.min(progress * 4, 1) * (Math.PI / 2)) * Math.pow(1 - progress, 1.35);
        const crest = Math.sin((delta / 56) * Math.PI) * envelope * lifeFade;

        const amplitude = 15.5;
        const nx = vx / dist;
        const ny = vy / dist;

        // Radial expansion + subtle 3D vertical Z-lift perspective illusion
        dxTotal += nx * crest * amplitude;
        dyTotal += ny * crest * amplitude - Math.abs(crest) * 5.5;
        energy = Math.max(energy, envelope * lifeFade);
      }

      return { x: gx + dxTotal, y: gy + dyTotal, energy };
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Prune completed waves
      waves = waves.filter((w) => now - w.startTime < w.duration);

      const cols = Math.ceil(width / CELL) + 1;
      const rows = Math.ceil(height / CELL) + 1;
      const baseRgb = isDark ? "255, 255, 255" : "9, 9, 11";
      const baseAlpha = isDark ? 0.042 : 0.048;
      const accentRgb = isDark ? "125, 211, 252" : "29, 78, 216";

      if (waves.length === 0) {
        // Fast static crisp grid path (zero per-vertex work when idle)
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const x = c * CELL + 0.5;
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
        }
        for (let r = 0; r <= rows; r++) {
          const y = r * CELL + 0.5;
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
        }
        ctx.strokeStyle = `rgba(${baseRgb}, ${baseAlpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        return;
      }

      // Compute deformed 3D-warped grid mesh points
      const pts: { x: number; y: number; energy: number }[][] = new Array(rows + 1);
      for (let r = 0; r <= rows; r++) {
        pts[r] = new Array(cols + 1);
        const gy = r * CELL;
        for (let c = 0; c <= cols; c++) {
          pts[r][c] = getDisplacedPoint(c * CELL, gy, now);
        }
      }

      // Draw calm base warped mesh
      ctx.beginPath();
      for (let r = 0; r <= rows; r++) {
        ctx.moveTo(pts[r][0].x, pts[r][0].y);
        for (let c = 1; c <= cols; c++) {
          ctx.lineTo(pts[r][c].x, pts[r][c].y);
        }
      }
      for (let c = 0; c <= cols; c++) {
        ctx.moveTo(pts[0][c].x, pts[0][c].y);
        for (let r = 1; r <= rows; r++) {
          ctx.lineTo(pts[r][c].x, pts[r][c].y);
        }
      }
      ctx.strokeStyle = `rgba(${baseRgb}, ${baseAlpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Subtle translucent pearlescent light refraction strictly along deformed crest segments
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c < cols; c++) {
          const a = pts[r][c];
          const b = pts[r][c + 1];
          const e = (a.energy + b.energy) * 0.5;
          if (e > 0.04) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${(e * (isDark ? 0.24 : 0.2)).toFixed(3)})`;
            ctx.lineWidth = 1 + e * 0.85;
            ctx.stroke();
          }
        }
      }

      for (let c = 0; c <= cols; c++) {
        for (let r = 0; r < rows; r++) {
          const a = pts[r][c];
          const b = pts[r + 1][c];
          const e = (a.energy + b.energy) * 0.5;
          if (e > 0.04) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${(e * (isDark ? 0.24 : 0.2)).toFixed(3)})`;
            ctx.lineWidth = 1 + e * 0.85;
            ctx.stroke();
          }
        }
      }

      // Ultra-soft translucent water-glass caustic glow sweeping softly with the crest
      for (let i = 0; i < waves.length; i++) {
        const w = waves[i];
        const progress = (now - w.startTime) / w.duration;
        const eased = 1 - Math.pow(1 - progress, 2.2);
        const radius = Math.max(12, eased * w.maxRadius);
        const fade = Math.sin(Math.min(progress * 4, 1) * (Math.PI / 2)) * Math.pow(1 - progress, 1.5);
        const band = 140;
        const inner = Math.max(0, radius - band);
        const outer = radius + band;
        const grad = ctx.createRadialGradient(w.x, w.y, inner, w.x, w.y, outer);
        const midStop = (radius - inner) / Math.max(outer - inner, 1);
        grad.addColorStop(0, `rgba(${accentRgb}, 0)`);
        grad.addColorStop(
          Math.min(Math.max(midStop, 0.05), 0.95),
          `rgba(${accentRgb}, ${(fade * (isDark ? 0.075 : 0.065)).toFixed(3)})`
        );
        grad.addColorStop(1, `rgba(${accentRgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }
    };

    const tick = (now: number) => {
      render(now);
      if (waves.length > 0 && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    // Subtle pointer spotlight
    let spotRaf = 0;
    let mx = -1000;
    let my = -1000;

    const flushSpotlight = () => {
      spotRaf = 0;
      const node = spotlightRef.current;
      if (!node) return;
      node.style.background = `radial-gradient(480px circle at ${mx}px ${my}px, var(--spotlight-color), transparent 72%)`;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduceMotion || e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (!spotRaf) spotRaf = requestAnimationFrame(flushSpotlight);
    };

    const onLeave = () => {
      if (spotlightRef.current) spotlightRef.current.style.background = "none";
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reduceMotion) return;
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          "a, button, input, textarea, select, [role='dialog'], [role='tab'], [data-no-ripple]"
        )
      ) {
        return;
      }

      const maxEdge = Math.hypot(
        Math.max(e.clientX, width - e.clientX),
        Math.max(e.clientY, height - e.clientY)
      );

      waves.push({
        x: e.clientX,
        y: e.clientY,
        startTime: performance.now(),
        maxRadius: maxEdge + 160,
        duration: 2850,
      });
      if (waves.length > 2) waves = waves.slice(-2);
      startLoop();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onLeave, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (spotRaf) cancelAnimationFrame(spotRaf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [resolvedTheme, reduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="color-vision-target pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Dynamic 3D-deformable architectural grid canvas with soft radial edge mask */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_92%_84%_at_50%_26%,#000_42%,transparent_100%)]"
      />
      {/* Subtle studio ambient horizon */}
      <div
        className="absolute inset-x-0 top-0 h-[440px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 100% at 50% -25%, var(--primary-soft), transparent 76%)",
        }}
      />
      {/* Desktop cursor spotlight */}
      <div ref={spotlightRef} className="absolute inset-0 transition-opacity duration-300" />
    </div>
  );
}
