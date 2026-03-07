"use client";

import { CURATED_FONTS } from "../lib/font-loader";

interface FontSelectorProps {
  bodyFont: string;
  headingFont: string;
  onUpdateBodyFont: (font: string) => void;
  onUpdateHeadingFont: (font: string) => void;
}

function FontDropdown({
  label,
  value,
  onChange,
  testId,
}: {
  label: string;
  value: string;
  onChange: (font: string) => void;
  testId: string;
}) {
  return (
    <div>
      <p
        className="text-[10px] font-medium uppercase tracking-wider mb-1.5"
        style={{ color: "var(--muted-fg)" }}
      >
        {label}
      </p>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg px-3 py-2.5 text-sm cursor-pointer appearance-none"
        style={{
          backgroundColor: "var(--card-bg)",
          color: "var(--foreground-color)",
          border: "1px solid var(--border-color)",
          fontFamily: `'${value}', sans-serif`,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
          paddingRight: "36px",
        }}
        data-testid={testId}
      >
        {CURATED_FONTS.map((font) => (
          <option key={font} value={font} style={{ fontFamily: `'${font}', sans-serif` }}>
            {font}
          </option>
        ))}
      </select>
    </div>
  );
}

export function FontSelector({
  bodyFont,
  headingFont,
  onUpdateBodyFont,
  onUpdateHeadingFont,
}: FontSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <FontDropdown
        label="Body Font"
        value={bodyFont}
        onChange={onUpdateBodyFont}
        testId="select-body-font"
      />
      <FontDropdown
        label="Heading Font"
        value={headingFont}
        onChange={onUpdateHeadingFont}
        testId="select-heading-font"
      />
    </div>
  );
}
