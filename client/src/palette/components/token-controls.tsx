"use client";

import type { DesignTokens } from "../types";

interface TokenControlsProps {
  tokens: DesignTokens;
  onUpdateToken: (key: keyof DesignTokens, value: string | number) => void;
  section?: "typography" | "cards" | "spacing";
}

interface TokenSliderProps {
  label: string;
  value: string;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (value: string) => void;
}

function TokenSlider({ label, value, min, max, step = 1, unit, onChange }: TokenSliderProps) {
  const parsed = parseFloat(value);
  const numericValue = Number.isNaN(parsed) ? min : Math.max(min, Math.min(max, parsed));

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-medium" style={{ color: "var(--foreground-color)" }}>
          {label}
        </label>
        <span
          className="inline-block text-xs font-mono px-1.5 py-0.5 rounded"
          style={{
            backgroundColor: "var(--secondary-bg)",
            color: "var(--muted-fg)",
            border: "1px solid var(--border-color)",
          }}
        >
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={numericValue}
        onChange={(e) => onChange(`${e.target.value}${unit}`)}
        className="w-full"
        data-testid={`slider-${label.toLowerCase().replace(/\s+/g, "-")}`}
      />
    </div>
  );
}

interface ShadowSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

function ShadowSelector({ value, onChange }: ShadowSelectorProps) {
  const options = ["none", "subtle", "medium", "strong"];
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-medium" style={{ color: "var(--foreground-color)" }}>
        Shadow Style
      </label>
      <div className="grid grid-cols-4 gap-1">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className="px-2 py-1.5 rounded text-[10px] font-medium capitalize transition-colors cursor-pointer"
            style={{
              backgroundColor: value === opt ? "var(--accent-shade-b)" : "var(--secondary-bg)",
              color: value === opt ? "var(--contrast-high)" : "var(--muted-fg)",
              border: value === opt ? "none" : "1px solid var(--border-color)",
            }}
            data-testid={`shadow-${opt}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export function TokenControls({ tokens, onUpdateToken, section }: TokenControlsProps) {
  return (
    <div data-testid="token-controls">
      {section === "typography" && (
        <div className="space-y-4">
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
          <TokenSlider
            label="Letter Spacing"
            value={tokens.letterSpacing}
            min={-1}
            max={3}
            step={0.1}
            unit="px"
            onChange={(v) => onUpdateToken("letterSpacing", v)}
          />
          <TokenSlider
            label="Line Height"
            value={tokens.lineHeight}
            min={1}
            max={2.2}
            step={0.1}
            unit=""
            onChange={(v) => onUpdateToken("lineHeight", v)}
          />
        </div>
      )}

      {section === "cards" && (
        <div className="space-y-4">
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
            label="Border Width"
            value={tokens.borderWidth}
            min={0}
            max={4}
            unit="px"
            onChange={(v) => onUpdateToken("borderWidth", v)}
          />
          <ShadowSelector
            value={tokens.shadowStyle}
            onChange={(v) => onUpdateToken("shadowStyle", v)}
          />
        </div>
      )}

      {section === "spacing" && (
        <div className="space-y-4">
          <TokenSlider
            label="Spacing Unit"
            value={tokens.spacingUnit}
            min={4}
            max={32}
            unit="px"
            onChange={(v) => onUpdateToken("spacingUnit", v)}
          />
        </div>
      )}
    </div>
  );
}
