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
      <div className="flex-1 flex items-center justify-center">
        <svg
          viewBox="0 0 280 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", maxWidth: "240px", height: "auto" }}
          data-testid="svg-placeholder"
        >
          <circle cx="140" cy="160" r="60" fill="var(--surface-primary-subtle)" />

          <rect x="95" y="80" width="90" height="65" rx="8" fill="var(--surface-primary-strong)" opacity="0.9" />
          <rect x="100" y="85" width="80" height="45" rx="4" fill="var(--card-bg)" />
          <line x1="110" y1="100" x2="160" y2="100" stroke="var(--chart-secondary)" strokeWidth="2" />
          <line x1="110" y1="108" x2="150" y2="108" stroke="var(--chart-tertiary)" strokeWidth="2" />
          <line x1="110" y1="116" x2="155" y2="116" stroke="var(--chart-tertiary)" strokeWidth="2" />
          <rect x="100" y="130" width="80" height="10" rx="2" fill="var(--surface-primary-subtle)" />

          <ellipse cx="200" cy="145" rx="22" ry="22" fill="var(--surface-primary-muted)" />
          <circle cx="200" cy="140" r="10" fill="var(--surface-primary-strong)" opacity="0.5" />
          <rect x="190" y="155" width="20" height="25" rx="6" fill="var(--surface-primary-muted)" />

          <ellipse cx="120" cy="170" rx="18" ry="18" fill="var(--surface-primary-muted)" />
          <circle cx="120" cy="166" r="9" fill="var(--surface-primary-strong)" opacity="0.5" />
          <rect x="108" y="178" width="24" height="30" rx="8" fill="var(--surface-primary-muted)" />
          <line x1="120" y1="195" x2="145" y2="140" stroke="var(--chart-secondary)" strokeWidth="2.5" />

          <rect x="80" y="215" width="120" height="8" rx="3" fill="var(--surface-primary-subtle)" />
          <rect x="80" y="208" width="35" height="8" rx="2" fill="var(--surface-primary-muted)" />
          <rect x="120" y="208" width="35" height="8" rx="2" fill="var(--surface-primary)" />
          <rect x="160" y="208" width="40" height="8" rx="2" fill="var(--surface-primary-muted)" />

          <polygon points="60,70 68,55 76,70" fill="var(--surface-primary-muted)" />
          <circle cx="220" cy="75" r="5" fill="var(--surface-primary-muted)" />
          <circle cx="75" cy="140" r="3" fill="var(--chart-secondary)" />
          <circle cx="210" cy="210" r="4" fill="var(--surface-primary-muted)" />
          <line x1="55" y1="200" x2="65" y2="190" stroke="var(--surface-primary-subtle)" strokeWidth="2" />
          <line x1="225" y1="100" x2="235" y2="90" stroke="var(--surface-primary-subtle)" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}
