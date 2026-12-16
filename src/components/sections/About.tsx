"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import {
  personalInfo,
  stats,
  educationInfo,
  specializations,
  aboutPhotos,
} from "@/data/profile";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import StatCard from "@/components/modules/StatCard";
import {
  GraduationCap,
  MapPin,
  Calendar,
  ExternalLink,
  Terminal,
  ChevronDown,
  Lightbulb,
} from "lucide-react";
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from "@/config/motion";
import { cn } from "@/libs/utils";

const PHOTO_INTERVAL_MS = 6500;
const PARAGRAPH_VIEWPORT = {
  once: true,
  amount: 0.45 as const,
  margin: "0px 0px -85px 0px",
};

export default function About() {
  const { language, t } = useLanguage();
  const { reduceMotion } = useAccessibility();
  const [photoIndex, setPhotoIndex] = useState(0);
  const [expandedSpecId, setExpandedSpecId] = useState<string | null>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setTimeout(() => {
      setPhotoIndex((prev) => (prev + 1) % aboutPhotos.length);
    }, PHOTO_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [photoIndex, reduceMotion]);

  const currentPhoto = aboutPhotos[photoIndex];

  const handleCyclePhoto = () => {
    setPhotoIndex((prev) => (prev + 1) % aboutPhotos.length);
  };

  return (
    <section id="about" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index={t.sections.about.index}
          title={t.sections.about.title}
          subtitle={t.sections.about.subtitle}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-start">
          {/* Left Column: Clickable Auto-Rotating Photo + Clickable UCN Degree & Location */}
          <m.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Minimalist Auto-Rotating & Tap-to-Cycle Engineering Photo */}
            <figure className="surface-card overflow-hidden rounded-2xl">
              <button
                type="button"
                onClick={handleCyclePhoto}
                aria-label={
                  language === "es"
                    ? `Cambiar fotografía (${photoIndex + 1} de ${aboutPhotos.length})`
                    : `Next photo (${photoIndex + 1} of ${aboutPhotos.length})`
                }
                className="group relative block aspect-[16/10] w-full overflow-hidden bg-muted text-left cursor-pointer"
              >
                {/* Embedded ultra-minimal top hairline indicators (0px extra space) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 inset-x-3 z-20 flex gap-1.5"
                >
                  {aboutPhotos.map((item, idx) => (
                    <span
                      key={item.src}
                      className={cn(
                        "h-[2.5px] flex-1 rounded-full transition-all duration-300",
                        idx === photoIndex ? "bg-white shadow-xs" : "bg-white/35"
                      )}
                    />
                  ))}
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={currentPhoto.src}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentPhoto.src}
                      alt={currentPhoto.alt[language]}
                      fill
                      quality={85}
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </m.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/25 to-transparent z-10"
                />

                <span className="absolute bottom-3 left-3 right-3 z-20 inline-flex w-fit max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full bg-black/82 px-3 py-1 text-xs font-medium text-white">
                  <Terminal className="h-3.5 w-3.5 text-cyan-300 shrink-0" aria-hidden="true" />
                  <span className="truncate">{currentPhoto.badge[language]}</span>
                </span>
              </button>

              <figcaption className="px-4 py-3 text-xs sm:text-sm text-muted-foreground border-t border-border min-h-[3.5rem] flex items-center">
                <AnimatePresence mode="wait" initial={false}>
                  <m.span
                    key={`cap-${photoIndex}-${language}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                  >
                    {currentPhoto.caption[language]}
                  </m.span>
                </AnimatePresence>
              </figcaption>
            </figure>

            {/* Clickable UCN Engineering Degree + Antofagasta Location */}
            <Card className="p-5 sm:p-6">
              <div className="space-y-4">
                <a
                  href={educationInfo.careerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 rounded-xl transition-colors"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text border border-primary/20 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-foreground leading-snug group-hover:text-primary-text transition-colors">
                        {educationInfo.degree[language]}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {educationInfo.university}
                      </p>
                      <div className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1 font-mono text-xs font-medium text-foreground/85">
                        <Calendar className="h-3.5 w-3.5 text-primary-text" aria-hidden="true" />
                        <span>{educationInfo.year[language]}</span>
                      </div>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 mt-1 text-muted-foreground group-hover:text-primary-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <div className="h-px w-full bg-border" />

                <a
                  href={personalInfo.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl py-1 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent border border-accent/20 transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-sm sm:text-base font-bold text-foreground group-hover:text-primary-text transition-colors">
                      {educationInfo.location}
                    </span>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-muted-foreground group-hover:text-primary-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Card>
          </m.div>

          {/* Right Column: Progressive Scroll-Revealed Narrative + Expandable Plain-Language Specializations */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-5 text-base sm:text-[1.05rem] text-muted-foreground leading-relaxed">
              {language === "es" ? (
                <>
                  <m.p
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={PARAGRAPH_VIEWPORT}
                    transition={{ duration: 0.62, delay: 0.04, ease: EASE_OUT_EXPO }}
                    className="border-l-2 border-primary/30 pl-4 transition-colors duration-300 hover:border-primary/70"
                  >
                    Construyo sistemas{" "}
                    <span className="font-semibold text-primary-text">fullstack en producción</span>{" "}
                    y plataformas de{" "}
                    <span className="font-semibold text-primary-text">análisis de datos e IA</span>{" "}
                    orientadas a automatizar operaciones críticas — desde inspección ferroviaria
                    offline en <strong className="font-semibold text-foreground">FCAB</strong> y
                    gestión de flotas en{" "}
                    <strong className="font-semibold text-foreground">Transportes Yireh</strong>{" "}
                    (+500 servicios) hasta plataformas con ML, RAG, informes y gráficos analíticos.
                  </m.p>

                  <m.p
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={PARAGRAPH_VIEWPORT}
                    transition={{ duration: 0.62, delay: 0.14, ease: EASE_OUT_EXPO }}
                    className="border-l-2 border-primary/30 pl-4 transition-colors duration-300 hover:border-primary/70"
                  >
                    Mi ventaja técnica se sostiene en arquitectura limpia, estándares de calidad y
                    capacidad comprobada de{" "}
                    <span className="font-medium text-foreground underline decoration-primary/45 decoration-2 underline-offset-4">
                      liderazgo técnico y comunicación clara
                    </span>
                    : más de 3 años formando estudiantes en 7 asignaturas de ingeniería y liderando
                    equipos en NASA Space Apps, HackaDISC y GOTA UCN (2× 1° lugar).
                  </m.p>

                  <m.p
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={PARAGRAPH_VIEWPORT}
                    transition={{ duration: 0.62, delay: 0.24, ease: EASE_OUT_EXPO }}
                    className="border-l-2 border-primary/30 pl-4 transition-colors duration-300 hover:border-primary/70"
                  >
                    Complemento el rigor de ingeniería con criterio visual en{" "}
                    <strong className="font-semibold text-foreground">
                      diseño UI/UX, accesibilidad WCAG y visualización efectiva de datos
                    </strong>
                    , convirtiendo requisitos complejos en interfaces claras que respaldan{" "}
                    <span className="font-semibold text-primary-text">
                      decisiones medibles en negocio y operación
                    </span>
                    .
                  </m.p>
                </>
              ) : (
                <>
                  <m.p
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={PARAGRAPH_VIEWPORT}
                    transition={{ duration: 0.62, delay: 0.04, ease: EASE_OUT_EXPO }}
                    className="border-l-2 border-primary/30 pl-4 transition-colors duration-300 hover:border-primary/70"
                  >
                    I engineer{" "}
                    <span className="font-semibold text-primary-text">
                      production fullstack systems
                    </span>{" "}
                    and{" "}
                    <span className="font-semibold text-primary-text">data &amp; AI platforms</span>{" "}
                    built to automate critical operations — from offline-first railway inspection at{" "}
                    <strong className="font-semibold text-foreground">FCAB</strong> and fleet
                    logistics for{" "}
                    <strong className="font-semibold text-foreground">Transportes Yireh</strong>{" "}
                    (500+ services) to citation-grounded ML &amp; RAG applications.
                  </m.p>

                  <m.p
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={PARAGRAPH_VIEWPORT}
                    transition={{ duration: 0.62, delay: 0.14, ease: EASE_OUT_EXPO }}
                    className="border-l-2 border-primary/30 pl-4 transition-colors duration-300 hover:border-primary/70"
                  >
                    My engineering delivery combines clean architecture with proven{" "}
                    <span className="font-medium text-foreground underline decoration-primary/45 decoration-2 underline-offset-4">
                      technical leadership and clear communication
                    </span>
                    : over 3 years mentoring students across 7 core CS courses and serving as Tech
                    Lead at NASA Space Apps, HackaDISC, and GOTA UCN (2× 1st place).
                  </m.p>

                  <m.p
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={PARAGRAPH_VIEWPORT}
                    transition={{ duration: 0.62, delay: 0.24, ease: EASE_OUT_EXPO }}
                    className="border-l-2 border-primary/30 pl-4 transition-colors duration-300 hover:border-primary/70"
                  >
                    I pair systems rigor with precision{" "}
                    <strong className="font-semibold text-foreground">
                      UI/UX craft, WCAG accessibility, and effective data visualization
                    </strong>
                    , turning dense workflows into focused interfaces that drive{" "}
                    <span className="font-semibold text-primary-text">
                      measurable operational impact
                    </span>
                    .
                  </m.p>
                </>
              )}
            </div>

            {/* Interactive Collapsible Areas of Specialization (Plain-Language + Real Examples) */}
            <m.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.58, delay: 0.1, ease: EASE_OUT_EXPO }}
            >
              <Card className="p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2.5">
                    <span className="h-5 w-1 rounded-full bg-primary" aria-hidden="true" />
                    {language === "es" ? "Áreas de especialización" : "Areas of specialization"}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {language === "es"
                      ? "Presiona un área para ver ejemplo"
                      : "Tap an area to see an example"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-start">
                  {specializations.map((item) => {
                    const isExpanded = expandedSpecId === item.id;
                    const panelId = `spec-panel-${item.id}`;
                    return (
                      <div
                        key={item.id}
                        className={cn(
                          "group rounded-xl border transition-all duration-200",
                          isExpanded
                            ? "border-primary/55 bg-primary-soft/55 shadow-[0_0_20px_-6px_rgba(37,99,235,0.35)]"
                            : "border-border bg-muted/40 hover:border-primary/45 hover:bg-primary-soft/40 hover:shadow-[0_0_16px_-6px_rgba(37,99,235,0.3)]"
                        )}
                      >
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                          onClick={() =>
                            setExpandedSpecId((prev) => (prev === item.id ? null : item.id))
                          }
                          className="flex w-full items-center justify-between gap-2.5 px-3.5 py-2.5 text-left cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-2 w-2 shrink-0 rounded-full transition-all duration-200",
                                isExpanded
                                  ? "scale-125 bg-primary shadow-[0_0_8px_rgba(59,130,246,0.8)]"
                                  : "bg-primary/70 group-hover:scale-125 group-hover:bg-primary"
                              )}
                            />
                            <span className="text-sm font-semibold text-foreground/92 leading-snug">
                              {item.title[language]}
                            </span>
                          </span>

                          <ChevronDown
                            aria-hidden="true"
                            className={cn(
                              "h-4 w-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:text-primary-text",
                              isExpanded && "rotate-180 text-primary-text"
                            )}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <m.div
                              id={panelId}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-2.5 border-t border-border/65 px-3.5 pb-3.5 pt-2.5">
                                <p className="text-xs sm:text-[0.8125rem] text-muted-foreground leading-relaxed">
                                  {item.summary[language]}
                                </p>
                                <div className="flex items-start gap-2 rounded-lg border border-primary/20 bg-surface/80 px-2.5 py-2">
                                  <Lightbulb
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-text"
                                    aria-hidden="true"
                                  />
                                  <p className="text-xs text-foreground/90 leading-relaxed">
                                    <span className="font-semibold text-primary-text">
                                      {language === "es" ? "Ejemplo: " : "Example: "}
                                    </span>
                                    {item.example[language]}
                                  </p>
                                </div>
                              </div>
                            </m.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </m.div>
          </div>
        </div>

        {/* Full-Width Architectural Precision Telemetry Strip */}
        <m.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
          className="mt-10 sm:mt-12 overflow-hidden rounded-2xl surface-card"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
            {stats.map((stat, index) => (
              <StatCard key={stat.label.en} stat={stat} index={index} />
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}
