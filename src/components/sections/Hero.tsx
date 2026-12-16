"use client";

import Image from "next/image";
import { m } from "motion/react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { personalInfo, socialLinks } from "@/data/profile";
import Button from "@/components/ui/Button";
import HeroImpactViz from "@/components/modules/HeroImpactViz";
import { AnimatedDownloadIcon } from "@/components/ui/AnimatedIcons";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { EASE_OUT_EXPO } from "@/config/motion";

const DISCIPLINES = {
  es: [
    { num: "01", label: "Ingeniería Fullstack" },
    { num: "02", label: "UI/UX & Data Viz" },
    { num: "03", label: "Arquitectura Web & IA" },
  ],
  en: [
    { num: "01", label: "Fullstack Engineering" },
    { num: "02", label: "UI/UX & Data Viz" },
    { num: "03", label: "Web Architecture & AI" },
  ],
};

const PROOF_ORGS = ["FCAB", "NASA Space Apps", "Transportes Yireh", "BHP HEUMA"];

export default function Hero() {
  const { language, t } = useLanguage();
  const { reduceMotion } = useAccessibility();
  const { name, location, mapUrl, cvUrl, profileImage } = personalInfo;

  // Keep only GitHub, LinkedIn, Email in Hero social strip (no duplicate clutter)
  const heroSocials = socialLinks.filter(
    (s) => s.name === "GitHub" || s.name === "LinkedIn" || s.name === "Email"
  );

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100dvh-4rem)] items-center py-10 sm:py-14 lg:py-16 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN (7/12 = ~58%): Editorial Identity, Fixed Thesis & Strict 2-CTA Hierarchy */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Compact Single Status & Location Line */}
            <m.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
              className="mb-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-xs"
            >
              <span className="inline-flex items-center gap-2 font-semibold text-success">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!reduceMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-65" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                {t.hero.availability}
              </span>
              <span aria-hidden="true" className="text-border-strong">
                &bull;
              </span>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground/85 hover:text-primary-text transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-primary-text" aria-hidden="true" />
                <span>{location}</span>
              </a>
            </m.div>

            {/* Author Attribution */}
            <m.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="text-sm sm:text-base font-bold tracking-tight text-primary-text mb-2.5"
            >
              {name}
            </m.p>

            {/* Commanding Fixed Positioning Thesis (No rotating roles hiding 2/3 of value) */}
            <m.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] xl:text-[3.15rem] font-extrabold tracking-tight text-foreground leading-[1.12] break-words"
            >
              {language === "es" ? (
                <>
                  Software fullstack donde la arquitectura escalable se une con el{" "}
                  <span className="text-primary-text">UI/UX de precisión y los datos.</span>
                </>
              ) : (
                <>
                  Fullstack software where scalable architecture meets{" "}
                  <span className="text-primary-text">precision UI/UX and data.</span>
                </>
              )}
            </m.h1>

            {/* Static 3-Discipline Monospaced Line — 100% Scannable in One Glance */}
            <m.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-border py-3 w-full"
            >
              {DISCIPLINES[language].map((item) => (
                <span
                  key={item.num}
                  className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-[0.8125rem] font-medium text-foreground/90"
                >
                  <span className="text-primary-text font-semibold">{item.num}</span>
                  <span>{item.label}</span>
                </span>
              ))}
            </m.div>

            {/* Concrete 2-Line Evidence Copy (Opens as Engineer, zero corporate fluff) */}
            <m.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="mt-5 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed"
            >
              {t.hero.summary}
            </m.p>

            {/* Strict 2-CTA Hierarchy (Ley de Hick & Fitts) */}
            <m.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.28, ease: EASE_OUT_EXPO }}
              className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto"
            >
              <a href="#projects" className="w-full sm:w-auto">
                <Button variant="primary" size="md" className="group w-full sm:w-auto px-6">
                  <span>{t.hero.projectsCta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Button>
              </a>

              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button variant="outline" size="md" className="group w-full sm:w-auto px-6">
                  <AnimatedDownloadIcon />
                  <span>{t.hero.cvCta}</span>
                </Button>
              </a>
            </m.div>

            {/* Minimal, High-Legibility Social Links */}
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.34, ease: EASE_OUT_EXPO }}
              className="mt-6 flex flex-wrap items-center gap-4 pt-1"
            >
              {heroSocials.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <link.icon
                    className="h-4 w-4 text-primary-text transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{link.name}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </m.div>
          </div>

          {/* RIGHT COLUMN (5/12 = ~42%): Art-Directed Editorial Portrait + Live Data Visualization */}
          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Studio-Graded Editorial Rectangular Portrait Card (clean non-overlapping footer bar) */}
            <div className="surface-card relative overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] min-h-[12.5rem] w-full overflow-hidden bg-muted">
                <Image
                  src={profileImage}
                  alt={name}
                  fill
                  priority
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-[center_18%] dark:brightness-[0.88] dark:contrast-[1.06] dark:saturate-[0.84]"
                />
                {/* Subtle studio tonal vignette harmonizing sunlit backdrop into dark UI */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent dark:from-[#0d0f14]/80 dark:via-[#0d0f14]/20 dark:to-blue-950/15"
                />
              </div>

              {/* Clean Dedicated Verifiable Experience Strip below portrait (zero face overlap at 125% scale) */}
              <div className="flex flex-wrap items-center gap-1.5 border-t border-border bg-surface px-3.5 py-2.5">
                {PROOF_ORGS.map((org) => (
                  <span
                    key={org}
                    className="rounded-md border border-border bg-muted/70 px-2 py-0.5 font-mono text-xs font-semibold text-foreground/90"
                  >
                    {org}
                  </span>
                ))}
              </div>
            </div>

            {/* Live Interactive Proof-of-Craft Telemetry & Architecture Module */}
            <HeroImpactViz />
          </m.div>
        </div>
      </div>
    </section>
  );
}
