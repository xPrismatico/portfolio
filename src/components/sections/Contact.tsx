"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { useLanguage } from "@/contexts/LanguageContext";
import { personalInfo, projectsData, socialLinks, stats } from "@/data/profile";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import CopyButton from "@/components/modules/CopyButton";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import {
  AnimatedDownloadIcon,
  AnimatedMailIcon,
  AnimatedPhoneIcon,
} from "@/components/ui/AnimatedIcons";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { MessageCircle, ExternalLink, Layers } from "lucide-react";
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from "@/config/motion";

const CONTACT_TECHS = [
  "Next.js",
  "React",
  "TypeScript",
  ".NET",
  "FastAPI",
  "Python",
  "PostgreSQL",
  "Figma",
  "Machine Learning",
  "Unity",
];

export default function Contact() {
  const { language, t } = useLanguage();
  const { reduceMotion } = useAccessibility();

  // Rapid Project Showcase Reel inside "¿Listo para colaborar?"
  const [previewIdx, setPreviewIdx] = useState(0);
  const [previewPaused, setPreviewPaused] = useState(false);

  useEffect(() => {
    if (reduceMotion || previewPaused) return;
    const timer = window.setInterval(() => {
      setPreviewIdx((prev) => (prev + 1) % projectsData.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [reduceMotion, previewPaused]);

  const activePreview = projectsData[previewIdx];

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-20 lg:py-24 bg-muted/20 border-t border-border/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index={t.sections.contact.index}
          title={t.sections.contact.title}
          subtitle={t.sections.contact.subtitle}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 items-stretch">
          {/* Left Column: Direct Contact Channels */}
          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 flex flex-col gap-5"
          >
            <Card className="flex-1 flex flex-col justify-between p-5 sm:p-7">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-5">
                  {language === "es" ? "Canales Directos" : "Direct Channels"}
                </h3>

                <div className="space-y-3">
                  {/* Email with Opening Envelope Icon */}
                  <div className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background/70 p-3.5 transition-colors hover:border-primary/45 hover:bg-surface-elevated">
                    <a
                      href={`mailto:${personalInfo.contact.email}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 flex-1 items-center gap-3.5"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary-soft text-primary-text">
                        <AnimatedMailIcon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-muted-foreground">
                          {language === "es" ? "Correo Electrónico" : "Email"}
                        </p>
                        <p className="text-sm sm:text-base font-bold text-foreground truncate group-hover:text-primary-text transition-colors">
                          {personalInfo.contact.email}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <CopyButton textToCopy={personalInfo.contact.email} />
                      <a
                        href={`mailto:${personalInfo.contact.email}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={language === "es" ? "Enviar correo" : "Send email"}
                        title={language === "es" ? "Enviar correo" : "Send email"}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted/60 text-muted-foreground hover:border-primary/40 hover:bg-primary-soft hover:text-primary-text transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background/70 p-3.5 transition-colors hover:border-success/45 hover:bg-surface-elevated">
                    <a
                      href={personalInfo.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 flex-1 items-center gap-3.5"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-success/25 bg-success-soft text-success">
                        <MessageCircle
                          className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-muted-foreground">
                          {language === "es" ? "WhatsApp Directo" : "Direct WhatsApp"}
                        </p>
                        <p className="text-sm sm:text-base font-bold text-foreground truncate group-hover:text-success transition-colors">
                          {personalInfo.contact.phone}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <CopyButton textToCopy={personalInfo.contact.phone} />
                      <a
                        href={personalInfo.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={language === "es" ? "Abrir WhatsApp" : "Open WhatsApp"}
                        title={language === "es" ? "Abrir WhatsApp" : "Open WhatsApp"}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted/60 text-muted-foreground hover:border-success/40 hover:bg-success-soft hover:text-success transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Phone Call with Tilting Ringing Icon */}
                  <div className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background/70 p-3.5 transition-colors hover:border-accent/45 hover:bg-surface-elevated">
                    <a
                      href={personalInfo.contact.phoneUrl}
                      className="flex min-w-0 flex-1 items-center gap-3.5"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent">
                        <AnimatedPhoneIcon />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-muted-foreground">
                          {language === "es" ? "Llamada Telefónica" : "Phone Call"}
                        </p>
                        <p className="text-sm sm:text-base font-bold text-foreground truncate group-hover:text-accent transition-colors">
                          {personalInfo.contact.phone}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <CopyButton textToCopy={personalInfo.contact.phone} />
                      <a
                        href={personalInfo.contact.phoneUrl}
                        aria-label={language === "es" ? "Llamar" : "Call"}
                        title={language === "es" ? "Llamar" : "Call"}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted/60 text-muted-foreground hover:border-accent/40 hover:bg-accent-soft hover:text-accent transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* CV Download Button (No "(PDF)", animated download arrow) */}
              <div className="mt-6 pt-5 border-t border-border">
                <a
                  href={personalInfo.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <Button variant="primary" size="md" className="group w-full">
                    <AnimatedDownloadIcon />
                    <span>{t.hero.cvCta}</span>
                  </Button>
                </a>
              </div>
            </Card>

            {/* Quick Social Bar */}
            <div className="grid grid-cols-4 gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  title={link.name}
                  className="group surface-card-interactive flex h-12 items-center justify-center rounded-xl text-foreground/80 hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
                >
                  <link.icon
                    className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </m.div>

          {/* Right Column: Live Project Mini-Reel + Executive Collaboration CTA */}
          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 flex"
          >
            <Card className="flex flex-1 flex-col items-center justify-center text-center p-6 sm:p-8 lg:p-9 relative overflow-hidden">
              {/* Impactful Mini Rapid-Cycling Project Showcase Preview */}
              <a
                href="#projects"
                onMouseEnter={() => setPreviewPaused(true)}
                onMouseLeave={() => setPreviewPaused(false)}
                aria-label={
                  language === "es"
                    ? `Explorar proyectos: ${activePreview.title.es}`
                    : `Explore projects: ${activePreview.title.en}`
                }
                className="group relative mb-6 w-full max-w-[18.5rem] overflow-hidden rounded-2xl border border-border-strong bg-muted shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:border-primary/60"
              >
                {/* Browser-window micro top chrome */}
                <div className="flex items-center justify-between border-b border-border/80 bg-surface-elevated px-3 py-1.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-muted-foreground">
                    <Layers className="h-3 w-3 text-primary-text" aria-hidden="true" />
                    {String(previewIdx + 1).padStart(2, "0")}/{String(projectsData.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Rapid-Cycling Project Image Frame */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                  <AnimatePresence mode="wait" initial={false}>
                    <m.div
                      key={activePreview.id}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activePreview.image}
                        alt={activePreview.title[language]}
                        fill
                        quality={72}
                        loading="lazy"
                        sizes="300px"
                        className="object-cover"
                      />
                    </m.div>
                  </AnimatePresence>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/75 to-transparent"
                  />

                  <span className="absolute bottom-2 left-2.5 right-2.5 truncate text-left text-xs font-semibold text-white">
                    {activePreview.title[language]}
                  </span>
                </div>
              </a>

              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-foreground">
                {language === "es" ? "¿Listo para colaborar?" : "Ready to collaborate?"}
              </h3>

              <p className="mt-3 max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">
                {language === "es"
                  ? "Disponible para roles de ingeniería, proyectos fullstack y desafíos de datos. Construyamos soluciones escalables, claras y de impacto."
                  : "Available for software engineering roles, fullstack builds, and data challenges. Let's ship scalable, thoughtful products together."}
              </p>

              {/* Status Badge */}
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-success/30 bg-success-soft px-4 py-1.5 text-xs sm:text-sm font-semibold text-success">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  {!reduceMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70" />
                  )}
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
                </span>
                <span>
                  {language === "es" ? "Disponible para trabajar" : "Available for work"}
                </span>
              </div>

              {/* Animated Numeric Summary (clean responsive wrapping on 360px + 125% text scale) */}
              <div className="mt-7 grid w-full grid-cols-1 min-[380px]:grid-cols-3 gap-4 sm:gap-3 border-y border-border py-5">
                {stats.map((stat) => (
                  <div key={stat.label.en} className="flex flex-col items-center px-1">
                    <div className="font-mono text-xl sm:text-2xl font-extrabold text-foreground">
                      <AnimatedCounter
                        value={stat.numericValue}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                      />
                    </div>
                    <p className="mt-1 text-xs font-medium text-muted-foreground leading-tight">
                      {stat.label[language]}
                    </p>
                  </div>
                ))}
              </div>

              {/* Core Stack Pills */}
              <div className="mt-5 w-full">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  {language === "es" ? "Especializado en" : "Specialized in"}
                </p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {CONTACT_TECHS.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-primary/20 bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary-text"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </m.div>
        </div>
      </div>
    </section>
  );
}
