"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { Moon, Sun, Menu, X, Globe } from "lucide-react";
import { m, AnimatePresence } from "motion/react";
import { cn } from "@/libs/utils";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import AccessibilityMenu from "@/components/ui/AccessibilityMenu";
import { EASE_OUT_EXPO } from "@/config/motion";

const SECTION_IDS = ["about", "skills", "experience", "projects", "certifications", "contact"];
const emptySubscribe = () => () => {};

export default function Navbar() {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { resolvedTheme, setTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const { isMenuOpen: isA11yOpen, setIsMenuOpen: setA11yOpen } = useAccessibility();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile drawer when Accessibility menu opens or on Escape key
  useEffect(() => {
    if (isA11yOpen && isMobileMenuOpen) {
      queueMicrotask(() => setIsMobileMenuOpen(false));
    }
  }, [isA11yOpen, isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  const activeSection = useScrollSpy(SECTION_IDS);

  // Clean 5-item primary nav (reduced header noise; Formación sits directly under Proyectos & linked in Footer)
  const navLinks = [
    { name: t.navbar.about, href: "#about", id: "about" },
    { name: t.navbar.skills, href: "#skills", id: "skills" },
    { name: t.navbar.experience, href: "#experience", id: "experience" },
    { name: t.navbar.projects, href: "#projects", id: "projects" },
    { name: t.navbar.contact, href: "#contact", id: "contact" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const section = document.querySelector(href);
    setIsMobileMenuOpen(false);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isDark = isMounted && resolvedTheme === "dark";

  return (
    <>
      <header className="color-vision-target fixed top-0 left-0 right-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <nav
        aria-label={language === "es" ? "Navegación principal" : "Main navigation"}
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        {/* Clean Editorial Wordmark: "SF." on mobile, "Samuel Fuentes." on sm+ */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group inline-flex items-center py-1 pr-2 text-left leading-none cursor-pointer"
          aria-label="Samuel Fuentes — Ir al inicio"
        >
          <span className="sm:hidden text-lg font-extrabold tracking-tight text-foreground transition-colors group-hover:text-primary-text">
            SF
            <span className="text-primary font-black">.</span>
          </span>
          <span className="hidden sm:inline text-lg font-extrabold tracking-tight text-foreground transition-colors group-hover:text-primary-text">
            Samuel Fuentes
            <span className="text-primary font-black">.</span>
          </span>
        </button>

        {/* Desktop Links — High-contrast legible styling */}
        <div className="hidden lg:flex items-center gap-1.5">
          {navLinks.map((link) => {
            const isActive =
              activeSection === link.id ||
              (link.id === "projects" && activeSection === "certifications");
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-foreground font-semibold"
                    : "text-foreground/75 hover:text-foreground hover:bg-muted/70"
                )}
              >
                {link.name}
                {isActive && (
                  <m.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3 -bottom-[0.12rem] h-0.5 rounded-full bg-primary"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Always-accessible Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <AccessibilityMenu />

          {/* Language Toggle: clean subtle globe scale-up (no spinning!) */}
          <m.button
            type="button"
            onClick={toggleLanguage}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.94 }}
            aria-label={t.navbar.switchLanguage}
            title={t.navbar.switchLanguage}
            className="group inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-surface px-2.5 sm:px-3 text-xs font-semibold text-foreground/85 hover:border-primary/40 hover:bg-primary-soft/60 hover:text-primary-text transition-colors cursor-pointer"
          >
            <Globe
              className="h-4 w-4 text-primary-text transition-transform duration-200 ease-out group-hover:scale-120 group-active:scale-110"
              aria-hidden="true"
            />
            <span className="font-mono inline-block w-5 text-center">
              {language.toUpperCase()}
            </span>
          </m.button>

          {/* Theme Toggle with smooth Sun/Moon rotation */}
          <m.button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.92 }}
            aria-label={t.navbar.toggleTheme}
            title={isDark ? t.navbar.lightMode : t.navbar.darkMode}
            className="group inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground/85 hover:border-primary/40 hover:bg-primary-soft/60 transition-colors cursor-pointer overflow-hidden"
          >
            {isMounted ? (
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <m.span
                    key="sun"
                    initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="inline-flex transition-transform duration-300 group-hover:rotate-45"
                  >
                    <Sun className="h-[1.15rem] w-[1.15rem] text-warning" aria-hidden="true" />
                  </m.span>
                ) : (
                  <m.span
                    key="moon"
                    initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="inline-flex transition-transform duration-300 group-hover:-rotate-12"
                  >
                    <Moon className="h-[1.15rem] w-[1.15rem] text-primary-text" aria-hidden="true" />
                  </m.span>
                )}
              </AnimatePresence>
            ) : (
              <span className="h-4 w-4" />
            )}
          </m.button>

          {/* Mobile Hamburger Trigger */}
          <m.button
            type="button"
            onClick={() => {
              setA11yOpen(false);
              setIsMobileMenuOpen((prev) => !prev);
            }}
            whileTap={{ scale: 0.92 }}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={isMobileMenuOpen ? t.navbar.closeMenu : t.navbar.openMenu}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMobileMenuOpen ? (
                <m.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </m.span>
              ) : (
                <m.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </m.span>
              )}
            </AnimatePresence>
          </m.button>
        </div>
      </nav>
    </header>

    {/* Mobile Frosted Drawer + Blurred Page Backdrop (rendered outside <header> to avoid nested CSS backdrop-filter isolation!) */}
    <AnimatePresence>
      {isMobileMenuOpen && (
        <m.div
          key="mobile-nav-backdrop"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          onClick={() => setIsMobileMenuOpen(false)}
          className="lg:hidden fixed inset-0 top-16 z-40 bg-background/45 backdrop-blur-md"
        />
      )}

      {isMobileMenuOpen && (
        <m.div
          key="mobile-nav-drawer"
          id="mobile-navigation-drawer"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
          className="color-vision-target lg:hidden fixed top-16 left-0 right-0 z-50 border-b border-border/80 bg-background/72 backdrop-blur-2xl shadow-2xl overflow-hidden"
        >
          <div className="mx-auto max-w-7xl px-5 py-4 flex flex-col">
            {navLinks.map((link, index) => {
              const isActive = activeSection === link.id;
              return (
                <m.a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  aria-current={isActive ? "page" : undefined}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.055,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={cn(
                    "flex items-center justify-between py-3.5 px-3 rounded-xl border-b border-border/30 last:border-b-0 text-base font-semibold transition-colors active:scale-[0.98]",
                    isActive
                      ? "bg-primary-soft/80 text-primary-text"
                      : "text-foreground/85 hover:bg-muted/60 hover:text-foreground"
                  )}
                >
                  <span>{link.name}</span>
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-opacity",
                      isActive ? "bg-primary opacity-100" : "opacity-0"
                    )}
                    aria-hidden="true"
                  />
                </m.a>
              );
            })}
          </div>
        </m.div>
      )}
    </AnimatePresence>
    </>
  );
}
