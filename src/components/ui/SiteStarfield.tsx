"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { useAccessibility } from "@/contexts/AccessibilityContext";

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  baseAlpha: number;
  phase: number;
}

/**
 * Lightweight fixed viewport starfield across the entire portfolio.
 * Automatically pauses when tab is hidden, scales particle count for mobile,
 * and clearly highlights nearby stars & constellation filaments as the pointer moves.
 */
export default function SiteStarfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const { reduceMotion } = useAccessibility();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars: Star[] = [];
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const initStars = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 26 : 52;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -0.14 - Math.random() * 0.24,
        r: 1.05 + Math.random() * 1.4,
        baseAlpha: 0.24 + Math.random() * 0.38,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const isDark = resolvedTheme !== "light";
    const baseStarRgb = isDark ? "148, 197, 255" : "37, 99, 235";
    const highlightStarRgb = isDark ? "224, 242, 254" : "29, 78, 216";
    const highlightLineRgb = isDark ? "125, 211, 252" : "37, 99, 235";

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const linkRadius = width < 768 ? 105 : 135;
      const pointerRadius = 185;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        if (!reduceMotion) {
          s.x += s.vx;
          s.y += s.vy;

          if (pointer.active) {
            const dx = pointer.x - s.x;
            const dy = pointer.y - s.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < pointerRadius * pointerRadius && distSq > 16) {
              const dist = Math.sqrt(distSq);
              const pull = (1 - dist / pointerRadius) * 0.34;
              s.x += (dx / dist) * pull;
              s.y += (dy / dist) * pull;
            }
          }

          if (s.y < -12) {
            s.y = height + 12;
            s.x = Math.random() * width;
          }
          if (s.x < -12) s.x = width + 12;
          if (s.x > width + 12) s.x = -12;
        }

        const twinkle = reduceMotion ? 1 : 0.72 + 0.28 * Math.sin(time * 0.0017 + s.phase);
        let alpha = s.baseAlpha * twinkle;
        let radius = s.r;
        let proximity = 0;

        // Distinct, clearly visible pointer constellation highlight
        if (pointer.active) {
          const dx = pointer.x - s.x;
          const dy = pointer.y - s.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointerRadius) {
            proximity = 1 - dist / pointerRadius;
            alpha = Math.min(1, alpha + proximity * 0.65);
            radius = s.r + proximity * 1.65;

            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${highlightLineRgb}, ${(proximity * (isDark ? 0.56 : 0.42)).toFixed(3)})`;
            ctx.lineWidth = 0.8 + proximity * 0.75;
            ctx.stroke();
          }
        }

        // Star-to-star constellation links (brighter near pointer)
        for (let j = i + 1; j < stars.length; j++) {
          const o = stars[j];
          const d = Math.hypot(s.x - o.x, s.y - o.y);
          if (d < linkRadius) {
            const boost = proximity > 0 ? 1 + proximity * 1.5 : 1;
            const lineAlpha = Math.min(0.55, (1 - d / linkRadius) * (isDark ? 0.16 : 0.12) * boost);
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = `rgba(${proximity > 0.15 ? highlightLineRgb : baseStarRgb}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = proximity > 0.15 ? 0.95 : 0.65;
            ctx.stroke();
          }
        }

        // Crisp subtle halo ring around highlighted stars near cursor
        if (proximity > 0.2) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, radius + 3.2 * proximity, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${highlightLineRgb}, ${(proximity * (isDark ? 0.24 : 0.18)).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${proximity > 0.2 ? highlightStarRgb : baseStarRgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    initStars();

    if (reduceMotion) {
      drawFrame(0);
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onResize = () => initStars();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const loop = (now: number) => {
      if (!document.hidden) {
        drawFrame(now);
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [resolvedTheme, reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
