"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { m, AnimatePresence } from "motion/react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { skillsData } from "@/data/profile";
import SectionTitle from "@/components/ui/SectionTitle";
import TechBadge from "@/components/ui/TechBadge";
import {
  Database,
  Layout,
  Settings,
  Server,
  Users,
  Layers,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/libs/utils";
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from "@/config/motion";
import type { SkillCategory } from "@/interfaces";

const CATEGORY_META: Record<
  SkillCategory["id"],
  {
    icon: typeof Layout;
    textClass: string;
    softBgClass: string;
    borderClass: string;
    barClass: string;
    glowClass: string;
  }
> = {
  frontend: {
    icon: Layout,
    textClass: "text-blue-600 dark:text-sky-400",
    softBgClass: "bg-blue-600/12 dark:bg-sky-400/14",
    borderClass: "border-blue-600/50 dark:border-sky-400/50",
    barClass: "bg-blue-600 dark:bg-sky-400",
    glowClass: "shadow-[0_10px_28px_-14px_rgba(37,99,235,0.4)]",
  },
  backend: {
    icon: Server,
    textClass: "text-emerald-700 dark:text-emerald-400",
    softBgClass: "bg-emerald-600/12 dark:bg-emerald-400/14",
    borderClass: "border-emerald-600/50 dark:border-emerald-400/50",
    barClass: "bg-emerald-600 dark:bg-emerald-400",
    glowClass: "shadow-[0_10px_28px_-14px_rgba(16,185,129,0.4)]",
  },
  databases: {
    icon: Database,
    textClass: "text-amber-700 dark:text-amber-400",
    softBgClass: "bg-amber-600/12 dark:bg-amber-400/14",
    borderClass: "border-amber-600/50 dark:border-amber-400/50",
    barClass: "bg-amber-600 dark:bg-amber-400",
    glowClass: "shadow-[0_10px_28px_-14px_rgba(245,158,11,0.4)]",
  },
  tools: {
    icon: Settings,
    textClass: "text-orange-700 dark:text-orange-400",
    softBgClass: "bg-orange-600/12 dark:bg-orange-400/14",
    borderClass: "border-orange-600/50 dark:border-orange-400/50",
    barClass: "bg-orange-600 dark:bg-orange-400",
    glowClass: "shadow-[0_10px_28px_-14px_rgba(234,88,12,0.4)]",
  },
  core: {
    icon: Layers,
    textClass: "text-violet-700 dark:text-violet-400",
    softBgClass: "bg-violet-600/12 dark:bg-violet-400/14",
    borderClass: "border-violet-600/50 dark:border-violet-400/50",
    barClass: "bg-violet-600 dark:bg-violet-400",
    glowClass: "shadow-[0_10px_28px_-14px_rgba(124,58,237,0.4)]",
  },
  soft: {
    icon: Users,
    textClass: "text-rose-700 dark:text-rose-400",
    softBgClass: "bg-rose-600/12 dark:bg-rose-400/14",
    borderClass: "border-rose-600/50 dark:border-rose-400/50",
    barClass: "bg-rose-600 dark:bg-rose-400",
    glowClass: "shadow-[0_10px_28px_-14px_rgba(225,29,72,0.4)]",
  },
};

export default function Skills() {
  const { t, language } = useLanguage();
  const { reduceMotion } = useAccessibility();

  // First category ALWAYS open initially
  const [openSection, setOpenSection] = useState<string>(skillsData[0]?.id || "frontend");
  const [scrollFocusedId, setScrollFocusedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Sequential 1-by-1 spotlight sweep state
  const [spotlight, setSpotlight] = useState<{ categoryId: string; index: number } | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const headerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const sweptCategoriesRef = useRef<Set<string>>(new Set());
  const sweepTimerRef = useRef<number | null>(null);
  const isSectionReachedRef = useRef(false);

  const clearSweep = useCallback(() => {
    if (sweepTimerRef.current !== null) {
      window.clearInterval(sweepTimerRef.current);
      sweepTimerRef.current = null;
    }
    setSpotlight(null);
  }, []);

  const runSequentialSweep = useCallback(
    (categoryId: string) => {
      if (reduceMotion) return;
      if (sweptCategoriesRef.current.has(categoryId)) return;

      const category = skillsData.find((c) => c.id === categoryId);
      if (!category || category.skills.length === 0) return;

      sweptCategoriesRef.current.add(categoryId);
      clearSweep();

      let current = 0;
      setSpotlight({ categoryId, index: 0 });

      // Calm, readable 450ms cadence per skill so each technology visibly shines
      sweepTimerRef.current = window.setInterval(() => {
        current += 1;
        if (current >= category.skills.length) {
          clearSweep();
          return;
        }
        setSpotlight({ categoryId, index: current });
      }, 450);
    },
    [clearSweep, reduceMotion]
  );

  // Trigger initial 1-by-1 sweep ONLY once user actually reaches the Skills section
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting) return;
        isSectionReachedRef.current = true;
        observer.disconnect();
        if (openSection) {
          window.setTimeout(() => runSequentialSweep(openSection), 260);
        }
      },
      { threshold: 0.22, rootMargin: "0px 0px -110px 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [openSection, runSequentialSweep]);

  // Clean up timer on unmount or when reduced motion turns on
  useEffect(() => {
    if (reduceMotion) {
      queueMicrotask(() => clearSweep());
    }
    return () => {
      if (sweepTimerRef.current !== null) {
        window.clearInterval(sweepTimerRef.current);
      }
    };
  }, [reduceMotion, clearSweep]);

  // Deterministic, monotonic scroll-driven highlight (tracks closest header to viewport focal line)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let rafId = 0;
    let isNearViewport = false;

    const updateFocusedRow = () => {
      rafId = 0;
      if (!isNearViewport) return;

      const focalY = window.innerHeight * 0.48;
      let closestId: string | null = null;
      let minDistance = Infinity;

      for (const cat of skillsData) {
        const btn = headerRefs.current[cat.id];
        if (!btn) continue;
        const rect = btn.getBoundingClientRect();
        // Only consider headers currently visible inside viewport
        if (rect.bottom < 64 || rect.top > window.innerHeight - 40) continue;
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - focalY);
        if (dist < minDistance) {
          minDistance = dist;
          closestId = cat.id;
        }
      }

      setScrollFocusedId((prev) => (prev === closestId ? prev : closestId));
    };

    const onScroll = () => {
      if (!isNearViewport || rafId) return;
      rafId = requestAnimationFrame(updateFocusedRow);
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isNearViewport = Boolean(entries[0]?.isIntersecting);
        if (isNearViewport) {
          updateFocusedRow();
        } else {
          setScrollFocusedId(null);
        }
      },
      { rootMargin: "80px 0px 80px 0px", threshold: 0.01 }
    );

    visibilityObserver.observe(section);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleToggleSection = (categoryId: string) => {
    const isCurrentlyOpen = openSection === categoryId;
    if (isCurrentlyOpen) {
      clearSweep();
      setOpenSection("");
      return;
    }

    setOpenSection(categoryId);
    if (isSectionReachedRef.current && !sweptCategoriesRef.current.has(categoryId)) {
      window.setTimeout(() => {
        runSequentialSweep(categoryId);
      }, 280);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-16 sm:py-20 lg:py-24 bg-muted/20 border-y border-border/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-architectural-grid [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_40%,transparent_100%)]"
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index={t.sections.skills.index}
          title={t.sections.skills.title}
          subtitle={t.sections.skills.subtitle}
        />

        <div className="flex flex-col gap-3.5 sm:gap-4">
          {skillsData.map((category, idx) => {
            const meta = CATEGORY_META[category.id];
            const TitleIcon = meta.icon;
            const isOpen = openSection === category.id;
            const isHovered = hoveredId === category.id;
            const isScrollActive = !hoveredId && scrollFocusedId === category.id;
            const isLit = isOpen || isHovered || isScrollActive;

            const panelId = `skills-panel-${category.id}`;
            const headerId = `skills-header-${category.id}`;

            return (
              <m.div
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.48, delay: Math.min(idx * 0.05, 0.25), ease: EASE_OUT_EXPO }}
                onPointerEnter={() => setHoveredId(category.id)}
                onPointerLeave={() =>
                  setHoveredId((prev) => (prev === category.id ? null : prev))
                }
                className={cn(
                  "relative overflow-hidden rounded-2xl border bg-surface transition-all duration-300 ease-out",
                  isLit
                    ? cn(meta.borderClass, meta.glowClass, "bg-surface-elevated/85")
                    : "border-border shadow-xs"
                )}
              >
                {/* Category-colored left indicator rail */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-0 left-0 w-1 transition-all duration-300",
                    meta.barClass,
                    isLit ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"
                  )}
                />

                {/* Accordion Header Button */}
                <button
                  ref={(el) => {
                    headerRefs.current[category.id] = el;
                  }}
                  id={headerId}
                  type="button"
                  onClick={() => handleToggleSection(category.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5 lg:p-6 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <div
                      className={cn(
                        "flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-300",
                        isLit
                          ? cn(meta.softBgClass, meta.textClass, meta.borderClass, "scale-105")
                          : "border-border bg-muted text-muted-foreground"
                      )}
                    >
                      <TitleIcon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <h3
                        className={cn(
                          "text-base sm:text-xl font-bold tracking-tight transition-colors duration-300",
                          isLit ? meta.textClass : "text-foreground"
                        )}
                      >
                        {category.title[language]}
                      </h3>

                      <p className="mt-1 text-xs sm:text-sm text-muted-foreground line-clamp-2 sm:line-clamp-1">
                        {category.summary[language]}
                      </p>
                    </div>
                  </div>

                  {/* Mobile-friendly upfront affordance in category's true color */}
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={cn(
                        "hidden sm:inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-300",
                        isLit
                          ? cn(meta.softBgClass, meta.textClass)
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {isOpen
                        ? t.sections.skills.clickToCollapse
                        : t.sections.skills.clickToExpand}
                    </span>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300",
                        isOpen ? "rotate-180" : "rotate-0",
                        isLit
                          ? cn(meta.softBgClass, meta.textClass, meta.borderClass)
                          : "border-border bg-muted/60 text-muted-foreground"
                      )}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                {/* Mobile visible tap cue when collapsed */}
                {!isOpen && (
                  <div
                    className={cn(
                      "px-4 pb-3 -mt-1.5 sm:hidden flex items-center text-xs font-semibold transition-colors duration-300",
                      isLit ? meta.textClass : "text-muted-foreground"
                    )}
                  >
                    <span>{t.sections.skills.clickToExpand}</span>
                  </div>
                )}

                {/* Expandable Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={panelId}
                      role="region"
                      aria-labelledby={headerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border/80 bg-background/50 p-4 sm:p-5 lg:p-6">
                        <div className="flex flex-wrap gap-2.5 sm:gap-3">
                          {category.skills.map((skill, sIdx) => {
                            const isIlluminated =
                              spotlight?.categoryId === category.id &&
                              spotlight?.index === sIdx;

                            return (
                              <TechBadge
                                key={skill.name.en}
                                name={skill.name}
                                icon={skill.icon}
                                color={skill.color}
                                darkColor={skill.darkColor}
                                isIlluminated={isIlluminated}
                                onPointerEnter={clearSweep}
                                customClass="w-full sm:w-auto"
                              />
                            );
                          })}
                        </div>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
