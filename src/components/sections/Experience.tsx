"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { highlightsData } from "@/data/profile";
import SectionTitle from "@/components/ui/SectionTitle";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Train,
  Code2,
  HeartHandshake,
  Trophy,
  Pickaxe,
  Cpu,
  Star,
} from "lucide-react";
import { cn } from "@/libs/utils";
import type { Highlight } from "@/interfaces";

const getIconComponent = (iconType: Highlight["iconType"]) => {
  switch (iconType) {
    case "train":
      return Train;
    case "code":
      return Code2;
    case "heart":
      return HeartHandshake;
    case "trophy":
      return Trophy;
    case "pickaxe":
      return Pickaxe;
    case "cpu":
      return Cpu;
    default:
      return Star;
  }
};

const TOTAL_ITEMS = highlightsData.length;
// 3 contiguous sets without artificial spacers = pixel-exact bidirectional infinite wrap
const INFINITE_DATA = [...highlightsData, ...highlightsData, ...highlightsData];

export default function Experience() {
  const { language, t } = useLanguage();
  const { reduceMotion, textScale, contrastMode } = useAccessibility();

  const containerRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const metricsRef = useRef({
    setWidth: 0,
    stride: 0,
    firstCenter: 0,
    ready: false,
  });

  const [activeLogicalIndex, setActiveLogicalIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);

  const isHoveringRef = useRef(false);
  const isTouchingRef = useRef(false);
  const manualCooldownUntilRef = useRef(0);
  const subPixelCarryRef = useRef(0);
  const isWrappingRef = useRef(false);

  const isAutoplayActive = !userPaused && !reduceMotion;

  const measureAndPosition = useCallback((recenter: boolean) => {
    const container = containerRef.current;
    if (!container) return;

    const firstCard = container.querySelector<HTMLElement>('[data-slot="0"]');
    const secondCard = container.querySelector<HTMLElement>('[data-slot="1"]');
    const set2FirstCard = container.querySelector<HTMLElement>(`[data-slot="${TOTAL_ITEMS}"]`);

    if (!firstCard || !secondCard || !set2FirstCard) return;

    const stride = secondCard.offsetLeft - firstCard.offsetLeft;
    const setWidth = set2FirstCard.offsetLeft - firstCard.offsetLeft;
    const firstCenter = firstCard.offsetLeft + firstCard.offsetWidth / 2;

    if (stride <= 0 || setWidth <= 0) return;

    metricsRef.current = {
      setWidth,
      stride,
      firstCenter,
      ready: true,
    };

    if (recenter) {
      const targetSlot = TOTAL_ITEMS + activeIndexRef.current;
      const targetCard =
        container.querySelector<HTMLElement>(`[data-slot="${targetSlot}"]`) ?? set2FirstCard;
      const targetLeft =
        targetCard.offsetLeft - (container.clientWidth - targetCard.offsetWidth) / 2;
      container.scrollLeft = Math.max(0, targetLeft);
    }
  }, []);

  const syncActiveAndWrap = useCallback(() => {
    const container = containerRef.current;
    const { setWidth, stride, firstCenter, ready } = metricsRef.current;
    if (!container || !ready || isWrappingRef.current) return;

    // Seamless infinite wrap at BOTH ends (backwards and forwards)
    const minSafe = setWidth * 0.45;
    const maxSafe = setWidth * 1.55;

    if (container.scrollLeft < minSafe) {
      isWrappingRef.current = true;
      container.scrollLeft += setWidth;
      isWrappingRef.current = false;
    } else if (container.scrollLeft > maxSafe) {
      isWrappingRef.current = true;
      container.scrollLeft -= setWidth;
      isWrappingRef.current = false;
    }

    // O(1) active card detection — zero DOM reflow loops!
    const viewportCenter = container.scrollLeft + container.clientWidth / 2;
    const rawSlot = Math.round((viewportCenter - firstCenter) / stride);
    const normalized = ((rawSlot % TOTAL_ITEMS) + TOTAL_ITEMS) % TOTAL_ITEMS;
    activeIndexRef.current = normalized;
    setActiveLogicalIndex((prev) => (prev === normalized ? prev : normalized));
  }, []);

  // Re-measure and recenter active card whenever accessibility text scale changes
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      measureAndPosition(true);
      syncActiveAndWrap();
    });
    return () => cancelAnimationFrame(rafId);
  }, [textScale, measureAndPosition, syncActiveAndWrap]);

  // Initial measurement + ResizeObserver for responsive / text-scale changes
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    measureAndPosition(true);
    syncActiveAndWrap();

    const resizeObserver = new ResizeObserver(() => {
      measureAndPosition(false);
      syncActiveAndWrap();
    });
    resizeObserver.observe(container);

    const onScroll = () => syncActiveAndWrap();
    container.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      resizeObserver.disconnect();
      container.removeEventListener("scroll", onScroll);
    };
  }, [measureAndPosition, syncActiveAndWrap]);

  // Delta-time normalized marquee loop (consistent speed across 60Hz, 90Hz, and 120Hz ProMotion iPhones)
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isAutoplayActive) return;

    let rafId = 0;
    let lastTime = performance.now();
    const SPEED_PX_PER_SEC = 42;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const isBlocked =
        isHoveringRef.current ||
        isTouchingRef.current ||
        now < manualCooldownUntilRef.current ||
        !metricsRef.current.ready;

      if (!isBlocked) {
        subPixelCarryRef.current += SPEED_PX_PER_SEC * dt;
        const wholePx = Math.trunc(subPixelCarryRef.current);
        if (wholePx !== 0) {
          container.scrollLeft += wholePx;
          subPixelCarryRef.current -= wholePx;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isAutoplayActive]);

  const scrollToSlot = useCallback((slotIndex: number) => {
    const container = containerRef.current;
    if (!container) return;
    const card = container.querySelector<HTMLElement>(`[data-slot="${slotIndex}"]`);
    if (!card) return;

    manualCooldownUntilRef.current = performance.now() + 1400;
    const targetLeft = card.offsetLeft - (container.clientWidth - card.offsetWidth) / 2;
    container.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, []);

  const getCurrentNearestSlot = useCallback(() => {
    const container = containerRef.current;
    const { stride, firstCenter, ready } = metricsRef.current;
    if (!container || !ready) return TOTAL_ITEMS + activeIndexRef.current;
    const viewportCenter = container.scrollLeft + container.clientWidth / 2;
    const rawSlot = Math.round((viewportCenter - firstCenter) / stride);
    return Math.min(Math.max(rawSlot, 1), INFINITE_DATA.length - 2);
  }, []);

  const stepBy = useCallback(
    (direction: -1 | 1) => {
      const nearestSlot = getCurrentNearestSlot();
      const targetSlot = Math.min(
        Math.max(nearestSlot + direction, 0),
        INFINITE_DATA.length - 1
      );
      scrollToSlot(targetSlot);
    },
    [getCurrentNearestSlot, scrollToSlot]
  );

  const handleTogglePause = useCallback(() => {
    setUserPaused((prev) => {
      const nextPaused = !prev;
      if (nextPaused) {
        const nearestSlot = getCurrentNearestSlot();
        scrollToSlot(nearestSlot);
      }
      return nextPaused;
    });
  }, [getCurrentNearestSlot, scrollToSlot]);

  const jumpToLogicalIndex = useCallback(
    (logicalIndex: number) => {
      // Jump to middle set for seamless navigation in both directions
      scrollToSlot(TOTAL_ITEMS + logicalIndex);
    },
    [scrollToSlot]
  );

  const getTypeLabel = (type: Highlight["type"]) => {
    const map: Record<Highlight["type"], { es: string; en: string }> = {
      work: { es: "Trabajo", en: "Work" },
      hackathon: { es: "Hackathon", en: "Hackathon" },
      volunteer: { es: "Voluntariado", en: "Volunteer" },
      award: { es: "Premio", en: "Award" },
      program: { es: "Programa", en: "Program" },
    };
    return map[type][language];
  };

  return (
    <section id="experience" className="relative py-16 sm:py-20 lg:py-24 overflow-x-clip">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            index={t.sections.experience.index}
            title={t.sections.experience.title}
            subtitle={t.sections.experience.subtitle}
            className="mb-0"
          />

          {/* Ergonomic Carousel Controls */}
          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
            <span className="font-mono text-xs font-semibold text-muted-foreground bg-muted px-3 py-1.5 rounded-lg border border-border tabular-nums">
              {String(activeLogicalIndex + 1).padStart(2, "0")} /{" "}
              {String(TOTAL_ITEMS).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepBy(-1)}
                aria-label={t.sections.experience.prev}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground hover:border-primary/50 hover:bg-primary-soft hover:text-primary-text transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              {!reduceMotion && (
                <button
                  type="button"
                  onClick={handleTogglePause}
                  aria-label={
                    userPaused ? t.sections.experience.play : t.sections.experience.pause
                  }
                  title={userPaused ? t.sections.experience.play : t.sections.experience.pause}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground hover:border-primary/50 hover:bg-primary-soft hover:text-primary-text transition-colors cursor-pointer"
                >
                  {userPaused ? (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => stepBy(1)}
                aria-label={t.sections.experience.next}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground hover:border-primary/50 hover:bg-primary-soft hover:text-primary-text transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-muted-foreground">
          {t.sections.experience.hint}
        </p>
      </div>

      {/* Seamless Infinite Carousel Track */}
      <div className="relative mt-6">
        {/* Soft edge fades on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 left-0 z-10 w-16 lg:w-24 bg-gradient-to-r from-background to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 right-0 z-10 w-16 lg:w-24 bg-gradient-to-l from-background to-transparent"
        />

        <div
          ref={containerRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={t.sections.experience.title}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              stepBy(-1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              stepBy(1);
            }
          }}
          onMouseEnter={() => {
            isHoveringRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveringRef.current = false;
          }}
          onFocus={() => {
            isHoveringRef.current = true;
          }}
          onBlur={() => {
            isHoveringRef.current = false;
          }}
          onTouchStart={() => {
            isTouchingRef.current = true;
          }}
          onTouchEnd={() => {
            isTouchingRef.current = false;
            manualCooldownUntilRef.current = performance.now() + 1400;
          }}
          className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto px-4 py-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing"
        >
          {INFINITE_DATA.map((item, slotIndex) => {
            const Icon = getIconComponent(item.iconType);
            const logicalIndex = slotIndex % TOTAL_ITEMS;
            const isActive = activeLogicalIndex === logicalIndex;
            const isMiddleSet = slotIndex >= TOTAL_ITEMS && slotIndex < TOTAL_ITEMS * 2;

            return (
              <article
                key={`${item.id}-${slotIndex}`}
                data-slot={slotIndex}
                aria-hidden={!isMiddleSet}
                onClick={() => scrollToSlot(slotIndex)}
                className="shrink-0 w-[84vw] max-w-[26rem] sm:w-[25rem] md:w-[27rem] flex cursor-pointer"
              >
                <div
                  className={cn(
                    "flex w-full min-h-[29.5rem] flex-col overflow-hidden rounded-2xl border bg-surface transition-[transform,opacity,border-color,box-shadow] duration-300 ease-out group",
                    isActive
                      ? "scale-100 opacity-100 border-primary/50 shadow-xl ring-1 ring-primary/15"
                      : contrastMode === "high"
                        ? "scale-[0.97] opacity-90 hover:opacity-100 border-border-strong shadow-sm"
                        : "scale-[0.96] opacity-70 hover:opacity-95 border-border shadow-sm"
                  )}
                >
                  {/* Card Media */}
                  <div className="relative h-48 sm:h-52 w-full shrink-0 overflow-hidden bg-muted">
                    <Image
                      src={item.image}
                      alt={item.title[language]}
                      fill
                      quality={75}
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 84vw, 430px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
                    />

                    {/* Type Badge (solid high-contrast pill — zero backdrop-blur repaint overhead on iOS!) */}
                    <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/90 px-3 py-1 text-xs font-semibold text-white">
                      <Icon className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                      <span>{getTypeLabel(item.type)}</span>
                    </div>

                    {/* Period Badge */}
                    <div className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-slate-950/90 px-2.5 py-1 font-mono text-xs font-medium text-slate-100">
                      <Calendar className="h-3 w-3 text-sky-300" aria-hidden="true" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  {/* Card Body (Flexible height so 125% accessibility scale never clips!) */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3
                      className={cn(
                        "text-lg sm:text-xl font-bold leading-snug transition-colors",
                        isActive ? "text-primary-text" : "text-foreground group-hover:text-primary-text"
                      )}
                    >
                      {item.title[language]}
                    </h3>

                    <p className="mt-1 text-sm font-semibold text-foreground/80">
                      {item.role[language]}
                    </p>

                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                      {item.description[language]}
                    </p>

                    {/* Hard & Soft Skill Tags expressed in this experience */}
                    {item.tags.length > 0 && (
                      <div className="mt-4 pt-3.5 border-t border-border/80 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag.en}
                            className="inline-flex items-center rounded-md border border-primary/20 bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary-text"
                          >
                            {tag[language]}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Progress Dots */}
      <div className="mx-auto mt-3 flex max-w-7xl items-center justify-center gap-1.5 px-4">
        {highlightsData.map((item, idx) => {
          const isCurrent = activeLogicalIndex === idx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpToLogicalIndex(idx)}
              aria-label={`${idx + 1}: ${item.title[language]}`}
              aria-current={isCurrent ? "true" : undefined}
              className="flex h-7 items-center justify-center px-0.5 cursor-pointer"
            >
              <span
                className={cn(
                  "block h-2 rounded-full transition-all duration-300",
                  isCurrent
                    ? "w-7 bg-primary"
                    : "w-2 bg-border-strong hover:bg-primary/60"
                )}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
