"use client";

import type { Stat } from "@/interfaces";
import { useLanguage } from "@/contexts/LanguageContext";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { cn } from "@/libs/utils";

interface StatCardProps {
  stat: Stat;
  index: number;
  className?: string;
}

export default function StatCard({ stat, index, className }: StatCardProps) {
  const { language } = useLanguage();
  const Icon = stat.icon;

  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between gap-4 p-6 sm:p-7 transition-colors duration-200 hover:bg-surface-elevated/80",
        className
      )}
    >
      {/* Precision top hairline accent on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
      />

      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground">
          0{index + 1}
        </span>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-primary-soft text-primary-text transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
        </div>
      </div>

      <div>
        <div className="font-mono text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
          <AnimatedCounter
            value={stat.numericValue}
            prefix={stat.prefix}
            suffix={stat.suffix}
            ariaLabel={`${stat.value} ${stat.label[language]}`}
          />
        </div>
        <h3 className="mt-1.5 text-sm sm:text-base font-bold text-foreground leading-snug">
          {stat.label[language]}
        </h3>
        {stat.caption && (
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-snug">
            {stat.caption[language]}
          </p>
        )}
      </div>
    </div>
  );
}
