"use client";

import { cn } from "@/libs/utils";

interface IconProps {
  className?: string;
}

/**
 * Envelope icon whose top flap smoothly opens upward on parent `.group:hover` / `.group:active`
 * revealing a tiny peeking letter slip.
 */
export function AnimatedMailIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-4 w-4 overflow-visible", className)}
    >
      {/* Peeking inner letter sheet on hover */}
      <rect
        x="6.5"
        y="6.5"
        width="11"
        height="7"
        rx="1"
        strokeWidth="1.5"
        className="opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:opacity-90 group-hover:-translate-y-2.5 group-active:opacity-90 group-active:-translate-y-2.5"
      />
      {/* Envelope body */}
      <rect x="2.5" y="5.5" width="19" height="14" rx="2" />
      {/* Closed flap (fades/flips upward on hover) */}
      <path
        d="M3.2 7L12 13L20.8 7"
        className="origin-[12px_6px] transition-all duration-300 ease-out group-hover:opacity-0 group-hover:-translate-y-1 group-active:opacity-0"
      />
      {/* Open flap pointing upward on hover */}
      <path
        d="M3.2 6.8L12 1.2L20.8 6.8"
        className="opacity-0 translate-y-1.5 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-active:opacity-100 group-active:translate-y-0"
      />
    </svg>
  );
}

/**
 * Download icon whose arrow smoothly dips and rebounds upward on parent `.group:hover`.
 */
export function AnimatedDownloadIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-4 w-4 overflow-visible", className)}
    >
      {/* Anchored tray */}
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      {/* Animated arrow group */}
      <g className="icon-download-arrow">
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </g>
    </svg>
  );
}

/**
 * Crisp Phone icon with playful ringing tilt on hover.
 */
export function AnimatedPhoneIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn(
        "h-5 w-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110",
        className
      )}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
