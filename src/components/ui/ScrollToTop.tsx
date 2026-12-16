"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/libs/utils";

export default function ScrollToTop() {
  const { language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const checkScroll = () => {
      rafId = 0;
      setIsVisible(window.scrollY > 360);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(checkScroll);
      }
    };

    checkScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={language === "es" ? "Volver al inicio" : "Back to top"}
      className={cn(
        "color-vision-target fixed right-4 md:right-7 bottom-[max(1rem,env(safe-area-inset-bottom))] md:bottom-7 z-40",
        "flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary text-primary-foreground shadow-lg transition-all duration-200 cursor-pointer",
        "hover:bg-primary-hover hover:-translate-y-0.5 active:scale-95",
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      )}
    >
      <ArrowUp className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
    </button>
  );
}
