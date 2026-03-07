"use client";

import { stylePresets } from "../data/style-presets";

interface StylePresetGridProps {
  activePresetId: string | null;
  onSelectPreset: (presetId: string) => void;
}

export function StylePresetGrid({ activePresetId, onSelectPreset }: StylePresetGridProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {stylePresets.map((preset) => {
        const isActive = activePresetId === preset.id;
        return (
          <button
            key={preset.id}
            onClick={() => onSelectPreset(preset.id)}
            className="text-left rounded-lg p-3 transition-all duration-150 cursor-pointer"
            style={{
              backgroundColor: isActive ? "var(--accent-bg)" : "transparent",
              border: isActive
                ? "2px solid var(--accent-shade-b)"
                : "1px solid var(--border-color)",
              opacity: isActive ? 1 : 0.85,
            }}
            data-testid={`preset-${preset.id}`}
          >
            <div
              className="font-semibold leading-tight mb-1"
              style={{ fontSize: "12px", color: "var(--foreground-color)" }}
            >
              {preset.name}
            </div>
            <div
              className="leading-tight"
              style={{ fontSize: "10px", color: "var(--muted-fg)" }}
            >
              {preset.description}
            </div>
          </button>
        );
      })}
    </div>
  );
}
