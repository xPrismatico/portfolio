"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { cn } from "@/libs/utils";

interface TechItem {
  name: string;
  icon: string;
  invertInDark?: boolean;
}

const MARQUEE_TECHS: TechItem[] = [
  { name: "Next.js", icon: "/icons/nextjs-icon.svg", invertInDark: true },
  { name: "React", icon: "/icons/react.svg" },
  { name: "TypeScript", icon: "/icons/typescript-icon.svg" },
  { name: ".NET", icon: "/icons/dotnet.svg" },
  { name: "FastAPI", icon: "/icons/fastapi.svg" },
  { name: "Python", icon: "/icons/python.svg" },
  { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
  { name: "Supabase", icon: "/icons/supabase.svg" },
  { name: "Tailwind CSS", icon: "/icons/tailwind.svg" },
  { name: "Apache ECharts", icon: "/icons/echarts.svg" },
  { name: "Figma", icon: "/icons/figma.svg" },
  { name: "Angular", icon: "/icons/angular.svg" },
  { name: "Ionic", icon: "/icons/ionic-icon.svg" },
  { name: "Java", icon: "/icons/java.svg" },
  { name: "C#", icon: "/icons/CSharp.svg" },
  { name: "Unity", icon: "/icons/unity.svg", invertInDark: true },
  { name: "Microsoft 365", icon: "/icons/microsoft365.svg" },
];

const SET_LEN = MARQUEE_TECHS.length;
const TRIPLE_TECHS = [...MARQUEE_TECHS, ...MARQUEE_TECHS, ...MARQUEE_TECHS];

export default function TechMarquee() {
  const { language } = useLanguage();
  const { reduceMotion } = useAccessibility();

  const trackRef = useRef<HTMLDivElement>(null);
  const setWidthRef = useRef(0);
  const isWrappingRef = useRef(false);
  const isHoveringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const isTouchingRef = useRef(false);
  const cooldownUntilRef = useRef(0);
  const carryRef = useRef(0);

  // Mouse drag tracking
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);

  const [isPaused, setIsPaused] = useState(false);
  const [isGrabbing, setIsGrabbing] = useState(false);

  const measure = useCallback((centerInitially: boolean) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>('[data-tech-slot="0"]');
    const secondSet = el.querySelector<HTMLElement>(`[data-tech-slot="${SET_LEN}"]`);
    if (!first || !secondSet) return;

    const w = secondSet.offsetLeft - first.offsetLeft;
    if (w <= 0) return;
    setWidthRef.current = w;

    if (centerInitially && el.scrollLeft < w * 0.25) {
      el.scrollLeft = w;
    }
  }, []);

  const keepInfiniteBounds = useCallback(() => {
    const el = trackRef.current;
    const w = setWidthRef.current;
    if (!el || w <= 0 || isWrappingRef.current) return;

    if (el.scrollLeft < w * 0.4) {
      isWrappingRef.current = true;
      el.scrollLeft += w;
      isWrappingRef.current = false;
    } else if (el.scrollLeft > w * 1.6) {
      isWrappingRef.current = true;
      el.scrollLeft -= w;
      isWrappingRef.current = false;
    }
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const el = trackRef.current;
    if (!el) return;

    measure(true);
    const ro = new ResizeObserver(() => measure(false));
    ro.observe(el);

    el.addEventListener("scroll", keepInfiniteBounds, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", keepInfiniteBounds);
    };
  }, [reduceMotion, measure, keepInfiniteBounds]);

  // Smooth frame-delta autoplay (identical speed on 60Hz/90Hz/120Hz displays)
  useEffect(() => {
    if (reduceMotion || isPaused) return;
    const el = trackRef.current;
    if (!el) return;

    let rafId = 0;
    let last = performance.now();
    const SPEED_PX_PER_SEC = 38;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const blocked =
        isHoveringRef.current ||
        isDraggingRef.current ||
        isTouchingRef.current ||
        now < cooldownUntilRef.current ||
        setWidthRef.current <= 0;

      if (!blocked) {
        carryRef.current += SPEED_PX_PER_SEC * dt;
        const px = Math.trunc(carryRef.current);
        if (px !== 0) {
          el.scrollLeft += px;
          carryRef.current -= px;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reduceMotion, isPaused]);

  // Mouse click-and-drag support (native touch works automatically on mobile!)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = trackRef.current;
    if (!el) return;

    isDraggingRef.current = true;
    setIsGrabbing(true);
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || e.pointerType !== "mouse") return;
    const el = trackRef.current;
    if (!el) return;

    const dx = e.clientX - dragStartXRef.current;
    el.scrollLeft = dragStartScrollRef.current - dx;
    keepInfiniteBounds();
  };

  const endMouseDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsGrabbing(false);
    cooldownUntilRef.current = performance.now() + 900;
    try {
      trackRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture was already released
    }
  };

  const renderPill = (tech: TechItem, key: string, slotIndex?: number) => (
    <div
      key={key}
      data-tech-slot={slotIndex}
      tabIndex={slotIndex === undefined || (slotIndex >= SET_LEN && slotIndex < SET_LEN * 2) ? 0 : -1}
      aria-hidden={slotIndex !== undefined && (slotIndex < SET_LEN || slotIndex >= SET_LEN * 2)}
      className="group/tech shrink-0 inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface/90 px-4 py-2.5 transition-all duration-250 ease-out hover:scale-110 hover:border-primary/50 hover:bg-surface hover:shadow-md focus-visible:scale-105 select-none"
    >
      <Image
        src={tech.icon}
        alt=""
        aria-hidden="true"
        width={20}
        height={20}
        draggable={false}
        className={cn(
          "h-5 w-5 object-contain pointer-events-none transition-all duration-300",
          "grayscale opacity-75 group-hover/tech:grayscale-0 group-hover/tech:opacity-100 group-focus-visible/tech:grayscale-0 group-focus-visible/tech:opacity-100",
          tech.invertInDark
            ? "dark:invert"
            : "dark:brightness-125 group-hover/tech:dark:brightness-100"
        )}
      />
      <span className="text-xs sm:text-sm font-semibold text-muted-foreground transition-colors duration-200 group-hover/tech:text-foreground whitespace-nowrap">
        {tech.name}
      </span>
    </div>
  );

  return (
    <section
      aria-label={language === "es" ? "Tecnologías principales" : "Core technologies"}
      className="relative border-y border-border/70 bg-surface/40 py-5 sm:py-6 overflow-x-clip"
    >
      <div className="mx-auto mb-3.5 flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {language === "es" ? "Stack en producción" : "Production Stack"}
          </span>
          {!reduceMotion && (
            <span className="hidden sm:inline text-xs text-muted-foreground/75">
              &middot; {language === "es" ? "Arrastra para explorar" : "Drag to explore"}
            </span>
          )}
        </div>

        {!reduceMotion && (
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            aria-label={
              isPaused
                ? language === "es"
                  ? "Reanudar carrusel de tecnologías"
                  : "Resume technology carousel"
                : language === "es"
                  ? "Pausar carrusel de tecnologías"
                  : "Pause technology carousel"
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="h-3 w-3 text-primary-text" aria-hidden="true" />
                <span>{language === "es" ? "Reanudar" : "Play"}</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3 text-primary-text" aria-hidden="true" />
                <span>{language === "es" ? "Pausar" : "Pause"}</span>
              </>
            )}
          </button>
        )}
      </div>

      {reduceMotion ? (
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2.5 px-4 sm:px-6 lg:px-8">
          {MARQUEE_TECHS.map((tech) => renderPill(tech, tech.name))}
        </div>
      ) : (
        <div data-no-ripple="true" className="relative w-full">
          {/* Soft edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-background to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-background to-transparent"
          />

          <div
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endMouseDrag}
            onPointerCancel={endMouseDrag}
            onMouseEnter={() => {
              isHoveringRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveringRef.current = false;
            }}
            onTouchStart={() => {
              isTouchingRef.current = true;
            }}
            onTouchEnd={() => {
              isTouchingRef.current = false;
              cooldownUntilRef.current = performance.now() + 1100;
            }}
            className={cn(
              "flex items-center gap-3 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden select-none",
              isGrabbing ? "cursor-grabbing" : "cursor-grab"
            )}
          >
            {TRIPLE_TECHS.map((tech, idx) => renderPill(tech, `${tech.name}-${idx}`, idx))}
          </div>
        </div>
      )}
    </section>
  );
}
