"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { m } from "motion/react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { personalInfo, socialLinks } from "@/data/profile";
import Button from "@/components/ui/Button";
import HeroImpactViz from "@/components/modules/HeroImpactViz";
import { AnimatedDownloadIcon } from "@/components/ui/AnimatedIcons";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { EASE_OUT_EXPO } from "@/config/motion";
import { cn } from "@/libs/utils";

const DISCIPLINES = {
  es: [
    { num: "01", label: "Ingeniería Fullstack" },
    { num: "02", label: "UI/UX & Data Viz" },
    { num: "03", label: "Arquitectura & IA" },
  ],
  en: [
    { num: "01", label: "Fullstack Engineering" },
    { num: "02", label: "UI/UX & Data Viz" },
    { num: "03", label: "Architecture & AI" },
  ],
};

const MOBILE_DISCIPLINES = {
  es: [
    { num: "01", label: "Ing. Fullstack" },
    { num: "02", label: "Datos, IA & UI/UX" },
  ],
  en: [
    { num: "01", label: "Fullstack Eng." },
    { num: "02", label: "Data, AI & UI/UX" },
  ],
};

const PROOF_ORGS = [
  {
    name: "FCAB",
    href: "#experience",
    hint: { es: "Ver experiencia en FCAB", en: "View FCAB experience" },
  },
  {
    name: "NASA Space Apps",
    href: "#experience",
    hint: { es: "Ver NASA Space Apps Hackathon", en: "View NASA Space Apps Hackathon" },
  },
  {
    name: "Transportes Yireh",
    href: "#projects",
    hint: { es: "Ver app de servicios de carga", en: "View cargo services app" },
  },
  {
    name: "BHP HEUMA",
    href: "#experience",
    hint: { es: "Ver programa BHP HEUMA", en: "View BHP HEUMA program" },
  },
  {
    name: "V&V",
    href: "#projects",
    hint: { es: "Ver e-commerce V&V Refrigeración", en: "View V&V Refrigeration e-commerce" },
  },
] as const;

const emptySubscribe = () => () => {};

export default function Hero() {
  const { language, t } = useLanguage();
  const { reduceMotion } = useAccessibility();
  const { resolvedTheme } = useTheme();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { name, role, location, mapUrl, cvUrl, profileImage } = personalInfo;

  // Dark theme uses cutout with subtle upper-head rim shadow; light theme uses clean bright-edge cutout
  const portraitSrc =
    isClient && resolvedTheme === "light" ? "/profile/me-cutout-light.png" : profileImage;

  // Interactive B&W -> Color portrait state (desktop hover + mobile/keyboard tap toggle)
  const [portraitHovered, setPortraitHovered] = useState(false);
  const [portraitPinned, setPortraitPinned] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const portraitColorActive = portraitHovered || portraitPinned;

  const heroSocials = socialLinks.filter(
    (s) => s.name === "GitHub" || s.name === "LinkedIn" || s.name === "Email"
  );

  const nameWords = name.split(" ");

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 5, y: nx * 6 });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100dvh-4rem)] items-center py-6 sm:py-9 lg:py-8 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN (6/12): Commanding Name & Role Anchor + Positioning Thesis + Impact Choreography */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Compact Single Status & Location Line */}
            <m.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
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
                className="group inline-flex items-center gap-1 text-foreground/85 hover:text-primary-text transition-colors"
              >
                <MapPin
                  className="h-3.5 w-3.5 text-primary-text transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>{location}</span>
              </a>
            </m.div>

            {/* Commanding Kinetic Word-by-Word H1 — "Samuel Fuentes" on mobile, "Samuel Fuentes Ávila" on sm+ */}
            <h1
              aria-label={name}
              className="text-4xl sm:text-5xl lg:text-[2.75rem] xl:text-[3.15rem] font-extrabold tracking-tight text-foreground leading-[1.06] flex flex-wrap gap-x-[0.24em] gap-y-1"
            >
              {nameWords.map((word, idx) => (
                <span
                  key={word}
                  aria-hidden="true"
                  className={cn(
                    "overflow-hidden py-0.5",
                    idx >= 2 ? "hidden sm:inline-block" : "inline-block"
                  )}
                >
                  <m.span
                    initial={{ y: "115%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.62,
                      delay: 0.06 + idx * 0.09,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={cn(
                      "inline-block transition-colors duration-200 hover:text-primary-text",
                      idx > 0 && "text-foreground"
                    )}
                  >
                    {word}
                  </m.span>
                </span>
              ))}
            </h1>

            {/* Prominent Core Role + Self-Drawing Accent Rule */}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <m.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.26, ease: EASE_OUT_EXPO }}
                className="h-[3px] w-8 origin-left rounded-full bg-primary"
              />
              <m.h2
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT_EXPO }}
                className="text-xl sm:text-2xl lg:text-[1.6rem] font-bold tracking-tight text-primary-text"
              >
                {role[language]}
              </m.h2>
            </div>

            {/* Decisive Fixed Positioning Thesis — Compact on mobile (without "Construyo apps donde la"), full on PC */}
            <m.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.32, ease: EASE_OUT_EXPO }}
              className="mt-3.5 lg:mt-4 max-w-2xl text-base sm:text-lg lg:text-xl font-semibold text-foreground/92 leading-snug"
            >
              {language === "es" ? (
                <>
                  <span className="hidden lg:inline">Construyo apps donde la </span>
                  Arquitectura escalable{" "}
                  <span className="hidden lg:inline">se une</span>
                  <span className="lg:hidden">unida</span> al diseño UI/UX de precisión y
                  visualización de datos.
                </>
              ) : (
                <>
                  <span className="hidden lg:inline">I build apps where scalable </span>
                  <span className="lg:hidden">Scalable </span>
                  Architecture meets precision UI/UX design and data visualization.
                </>
              )}
            </m.p>

            {/* Interactive Discipline Pill Strip — 2 streamlined pills on mobile, 3 on sm+ */}
            <m.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: EASE_OUT_EXPO }}
              className="mt-4 lg:mt-5 border-y border-border py-3 sm:py-3.5 w-full"
            >
              {/* Mobile-only 2-pill condensed strip */}
              <div className="flex sm:hidden flex-wrap items-center gap-1.5">
                {MOBILE_DISCIPLINES[language].map((item, idx) => (
                  <m.span
                    key={`m-${item.num}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.42 + idx * 0.08,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-transparent bg-muted/50 px-2.5 py-1.5 font-mono text-xs font-medium text-foreground/90"
                  >
                    <span className="text-primary-text font-bold">{item.num}</span>
                    <span>{item.label}</span>
                  </m.span>
                ))}
              </div>

              {/* Tablet & Desktop 3-pill strip */}
              <div className="hidden sm:flex flex-wrap items-center gap-2">
                {DISCIPLINES[language].map((item, idx) => (
                  <m.span
                    key={item.num}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.42 + idx * 0.08,
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    className="group inline-flex items-center gap-1.5 rounded-lg border border-transparent bg-muted/50 px-2.5 py-1.5 font-mono text-xs sm:text-[0.8125rem] font-medium text-foreground/90 transition-colors hover:border-primary/40 hover:bg-primary-soft/75 cursor-default"
                  >
                    <span className="text-primary-text font-bold">{item.num}</span>
                    <span>{item.label}</span>
                  </m.span>
                ))}
              </div>
            </m.div>

            {/* Concrete 2-Line Evidence Copy */}
            <m.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.46, ease: EASE_OUT_EXPO }}
              className="mt-4 lg:mt-5 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed"
            >
              {t.hero.summary}
            </m.p>

            {/* Strict 2-CTA Hierarchy — Side-by-side (left & right) on mobile and desktop */}
            <m.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52, ease: EASE_OUT_EXPO }}
              className="mt-6 lg:mt-7 grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto"
            >
              <a href="#projects" className="w-full sm:w-auto min-w-0">
                <Button
                  variant="primary"
                  size="md"
                  className="group w-full sm:w-auto px-3 sm:px-6 text-[0.8125rem] sm:text-sm whitespace-nowrap"
                >
                  <span>{t.hero.projectsCta}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Button>
              </a>

              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-w-0"
              >
                <Button
                  variant="outline"
                  size="md"
                  className="group w-full sm:w-auto px-3 sm:px-6 text-[0.8125rem] sm:text-sm whitespace-nowrap"
                >
                  <AnimatedDownloadIcon />
                  <span>{t.hero.cvCta}</span>
                </Button>
              </a>
            </m.div>

            {/* Minimal Social Row */}
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.58, ease: EASE_OUT_EXPO }}
              className="mt-6 flex flex-wrap items-center gap-5 pt-1"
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

          {/* RIGHT COLUMN (6/12): Large Prominent Isolated Cutout Silhouette + Hairline & Secondary Tags + Compact Live Proof */}
          <m.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.62, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 flex flex-col gap-3"
          >
            {/* Open Editorial Cutout Stage: Commanding large silhouette anchored cleanly on a subtle hairline */}
            <div className="relative flex flex-col items-center">
              <div
                role="button"
                tabIndex={0}
                aria-pressed={portraitColorActive}
                aria-label={
                  language === "es"
                    ? `${name} — alternar retrato a color`
                    : `${name} — toggle color portrait`
                }
                data-no-ripple="true"
                onPointerMove={handlePortraitMove}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setPortraitHovered(true);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") {
                    setPortraitHovered(false);
                    setTilt({ x: 0, y: 0 });
                  }
                }}
                onClick={() => setPortraitPinned((prev) => !prev)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setPortraitPinned((prev) => !prev);
                  }
                }}
                className="group relative flex w-full justify-center cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-2xl"
              >
                {/* Soft Studio Key-Light Halo behind Samuel's silhouette (blooms on hover/tap) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2 bottom-0 top-2 rounded-full transition-opacity duration-500"
                  style={{
                    opacity: portraitColorActive ? 0.95 : 0.45,
                    background:
                      "radial-gradient(ellipse 70% 72% at 50% 58%, var(--primary-soft) 0%, transparent 72%)",
                  }}
                />

                {/* Large Intrinsic-Dimension Cutout Portrait (900x878 tightly cropped) */}
                <div
                  className="relative z-10 max-w-full"
                  style={{
                    width: "clamp(19.5rem, 86vw, 27.5rem)",
                    maxWidth: "100%",
                    transform: reduceMotion
                      ? undefined
                      : `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                    transition: "transform 280ms cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  <Image
                    src={portraitSrc}
                    alt={name}
                    width={900}
                    height={878}
                    priority
                    quality={90}
                    sizes="(max-width: 640px) 86vw, 448px"
                    className="block w-full h-auto select-none pointer-events-none"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "auto",
                      transformOrigin: "bottom center",
                      transform:
                        portraitColorActive && !reduceMotion
                          ? "scale(1.045)"
                          : "scale(1)",
                      filter: portraitColorActive
                        ? "grayscale(0) contrast(1.04) saturate(1.06) drop-shadow(0 14px 30px rgba(37, 99, 235, 0.3))"
                        : "grayscale(1) contrast(1.07) drop-shadow(0 12px 22px rgba(0, 0, 0, 0.34))",
                      transition: reduceMotion
                        ? "filter 260ms ease"
                        : "filter 480ms cubic-bezier(0.16, 1, 0.3, 1), transform 480ms cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  />
                </div>
              </div>

              {/* Crisp Minimalist Architectural Baseline directly beneath the suit hem */}
              <div
                aria-hidden="true"
                className="relative z-20 -mt-px h-px w-full transition-all duration-500"
                style={{
                  background: portraitColorActive
                    ? "linear-gradient(90deg, transparent, var(--primary) 22%, var(--primary) 78%, transparent)"
                    : "linear-gradient(90deg, transparent, var(--border-strong) 18%, var(--border-strong) 82%, transparent)",
                }}
              />

              {/* Subtle Secondary Client Tags (no enclosing container box; luminous & interactive on hover/tap) */}
              <div className="mt-2.5 flex w-full flex-wrap items-center justify-center gap-1.5">
                {PROOF_ORGS.map((org) => (
                  <m.a
                    key={org.name}
                    href={org.href}
                    title={org.hint[language]}
                    aria-label={`${org.name} — ${org.hint[language]}`}
                    data-no-ripple="true"
                    whileHover={reduceMotion ? undefined : { y: -2, scale: 1.04 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="group inline-flex items-center gap-1.5 rounded-md border border-border/55 px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground/85 transition-all duration-200 hover:border-primary/65 hover:bg-primary-soft/65 hover:text-primary-text hover:shadow-[0_0_16px_-2px_rgba(37,99,235,0.45)] focus-visible:border-primary/70 focus-visible:text-primary-text"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-muted-foreground/45 transition-all duration-200 group-hover:scale-125 group-hover:bg-primary group-hover:shadow-[0_0_8px_rgba(59,130,246,0.9)]"
                    />
                    <span>{org.name}</span>
                  </m.a>
                ))}
              </div>
            </div>

            {/* Compact Smooth Height-Morphing KPIs + Metrics/Architecture Module */}
            <HeroImpactViz />
          </m.div>
        </div>
      </div>
    </section>
  );
}
