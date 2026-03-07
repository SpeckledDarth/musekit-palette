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
          <circle cx="140" cy="160" r="60" fill={primaryColor} opacity="0.12" />

          <rect x="95" y="80" width="90" height="65" rx="8" fill={primaryColor} opacity="0.9" />
          <rect x="100" y="85" width="80" height="45" rx="4" fill="var(--card-bg)" />
          <line x1="110" y1="100" x2="160" y2="100" stroke={primaryColor} strokeWidth="2" opacity="0.4" />
          <line x1="110" y1="108" x2="150" y2="108" stroke={primaryColor} strokeWidth="2" opacity="0.25" />
          <line x1="110" y1="116" x2="155" y2="116" stroke={primaryColor} strokeWidth="2" opacity="0.25" />
          <rect x="100" y="130" width="80" height="10" rx="2" fill={primaryColor} opacity="0.15" />

          <ellipse cx="200" cy="145" rx="22" ry="22" fill={primaryColor} opacity="0.2" />
          <circle cx="200" cy="140" r="10" fill={primaryColor} opacity="0.35" />
          <rect x="190" y="155" width="20" height="25" rx="6" fill={primaryColor} opacity="0.3" />

          <ellipse cx="120" cy="170" rx="18" ry="18" fill={primaryColor} opacity="0.2" />
          <circle cx="120" cy="166" r="9" fill={primaryColor} opacity="0.4" />
          <rect x="108" y="178" width="24" height="30" rx="8" fill={primaryColor} opacity="0.35" />
          <line x1="120" y1="195" x2="145" y2="140" stroke={primaryColor} strokeWidth="2.5" opacity="0.3" />

          <rect x="80" y="215" width="120" height="8" rx="3" fill={primaryColor} opacity="0.15" />
          <rect x="80" y="208" width="35" height="8" rx="2" fill={primaryColor} opacity="0.25" />
          <rect x="120" y="208" width="35" height="8" rx="2" fill={primaryColor} opacity="0.2" />
          <rect x="160" y="208" width="40" height="8" rx="2" fill={primaryColor} opacity="0.18" />

          <polygon points="60,70 68,55 76,70" fill={primaryColor} opacity="0.2" />
          <circle cx="220" cy="75" r="5" fill={primaryColor} opacity="0.25" />
          <circle cx="75" cy="140" r="3" fill={primaryColor} opacity="0.3" />
          <circle cx="210" cy="210" r="4" fill={primaryColor} opacity="0.2" />
          <line x1="55" y1="200" x2="65" y2="190" stroke={primaryColor} strokeWidth="2" opacity="0.15" />
          <line x1="225" y1="100" x2="235" y2="90" stroke={primaryColor} strokeWidth="2" opacity="0.15" />
        </svg>
      </div>
    </div>
  );
}
