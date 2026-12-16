"use client";

import { useEffect, useRef } from "react";
import { useAccessibility } from "@/contexts/AccessibilityContext";

/**
 * Architectural precision blueprint backdrop across the entire site.
 * Replaces cliché particle constellations with a razor-sharp Swiss grid +
 * subtle GPU-cheap pointer spotlight illuminating the grid hairlines near the cursor.
 */
export default function ArchitecturalBackdrop() {
  const { reduceMotion } = useAccessibility();
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const node = spotlightRef.current;
    if (!node) return;

    let rafId = 0;
    let mx = -1000;
    let my = -1000;

    const flush = () => {
      rafId = 0;
      node.style.background = `radial-gradient(480px circle at ${mx}px ${my}px, var(--spotlight-color), transparent 72%)`;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(flush);
    };

    const onLeave = () => {
      node.style.background = "none";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="color-vision-target pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Crisp subtle 40px architectural drafting grid with soft radial vignette */}
      <div className="absolute inset-0 bg-architectural-grid [mask-image:radial-gradient(ellipse_88%_78%_at_50%_22%,#000_35%,transparent_100%)]" />
      {/* Subtle top studio ambient horizon (no neon cyan blobs) */}
      <div
        className="absolute inset-x-0 top-0 h-[440px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 100% at 50% -25%, var(--primary-soft), transparent 76%)",
        }}
      />
      {/* Interactive cursor spotlight layer (desktop mouse only, zero re-renders) */}
      <div ref={spotlightRef} className="absolute inset-0 transition-opacity duration-300" />
    </div>
  );
}
