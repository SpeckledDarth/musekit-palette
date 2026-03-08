"use client";

import type { DesignTokens } from "../types";

interface SelectControlProps {
  label: string;
  tokenKey: keyof DesignTokens;
  value: string;
  options: { value: string; label: string }[];
  onChange: (key: keyof DesignTokens, value: string | number) => void;
}

export function SelectControl({ label, tokenKey, value, options, onChange }: SelectControlProps) {
  return (
    <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
      <label
        className="text-[11px] font-medium"
        style={{ color: "var(--muted-fg)" }}
      >
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(tokenKey, e.target.value)}
        className="text-[11px] rounded px-2 py-1 outline-none"
        style={{
          backgroundColor: "var(--secondary-bg)",
          color: "var(--foreground-color)",
          border: "1px solid var(--border-color)",
          maxWidth: 140,
        }}
        data-testid={`select-${tokenKey}`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}

interface ToggleControlProps {
  label: string;
  tokenKey: keyof DesignTokens;
  checked: boolean;
  onChange: (key: keyof DesignTokens, value: boolean) => void;
}

export function ToggleControl({ label, tokenKey, checked, onChange }: ToggleControlProps) {
  return (
    <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
      <label
        className="text-[11px] font-medium"
        style={{ color: "var(--muted-fg)" }}
      >
        {label}
      </label>
      <button
        onClick={() => onChange(tokenKey, !checked)}
        className="relative rounded-full transition-colors"
        style={{
          width: 36,
          height: 20,
          backgroundColor: checked ? "var(--surface-primary-strong)" : "var(--secondary-bg)",
          border: "1px solid var(--border-color)",
          cursor: "pointer",
        }}
        data-testid={`toggle-${tokenKey}`}
      >
        <span
          className="absolute top-0.5 rounded-full transition-transform"
          style={{
            width: 16,
            height: 16,
            backgroundColor: checked ? "var(--text-on-primary)" : "var(--muted-fg)",
            transform: checked ? "translateX(17px)" : "translateX(1px)",
            transition: "transform 150ms ease, background-color 150ms ease",
          }}
        />
      </button>
    </div>
  );
}

interface RangeControlProps {
  label: string;
  tokenKey: keyof DesignTokens;
  value: number;
  min: number;
  max: number;
  step: number;
  displayValue?: string;
  onChange: (key: keyof DesignTokens, value: number) => void;
}

export function RangeControl({ label, tokenKey, value, min, max, step, displayValue, onChange }: RangeControlProps) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 4 }}>
        <label
          className="text-[11px] font-medium"
          style={{ color: "var(--muted-fg)" }}
        >
          {label}
        </label>
        <span className="text-[10px]" style={{ color: "var(--muted-fg)" }}>
          {displayValue ?? value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(tokenKey, Number(e.target.value))}
        data-testid={`range-${tokenKey}`}
      />
    </div>
  );
}

interface TextInputControlProps {
  label: string;
  tokenKey: keyof DesignTokens;
  value: string;
  placeholder?: string;
  onChange: (key: keyof DesignTokens, value: string) => void;
}

export function TextInputControl({ label, tokenKey, value, placeholder, onChange }: TextInputControlProps) {
  return (
    <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
      <label
        className="text-[11px] font-medium"
        style={{ color: "var(--muted-fg)" }}
      >
        {label}
      </label>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(tokenKey, e.target.value)}
        className="text-[11px] rounded px-2 py-1 outline-none"
        style={{
          backgroundColor: "var(--secondary-bg)",
          color: "var(--foreground-color)",
          border: "1px solid var(--border-color)",
          maxWidth: 120,
        }}
        data-testid={`input-${tokenKey}`}
      />
    </div>
  );
}
