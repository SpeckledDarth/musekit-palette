"use client";

import { RotateCcw } from "lucide-react";
import type { DesignTokens } from "../types";

interface TokenControlsProps {
  tokens: DesignTokens;
  onUpdateToken: (key: keyof DesignTokens, value: string) => void;
  onReset: () => void;
}

interface TokenSliderProps {
  label: string;
  value: string;
  min: number;
  max: number;
  unit: string;
  onChange: (value: string) => void;
}

function TokenSlider({ label, value, min, max, unit, onChange }: TokenSliderProps) {
  const parsed = parseFloat(value);
  const numericValue = Number.isNaN(parsed) ? min : Math.max(min, Math.min(max, parsed));

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-medium" style={{ color: "var(--foreground-color)" }}>
          {label}
        </label>
        <span
          className="text-xs font-mono px-1.5 py-0.5 rounded"
          style={{ backgroundColor: "var(--secondary-bg)", color: "var(--muted-fg)" }}
        >
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={numericValue}
        onChange={(e) => onChange(`${e.target.value}${unit}`)}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
        style={{ accentColor: "var(--palette-primary, #2200FF)" }}
        data-testid={`slider-${label.toLowerCase().replace(/\s+/g, "-")}`}
      />
    </div>
  );
}

export function TokenControls({ tokens, onUpdateToken, onReset }: TokenControlsProps) {
  return (
    <div
      className="rounded-lg p-5"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
      }}
      data-testid="token-controls"
    >
      <div className="flex items-center justify-between gap-2 mb-5">
        <h3 className="text-sm font-semibold" style={{ color: "var(--foreground-color)" }}>
          Design Tokens
        </h3>
        <button
          onClick={onReset}
          className="p-1.5 rounded-md transition-colors"
          style={{ color: "var(--muted-fg)" }}
          data-testid="button-reset-tokens"
          title="Reset to defaults"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--muted-fg)" }}>
            Layout
          </p>
          <div className="space-y-3">
            <TokenSlider
              label="Card Padding"
              value={tokens.cardPadding}
              min={8}
              max={40}
              unit="px"
              onChange={(v) => onUpdateToken("cardPadding", v)}
            />
            <TokenSlider
              label="Card Radius"
              value={tokens.cardRadius}
              min={0}
              max={32}
              unit="px"
              onChange={(v) => onUpdateToken("cardRadius", v)}
            />
            <TokenSlider
              label="Spacing Unit"
              value={tokens.spacingUnit}
              min={4}
              max={32}
              unit="px"
              onChange={(v) => onUpdateToken("spacingUnit", v)}
            />
            <TokenSlider
              label="Border Width"
              value={tokens.borderWidth}
              min={0}
              max={4}
              unit="px"
              onChange={(v) => onUpdateToken("borderWidth", v)}
            />
          </div>
        </div>

        <div
          className="my-3"
          style={{ borderTop: "1px solid var(--border-color)" }}
        />

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--muted-fg)" }}>
            Typography
          </p>
          <div className="space-y-3">
            <TokenSlider
              label="H1 Font Size"
              value={tokens.h1FontSize}
              min={24}
              max={56}
              unit="px"
              onChange={(v) => onUpdateToken("h1FontSize", v)}
            />
            <TokenSlider
              label="H2 Font Size"
              value={tokens.h2FontSize}
              min={16}
              max={48}
              unit="px"
              onChange={(v) => onUpdateToken("h2FontSize", v)}
            />
            <TokenSlider
              label="H3 Font Size"
              value={tokens.h3FontSize}
              min={12}
              max={24}
              unit="px"
              onChange={(v) => onUpdateToken("h3FontSize", v)}
            />
            <TokenSlider
              label="Body Font Size"
              value={tokens.bodyFontSize}
              min={10}
              max={24}
              unit="px"
              onChange={(v) => onUpdateToken("bodyFontSize", v)}
            />
            <TokenSlider
              label="Small Font Size"
              value={tokens.smallFontSize}
              min={8}
              max={16}
              unit="px"
              onChange={(v) => onUpdateToken("smallFontSize", v)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
