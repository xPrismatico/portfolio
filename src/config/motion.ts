// src/config/motion.ts
// Calibrated scroll-reveal presets & project micro-scene timing constants

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.22 as const,
  margin: "0px 0px -85px 0px",
};

export const VIEWPORT_TALL = {
  once: true,
  amount: 0.12 as const,
  margin: "0px 0px -75px 0px",
};

export const SECTION_REVEAL = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT_ONCE,
  transition: { duration: 0.56, ease: EASE_OUT_EXPO },
};

export const PROJECT_SCENE_DURATION_MS = 1550;
export const PROJECT_SCENE_COOLDOWN_MS = 10_000;
