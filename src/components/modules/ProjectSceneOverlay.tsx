"use client";

import { useId } from "react";
import { m } from "motion/react";
import { EASE_OUT_EXPO } from "@/config/motion";

interface ProjectSceneOverlayProps {
  projectId: string;
}

/* -------------------------------------------------------------------------- */
/* 1. FLARE — Iconic Space Fire Warning → AI Scan → Blue Microgravity Safe    */
/* -------------------------------------------------------------------------- */
function FlareScene() {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-slate-950/95">
      {/* Subtle deep-space star dots */}
      <svg
        viewBox="0 0 340 132"
        preserveAspectRatio="xMidYMid meet"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`fl-orange-${uid}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="50%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#FDE047" />
          </linearGradient>
          <radialGradient id={`fl-blue-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F0F9FF" />
            <stop offset="48%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </radialGradient>
          <linearGradient id={`fl-beam-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle space orbital arc & micro-stars */}
        <path
          d="M16 112 Q170 8 324 112"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.2"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {[
          [34, 24],
          [78, 18],
          [268, 22],
          [306, 36],
          [292, 98],
          [42, 96],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.4" fill="#BAE6FD" fillOpacity="0.65" />
        ))}

        {/* Phase 1 (0 -> 0.72s): Vivid Orange Ignition Flame + Alert Ring */}
        <m.g
          initial={{ scale: 0.55, opacity: 0 }}
          animate={{ scale: [0.55, 1.08, 1, 0.72], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.92, times: [0, 0.28, 0.65, 1], ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: "104px 72px" }}
        >
          <circle
            cx="104"
            cy="72"
            r="36"
            fill="none"
            stroke="#F97316"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          <path
            d="M104 28 C124 52 132 72 124 92 C119 104 89 104 84 92 C76 72 84 52 104 28 Z"
            fill={`url(#fl-orange-${uid})`}
          />
          <path
            d="M104 54 C113 67 116 78 112 89 C109 95 99 95 96 89 C92 78 95 67 104 54 Z"
            fill="#FEF08A"
          />
        </m.g>

        {/* Phase 2 (0.45s -> 1.05s): AI Suppression Radar Scan Sweeping Left -> Right */}
        <m.rect
          x="0"
          y="8"
          width="54"
          height="116"
          fill={`url(#fl-beam-${uid})`}
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: [-60, 350], opacity: [0, 0.95, 0.95, 0] }}
          transition={{ duration: 0.72, delay: 0.36, ease: "easeInOut" }}
        />

        {/* Phase 3 (0.58s -> 1.48s): Real NASA Spherical Blue Microgravity Flame Stabilized */}
        <m.g
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: [0.3, 1.1, 1], opacity: [0, 1, 1] }}
          transition={{ duration: 0.52, delay: 0.56, ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: "104px 72px" }}
        >
          <circle
            cx="104"
            cy="72"
            r="34"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          <circle cx="104" cy="72" r="22" fill={`url(#fl-blue-${uid})`} />
          <circle cx="104" cy="72" r="9" fill="#F0F9FF" fillOpacity="0.92" />
        </m.g>

        {/* Telemetry Connection Arrow -> Fire Safety Shield Verified */}
        <m.line
          x1="146"
          y1="72"
          x2="206"
          y2="72"
          stroke="#38BDF8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.36, delay: 0.72, ease: EASE_OUT_EXPO }}
        />

        {/* Right Side: Safety Shield + Checkmark */}
        <m.g
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: [0.4, 1.1, 1], opacity: 1 }}
          transition={{ duration: 0.42, delay: 0.88, ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: "248px 72px" }}
        >
          <path
            d="M248 34 L276 46 V70 C276 90 264 103 248 110 C232 103 220 90 220 70 V46 Z"
            fill="#0EA5E9"
            fillOpacity="0.22"
            stroke="#38BDF8"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <m.polyline
            points="236,72 245,81 262,62"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.3, delay: 1.05, ease: EASE_OUT_EXPO }}
          />
        </m.g>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. V&V REFRIGERACIÓN — Cold-Air Streamlines + Frost Crystals + Temp Drop   */
/* -------------------------------------------------------------------------- */
function FrostScene() {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-r from-sky-500/18 via-cyan-400/15 to-blue-600/20 dark:from-sky-950/90 dark:via-cyan-950/85 dark:to-slate-950/95">
      <svg
        viewBox="0 0 340 132"
        preserveAspectRatio="xMidYMid meet"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`vv-wind-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.15" />
            <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Crisp Ice Crystal Corners Glazing the Description Frame */}
        <m.g
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: [0, 0.85, 0.85, 0], scale: 1 }}
          transition={{ duration: 1.48, times: [0, 0.25, 0.78, 1], ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: "170px 66px" }}
        >
          <polygon points="0,0 56,0 24,18 0,46" fill="#7DD3FC" fillOpacity="0.48" />
          <polygon points="340,0 284,0 316,18 340,46" fill="#38BDF8" fillOpacity="0.45" />
          <polygon points="0,132 56,132 24,114 0,86" fill="#38BDF8" fillOpacity="0.45" />
          <polygon points="340,132 284,132 316,114 340,86" fill="#7DD3FC" fillOpacity="0.48" />
        </m.g>

        {/* Left: Minimalist Cooling Unit Louver Vent */}
        <m.g
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
        >
          <rect
            x="24"
            y="34"
            width="42"
            height="64"
            rx="9"
            fill="var(--surface)"
            stroke="#0EA5E9"
            strokeWidth="2.5"
          />
          {[48, 60, 72, 84].map((y) => (
            <line
              key={y}
              x1="33"
              y1={y}
              x2="57"
              y2={y}
              stroke="#38BDF8"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          ))}
        </m.g>

        {/* Center: Sweeping Cold-Air Streamlines */}
        {[
          { d: "M74 46 Q128 32 180 46 T250 46", delay: 0.08 },
          { d: "M74 66 Q128 54 180 66 T254 66", delay: 0.16 },
          { d: "M74 86 Q128 74 180 86 T248 86", delay: 0.24 },
        ].map((line, i) => (
          <m.path
            key={i}
            d={line.d}
            fill="none"
            stroke={`url(#vv-wind-${uid})`}
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0.25] }}
            transition={{ duration: 1.15, delay: line.delay, ease: EASE_OUT_EXPO }}
          />
        ))}

        {/* Center Crisp Rotating Geometric Snowflake */}
        <m.g
          initial={{ scale: 0.3, rotate: -30, opacity: 0 }}
          animate={{ scale: [0.3, 1.06, 1], rotate: [-30, 35, 65], opacity: [0, 1, 0.9] }}
          transition={{ duration: 1.35, delay: 0.15, ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: "168px 66px" }}
          stroke="#0284C7"
          className="dark:stroke-sky-200"
          strokeWidth="2.6"
          strokeLinecap="round"
        >
          {[0, 60, 120].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 168 66)`}>
              <line x1="168" y1="36" x2="168" y2="96" />
              <polyline points="161,45 168,52 175,45" fill="none" />
              <polyline points="161,87 168,80 175,87" fill="none" />
            </g>
          ))}
          <circle cx="168" cy="66" r="5.5" fill="#E0F2FE" strokeWidth="2.2" />
        </m.g>

        {/* Right: Minimalist Thermometer Dropping from Warm -> Glacial Blue */}
        <g>
          <rect
            x="278"
            y="26"
            width="18"
            height="62"
            rx="9"
            fill="var(--surface)"
            stroke="#0EA5E9"
            strokeWidth="2.4"
          />
          <circle cx="287" cy="94" r="14" fill="var(--surface)" stroke="#0EA5E9" strokeWidth="2.4" />
          {/* Dropping mercury column shifting warm orange -> ice blue */}
          <m.rect
            x="283.5"
            y="34"
            width="7"
            height="54"
            rx="3.5"
            initial={{ scaleY: 0.9, fill: "#F97316" }}
            animate={{ scaleY: 0.38, fill: "#0EA5E9" }}
            transition={{ duration: 0.95, delay: 0.25, ease: EASE_OUT_EXPO }}
            style={{ transformOrigin: "287px 88px" }}
          />
          <m.circle
            cx="287"
            cy="94"
            r="8.5"
            initial={{ fill: "#F97316" }}
            animate={{ fill: "#0EA5E9" }}
            transition={{ duration: 0.85, delay: 0.25 }}
          />
        </g>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3 & 4. DASHBOARDS — Minimalist figure pointing up + rising diagonal liquid */
/*        growth triangle + upward arrow + $ coins (1.5s snappy)              */
/* -------------------------------------------------------------------------- */
function DashboardGrowthScene({ variant }: { variant: "forecast" | "revenue" }) {
  const uid = useId().replace(/:/g, "");
  const isRevenue = variant === "revenue";
  const topColor = isRevenue ? "#10B981" : "#38BDF8";
  const bottomColor = isRevenue ? "#0D9488" : "#2563EB";

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 340 132"
        preserveAspectRatio="xMidYMid meet"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`dg-water-${uid}`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor={bottomColor} stopOpacity="0.58" />
            <stop offset="100%" stopColor={topColor} stopOpacity="0.88" />
          </linearGradient>
          <clipPath id={`dg-tri-${uid}`}>
            <polygon points="86,118 324,118 324,18" />
          </clipPath>
        </defs>

        <line
          x1="84"
          y1="118"
          x2="324"
          y2="118"
          stroke="var(--border-strong)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Rising water filling ascending diagonal right-triangle */}
        <g clipPath={`url(#dg-tri-${uid})`}>
          <m.g
            initial={{ y: 112 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.92, ease: EASE_OUT_EXPO }}
          >
            <path
              fill={`url(#dg-water-${uid})`}
              d="M78,16 Q142,4 206,16 T334,16 L334,128 L78,128 Z"
            />
          </m.g>
        </g>

        {isRevenue &&
          [
            { x: 174, h: 28 },
            { x: 214, h: 48 },
            { x: 254, h: 70 },
          ].map((bar, idx) => (
            <m.rect
              key={bar.x}
              x={bar.x}
              y={116 - bar.h}
              width="18"
              height={bar.h}
              rx="4"
              fill="#FFFFFF"
              fillOpacity="0.34"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.36, delay: 0.22 + idx * 0.1, ease: EASE_OUT_EXPO }}
              style={{ transformOrigin: `${bar.x + 9}px 116px` }}
            />
          ))}

        {/* Diagonal upward arrow */}
        <m.path
          d="M88 116 L316 20"
          fill="none"
          stroke={topColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.72, delay: 0.12, ease: EASE_OUT_EXPO }}
        />
        <m.polyline
          points="300,17 318,19 311,35"
          fill="none"
          stroke={topColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.24, delay: 0.68, ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: "316px 20px" }}
        />

        {/* Minimalist Pictogram Human Silhouette pointing upward */}
        <m.g
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
          fill="var(--foreground)"
        >
          <circle cx="42" cy="40" r="8.5" />
          <rect x="34" y="52" width="16" height="33" rx="7" />
          <line x1="34" y1="60" x2="25" y2="79" stroke="var(--foreground)" strokeWidth="5.2" strokeLinecap="round" />
          <m.line
            x1="49"
            y1="58"
            x2="74"
            y2="34"
            stroke="var(--foreground)"
            strokeWidth="5.2"
            strokeLinecap="round"
            initial={{ rotate: 45 }}
            animate={{ rotate: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
            style={{ transformOrigin: "49px 58px" }}
          />
          <line x1="38" y1="84" x2="36" y2="115" stroke="var(--foreground)" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="46" y1="84" x2="49" y2="115" stroke="var(--foreground)" strokeWidth="5.5" strokeLinecap="round" />
        </m.g>

        {/* Rising $ Coins */}
        {[
          { x: 184, y: 66, d: 0.42 },
          { x: 244, y: 42, d: 0.6 },
          { x: 294, y: 24, d: 0.78 },
        ].map((coin) => (
          <m.g
            key={coin.x}
            initial={{ y: 16, scale: 0.4, opacity: 0 }}
            animate={{ y: [16, -8, -14], scale: [0.4, 1.05, 0.95], opacity: [0, 1, 0] }}
            transition={{ duration: 0.85, delay: coin.d, ease: EASE_OUT_EXPO }}
          >
            <circle cx={coin.x} cy={coin.y} r="10.5" fill={isRevenue ? "#10B981" : "#2563EB"} stroke="#FFFFFF" strokeWidth="1.8" />
            <text
              x={coin.x}
              y={coin.y + 4}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11.5"
              fontWeight="800"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              $
            </text>
          </m.g>
        ))}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. YIREH — Cargo truck zips across → digital form auto-fills + green check */
/* -------------------------------------------------------------------------- */
function CargoTruckScene() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 340 132"
        preserveAspectRatio="xMidYMid meet"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        <line
          x1="18"
          y1="108"
          x2="322"
          y2="108"
          stroke="var(--border-strong)"
          strokeWidth="2"
          strokeDasharray="7 5"
          strokeLinecap="round"
        />

        {/* Act 1 (0 -> 0.78s): Cargo Truck gliding left-to-right */}
        <m.g
          initial={{ x: -130, opacity: 0 }}
          animate={{ x: [-130, 85, 360], opacity: [0, 1, 1] }}
          transition={{ duration: 0.82, times: [0, 0.46, 1], ease: [0.35, 0, 0.25, 1] }}
        >
          <line x1="6" y1="68" x2="24" y2="68" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="12" y1="80" x2="26" y2="80" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="32" y="52" width="76" height="44" rx="7" fill="#2563EB" />
          <line x1="44" y1="68" x2="96" y2="68" stroke="#93C5FD" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="44" y1="78" x2="82" y2="78" stroke="#93C5FD" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M111 64 H135 L148 78 V96 H111 Z" fill="#0EA5E9" />
          <path d="M117 69 H132 L140 78 H117 Z" fill="#E0F2FE" />
          <circle cx="56" cy="98" r="9.5" fill="var(--foreground)" stroke="var(--surface)" strokeWidth="2.5" />
          <circle cx="129" cy="98" r="9.5" fill="var(--foreground)" stroke="var(--surface)" strokeWidth="2.5" />
        </m.g>

        {/* Act 2 (0.52s -> 1.48s): Clean Digital Form filling lines + check */}
        <m.g
          initial={{ scale: 0.75, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.34, delay: 0.52, ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: "170px 66px" }}
        >
          <rect
            x="92"
            y="18"
            width="156"
            height="94"
            rx="12"
            fill="var(--surface)"
            stroke="var(--primary)"
            strokeWidth="2.4"
          />
          <rect x="108" y="32" width="54" height="7" rx="3.5" fill="var(--primary)" fillOpacity="0.85" />
          {[50, 70, 90].map((y, idx) => (
            <g key={y}>
              <rect x="108" y={y} width="124" height="12" rx="4" fill="var(--muted)" />
              <m.line
                x1="114"
                y1={y + 6}
                x2={216 - idx * 18}
                y2={y + 6}
                stroke="#0EA5E9"
                strokeWidth="3.2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.24, delay: 0.72 + idx * 0.14, ease: EASE_OUT_EXPO }}
              />
            </g>
          ))}
          <m.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.2, 1], opacity: 1 }}
            transition={{ duration: 0.28, delay: 1.12, ease: EASE_OUT_EXPO }}
            style={{ transformOrigin: "242px 24px" }}
          >
            <circle cx="242" cy="24" r="14" fill="#16A34A" stroke="var(--surface)" strokeWidth="2.5" />
            <polyline
              points="236,24 240.5,28.5 249,19.5"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </m.g>
        </m.g>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. BYG COMPRAS — Product → 3 quotes → winning quote pops $ & dispatches    */
/* -------------------------------------------------------------------------- */
function PurchasingScene() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 340 132"
        preserveAspectRatio="xMidYMid meet"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        <m.line
          x1="64"
          y1="66"
          x2="284"
          y2="66"
          stroke="var(--border-strong)"
          strokeWidth="2.2"
          strokeDasharray="5 5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        />

        {/* Product Cube */}
        <m.g
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: "44px 66px" }}
        >
          <rect x="22" y="44" width="44" height="44" rx="9" fill="#2563EB" />
          <line x1="22" y1="60" x2="66" y2="60" stroke="#93C5FD" strokeWidth="2.2" />
          <line x1="44" y1="44" x2="44" y2="60" stroke="#93C5FD" strokeWidth="2.2" />
        </m.g>

        {/* Secondary Quotes fanning out then fading */}
        {[24, 108].map((cy) => (
          <m.g
            key={cy}
            initial={{ x: -85, opacity: 0, scale: 0.6 }}
            animate={{ x: [-85, 0, 0], opacity: [0, 0.85, 0.16], scale: [0.6, 1, 0.86] }}
            transition={{ duration: 1.05, delay: 0.18, times: [0, 0.45, 1], ease: EASE_OUT_EXPO }}
          >
            <rect x="138" y={cy - 13} width="54" height="26" rx="6" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.8" />
            <line x1="148" y1={cy - 3} x2="180" y2={cy - 3} stroke="var(--muted-foreground)" strokeWidth="2" strokeLinecap="round" />
            <line x1="148" y1={cy + 4} x2="170" y2={cy + 4} stroke="var(--muted-foreground)" strokeWidth="2" strokeLinecap="round" />
          </m.g>
        ))}

        {/* Winning Quote highlights, pops $, dispatches right */}
        <m.g
          initial={{ x: -95, scale: 0.6, opacity: 0 }}
          animate={{
            x: [-95, 0, 0, 122],
            scale: [0.6, 1.06, 1.06, 0.88],
            opacity: [0, 1, 1, 0],
          }}
          transition={{ duration: 1.35, delay: 0.16, times: [0, 0.34, 0.7, 1], ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: "168px 66px" }}
        >
          <rect x="134" y="44" width="68" height="44" rx="10" fill="var(--surface)" stroke="#F59E0B" strokeWidth="2.8" />
          <line x1="146" y1="60" x2="186" y2="60" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="146" y1="72" x2="174" y2="72" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
          <m.g
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.18, 1] }}
            transition={{ duration: 0.3, delay: 0.68, ease: EASE_OUT_EXPO }}
            style={{ transformOrigin: "198px 44px" }}
          >
            <circle cx="198" cy="44" r="12" fill="#16A34A" stroke="var(--surface)" strokeWidth="2" />
            <text x="198" y="48.5" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" style={{ fontFamily: "var(--font-sans)" }}>
              $
            </text>
          </m.g>
        </m.g>

        {/* Approved Order Destination */}
        <m.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.15, 1], opacity: 1 }}
          transition={{ duration: 0.32, delay: 1.05, ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: "294px 66px" }}
        >
          <circle cx="294" cy="66" r="18" fill="#2563EB" />
          <polyline points="286,66 292,72 303,60" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </m.g>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. MONTECRISTO — Minimalist E-Commerce Cart loading packages & $ checkout  */
/* -------------------------------------------------------------------------- */
function EcommerceScene() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 340 132"
        preserveAspectRatio="xMidYMid meet"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        <line x1="24" y1="112" x2="316" y2="112" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />

        <m.g
          initial={{ x: -120, opacity: 0 }}
          animate={{ x: [-120, 0, 0, 185], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.48, times: [0, 0.28, 0.72, 1], ease: EASE_OUT_EXPO }}
        >
          <m.rect
            x="144"
            y="40"
            width="22"
            height="22"
            rx="5"
            fill="#38BDF8"
            initial={{ y: -32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.3, ease: EASE_OUT_EXPO }}
          />
          <m.rect
            x="170"
            y="34"
            width="24"
            height="28"
            rx="5"
            fill="#2563EB"
            initial={{ y: -36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.44, ease: EASE_OUT_EXPO }}
          />
          <path
            d="M114 48 H128 L142 92 H204 L216 56 H134"
            fill="none"
            stroke="var(--foreground)"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="150" cy="104" r="7.5" fill="var(--primary)" />
          <circle cx="196" cy="104" r="7.5" fill="var(--primary)" />

          <m.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.2, 1], opacity: 1 }}
            transition={{ duration: 0.28, delay: 0.74, ease: EASE_OUT_EXPO }}
            style={{ transformOrigin: "218px 34px" }}
          >
            <circle cx="218" cy="34" r="12.5" fill="#16A34A" />
            <text x="218" y="38.5" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" style={{ fontFamily: "var(--font-sans)" }}>
              $
            </text>
          </m.g>
        </m.g>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8 & 9. SELENE 2D / 3D — Horizontal Console on left controlling SELENE      */
/*        (white cat with red cape) jumping cleanly across the right!         */
/* -------------------------------------------------------------------------- */
function SeleneGameScene({ is3D }: { is3D: boolean }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 340 132"
        preserveAspectRatio="xMidYMid meet"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        {/* Left: Compact Gamepad Console */}
        <m.g
          initial={{ x: -14, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
        >
          <rect
            x="16"
            y="44"
            width="92"
            height="44"
            rx="20"
            fill="var(--surface)"
            stroke="var(--foreground)"
            strokeWidth="2.4"
          />
          {/* D-Pad */}
          <rect x="31" y="63" width="16" height="6" rx="2" fill="var(--foreground)" />
          <rect x="36" y="58" width="6" height="16" rx="2" fill="var(--foreground)" />
          {/* Action Buttons pulsing in sync */}
          <m.circle
            cx="89"
            cy="61"
            r="4.5"
            fill="#DC2626"
            animate={{ scale: [1, 1.35, 1, 1.35, 1] }}
            transition={{ duration: 1.0, delay: 0.15 }}
            style={{ transformOrigin: "89px 61px" }}
          />
          <m.circle
            cx="78"
            cy="72"
            r="4.5"
            fill="#2563EB"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 0.55, delay: 0.45 }}
            style={{ transformOrigin: "78px 72px" }}
          />
        </m.g>

        {/* Right Stage: Platforms (2D) or Portal + Home (3D) */}
        {is3D ? (
          <>
            <m.ellipse
              cx="222"
              cy="66"
              rx="13"
              ry="30"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3.2"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              style={{ transformOrigin: "222px 66px" }}
            />
            <m.g
              initial={{ opacity: 0.45, scale: 0.9 }}
              animate={{ opacity: 1, scale: [0.9, 1.08, 1] }}
              transition={{ duration: 0.42, delay: 0.72 }}
              style={{ transformOrigin: "294px 68px" }}
            >
              <polygon points="272,62 294,40 316,62" fill="#2563EB" />
              <rect x="278" y="62" width="32" height="26" rx="4" fill="var(--surface)" stroke="#2563EB" strokeWidth="2.2" />
              <rect x="290" y="71" width="8" height="12" rx="2" fill="#FBBF24" />
            </m.g>
          </>
        ) : (
          <>
            <rect x="132" y="96" width="46" height="7" rx="3.5" fill="#2563EB" fillOpacity="0.85" />
            <rect x="200" y="80" width="48" height="7" rx="3.5" fill="#0EA5E9" fillOpacity="0.85" />
            <rect x="270" y="92" width="48" height="7" rx="3.5" fill="#2563EB" fillOpacity="0.85" />
            <m.circle
              cx="296"
              cy="72"
              r="7.5"
              fill="#FBBF24"
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: [1, 1.35, 0], opacity: [1, 1, 0] }}
              transition={{ duration: 0.3, delay: 1.05 }}
              style={{ transformOrigin: "296px 72px" }}
            />
          </>
        )}

        {/* SELENE — Unmistakable White Cat with Pointed Ears, Whiskers, Curving Tail & Flowing Red Cape */}
        <m.g
          initial={{ x: 132, y: 58 }}
          animate={
            is3D
              ? { x: [132, 200, 252], y: [58, 38, 52] }
              : { x: [132, 174, 206, 242, 272], y: [58, 28, 44, 24, 54] }
          }
          transition={{ duration: 1.15, delay: 0.12, ease: "easeInOut" }}
        >
          {/* Animated Curving White Cat Tail wagging gracefully behind */}
          <m.path
            d="M4 25 C-6 23 -10 12 -4 7 C-1 4.5 2 6.5 1 10"
            fill="none"
            stroke="#0F172A"
            strokeWidth="5.2"
            strokeLinecap="round"
            animate={{ rotate: [0, 12, -8, 6, 0] }}
            transition={{ duration: 0.75, repeat: 1 }}
            style={{ transformOrigin: "4px 25px" }}
          />
          <m.path
            d="M4 25 C-6 23 -10 12 -4 7 C-1 4.5 2 6.5 1 10"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            animate={{ rotate: [0, 12, -8, 6, 0] }}
            transition={{ duration: 0.75, repeat: 1 }}
            style={{ transformOrigin: "4px 25px" }}
          />

          {/* Flowing Crimson Red Superhero Cape fluttering dynamically */}
          <m.path
            d="M14 19 C3 20 -11 23 -17 31 C-7 33 4 30 14 25 Z"
            fill="#DC2626"
            stroke="#991B1B"
            strokeWidth="1.2"
            strokeLinejoin="round"
            animate={{ rotate: [0, -11, 7, -5, 0] }}
            transition={{ duration: 0.65, repeat: 1 }}
            style={{ transformOrigin: "14px 20px" }}
          />

          {/* Little White Paws tucked in mid-air leap */}
          <ellipse cx="9" cy="31" rx="3.4" ry="2.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.4" />
          <ellipse cx="22" cy="30.5" rx="3.4" ry="2.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.4" />

          {/* Sleek White Cat Body */}
          <ellipse cx="14.5" cy="25" rx="10.5" ry="7.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />

          {/* Distinct Pointed Triangular Cat Ears (clearly visible above head!) + Pink Inner Ears */}
          <polygon points="15,10 17.5,0 22,8.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.7" strokeLinejoin="round" />
          <polygon points="16.8,8.5 18.2,3.2 20.6,8" fill="#FDA4AF" />

          <polygon points="24,8.5 28.5,0 30.5,10.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.7" strokeLinejoin="round" />
          <polygon points="25.2,8.2 27.8,3.2 29.1,9" fill="#FDA4AF" />

          {/* White Cat Head */}
          <ellipse cx="23" cy="14.5" rx="8.6" ry="7.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />

          {/* Expressive Eyes + Tiny Pink Nose */}
          <circle cx="20.2" cy="13.8" r="1.45" fill="#0F172A" />
          <circle cx="26.2" cy="13.8" r="1.45" fill="#0F172A" />
          <circle cx="20.6" cy="13.3" r="0.45" fill="#FFFFFF" />
          <circle cx="26.6" cy="13.3" r="0.45" fill="#FFFFFF" />
          <polygon points="22.1,15.8 24.5,15.8 23.3,17.2" fill="#FB7185" />

          {/* Delicate Cat Whiskers */}
          <line x1="12.5" y1="15.2" x2="17" y2="15.6" stroke="#475569" strokeWidth="1" strokeLinecap="round" />
          <line x1="12.8" y1="17.4" x2="17.2" y2="16.9" stroke="#475569" strokeWidth="1" strokeLinecap="round" />
          <line x1="29.2" y1="15.6" x2="33.6" y2="15.2" stroke="#475569" strokeWidth="1" strokeLinecap="round" />
          <line x1="29" y1="16.9" x2="33.4" y2="17.4" stroke="#475569" strokeWidth="1" strokeLinecap="round" />

          {/* Red Cape Collar Clasp */}
          <path d="M15.5 20.5 Q22 23 27.5 20" fill="none" stroke="#DC2626" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="22.5" cy="21.5" r="1.6" fill="#FBBF24" />
        </m.g>
      </svg>
    </div>
  );
}

export default function ProjectSceneOverlay({ projectId }: ProjectSceneOverlayProps) {
  const renderScene = () => {
    switch (projectId) {
      case "flare-nasa":
        return <FlareScene />;
      case "vyv":
        return <FrostScene />;
      case "dashboard-financiero":
        return <DashboardGrowthScene variant="forecast" />;
      case "dashboard-ventas-clientes":
        return <DashboardGrowthScene variant="revenue" />;
      case "yireh-servicios-carga":
        return <CargoTruckScene />;
      case "bygcompras":
        return <PurchasingScene />;
      case "montecristo":
        return <EcommerceScene />;
      case "selene":
        return <SeleneGameScene is3D={false} />;
      case "selene-vuelta-casa":
        return <SeleneGameScene is3D />;
      default:
        return <DashboardGrowthScene variant="forecast" />;
    }
  };

  return (
    <m.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-xl border border-primary/25 bg-surface shadow-inner"
    >
      {renderScene()}
    </m.div>
  );
}
