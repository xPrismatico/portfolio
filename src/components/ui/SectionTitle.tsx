"use client";

import { useRef } from "react";
import { m, useInView } from "motion/react";
import { cn } from "@/libs/utils";
import { EASE_OUT_EXPO } from "@/config/motion";

interface SectionTitleProps {
  index?: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export default function SectionTitle({
  index,
  title,
  subtitle,
  className,
  align = "left",
}: SectionTitleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // Observe the untransformed outer container so titles NEVER get stuck invisible
  const isInView = useInView(containerRef, {
    once: true,
    amount: 0.12,
    margin: "0px 0px -40px 0px",
  });

  const isCentered = align === "center";
  const words = title.split(" ");

  return (
    <div
      ref={containerRef}
      className={cn("mb-10 sm:mb-12", isCentered ? "text-center" : "text-left", className)}
    >
      {/* Animated Eyebrow Kicker */}
      <m.div
        initial={{ opacity: 0, x: isCentered ? 0 : -14, y: isCentered ? 8 : 0 }}
        animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: isCentered ? 0 : -14, y: isCentered ? 8 : 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        className={cn(
          "inline-flex items-center gap-2.5 mb-3",
          isCentered && "justify-center"
        )}
      >
        {index && (
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold px-2.5 py-0.5 rounded-md bg-primary-soft text-primary-text border border-primary/25">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            {index}
          </span>
        )}
        {subtitle && (
          <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-primary-text">
            {subtitle}
          </span>
        )}
      </m.div>

      {/* Masked Editorial Word-by-Word Title Reveal driven by parent isInView */}
      <h2
        aria-label={title}
        className={cn(
          "text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-foreground leading-[1.15] flex flex-wrap gap-x-[0.28em] gap-y-1",
          isCentered ? "justify-center" : "justify-start"
        )}
      >
        {words.map((word, wordIndex) => (
          <span
            key={`${word}-${wordIndex}`}
            aria-hidden="true"
            className="inline-block overflow-hidden py-0.5"
          >
            <m.span
              initial={{ y: "105%", opacity: 0 }}
              animate={isInView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
              transition={{
                duration: 0.54,
                delay: 0.06 + wordIndex * 0.07,
                ease: EASE_OUT_EXPO,
              }}
              className="inline-block text-foreground"
            >
              {word}
            </m.span>
          </span>
        ))}
      </h2>

      {/* Precision Self-Drawing Accent Underline */}
      <div
        className={cn(
          "mt-4 flex items-center gap-2",
          isCentered ? "justify-center" : "justify-start"
        )}
        aria-hidden="true"
      >
        <m.span
          initial={{ scaleX: 0, opacity: 0 }}
          animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT_EXPO }}
          className={cn(
            "h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent",
            isCentered ? "origin-center" : "origin-left"
          )}
        />
        <m.span
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.35, delay: 0.38, ease: EASE_OUT_EXPO }}
          className="h-1.5 w-1.5 rounded-full bg-primary"
        />
      </div>
    </div>
  );
}
