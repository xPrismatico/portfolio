"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { LazyMotion, domAnimation, MotionConfig } from "motion/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AccessibilityProvider, useAccessibility } from "@/contexts/AccessibilityContext";

function MotionWrapper({ children }: { children: ReactNode }) {
  const { reduceMotion } = useAccessibility();

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion={reduceMotion ? "always" : "user"}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

export default function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
      <LanguageProvider>
        <AccessibilityProvider>
          <MotionWrapper>{children}</MotionWrapper>
        </AccessibilityProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
