// src/components/ui/ColorVisionFilters.tsx
// Scientifically calibrated Brettel/Vienot SVG color matrices for color vision deficiency assistance.
// Explicit width="0" height="0" without overflow:hidden ensures iOS WebKit resolves filter IDs reliably.

export default function ColorVisionFilters() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
    >
      <defs>
        {/* Protanopia (Red-blind) */}
        <filter id="cvd-protanopia" colorInterpolationFilters="linearRGB">
          <feColorMatrix
            type="matrix"
            values="0.567 0.433 0.000 0 0
                    0.558 0.442 0.000 0 0
                    0.000 0.242 0.758 0 0
                    0.000 0.000 0.000 1 0"
          />
        </filter>

        {/* Deuteranopia (Green-blind) */}
        <filter id="cvd-deuteranopia" colorInterpolationFilters="linearRGB">
          <feColorMatrix
            type="matrix"
            values="0.625 0.375 0.000 0 0
                    0.700 0.300 0.000 0 0
                    0.000 0.300 0.700 0 0
                    0.000 0.000 0.000 1 0"
          />
        </filter>

        {/* Tritanopia (Blue-yellow blind) */}
        <filter id="cvd-tritanopia" colorInterpolationFilters="linearRGB">
          <feColorMatrix
            type="matrix"
            values="0.950 0.050 0.000 0 0
                    0.000 0.433 0.567 0 0
                    0.000 0.475 0.525 0 0
                    0.000 0.000 0.000 1 0"
          />
        </filter>
      </defs>
    </svg>
  );
}
