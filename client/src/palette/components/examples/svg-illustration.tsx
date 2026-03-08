"use client";

import type { ExampleComponentProps } from "../../types";

export function SvgIllustration({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-svg-illustration"
    >
      <div className="flex-1 flex items-center justify-center" style={{ padding: "var(--spacing-unit, 16px)" }}>
        <svg
          viewBox="0 0 280 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", maxWidth: "240px", height: "auto" }}
          data-testid="svg-placeholder"
        >
          <circle cx="140" cy="160" r="60" fill="color-mix(in srgb, var(--accent-shade-a) 55%, transparent)" />

          <rect x="95" y="80" width="90" height="65" rx="8" fill="var(--accent-shade-c)" />
          <rect x="100" y="85" width="80" height="45" rx="4" fill="var(--secondary-bg)" />
          <line x1="110" y1="100" x2="160" y2="100" stroke="var(--accent-shade-a)" strokeWidth="2.5" />
          <line x1="110" y1="108" x2="150" y2="108" stroke="var(--accent-shade-b)" strokeWidth="2.5" />
          <line x1="110" y1="116" x2="155" y2="116" stroke="var(--accent-shade-b)" strokeWidth="2.5" />
          <rect x="100" y="130" width="80" height="10" rx="2" fill="color-mix(in srgb, var(--accent-shade-a) 55%, transparent)" />

          <ellipse cx="200" cy="145" rx="22" ry="22" fill="color-mix(in srgb, var(--accent-shade-b) 65%, transparent)" />
          <circle cx="200" cy="140" r="10" fill="var(--accent-shade-c)" opacity="0.8" />
          <rect x="190" y="155" width="20" height="25" rx="6" fill="color-mix(in srgb, var(--accent-shade-b) 65%, transparent)" />

          <ellipse cx="120" cy="170" rx="18" ry="18" fill="color-mix(in srgb, var(--accent-shade-a) 65%, transparent)" />
          <circle cx="120" cy="166" r="9" fill="var(--accent-shade-b)" opacity="0.8" />
          <rect x="108" y="178" width="24" height="30" rx="8" fill="color-mix(in srgb, var(--accent-shade-a) 65%, transparent)" />
          <line x1="120" y1="195" x2="145" y2="140" stroke="var(--accent-shade-a)" strokeWidth="2.5" />

          <rect x="80" y="215" width="120" height="8" rx="3" fill="color-mix(in srgb, var(--accent-shade-a) 50%, transparent)" />
          <rect x="80" y="208" width="35" height="8" rx="2" fill="color-mix(in srgb, var(--accent-shade-b) 70%, transparent)" />
          <rect x="120" y="208" width="35" height="8" rx="2" fill="var(--accent-shade-b)" />
          <rect x="160" y="208" width="40" height="8" rx="2" fill="color-mix(in srgb, var(--accent-shade-c) 70%, transparent)" />

          <polygon points="60,70 68,55 76,70" fill="color-mix(in srgb, var(--accent-shade-c) 65%, transparent)" />
          <circle cx="220" cy="75" r="5" fill="color-mix(in srgb, var(--accent-shade-b) 65%, transparent)" />
          <circle cx="75" cy="140" r="3" fill="var(--accent-shade-a)" />
          <circle cx="210" cy="210" r="4" fill="color-mix(in srgb, var(--accent-shade-c) 65%, transparent)" />
          <line x1="55" y1="200" x2="65" y2="190" stroke="color-mix(in srgb, var(--accent-shade-a) 55%, transparent)" strokeWidth="2" />
          <line x1="225" y1="100" x2="235" y2="90" stroke="color-mix(in srgb, var(--accent-shade-a) 55%, transparent)" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}
