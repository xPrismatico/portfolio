"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, ReactNode } from "react";
import type { ColorBlindMode, ContrastMode, TextScale } from "@/interfaces";

interface AccessibilityState {
  textScale: TextScale;
  colorBlindMode: ColorBlindMode;
  contrastMode: ContrastMode;
  reduceMotion: boolean;
}

interface AccessibilityContextValue extends AccessibilityState {
  setTextScale: (scale: TextScale) => void;
  setColorBlindMode: (mode: ColorBlindMode) => void;
  toggleContrastMode: () => void;
  toggleReduceMotion: () => void;
  resetAccessibility: () => void;
  hasActiveCustomizations: boolean;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
}

const STORAGE_KEY = "sf-portfolio-a11y-v1";

const DEFAULT_STATE: AccessibilityState = {
  textScale: "normal",
  colorBlindMode: "none",
  contrastMode: "normal",
  reduceMotion: false,
};

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined);

function applyDomAttributes(state: AccessibilityState) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.textScale = state.textScale;
  root.dataset.colorVision = state.colorBlindMode;
  root.dataset.contrast = state.contrastMode;
  root.dataset.reducedMotion = state.reduceMotion ? "true" : "false";
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AccessibilityState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Hydrate saved accessibility preferences after mount to prevent SSR mismatch
  useEffect(() => {
    let initial = { ...DEFAULT_STATE };
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AccessibilityState>;
        initial = {
          textScale: parsed.textScale === "large" || parsed.textScale === "xlarge" ? parsed.textScale : "normal",
          colorBlindMode:
            parsed.colorBlindMode === "protanopia" ||
            parsed.colorBlindMode === "deuteranopia" ||
            parsed.colorBlindMode === "tritanopia" ||
            parsed.colorBlindMode === "achromatopsia"
              ? parsed.colorBlindMode
              : "none",
          contrastMode: parsed.contrastMode === "high" ? "high" : "normal",
          reduceMotion: Boolean(parsed.reduceMotion),
        };
      } else if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        initial.reduceMotion = true;
      }
    } catch {
      // Ignore storage errors (private browsing / restricted storage)
    }

    applyDomAttributes(initial);
    // Use microtask to avoid synchronous setState-in-effect lint warning
    queueMicrotask(() => {
      setState(initial);
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    applyDomAttributes(state);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  const setTextScale = useCallback((textScale: TextScale) => {
    setState((prev) => ({ ...prev, textScale }));
  }, []);

  const setColorBlindMode = useCallback((colorBlindMode: ColorBlindMode) => {
    setState((prev) => ({ ...prev, colorBlindMode }));
  }, []);

  const toggleContrastMode = useCallback(() => {
    setState((prev) => ({
      ...prev,
      contrastMode: prev.contrastMode === "high" ? "normal" : "high",
    }));
  }, []);

  const toggleReduceMotion = useCallback(() => {
    setState((prev) => ({ ...prev, reduceMotion: !prev.reduceMotion }));
  }, []);

  const resetAccessibility = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const hasActiveCustomizations =
    state.textScale !== "normal" ||
    state.colorBlindMode !== "none" ||
    state.contrastMode !== "normal" ||
    state.reduceMotion;

  return (
    <AccessibilityContext.Provider
      value={{
        ...state,
        setTextScale,
        setColorBlindMode,
        toggleContrastMode,
        toggleReduceMotion,
        resetAccessibility,
        hasActiveCustomizations,
        isMenuOpen,
        setIsMenuOpen,
        toggleMenu,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error("useAccessibility must be used within AccessibilityProvider");
  }
  return ctx;
}
