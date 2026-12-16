"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { EASE_OUT_EXPO } from "@/config/motion";
import { cn } from "@/libs/utils";
import { Layers, Database, Cpu, Layout, ChevronDown } from "lucide-react";

type VizTab = "metrics" | "architecture";

const DISCIPLINE_BARS = [
  {
    id: "fullstack",
    label: { es: "Fullstack Producción", en: "Production Fullstack" },
    metric: "6+ apps",
    ratio: 0.96,
    proof: {
      es: "FCAB (offline ferroviario), Transportes Yireh (+30 conductores), ByG, V&V y MonteCristo.",
      en: "FCAB (offline railway), Transportes Yireh (30+ drivers), ByG, V&V, and MonteCristo.",
    },
  },
  {
    id: "uiux",
    label: { es: "UI/UX & Data Viz", en: "UI/UX & Data Viz" },
    metric: "WCAG AA",
    ratio: 0.92,
    proof: {
      es: "Dashboards predictivos ECharts, prototipado en Figma y accesibilidad adaptativa.",
      en: "Predictive ECharts dashboards, Figma systems, and adaptive WCAG accessibility.",
    },
  },
  {
    id: "ai-data",
    label: { es: "IA, ML & Datos", en: "AI, ML & Data" },
    metric: "Minor DS",
    ratio: 0.85,
    proof: {
      es: "FLARE (+20 estudios NASA PSI, RAG 0 alucinación) y modelos predictivos en HackaDISC.",
      en: "FLARE (20+ NASA PSI studies, zero-hallucination RAG) and HackaDISC ML models.",
    },
  },
  {
    id: "leadership",
    label: { es: "Docencia & Tech Lead", en: "Teaching & Tech Lead" },
    metric: { es: "7 cursos", en: "7 courses" },
    ratio: 0.89,
    proof: {
      es: "3+ años guiando 7 cátedras en UCN y Tech Lead en NASA Space Apps, HackaDISC y GOTA.",
      en: "3+ years teaching 7 CS courses at UCN and Tech Lead at NASA Apps, HackaDISC & GOTA.",
    },
  },
];

const ARCH_LAYERS = [
  {
    id: "ui",
    step: "01",
    title: "UI/UX & WCAG",
    icon: Layout,
    stackItems: ["Figma", "Tailwind", "Motion"],
    detail: {
      es: "Jerarquía perceptiva, accesibilidad WCAG 2.1 AA, offline-first y fluidez móvil (iOS/Android).",
      en: "Perceptual hierarchy, WCAG 2.1 AA accessibility, offline-first UX, and mobile performance.",
    },
  },
  {
    id: "web",
    step: "02",
    title: "Next.js / TS",
    icon: Layers,
    stackItems: ["App Router", "ECharts", "BFF"],
    detail: {
      es: "Tipado estricto, Server Components, compresión en cliente y analítica visual en tiempo real.",
      en: "Strict typing, Server Components, client-side optimization, and live visual analytics.",
    },
  },
  {
    id: "api",
    step: "03",
    title: ".NET / FastAPI",
    icon: Cpu,
    stackItems: ["Clean Arch", "REST", "Auth"],
    detail: {
      es: "Arquitectura limpia, automatización de procesos críticos, seguridad y baja latencia.",
      en: "Clean architecture, critical workflow automation, API security, and low latency.",
    },
  },
  {
    id: "data",
    step: "04",
    title: "SQL / ML / RAG",
    icon: Database,
    stackItems: ["PostgreSQL", "Supabase", "GPR"],
    detail: {
      es: "Modelado relacional, modelos predictivos/clasificadores y copilotos Hybrid RAG con citas literales.",
      en: "Relational modeling, predictive ML classifiers, and citation-grounded Hybrid RAG.",
    },
  },
];

export default function HeroImpactViz() {
  const { language } = useLanguage();
  const { reduceMotion } = useAccessibility();
  const [activeTab, setActiveTab] = useState<VizTab>("metrics");
  const [expandedBarId, setExpandedBarId] = useState<string | null>(null);
  const [expandedLayerId, setExpandedLayerId] = useState<string | null>(null);

  const handleKpiClick = (targetBarId: string) => {
    setActiveTab("metrics");
    setExpandedBarId((prev) => (prev === targetBarId ? null : targetBarId));
  };

  // Smooth measured height transition (eliminates snapping jumps when switching tabs or expanding rows)
  const contentMeasureRef = useRef<HTMLDivElement>(null);
  const [panelHeight, setPanelHeight] = useState<number | "auto">("auto");

  useEffect(() => {
    const el = contentMeasureRef.current;
    if (!el) return;

    const updateHeight = () => {
      const next = el.scrollHeight;
      if (next > 0) setPanelHeight(next);
    };

    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeTab, expandedBarId, expandedLayerId, language]);

  return (
    <div data-no-ripple="true" className="surface-card rounded-2xl p-3.5 sm:p-4">
      {/* Compact Unified Header: Interactive Luminous KPIs alongside Métricas / Arquitectura Switcher */}
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 pb-2.5 border-b border-border">
        <div className="flex items-center gap-1 min-w-0">
          {(
            [
              {
                id: "kpi-services",
                value: 500,
                prefix: "+",
                duration: 900,
                label: language === "es" ? "Servicios prod." : "Live ops",
                targetBarId: "fullstack",
                accent: false,
              },
              {
                id: "kpi-systems",
                value: 10,
                prefix: "+",
                duration: 800,
                label: language === "es" ? "Sistemas éxito" : "Shipped apps",
                targetBarId: "uiux",
                accent: false,
              },
              {
                id: "kpi-awards",
                value: 3,
                prefix: "",
                duration: 700,
                label: language === "es" ? "Premios tech" : "Tech awards",
                targetBarId: "leadership",
                accent: true,
              },
            ] as const
          ).map((kpi, idx) => {
            const isLinkedActive = activeTab === "metrics" && expandedBarId === kpi.targetBarId;
            return (
              <div key={kpi.id} className="flex items-center">
                {idx > 0 && (
                  <span aria-hidden="true" className="mx-0.5 h-6 w-px bg-border/75 shrink-0" />
                )}
                <m.button
                  type="button"
                  onClick={() => handleKpiClick(kpi.targetBarId)}
                  whileHover={reduceMotion ? undefined : { y: -1.5 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  className={cn(
                    "group/kpi rounded-lg border px-2 py-1 text-left transition-all duration-200 cursor-pointer",
                    isLinkedActive
                      ? "border-primary/50 bg-primary-soft/65 shadow-[0_0_16px_-4px_rgba(37,99,235,0.45)]"
                      : "border-transparent hover:border-primary/45 hover:bg-primary-soft/50 hover:shadow-[0_0_16px_-4px_rgba(37,99,235,0.4)]"
                  )}
                >
                  <div
                    className={cn(
                      "font-mono text-sm sm:text-base font-extrabold leading-none transition-all duration-200",
                      kpi.accent || isLinkedActive
                        ? "text-primary-text"
                        : "text-foreground group-hover/kpi:text-primary-text",
                      "group-hover/kpi:drop-shadow-[0_0_10px_rgba(59,130,246,0.45)]"
                    )}
                  >
                    <AnimatedCounter
                      value={kpi.value}
                      prefix={kpi.prefix}
                      duration={kpi.duration}
                    />
                  </div>
                  <p className="mt-0.5 text-[11px] font-medium text-muted-foreground transition-colors group-hover/kpi:text-foreground/90 leading-tight whitespace-nowrap">
                    {kpi.label}
                  </p>
                </m.button>
              </div>
            );
          })}
        </div>

        <div
          role="tablist"
          aria-label={language === "es" ? "Vista de evidencia técnica" : "Technical proof view"}
          className="inline-flex rounded-lg border border-border bg-muted/70 p-0.5 shrink-0"
        >
          {(
            [
              { id: "metrics", label: language === "es" ? "Métricas" : "Metrics" },
              { id: "architecture", label: language === "es" ? "Arquitectura" : "Stack Flow" },
            ] as const
          ).map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`hero-viz-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`hero-viz-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer",
                  isSelected
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isSelected && (
                  <m.span
                    layoutId="hero-viz-tab-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-primary shadow-xs"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Smooth Height-Animated Container */}
      <m.div
        animate={{ height: panelHeight }}
        transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
        className="overflow-hidden"
      >
        <div ref={contentMeasureRef}>
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === "metrics" ? (
              <m.div
                key="metrics"
                id="hero-viz-panel-metrics"
                role="tabpanel"
                aria-labelledby="hero-viz-tab-metrics"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="pt-2"
              >
                {/* Inline Collapsible Luminous Cleveland & McGill Aligned Bars */}
                <div className="space-y-1">
                  {DISCIPLINE_BARS.map((bar, idx) => {
                    const isExpanded = expandedBarId === bar.id;
                    const panelId = `metric-detail-${bar.id}`;
                    return (
                      <m.div
                        key={bar.id}
                        whileHover={reduceMotion ? undefined : { x: 2 }}
                        transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                        className={cn(
                          "group/bar rounded-xl border transition-all duration-200",
                          isExpanded
                            ? "border-primary/50 bg-primary-soft/65 shadow-[0_0_20px_-6px_rgba(37,99,235,0.45)]"
                            : "border-transparent hover:border-primary/40 hover:bg-primary-soft/45 hover:shadow-[0_0_18px_-6px_rgba(37,99,235,0.38)]"
                        )}
                      >
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                          onClick={() =>
                            setExpandedBarId((prev) => (prev === bar.id ? null : bar.id))
                          }
                          className="w-full text-left px-2.5 py-1.5 cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs mb-1">
                            <span
                              className={cn(
                                "font-semibold transition-colors duration-200",
                                isExpanded
                                  ? "text-foreground"
                                  : "text-foreground/85 group-hover/bar:text-foreground"
                              )}
                            >
                              {bar.label[language]}
                            </span>
                            <span className="inline-flex items-center gap-1.5 shrink-0">
                              <span
                                className={cn(
                                  "font-mono font-semibold transition-colors duration-200",
                                  isExpanded
                                    ? "text-primary-text"
                                    : "text-muted-foreground group-hover/bar:text-primary-text"
                                )}
                              >
                                {typeof bar.metric === "string" ? bar.metric : bar.metric[language]}
                              </span>
                              <ChevronDown
                                aria-hidden="true"
                                className={cn(
                                  "h-3.5 w-3.5 text-muted-foreground transition-all duration-200 group-hover/bar:text-primary-text",
                                  isExpanded && "rotate-180 text-primary-text"
                                )}
                              />
                            </span>
                          </div>

                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                            <m.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: bar.ratio }}
                              transition={{
                                duration: 0.55,
                                delay: 0.12 + idx * 0.06,
                                ease: EASE_OUT_EXPO,
                              }}
                              className={cn(
                                "h-full w-full origin-left rounded-full transition-all duration-200",
                                isExpanded
                                  ? "bg-primary shadow-[0_0_10px_rgba(59,130,246,0.65)]"
                                  : "bg-primary/60 group-hover/bar:bg-primary group-hover/bar:shadow-[0_0_10px_rgba(59,130,246,0.55)]"
                              )}
                            />
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <m.div
                              id={panelId}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                              className="overflow-hidden"
                            >
                              <p className="px-2.5 pb-2 pt-0.5 text-xs text-muted-foreground leading-relaxed">
                                {bar.proof[language]}
                              </p>
                            </m.div>
                          )}
                        </AnimatePresence>
                      </m.div>
                    );
                  })}
                </div>
              </m.div>
            ) : (
              <m.div
                key="architecture"
                id="hero-viz-panel-architecture"
                role="tabpanel"
                aria-labelledby="hero-viz-tab-architecture"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="pt-2.5"
              >
                {/* 4 Architecture Layer Cards — Each card's 3 dot-separated subtitle concepts reveal 1 by 1! */}
                <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
                  {ARCH_LAYERS.map((layer, cardIdx) => {
                    const Icon = layer.icon;
                    const isExpanded = expandedLayerId === layer.id;
                    const detailId = `arch-detail-${layer.id}`;

                    return (
                      <m.div
                        key={layer.id}
                        whileHover={reduceMotion ? undefined : { y: -2 }}
                        transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                        className={cn(
                          "group/arch rounded-xl border transition-all duration-200",
                          isExpanded
                            ? "border-primary/60 bg-primary-soft/75 shadow-[0_0_20px_-6px_rgba(37,99,235,0.45)]"
                            : "border-border bg-muted/40 hover:border-primary/50 hover:bg-primary-soft/50 hover:shadow-[0_0_18px_-6px_rgba(37,99,235,0.38)]"
                        )}
                      >
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={detailId}
                          onClick={() =>
                            setExpandedLayerId((prev) => (prev === layer.id ? null : layer.id))
                          }
                          className="w-full p-2.5 text-left cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-1.5 mb-1">
                            <span className="font-mono text-xs font-bold text-primary-text transition-all group-hover/arch:drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]">
                              {layer.step}
                            </span>
                            <div className="flex items-center gap-1">
                              <Icon
                                className={cn(
                                  "h-3.5 w-3.5 transition-all duration-200",
                                  isExpanded
                                    ? "text-primary-text"
                                    : "text-muted-foreground group-hover/arch:text-primary-text group-hover/arch:scale-110"
                                )}
                                aria-hidden="true"
                              />
                              <ChevronDown
                                aria-hidden="true"
                                className={cn(
                                  "h-3 w-3 text-muted-foreground transition-all duration-200 group-hover/arch:text-primary-text",
                                  isExpanded && "rotate-180 text-primary-text"
                                )}
                              />
                            </div>
                          </div>

                          <p className="text-xs font-bold text-foreground leading-tight">
                            {layer.title}
                          </p>

                          {/* 3 Dot-Separated Concepts Revealing 1-by-1 inside each card */}
                          <p className="mt-1 flex flex-wrap items-center gap-x-1 font-mono text-xs text-muted-foreground leading-snug">
                            {layer.stackItems.map((concept, itemIdx) => (
                              <m.span
                                key={concept}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.34,
                                  delay: 0.1 + cardIdx * 0.16 + itemIdx * 0.15,
                                  ease: EASE_OUT_EXPO,
                                }}
                                className="inline-flex items-center gap-1"
                              >
                                {itemIdx > 0 && (
                                  <span className="text-primary-text/80" aria-hidden="true">
                                    &middot;
                                  </span>
                                )}
                                <span>{concept}</span>
                              </m.span>
                            ))}
                          </p>
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <m.div
                              id={detailId}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                              className="overflow-hidden"
                            >
                                <p className="px-2.5 pb-2.5 pt-0.5 text-xs text-muted-foreground leading-relaxed border-t border-border/60 mt-1 pt-2">
                                  {layer.detail[language]}
                                </p>
                              </m.div>
                            )}
                          </AnimatePresence>
                      </m.div>
                    );
                  })}
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </m.div>
    </div>
  );
}
