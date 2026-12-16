"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { useLanguage } from "@/contexts/LanguageContext";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { EASE_OUT_EXPO } from "@/config/motion";
import { cn } from "@/libs/utils";
import { Activity, Layers, Database, Cpu, Layout } from "lucide-react";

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
    metric: "7 cursos",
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
    stack: "Figma · Tailwind · Motion",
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
    stack: "App Router · ECharts · BFF",
    detail: {
      es: "Tipado estricto, Server Components, compresión en cliente y visualizaciones de datos en tiempo real.",
      en: "Strict typing, Server Components, client-side media optimization, and live analytics views.",
    },
  },
  {
    id: "api",
    step: "03",
    title: ".NET / FastAPI",
    icon: Cpu,
    stack: "Clean Arch · REST · Auth",
    detail: {
      es: "Arquitecturas limpias, automatización de flujos críticos, seguridad y baja latencia.",
      en: "Clean architecture, critical workflow automation, API security, and low latency.",
    },
  },
  {
    id: "data",
    step: "04",
    title: "SQL / ML / RAG",
    icon: Database,
    stack: "PostgreSQL · Supabase · GPR",
    detail: {
      es: "Modelado relacional, modelos predictivos/clasificadores y copilotos RAG con citas verificables.",
      en: "Relational modeling, predictive ML classifiers, and verifiable citation-grounded RAG.",
    },
  },
];

export default function HeroImpactViz() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<VizTab>("metrics");
  const [activeBarId, setActiveBarId] = useState<string>(DISCIPLINE_BARS[0].id);
  const [activeLayerId, setActiveLayerId] = useState<string>(ARCH_LAYERS[0].id);

  const selectedBar =
    DISCIPLINE_BARS.find((b) => b.id === activeBarId) ?? DISCIPLINE_BARS[0];
  const selectedLayer =
    ARCH_LAYERS.find((l) => l.id === activeLayerId) ?? ARCH_LAYERS[0];

  return (
    <div className="surface-card rounded-2xl p-4 sm:p-5">
      {/* Header + Segmented Pill Switcher */}
      <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-border">
        <div className="flex items-center gap-2 min-w-0">
          <Activity className="h-3.5 w-3.5 text-primary-text shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground truncate">
            {language === "es" ? "Evidencia en vivo" : "Live Proof"}
          </span>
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
            className="pt-3.5"
          >
            {/* 3 Verified CV Proof Numbers (fluid down to 360px + 125% scale) */}
            <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2 pb-3.5 border-b border-border text-left">
              <div className="rounded-xl bg-muted/45 px-2.5 py-2 border border-border/60 min-w-0">
                <div className="font-mono text-base sm:text-lg font-extrabold text-foreground leading-none">
                  <AnimatedCounter value={500} prefix="+" duration={900} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground leading-tight break-words">
                  {language === "es" ? "Servicios prod." : "Live ops"}
                </p>
              </div>

              <div className="rounded-xl bg-muted/45 px-2.5 py-2 border border-border/60 min-w-0">
                <div className="font-mono text-base sm:text-lg font-extrabold text-foreground leading-none">
                  <AnimatedCounter value={10} prefix="+" duration={800} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground leading-tight break-words">
                  {language === "es" ? "Sistemas éxito" : "Shipped apps"}
                </p>
              </div>

              <div className="rounded-xl bg-muted/45 px-2.5 py-2 border border-border/60 min-w-0">
                <div className="font-mono text-base sm:text-lg font-extrabold text-primary-text leading-none">
                  2× 1°
                </div>
                <p className="mt-1 text-xs text-muted-foreground leading-tight break-words">
                  {language === "es" ? "GOTA + NASA 4°" : "GOTA + NASA 4th"}
                </p>
              </div>
            </div>

            {/* Cleveland & McGill Aligned Length Encoding Interactive Chart */}
            <div className="mt-3 space-y-2">
              {DISCIPLINE_BARS.map((bar, idx) => {
                const isActive = bar.id === selectedBar.id;
                return (
                  <button
                    key={bar.id}
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveBarId(bar.id)}
                    onFocus={() => setActiveBarId(bar.id)}
                    onClick={() => setActiveBarId(bar.id)}
                    className={cn(
                      "w-full text-left rounded-lg px-2 py-1.5 transition-colors cursor-pointer",
                      isActive ? "bg-primary-soft/75" : "hover:bg-muted/50"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs mb-1">
                      <span
                        className={cn(
                          "font-semibold transition-colors",
                          isActive ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {bar.label[language]}
                      </span>
                      <span
                        className={cn(
                          "font-mono font-semibold",
                          isActive ? "text-primary-text" : "text-muted-foreground"
                        )}
                      >
                        {bar.metric}
                      </span>
                    </div>

                    {/* Common-baseline length-encoded bar */}
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <m.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: bar.ratio }}
                        transition={{
                          duration: 0.55,
                          delay: 0.14 + idx * 0.06,
                          ease: EASE_OUT_EXPO,
                        }}
                        className={cn(
                          "h-full w-full origin-left rounded-full transition-colors duration-200",
                          isActive ? "bg-primary" : "bg-primary/45"
                        )}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Contextual Real Proof Readout */}
            <div
              aria-live="polite"
              className="mt-3 rounded-xl border border-border bg-background/70 px-3 py-2 text-xs text-muted-foreground leading-relaxed min-h-[3.1rem] flex items-center"
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.p
                  key={`${selectedBar.id}-${language}`}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.18 }}
                >
                  {selectedBar.proof[language]}
                </m.p>
              </AnimatePresence>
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
            className="pt-3.5"
          >
            {/* Interactive 4-Layer System Architecture Flow */}
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
              {ARCH_LAYERS.map((layer) => {
                const Icon = layer.icon;
                const isActive = layer.id === selectedLayer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveLayerId(layer.id)}
                    onFocus={() => setActiveLayerId(layer.id)}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={cn(
                      "rounded-xl border p-2.5 text-left transition-all duration-200 cursor-pointer",
                      isActive
                        ? "border-primary/55 bg-primary-soft/80 shadow-xs"
                        : "border-border bg-muted/40 hover:border-border-strong hover:bg-muted/70"
                    )}
                  >
                    <div className="flex items-center justify-between gap-1.5 mb-1">
                      <span className="font-mono text-xs font-bold text-primary-text">
                        {layer.step}
                      </span>
                      <Icon
                        className={cn(
                          "h-3.5 w-3.5 transition-colors",
                          isActive ? "text-primary-text" : "text-muted-foreground"
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs font-bold text-foreground leading-tight">
                      {layer.title}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground truncate">
                      {layer.stack}
                    </p>
                  </button>
                );
              })}
            </div>

            <div
              aria-live="polite"
              className="mt-3 rounded-xl border border-border bg-background/70 px-3 py-2.5 text-xs text-muted-foreground leading-relaxed min-h-[3.75rem] flex items-center"
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.p
                  key={`${selectedLayer.id}-${language}`}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.18 }}
                >
                  {selectedLayer.detail[language]}
                </m.p>
              </AnimatePresence>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
