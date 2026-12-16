"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { EASE_OUT_EXPO } from "@/config/motion";

export default function PageIntro() {
  const { reduceMotion } = useAccessibility();
  const { language } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduceMotion || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    queueMicrotask(() => setVisible(true));

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1750);

    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          role="presentation"
          onClick={() => setVisible(false)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-background px-4 sm:px-8 cursor-pointer select-none overflow-hidden"
        >
          {/* Subtle atmospheric glow behind giant typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(650px circle at 50% 50%, var(--primary-soft), transparent 68%)",
            }}
          />

          <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center">
            {/* Gigantic SAMUEL FUENTES SVG with animated liquid/water rising inside */}
            <svg
              viewBox="0 0 1200 210"
              className="w-full max-w-[1140px] h-auto overflow-visible"
              aria-label="Samuel Fuentes"
            >
              <defs>
                <linearGradient id="intro-water-front" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0EA5E9" />
                  <stop offset="48%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#7DD3FC" />
                </linearGradient>
                <linearGradient id="intro-water-back" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.65" />
                </linearGradient>
                <clipPath id="intro-name-clip">
                  <text
                    x="600"
                    y="150"
                    textAnchor="middle"
                    fontSize="126"
                    fontWeight="900"
                    letterSpacing="-3"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    SAMUEL FUENTES
                  </text>
                </clipPath>
              </defs>

              {/* Base ghost/outline lettering */}
              <text
                x="600"
                y="150"
                textAnchor="middle"
                fontSize="126"
                fontWeight="900"
                letterSpacing="-3"
                fill="var(--foreground)"
                fillOpacity="0.09"
                stroke="#38BDF8"
                strokeOpacity="0.45"
                strokeWidth="2"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                SAMUEL FUENTES
              </text>

              {/* Rising Liquid Wave clipped cleanly inside the letters */}
              <g clipPath="url(#intro-name-clip)">
                {/* Back crest wave */}
                <m.g
                  initial={{ y: 195 }}
                  animate={{ y: -22 }}
                  transition={{ duration: 1.42, ease: [0.32, 0.72, 0.22, 1] }}
                >
                  <path
                    className="animate-liquid-wave-back"
                    fill="url(#intro-water-back)"
                    d="M0,32 Q150,0 300,32 T600,32 T900,32 T1200,32 T1500,32 T1800,32 L1800,260 L0,260 Z"
                  />
                </m.g>

                {/* Front primary water wave */}
                <m.g
                  initial={{ y: 205 }}
                  animate={{ y: -16 }}
                  transition={{ duration: 1.38, ease: [0.32, 0.72, 0.22, 1] }}
                >
                  <path
                    className="animate-liquid-wave"
                    fill="url(#intro-water-front)"
                    d="M0,28 Q150,58 300,28 T600,28 T900,28 T1200,28 T1500,28 T1800,28 L1800,260 L0,260 Z"
                  />
                </m.g>
              </g>
            </svg>

            {/* Subtitle emerging beneath the filled name */}
            <m.p
              initial={{ opacity: 0, y: 14, letterSpacing: "0.32em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.2em" }}
              transition={{ duration: 0.65, delay: 0.45, ease: EASE_OUT_EXPO }}
              className="mt-2 sm:mt-4 text-sm sm:text-lg md:text-xl font-semibold uppercase text-muted-foreground"
            >
              {language === "es" ? "Ing. Software Fullstack" : "Fullstack Software Eng."}
            </m.p>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
