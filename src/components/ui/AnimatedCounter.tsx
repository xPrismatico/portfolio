"use client";

import { useEffect, useRef, useState } from "react";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { cn } from "@/libs/utils";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  ariaLabel?: string;
}

export default function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 950,
  className,
  ariaLabel,
}: AnimatedCounterProps) {
  const { reduceMotion } = useAccessibility();
  const [displayValue, setDisplayValue] = useState<number>(reduceMotion ? value : 0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduceMotion) {
      queueMicrotask(() => setDisplayValue(value));
      return;
    }

    const node = ref.current;
    if (!node || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting) return;

        setHasAnimated(true);
        observer.disconnect();

        const start = performance.now();
        let rafId = 0;

        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Smooth easeOutCubic for snappy, decisive finish
          const eased = 1 - Math.pow(1 - progress, 3);
          const next = Math.round(eased * value);
          setDisplayValue(next);

          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplayValue(value);
          }
        };

        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, duration, reduceMotion, hasAnimated]);

  const shown = reduceMotion ? value : displayValue;

  return (
    <span
      ref={ref}
      aria-label={ariaLabel ?? `${prefix}${value}${suffix}`}
      className={cn("tabular-nums inline-flex items-baseline", className)}
    >
      {prefix && <span>{prefix}</span>}
      <span>{shown}</span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}
