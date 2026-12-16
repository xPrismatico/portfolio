"use client";

import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/libs/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import type { LocalizedText } from "@/interfaces";

interface TechBadgeProps {
  name: LocalizedText;
  icon: LucideIcon;
  color: string;
  darkColor?: string;
  isIlluminated?: boolean;
  onPointerEnter?: () => void;
  onPointerLeave?: () => void;
  customClass?: string;
}

export default function TechBadge({
  name,
  icon: Icon,
  color,
  darkColor,
  isIlluminated = false,
  onPointerEnter,
  onPointerLeave,
  customClass,
}: TechBadgeProps) {
  const { language } = useLanguage();

  const style = {
    "--skill-light": color,
    "--skill-dark": darkColor || color,
  } as CSSProperties;

  return (
    <div
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      style={style}
      className={cn(
        "group/badge relative flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-all duration-400 ease-out select-none",
        "[--skill-color:var(--skill-light)] dark:[--skill-color:var(--skill-dark)]",
        isIlluminated
          ? "border-[var(--skill-color)] bg-surface-elevated -translate-y-1 shadow-[0_10px_24px_-10px_var(--skill-color)] ring-1 ring-[var(--skill-color)]/45"
          : "border-border bg-surface hover:border-[var(--skill-color)] hover:bg-surface-elevated hover:-translate-y-1 hover:shadow-[0_10px_24px_-10px_var(--skill-color)] active:border-[var(--skill-color)] active:-translate-y-0.5",
        customClass
      )}
    >
      <div
        className={cn(
          "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300",
          isIlluminated
            ? "bg-[var(--skill-color)] scale-105"
            : "bg-muted group-hover/badge:bg-[var(--skill-color)] group-hover/badge:scale-105 group-active/badge:bg-[var(--skill-color)]"
        )}
      >
        <Icon
          aria-hidden="true"
          className={cn(
            "h-[1.15rem] w-[1.15rem] transition-colors duration-300",
            isIlluminated
              ? "text-white dark:text-slate-950"
              : "text-muted-foreground group-hover/badge:text-white dark:group-hover/badge:text-slate-950 group-active/badge:text-white dark:group-active/badge:text-slate-950"
          )}
        />
      </div>

      <span
        className={cn(
          "text-sm sm:text-[0.94rem] font-semibold leading-snug transition-colors duration-300",
          isIlluminated
            ? "text-foreground"
            : "text-foreground/85 group-hover/badge:text-foreground"
        )}
      >
        {name[language]}
      </span>
    </div>
  );
}
