"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  Accessibility,
  Type,
  Eye,
  Contrast,
  Sparkles,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { useLanguage } from "@/contexts/LanguageContext";
import type { ColorBlindMode, TextScale } from "@/interfaces";
import { cn } from "@/libs/utils";

export default function AccessibilityMenu() {
  const { t } = useLanguage();
  const {
    textScale,
    colorBlindMode,
    contrastMode,
    reduceMotion,
    setTextScale,
    setColorBlindMode,
    toggleContrastMode,
    toggleReduceMotion,
    resetAccessibility,
    hasActiveCustomizations,
    isMenuOpen,
    setIsMenuOpen,
    toggleMenu,
  } = useAccessibility();

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside, { passive: true });

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isMenuOpen, setIsMenuOpen]);

  const textOptions: { value: TextScale; label: string; glyph: string }[] = [
    { value: "normal", label: t.accessibility.textNormal, glyph: "A" },
    { value: "large", label: t.accessibility.textLarge, glyph: "A+" },
    { value: "xlarge", label: t.accessibility.textXLarge, glyph: "A++" },
  ];

  const colorOptions: { value: ColorBlindMode; label: string }[] = [
    { value: "none", label: t.accessibility.colorNone },
    { value: "protanopia", label: t.accessibility.colorProtanopia },
    { value: "deuteranopia", label: t.accessibility.colorDeuteranopia },
    { value: "tritanopia", label: t.accessibility.colorTritanopia },
    { value: "achromatopsia", label: t.accessibility.colorAchromatopsia },
  ];

  return (
    <div ref={containerRef} className="relative">
      <m.button
        ref={triggerRef}
        type="button"
        onClick={toggleMenu}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.94 }}
        aria-expanded={isMenuOpen}
        aria-haspopup="dialog"
        aria-controls="accessibility-panel"
        aria-label={t.accessibility.buttonLabel}
        title={t.accessibility.buttonLabel}
        className={cn(
          "group relative inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border px-2.5 sm:px-3 transition-colors cursor-pointer",
          isMenuOpen || hasActiveCustomizations
            ? "border-primary/50 bg-primary-soft text-primary-text shadow-sm"
            : "border-border bg-surface text-foreground/90 hover:border-primary/40 hover:bg-primary-soft/60 hover:text-primary-text"
        )}
      >
        <m.span
          animate={isMenuOpen ? { rotate: 14, scale: 1.06 } : { rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 360, damping: 20 }}
          className="inline-flex transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
        >
          <Accessibility className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
        </m.span>
        <span className="hidden sm:inline font-mono text-xs font-semibold">Aa</span>
        {hasActiveCustomizations && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-background"
          />
        )}
      </m.button>

      <AnimatePresence>
        {isMenuOpen && (
          <m.div
            id="accessibility-panel"
            role="dialog"
            aria-label={t.accessibility.title}
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "fixed sm:absolute right-3 left-3 sm:left-auto sm:right-0 top-[4.25rem] sm:top-[calc(100%+0.625rem)] z-[60]",
              "sm:w-[20.5rem] max-h-[calc(100dvh-5.5rem)] overflow-y-auto",
              "rounded-2xl border border-border-strong bg-surface p-4 shadow-2xl"
            )}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-border">
              <div>
                <h2 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                  <Accessibility className="h-4 w-4 text-primary-text" aria-hidden="true" />
                  {t.accessibility.title}
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {t.accessibility.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-1">
                {hasActiveCustomizations && (
                  <button
                    type="button"
                    onClick={resetAccessibility}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-primary-text hover:bg-primary-soft transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    {t.accessibility.reset}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label={t.navbar.closeMenu}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="space-y-4 py-3.5">
              {/* Option 1: Text Size */}
              <fieldset>
                <legend className="flex items-center gap-1.5 text-xs font-semibold text-foreground mb-2">
                  <Type className="h-3.5 w-3.5 text-primary-text" aria-hidden="true" />
                  {t.accessibility.textSize}
                </legend>
                <div className="grid grid-cols-3 gap-1.5">
                  {textOptions.map((option) => {
                    const active = textScale === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTextScale(option.value)}
                        className={cn(
                          "flex flex-col items-center justify-center rounded-xl border py-2 px-2 text-center transition-colors cursor-pointer min-h-[3.25rem]",
                          active
                            ? "border-primary bg-primary text-primary-foreground font-semibold shadow-sm"
                            : "border-border bg-muted/50 text-foreground hover:border-border-strong hover:bg-muted"
                        )}
                      >
                        <span className="text-sm font-bold leading-none">{option.glyph}</span>
                        <span className={cn("text-xs mt-1 leading-none", active ? "text-primary-foreground/90" : "text-muted-foreground")}>
                          {option.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Option 2: Color Vision Filters */}
              <fieldset>
                <legend className="flex items-center gap-1.5 text-xs font-semibold text-foreground mb-2">
                  <Eye className="h-3.5 w-3.5 text-primary-text" aria-hidden="true" />
                  {t.accessibility.colorVision}
                </legend>
                <div className="grid grid-cols-2 gap-1.5">
                  {colorOptions.map((option, idx) => {
                    const active = colorBlindMode === option.value;
                    const isLastFull = idx === colorOptions.length - 1;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setColorBlindMode(option.value)}
                        className={cn(
                          "rounded-xl border px-2.5 py-2 text-xs font-medium text-left transition-colors cursor-pointer min-h-[2.35rem]",
                          isLastFull && "col-span-2 text-center",
                          active
                            ? "border-primary bg-primary text-primary-foreground font-semibold shadow-sm"
                            : "border-border bg-muted/50 text-foreground hover:border-border-strong hover:bg-muted"
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Extra WCAG Toggles: High Contrast & Reduce Motion */}
              <div className="space-y-2 pt-1 border-t border-border">
                <button
                  type="button"
                  role="switch"
                  aria-checked={contrastMode === "high"}
                  onClick={toggleContrastMode}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-border bg-muted/40 px-3 py-2.5 text-left hover:bg-muted transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-foreground">
                    <Contrast className="h-3.5 w-3.5 text-primary-text shrink-0" aria-hidden="true" />
                    {t.accessibility.highContrast}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors",
                      contrastMode === "high" ? "bg-primary" : "bg-border-strong"
                    )}
                  >
                    <span
                      className={cn(
                        "h-4 w-4 rounded-full bg-white shadow transition-transform",
                        contrastMode === "high" ? "translate-x-4" : "translate-x-0"
                      )}
                    />
                  </span>
                </button>

                <button
                  type="button"
                  role="switch"
                  aria-checked={reduceMotion}
                  onClick={toggleReduceMotion}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-border bg-muted/40 px-3 py-2.5 text-left hover:bg-muted transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-primary-text shrink-0" aria-hidden="true" />
                    {t.accessibility.reduceMotion}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors",
                      reduceMotion ? "bg-primary" : "bg-border-strong"
                    )}
                  >
                    <span
                      className={cn(
                        "h-4 w-4 rounded-full bg-white shadow transition-transform",
                        reduceMotion ? "translate-x-4" : "translate-x-0"
                      )}
                    />
                  </span>
                </button>
              </div>
            </div>

            {/* Subtle WCAG Standard Footer */}
            <div className="flex items-center justify-center gap-1.5 pt-2.5 border-t border-border text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-success shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs">{t.accessibility.wcagBadge}</span>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
