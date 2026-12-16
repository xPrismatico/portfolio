"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { teachingTimelineData } from "@/data/profile";
import {
  Calendar,
  ChevronDown,
  Code2,
  Database,
  Gamepad2,
  GitBranch,
  Layers,
  Rocket,
  Smartphone,
  Workflow,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/libs/utils";
import { EASE_OUT_EXPO } from "@/config/motion";
import type { TeachingItem } from "@/interfaces";

function getCourseIcon(type: TeachingItem["iconType"]) {
  switch (type) {
    case "gamepad":
      return Gamepad2;
    case "code":
      return Code2;
    case "database":
      return Database;
    case "network":
      return GitBranch;
    case "layers":
      return Layers;
    case "workflow":
      return Workflow;
    case "smartphone":
      return Smartphone;
    case "rocket":
      return Rocket;
  }
}

/**
 * Minimalist 3D interactive Book icon/illustration.
 * Clean geometric craft: subtly cracks open on hover, swings smoothly open on click
 * revealing sketched pages inside without visual clutter.
 */
function InteractiveBook({ isOpen, isHovered }: { isOpen: boolean; isHovered: boolean }) {
  const coverAngle = isOpen ? -152 : isHovered ? -22 : 0;

  return (
    <div
      aria-hidden="true"
      className="relative flex h-[4.5rem] w-[5.5rem] shrink-0 items-center justify-center select-none"
      style={{ perspective: "700px" }}
    >
      {/* Subtle grounding shadow */}
      <div
        className={cn(
          "absolute bottom-1 h-2.5 rounded-full bg-primary/20 blur-sm transition-all duration-500",
          isOpen ? "w-20 opacity-90" : "w-14 opacity-60"
        )}
      />

      {/* Book Assembly shifted slightly right when closed so opening stays centered */}
      <div
        className={cn(
          "relative h-14 w-11 transition-transform duration-500 ease-out",
          isOpen ? "translate-x-5" : "translate-x-0"
        )}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Back Cover & Right Page Block */}
        <div className="absolute inset-0 rounded-r-md rounded-l-[2px] border border-primary/40 bg-surface-elevated shadow-md overflow-hidden">
          {/* Crisp minimalist lines drawn onto the right page when opened */}
          <svg viewBox="0 0 44 56" fill="none" className="h-full w-full">
            <rect x="0" y="0" width="3" height="56" fill="var(--primary)" fillOpacity="0.22" />
            <m.path
              d="M9 14 H35 M9 22 H31 M9 30 H34 M9 38 H26"
              stroke="var(--primary-text)"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={false}
              animate={{ pathLength: isOpen ? 1 : 0, opacity: isOpen ? 0.85 : 0 }}
              transition={{ duration: 0.55, delay: isOpen ? 0.18 : 0, ease: EASE_OUT_EXPO }}
            />
            <m.circle
              cx="32"
              cy="45"
              r="3"
              fill="var(--accent)"
              initial={false}
              animate={{ scale: isOpen ? 1 : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.3, delay: isOpen ? 0.38 : 0 }}
            />
          </svg>
        </div>

        {/* Intermediate Fluttering Page Leaf */}
        <m.div
          initial={false}
          animate={{ rotateY: isOpen ? -128 : isHovered ? -10 : 0 }}
          transition={{ duration: 0.58, delay: isOpen ? 0.04 : 0, ease: EASE_OUT_EXPO }}
          className="absolute inset-y-[2px] left-0 right-[2px] origin-left rounded-r-[4px] border border-border-strong bg-background/95 shadow-xs"
          style={{ transformStyle: "preserve-3d", backfaceVisibility: "visible" }}
        />

        {/* Hardcover Front Leaf (rotates open on Y axis from left spine) */}
        <m.div
          initial={false}
          animate={{ rotateY: coverAngle }}
          transition={{ duration: 0.62, ease: EASE_OUT_EXPO }}
          className="absolute inset-0 origin-left rounded-r-md rounded-l-[2px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front Face (Closed Cover) */}
          <div
            className="absolute inset-0 rounded-r-md rounded-l-[2px] border border-primary/50 bg-gradient-to-br from-primary via-primary to-blue-800 dark:from-blue-600 dark:to-blue-900 shadow-md flex flex-col justify-between p-2"
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Spine crease */}
            <span className="absolute inset-y-0 left-1.5 w-[1.5px] bg-white/25" />
            {/* Bookmark ribbon peeking bottom */}
            <span className="absolute -bottom-1.5 right-2.5 h-3 w-1.5 rounded-b-xs bg-cyan-300 shadow-xs" />

            <div className="pl-2 pt-0.5 flex flex-col gap-1">
              <span className="h-[2.5px] w-5 rounded-full bg-white/85" />
              <span className="h-[2px] w-3.5 rounded-full bg-cyan-300/90" />
            </div>

            <div className="pl-2 pb-0.5 flex items-center justify-between">
              <span className="font-mono text-[8px] font-bold tracking-tight text-white/90">
                &lt;/&gt;
              </span>
            </div>
          </div>

          {/* Inside Left Page (Visible when cover swings open!) */}
          <div
            className="absolute inset-0 rounded-l-md rounded-r-[2px] border border-primary/35 bg-surface shadow-inner overflow-hidden"
            style={{
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
            }}
          >
            <svg viewBox="0 0 44 56" fill="none" className="h-full w-full">
              <m.path
                d="M10 16 H32 M10 24 H28 M10 32 H34"
                stroke="var(--muted-foreground)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: isOpen ? 1 : 0, opacity: isOpen ? 0.55 : 0 }}
                transition={{ duration: 0.45, delay: isOpen ? 0.22 : 0, ease: EASE_OUT_EXPO }}
              />
            </svg>
          </div>
        </m.div>
      </div>
    </div>
  );
}

export default function TeachingTimeline() {
  const { language, t } = useLanguage();
  const { reduceMotion } = useAccessibility();

  const [isOpen, setIsOpen] = useState(false);
  const [isBookHovered, setIsBookHovered] = useState(false);
  const [litCount, setLitCount] = useState(0);

  const timelineRef = useRef<HTMLDivElement>(null);
  const fillLineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLLIElement | null)[]>([]);

  // Scroll-driven timeline spine completion active once the Book is opened
  useEffect(() => {
    if (!isOpen) return;
    const container = timelineRef.current;
    if (!container) return;

    if (reduceMotion) {
      if (fillLineRef.current) fillLineRef.current.style.transform = "scaleY(1)";
      queueMicrotask(() => setLitCount(teachingTimelineData.length));
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.72;
      const raw = (triggerY - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.min(Math.max(raw, 0), 1);

      if (fillLineRef.current) {
        fillLineRef.current.style.transform = `scaleY(${clamped})`;
      }

      let count = 0;
      for (let i = 0; i < nodeRefs.current.length; i++) {
        const node = nodeRefs.current[i];
        if (!node) continue;
        if (node.getBoundingClientRect().top <= triggerY) {
          count = i + 1;
        }
      }
      setLitCount((prev) => (prev === count ? prev : count));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    const initTimer = window.setTimeout(updateProgress, 180);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isOpen, reduceMotion]);

  return (
    <div className="mt-12 sm:mt-14">
      {/* Interactive Book Trigger Card */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        onPointerEnter={() => setIsBookHovered(true)}
        onPointerLeave={() => setIsBookHovered(false)}
        aria-expanded={isOpen}
        aria-controls="teaching-journey-timeline"
        className={cn(
          "group w-full text-left rounded-2xl border p-5 sm:p-6 transition-all duration-300 cursor-pointer",
          isOpen
            ? "border-primary/50 bg-surface shadow-md"
            : "surface-card-interactive hover:-translate-y-0.5"
        )}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 sm:gap-5">
            <InteractiveBook isOpen={isOpen} isHovered={isBookHovered} />

            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary-text">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                {t.sections.certifications.teachingSubtitle}
              </span>
              <h3 className="mt-1 text-lg sm:text-xl lg:text-2xl font-extrabold tracking-tight text-foreground group-hover:text-primary-text transition-colors">
                {t.sections.certifications.teachingTitle}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                {language === "es"
                  ? "Presiona el libro para explorar cada asignatura impartida como ayudante y docente (2023 – Actualidad)."
                  : "Tap the book to explore each course taught and mentored as a teaching assistant (2023 – Present)."}
              </p>
            </div>
          </div>

          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300",
              isOpen
                ? "border border-primary/35 bg-primary-soft text-primary-text"
                : "bg-primary text-primary-foreground shadow-sm group-hover:bg-primary-hover"
            )}
          >
            <span>
              {isOpen
                ? t.sections.certifications.closeJourney
                : t.sections.certifications.openJourney}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={cn(
                "h-4 w-4 transition-transform duration-300",
                isOpen && "rotate-180"
              )}
            />
          </span>
        </div>
      </button>

      {/* Collapsible Scroll-Driven Compact Teaching Timeline */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <m.div
            id="teaching-journey-timeline"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            className="overflow-hidden"
          >
            <div ref={timelineRef} className="relative mt-8 pl-9 md:pl-0 py-2">
              {/* Background Track Spine */}
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-[0.9375rem] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-border rounded-full"
              />

              {/* Scroll-Filled Glowing Spine */}
              <div
                ref={fillLineRef}
                aria-hidden="true"
                style={{ transform: "scaleY(0)" }}
                className="absolute top-3 bottom-3 left-[0.9375rem] md:left-1/2 md:-translate-x-1/2 w-[2.5px] origin-top rounded-full bg-gradient-to-b from-primary via-accent to-primary will-change-transform"
              />

              <ol className="space-y-4">
                {teachingTimelineData.map((item, idx) => {
                  const Icon = getCourseIcon(item.iconType);
                  const isLeft = idx % 2 === 0;
                  const isLit = idx < litCount;
                  const isCurrent = Boolean(item.isCurrent);

                  return (
                    <li
                      key={item.id}
                      ref={(el) => {
                        nodeRefs.current[idx] = el;
                      }}
                      className={cn(
                        "relative md:grid md:grid-cols-2 md:gap-10 items-center",
                        isCurrent && "pt-2"
                      )}
                    >
                      {/* Timeline Node Marker */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -left-[1.82rem] md:left-1/2 md:-translate-x-1/2 top-5 md:top-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center rounded-full border-2 transition-all duration-300",
                          isCurrent
                            ? "h-6 w-6 border-accent bg-primary text-white shadow-[0_0_14px_var(--primary)]"
                            : isLit
                              ? "h-4 w-4 border-surface bg-primary shadow-[0_0_10px_var(--primary)] scale-110"
                              : "h-3.5 w-3.5 border-border-strong bg-surface"
                        )}
                      >
                        {isCurrent && <Rocket className="h-3 w-3 text-white" />}
                      </span>

                      {/* Compact Proportional Card (fits content — no huge empty boxes!) */}
                      <m.div
                        initial={{ opacity: 0, y: 14, x: isLeft ? -14 : 14 }}
                        animate={{ opacity: 1, y: 0, x: 0 }}
                        transition={{
                          duration: 0.38,
                          delay: Math.min(idx * 0.055, 0.4),
                          ease: EASE_OUT_EXPO,
                        }}
                        className={cn(
                          "flex",
                          isLeft
                            ? "md:col-start-1 md:justify-end"
                            : "md:col-start-2 md:justify-start"
                        )}
                      >
                        <div
                          className={cn(
                            "group inline-flex w-fit max-w-full sm:max-w-[26rem] items-start gap-3.5 rounded-2xl border px-4 py-3.5 transition-all duration-300 ease-out hover:-translate-y-0.5",
                            isCurrent
                              ? "border-primary/55 bg-gradient-to-br from-primary-soft via-surface to-accent-soft shadow-md"
                              : isLit
                                ? "border-primary/35 bg-surface shadow-sm hover:border-primary/60 hover:shadow-md"
                                : "border-border bg-surface/90 hover:border-primary/40 hover:bg-surface"
                          )}
                        >
                          {/* Representative Course Icon */}
                          <div
                            className={cn(
                              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 mt-0.5",
                              isCurrent
                                ? "border-primary bg-primary text-primary-foreground"
                                : isLit
                                  ? "border-primary/25 bg-primary-soft text-primary-text group-hover:bg-primary group-hover:text-primary-foreground"
                                  : "border-border bg-muted text-muted-foreground group-hover:border-primary/30 group-hover:bg-primary-soft group-hover:text-primary-text"
                            )}
                          >
                            <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
                          </div>

                          <div className="min-w-0 text-left">
                            {/* Year + Explicit Taught/Assistant Tag */}
                            <div className="flex flex-wrap items-center gap-1.5 mb-1">
                              <span
                                className={cn(
                                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-xs font-semibold",
                                  isCurrent
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-primary-soft text-primary-text border border-primary/20"
                                )}
                              >
                                <Calendar className="h-3 w-3" aria-hidden="true" />
                                <span>
                                  {isCurrent && language === "en" ? "Present" : item.period}
                                </span>
                              </span>

                              {!isCurrent && (
                                <span className="text-xs font-medium text-muted-foreground">
                                  &bull; {t.sections.certifications.teachingRoleTag}
                                </span>
                              )}
                            </div>

                            {/* Course Title (+ clean second line when detail exists) */}
                            <h4
                              className={cn(
                                "text-sm sm:text-base font-bold leading-snug transition-colors",
                                isCurrent
                                  ? "text-primary-text"
                                  : "text-foreground group-hover:text-primary-text"
                              )}
                            >
                              {item.course[language]}
                            </h4>

                            {item.detail && (
                              <p className="mt-0.5 text-xs sm:text-sm font-medium text-muted-foreground leading-snug">
                                {item.detail[language]}
                              </p>
                            )}
                          </div>
                        </div>
                      </m.div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
