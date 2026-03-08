"use client";

import type { GradientConfig } from "../types";
import { generateTailwindShades } from "../lib/color-utils";

const SHADE_OPTIONS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

interface GradientControlsProps {
  gradientConfig: GradientConfig;
  onUpdate: (updates: Partial<GradientConfig>) => void;
  baseColor: string;
}

export function GradientControls({ gradientConfig, onUpdate, baseColor }: GradientControlsProps) {
  const shades = generateTailwindShades(baseColor);
  const shadeMap = Object.fromEntries(shades.map((s) => [s.shade, `#${s.hex}`]));

  const toggleStop = (shade: number) => {
    const current = gradientConfig.stops;
    if (current.includes(shade)) {
      if (current.length <= 2) return;
      onUpdate({ stops: current.filter((s) => s !== shade).sort((a, b) => a - b) });
    } else {
      if (current.length >= 3) return;
      onUpdate({ stops: [...current, shade].sort((a, b) => a - b) });
    }
  };

  const gradientString = gradientConfig.stops
    .map((s) => `var(--palette-${s})`)
    .join(", ");

  return (
    <div data-testid="gradient-controls">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-medium" style={{ color: "var(--foreground-color)" }}>
          Enabled
        </span>
        <button
          onClick={() => onUpdate({ enabled: !gradientConfig.enabled })}
          className="relative rounded-full transition-all duration-200"
          role="switch"
          aria-checked={gradientConfig.enabled}
          aria-label="Toggle gradient"
          style={{
            width: 40,
            height: 22,
            backgroundColor: gradientConfig.enabled
              ? "var(--surface-primary-strong)"
              : "transparent",
            border: gradientConfig.enabled
              ? "1.5px solid var(--surface-primary-strong)"
              : "1.5px solid var(--muted-fg)",
          }}
          data-testid="toggle-gradient-enabled"
        >
          <span
            className="absolute rounded-full transition-all duration-200"
            style={{
              width: 16,
              height: 16,
              top: 2,
              left: gradientConfig.enabled ? 20 : 2,
              backgroundColor: gradientConfig.enabled ? "#FFFFFF" : "var(--muted-fg)",
              boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
            }}
          />
        </button>
      </div>

      <div
        className="transition-opacity duration-200"
        style={{ opacity: gradientConfig.enabled ? 1 : 0.4, pointerEvents: gradientConfig.enabled ? "auto" : "none" }}
      >
        <p className="text-xs font-medium mb-2" style={{ color: "var(--foreground-color)" }}>
          Shade Stops
          <span className="ml-1.5 font-normal" style={{ color: "var(--muted-fg)" }}>
            ({gradientConfig.stops.length}/3)
          </span>
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {SHADE_OPTIONS.map((shade) => {
            const isSelected = gradientConfig.stops.includes(shade);
            const hex = shadeMap[shade] || "#888";
            return (
              <button
                key={shade}
                onClick={() => toggleStop(shade)}
                className="flex flex-col items-center gap-0.5 p-1 rounded-md transition-all"
                style={{
                  border: isSelected
                    ? "2px solid var(--foreground-color)"
                    : "2px solid transparent",
                  minWidth: 36,
                }}
                title={`Shade ${shade}`}
                data-testid={`gradient-stop-${shade}`}
              >
                <div
                  className="w-5 h-5 rounded-sm"
                  style={{ backgroundColor: hex }}
                />
                <span
                  className="font-mono leading-none"
                  style={{
                    fontSize: "8px",
                    color: "var(--muted-fg)",
                  }}
                >
                  {shade}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-1.5 mb-4">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-medium" style={{ color: "var(--foreground-color)" }}>
              Angle
            </label>
            <span
              className="inline-block text-xs font-mono px-1.5 py-0.5 rounded"
              style={{
                backgroundColor: "var(--secondary-bg)",
                color: "var(--muted-fg)",
                border: "1px solid var(--border-color)",
              }}
            >
              {gradientConfig.angle}°
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            step={1}
            value={gradientConfig.angle}
            onChange={(e) => onUpdate({ angle: Number(e.target.value) })}
            className="w-full"
            data-testid="slider-gradient-angle"
          />
        </div>

        <p className="text-xs font-medium mb-2" style={{ color: "var(--foreground-color)" }}>
          Preview
        </p>
        <div
          className="h-8 rounded-md"
          style={{
            background: `linear-gradient(${gradientConfig.angle}deg, ${gradientString})`,
            border: "1px solid var(--border-color)",
          }}
          data-testid="gradient-preview-bar"
        />
      </div>
    </div>
  );
}
