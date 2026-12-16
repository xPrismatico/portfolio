"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { personalInfo, socialLinks } from "@/data/profile";
import Button from "@/components/ui/Button";
import {
  AnimatedDownloadIcon,
  AnimatedMailIcon,
} from "@/components/ui/AnimatedIcons";
import {
  MapPin,
  ArrowDown,
  Code2,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { EASE_OUT_EXPO } from "@/config/motion";
import { cn } from "@/libs/utils";

export default function Hero() {
  const { language, t } = useLanguage();
  const { reduceMotion } = useAccessibility();
  const { name, secondaryRoles, about, location, mapUrl, cvUrl, profileImage } = personalInfo;

  const roles = secondaryRoles[language];

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedCount, setTypedCount] = useState(0);
  const [hasTypedInitial, setHasTypedInitial] = useState(false);
  const [namePulse, setNamePulse] = useState(false);

  // Subtle interactive tilt on circular portrait (no zoom distortion)
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const primaryRole = roles[0];
  const isInitialTyping = !reduceMotion && !hasTypedInitial;

  // Typewriter effect on first appearance
  useEffect(() => {
    if (reduceMotion) return;
    if (hasTypedInitial) return;

    if (typedCount < primaryRole.length) {
      const delay = typedCount === 0 ? 480 : 42;
      const timer = window.setTimeout(() => {
        setTypedCount((prev) => prev + 1);
      }, delay);
      return () => window.clearTimeout(timer);
    }

    const doneTimer = window.setTimeout(() => {
      setHasTypedInitial(true);
    }, 300);
    return () => window.clearTimeout(doneTimer);
  }, [typedCount, primaryRole.length, reduceMotion, hasTypedInitial]);

  // Primary role ("Ingeniero de Software Fullstack") lasts significantly longer (6.8s vs 3.1s)
  useEffect(() => {
    if (reduceMotion || !hasTypedInitial) return;
    const dwellMs = roleIndex === 0 ? 6800 : 3100;
    const timer = window.setTimeout(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, dwellMs);
    return () => window.clearTimeout(timer);
  }, [reduceMotion, hasTypedInitial, roleIndex, roles.length]);

  const activeRoleIndex = reduceMotion || !hasTypedInitial ? 0 : roleIndex % roles.length;
  const activeRoleText = isInitialTyping
    ? primaryRole.slice(0, typedCount)
    : roles[activeRoleIndex];
  const showMetallicSheen = !reduceMotion && activeRoleIndex === 0 && !isInitialTyping;

  const [firstName, ...restNames] = name.split(" ");
  const lastName = restNames.join(" ");

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 8, y: nx * 8 });
  };

  const resetPortraitTilt = () => setTilt({ x: 0, y: 0 });

  const triggerNamePulse = () => {
    if (reduceMotion) return;
    setNamePulse(true);
    window.setTimeout(() => setNamePulse(false), 850);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-center overflow-x-clip py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Column 1: Clean Vertical Editorial Hierarchy */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          {/* Single crisp greeting eyebrow — zero awkward 3-badge cluster */}
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1 text-sm font-semibold text-primary-text">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            {t.hero.greeting}
          </span>

          {/* Interactive Name with cohesive blue-family elevation */}
          <h1
            aria-label={name}
            onClick={triggerNamePulse}
            className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-extrabold tracking-tight text-foreground leading-[1.08] cursor-pointer select-none"
          >
            <span
              aria-hidden="true"
              className="inline-flex flex-wrap justify-center lg:justify-start gap-x-[0.26em]"
            >
              <span className="inline-flex whitespace-nowrap">
                {firstName.split("").map((char, idx) => (
                  <span
                    key={`fn-${idx}`}
                    style={{ transitionDelay: namePulse ? `${idx * 30}ms` : "0ms" }}
                    className={cn(
                      "inline-block transition-all duration-200 ease-out hover:-translate-y-1 hover:text-primary-text",
                      namePulse && "-translate-y-1 text-primary-text"
                    )}
                  >
                    {char}
                  </span>
                ))}
              </span>
              {lastName.split(" ").map((word, wIdx) => (
                <span key={`ln-${wIdx}`} className="inline-flex whitespace-nowrap text-primary-text">
                  {word.split("").map((char, cIdx) => (
                    <span
                      key={`ln-${wIdx}-${cIdx}`}
                      style={{
                        transitionDelay: namePulse
                          ? `${(firstName.length + wIdx * 6 + cIdx) * 28}ms`
                          : "0ms",
                      }}
                      className={cn(
                        "inline-block transition-all duration-200 ease-out hover:-translate-y-1 hover:text-blue-500 dark:hover:text-sky-300",
                        namePulse && "-translate-y-1 text-blue-500 dark:text-sky-300"
                      )}
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </h1>

          {/* Role Title: Typewriter on entry + Silky Continuous Silver Metallic Sheen */}
          <div
            aria-live="polite"
            className="mt-4 flex min-h-[2.4rem] items-center justify-center lg:justify-start"
          >
            <span
              className="mr-2.5 hidden sm:inline-block h-0.5 w-6 rounded-full bg-primary shrink-0"
              aria-hidden="true"
            />
            {isInitialTyping ? (
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground/95 inline-flex items-center">
                <span>{activeRoleText}</span>
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-6 w-[2.5px] rounded-full bg-primary animate-pulse"
                />
              </h2>
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <m.h2
                  key={`${language}-${activeRoleIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
                  className={cn(
                    "inline-block text-lg sm:text-xl lg:text-2xl font-bold tracking-tight",
                    showMetallicSheen ? "text-metallic-sheen" : "text-foreground/90"
                  )}
                >
                  {activeRoleText}
                </m.h2>
              </AnimatePresence>
            )}
          </div>

          {/* Balanced Availability & Location Row directly below the Role */}
          <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success-soft px-3.5 py-1.5 text-xs font-semibold text-success shadow-xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!reduceMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-65" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              {t.hero.availability}
            </span>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
            >
              <MapPin
                className="h-3.5 w-3.5 text-primary-text transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>{location}</span>
            </a>
          </div>

          <p className="mt-5 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            {about[language]}
          </p>

          {/* Primary Actions with Custom Animated Icons */}
          <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 w-full sm:w-auto">
            <a href="#projects" className="w-full sm:w-auto">
              <Button variant="primary" size="md" className="group w-full sm:w-auto">
                <span>{t.hero.projectsCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </a>

            <a href={cvUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button variant="outline" size="md" className="group w-full sm:w-auto">
                <AnimatedDownloadIcon />
                <span>{t.hero.cvCta}</span>
              </Button>
            </a>

            <a href="#contact" className="w-full sm:w-auto">
              <Button variant="secondary" size="md" className="group w-full sm:w-auto">
                <AnimatedMailIcon />
                <span>{t.hero.contactCta}</span>
              </Button>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-7 flex items-center gap-2.5">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
                title={link.name}
                className="group inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface/90 text-foreground/80 transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary hover:text-primary-foreground shadow-sm"
              >
                <link.icon
                  className="h-[1.15rem] w-[1.15rem] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </m.div>

        {/* Column 2: Crisp Circular Portrait (No orbiting dot, No photo zoom) + Rich Floating Badges */}
        <m.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="order-1 lg:order-2 lg:col-span-5 flex justify-center"
        >
          <div
            onPointerMove={handlePortraitMove}
            onPointerLeave={resetPortraitTilt}
            className="relative flex items-center justify-center w-[15.5rem] h-[15.5rem] sm:w-[19rem] sm:h-[19rem] lg:w-[22.5rem] lg:h-[22.5rem] xl:w-[24.5rem] xl:h-[24.5rem]"
          >
            {/* Subtle blue aura strictly behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full -z-10"
              style={{
                background:
                  "radial-gradient(circle, var(--primary-soft) 0%, transparent 70%)",
              }}
            />

            {/* Clean rotating dashed orbital border (no orbiting ball) */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -inset-3 rounded-full border border-dashed border-primary/40",
                !reduceMotion && "animate-orbit-slow"
              )}
            />

            {/* Subtle counter-rotating inner arc */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -inset-1 rounded-full border border-transparent border-t-primary/60 border-r-primary/30",
                !reduceMotion && "animate-orbit-reverse"
              )}
            />

            {/* Circular Portrait Frame — subtle tilt & crisp ring glow, zero photo zoom */}
            <div
              style={{
                transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
              className="relative h-full w-full rounded-full overflow-hidden border-4 border-surface shadow-2xl ring-2 ring-primary/30 hover:ring-primary/55 transition-all duration-300 ease-out"
            >
              <Image
                src={profileImage}
                alt={name}
                fill
                priority
                quality={85}
                sizes="(max-width: 640px) 250px, (max-width: 1024px) 310px, 395px"
                className="object-cover object-top"
              />
            </div>

            {/* Floating Interactive Badge 1: Especialidad */}
            <m.div
              initial={{ opacity: 0, x: 24, y: -12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: EASE_OUT_EXPO }}
              className="absolute -top-1 -right-2 sm:top-2 sm:-right-6 z-20"
            >
              <div
                className={cn(
                  "group cursor-pointer rounded-2xl border border-border-strong bg-surface/92 backdrop-blur-md px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-xl flex items-center gap-2.5 transition-all duration-300 hover:scale-105 hover:border-primary/60 hover:shadow-primary/20 active:scale-95",
                  !reduceMotion && "animate-float-badge"
                )}
              >
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shrink-0 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                  <Code2 className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>
                <div className="leading-tight pr-0.5">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground hidden sm:block">
                    {language === "es" ? "Especialidad" : "Expertise"}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-foreground whitespace-nowrap">
                    Fullstack &amp; UI/UX
                  </p>
                </div>
              </div>
            </m.div>

            {/* Floating Interactive Badge 2: Diferenciador */}
            <m.div
              initial={{ opacity: 0, x: -24, y: 12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: EASE_OUT_EXPO }}
              className="absolute -bottom-2 -left-3 sm:bottom-2 sm:-left-8 z-20"
            >
              <div
                className={cn(
                  "group cursor-pointer rounded-2xl border border-border-strong bg-surface/92 backdrop-blur-md px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-xl flex items-center gap-2.5 transition-all duration-300 hover:scale-105 hover:border-primary/60 hover:shadow-primary/20 active:scale-95",
                  !reduceMotion && "animate-float-badge-delayed"
                )}
              >
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shrink-0 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
                  <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>
                <div className="leading-tight pr-0.5">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground hidden sm:block">
                    {language === "es" ? "Diferenciador" : "Differentiator"}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-foreground whitespace-nowrap">
                    {language === "es"
                      ? "Innovador, Eficiente y Líder"
                      : "Innovative, Efficient & Leader"}
                  </p>
                </div>
              </div>
            </m.div>
          </div>
        </m.div>
      </div>

      {/* Permanent Floating Arrow on "Explorar portafolio" */}
      <div className="mt-10 hidden md:flex justify-center">
        <a
          href="#about"
          aria-label={t.hero.scrollDown}
          className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-4 py-2 text-xs font-semibold text-muted-foreground hover:border-primary/45 hover:text-primary-text transition-colors shadow-xs"
        >
          <span>{t.hero.scrollDown}</span>
          <ArrowDown
            className={cn("h-3.5 w-3.5 text-primary-text", !reduceMotion && "animate-float-arrow")}
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
