"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { personalInfo, socialLinks } from "@/data/profile";
import { ShieldCheck } from "lucide-react";

export default function Footer() {
  const { language, t } = useLanguage();
  const { setIsMenuOpen } = useAccessibility();
  const year = new Date().getFullYear();

  const navLinks = [
    { name: t.navbar.about, href: "#about" },
    { name: t.navbar.skills, href: "#skills" },
    { name: t.navbar.experience, href: "#experience" },
    { name: t.navbar.projects, href: "#projects" },
    { name: t.navbar.certifications, href: "#certifications" },
    { name: t.navbar.contact, href: "#contact" },
  ];

  const handleOpenA11y = () => {
    setIsMenuOpen(true);
  };

  return (
    <footer className="border-t border-border bg-background pt-14 pb-20 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 mb-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-baseline">
              <span className="text-lg font-extrabold tracking-tight text-foreground">
                {personalInfo.name}
                <span className="text-primary font-black">.</span>
              </span>
            </div>

            <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
              {language === "es"
                ? "Ingeniero de Software y Desarrollador Fullstack enfocado en arquitectura limpia, diseño UI/UX y soluciones medibles."
                : "Software Engineer and Fullstack Developer focused on clean architecture, UI/UX craft, and measurable solutions."}
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground/80 transition-colors hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
                >
                  <link.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground mb-3.5">
              {language === "es" ? "Navegación" : "Navigation"}
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-primary-text transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground mb-3.5">
              {t.navbar.contact}
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${personalInfo.contact.email}`}
                  className="hover:text-primary-text transition-colors break-all"
                >
                  {personalInfo.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.contact.phoneUrl}
                  className="hover:text-primary-text transition-colors"
                >
                  {personalInfo.contact.phone}
                </a>
              </li>
              <li>{personalInfo.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Subtle Non-Invasive WCAG Indicator */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>&copy; {year} {personalInfo.name}.</p>

          <button
            type="button"
            onClick={handleOpenA11y}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors cursor-pointer"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-success shrink-0" aria-hidden="true" />
            <span>{t.accessibility.wcagFooterNote}</span>
          </button>

          <p className="font-mono text-xs text-muted-foreground">
            Next.js &bull; TypeScript &bull; Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
