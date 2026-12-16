"use client";

import { useState } from "react";
import { m, AnimatePresence } from "motion/react";
import { useLanguage } from "@/contexts/LanguageContext";
import { certificationsData } from "@/data/profile";
import SectionTitle from "@/components/ui/SectionTitle";
import TeachingTimeline from "@/components/modules/TeachingTimeline";
import {
  Award,
  BookOpen,
  Calendar,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  Sparkles,
  Briefcase,
} from "lucide-react";
import { cn } from "@/libs/utils";
import { EASE_OUT_EXPO, SECTION_REVEAL, VIEWPORT_ONCE } from "@/config/motion";
import type { CertificationType } from "@/interfaces";

export default function Certifications() {
  const { language, t } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const getIcon = (type: CertificationType) => {
    switch (type) {
      case "education":
        return <GraduationCap className="h-5 w-5" aria-hidden="true" />;
      case "course":
        return <BookOpen className="h-5 w-5" aria-hidden="true" />;
      case "program":
        return <Award className="h-5 w-5" aria-hidden="true" />;
      case "work":
        return <Briefcase className="h-5 w-5" aria-hidden="true" />;
      default:
        return <Award className="h-5 w-5" aria-hidden="true" />;
    }
  };

  const getTypeLabel = (type: CertificationType) => {
    const labels: Record<CertificationType, { es: string; en: string }> = {
      education: { es: "Educación", en: "Education" },
      course: { es: "Curso", en: "Course" },
      program: { es: "Programa", en: "Program" },
      certification: { es: "Certificación", en: "Certification" },
      work: { es: "Experiencia Laboral", en: "Work Experience" },
    };
    return labels[type][language];
  };

  return (
    <section id="certifications" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index={t.sections.certifications.index}
          title={t.sections.certifications.title}
          subtitle={t.sections.certifications.subtitle}
        />

        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2 items-start">
          {certificationsData.map((cert, index) => {
            const isExpanded = expandedIds.has(cert.id);
            const panelId = `cert-desc-${cert.id}`;

            return (
              <m.div
                key={cert.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.48,
                  delay: (index % 2) * 0.08,
                  ease: EASE_OUT_EXPO,
                }}
              >
                <article
                  className={cn(
                    "surface-card-interactive relative overflow-hidden rounded-2xl",
                    isExpanded && "border-primary/45 shadow-md"
                  )}
                >
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div
                        className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors",
                          isExpanded
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-primary/20 bg-primary-soft text-primary-text"
                        )}
                      >
                        {getIcon(cert.type)}
                      </div>

                      {/* Header Summary: Title, Issuer (blue), Date, Category Badge, External Link */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => toggleItem(cert.id)}
                            aria-expanded={isExpanded}
                            aria-controls={panelId}
                            className="text-left group cursor-pointer focus-visible:outline-none"
                          >
                            <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug group-hover:text-primary-text transition-colors">
                              {cert.title[language]}
                            </h3>
                          </button>

                          {cert.link && (
                            <a
                              href={cert.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${t.sections.certifications.openExternal}: ${cert.title[language]}`}
                              title={t.sections.certifications.openExternal}
                              className="group/ext inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-muted-foreground hover:border-primary/40 hover:bg-primary-soft hover:text-primary-text transition-colors"
                            >
                              <ExternalLink
                                className="h-4 w-4 transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>

                        {/* Origin / Issuer in primary blue */}
                        <p className="mt-1 text-sm font-semibold text-primary-text">
                          {cert.issuer}
                        </p>

                        {/* Metadata row: Date + Category Badge + Expand Trigger */}
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                              <Calendar className="h-3.5 w-3.5 text-primary-text" aria-hidden="true" />
                              <span>{cert.date}</span>
                            </span>

                            <span className="inline-flex items-center rounded-md border border-border bg-muted px-2.5 py-0.5 text-xs font-semibold text-foreground/80">
                              {getTypeLabel(cert.type)}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleItem(cert.id)}
                            aria-expanded={isExpanded}
                            aria-controls={panelId}
                            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-primary-text hover:bg-primary-soft transition-colors cursor-pointer"
                          >
                            <span>
                              {isExpanded
                                ? t.sections.certifications.hideDetails
                                : t.sections.certifications.viewDetails}
                            </span>
                            <ChevronDown
                              aria-hidden="true"
                              className={cn(
                                "h-3.5 w-3.5 transition-transform duration-200",
                                isExpanded && "rotate-180"
                              )}
                            />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Collapsible Description */}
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
                          <div className="mt-4 pt-4 border-t border-border/80 text-sm text-muted-foreground leading-relaxed">
                            {cert.description[language]}
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                </article>
              </m.div>
            );
          })}
        </div>

        {/* Scroll-Driven Animated Teaching & Assistantships Timeline */}
        <TeachingTimeline />

        {/* Continuous Learning Footer Card */}
        <m.div
          {...SECTION_REVEAL}
          className="mt-12 rounded-2xl border border-dashed border-primary/35 bg-primary-soft/60 p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-surface text-primary-text shadow-sm">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-base font-bold text-foreground">
              {language === "es" ? "En Aprendizaje Continuo" : "Continuous Learning"}
            </h4>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {language === "es"
                ? "Actualizando constantemente arquitectura, herramientas de IA, rendimiento web y estándares de calidad."
                : "Continuously sharpening software architecture, AI tooling, web performance, and engineering standards."}
            </p>
          </div>
        </m.div>
      </div>
    </section>
  );
}
