"use client";

import { generateTailwindShades } from "../lib/color-utils";

const SHADE_OPTIONS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

interface AccentRangeControlProps {
  min: number;
  max: number;
  baseColor: string;
  onUpdate: (min: number, max: number) => void;
}

export function AccentRangeControl({ min, max, baseColor, onUpdate }: AccentRangeControlProps) {
  const shades = generateTailwindShades(baseColor);
  const shadeMap = Object.fromEntries(shades.map((s) => [s.shade, `#${s.hex}`]));

  const handleClick = (shade: number) => {
    if (shade === min && shade === max) return;

    if (shade <= min) {
      onUpdate(shade, max);
    } else if (shade >= max) {
      onUpdate(min, shade);
    } else {
      const distToMin = Math.abs(SHADE_OPTIONS.indexOf(shade) - SHADE_OPTIONS.indexOf(min));
      const distToMax = Math.abs(SHADE_OPTIONS.indexOf(shade) - SHADE_OPTIONS.indexOf(max));
      if (distToMin <= distToMax) {
        onUpdate(shade, max);
      } else {
        onUpdate(min, shade);
      }
    }
  };

  return (
    <div data-testid="accent-range-control">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium" style={{ color: "var(--foreground-color)" }}>
          Shade Range
        </span>
        <span
          className="inline-block text-xs font-mono px-1.5 py-0.5 rounded"
          style={{
            backgroundColor: "var(--secondary-bg)",
            color: "var(--muted-fg)",
            border: "1px solid var(--border-color)",
          }}
          data-testid="text-accent-range-label"
        >
          {min} – {max}
        </span>
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {SHADE_OPTIONS.map((shade) => {
          const hex = shadeMap[shade] || "#888";
          const inRange = shade >= min && shade <= max;
          const isMin = shade === min;
          const isMax = shade === max;

          return (
            <button
              key={shade}
              onClick={() => handleClick(shade)}
              className="flex flex-col items-center gap-0.5 flex-1 rounded-md transition-all min-w-[36px] min-h-[36px]"
              style={{
                padding: "4px 0",
                border: (isMin || isMax)
                  ? "2px solid var(--foreground-color)"
                  : "2px solid transparent",
                opacity: inRange ? 1 : 0.3,
              }}
              title={`Shade ${shade}`}
              data-testid={`accent-shade-${shade}`}
            >
              <div
                className="w-full rounded-sm"
                style={{
                  backgroundColor: hex,
                  height: 18,
                  minWidth: 0,
                }}
              />
              <span
                className="font-mono leading-none"
                style={{
                  fontSize: "9px",
                  color: "var(--muted-fg)",
                }}
              >
                {shade}
              </span>
            </button>
          );
        })}
      </div>

      <div
        className="h-4 rounded-md"
        style={{
          background: (() => {
            const rangeShades = SHADE_OPTIONS.filter((s) => s >= min && s <= max);
            if (rangeShades.length === 0) return shadeMap[500] || "#888";
            const colors = rangeShades.map((s) => shadeMap[s] || "#888");
            return `linear-gradient(90deg, ${colors.join(", ")})`;
          })(),
          border: "1px solid var(--border-color)",
        }}
        data-testid="accent-range-preview"
      />
    </div>
  );
}
