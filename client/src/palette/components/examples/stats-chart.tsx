"use client";

import { ChevronDown } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const segments = [
  { label: "Views", value: 45, offset: 0 },
  { label: "Clicks", value: 30, offset: 45 },
  { label: "Sales", value: 25, offset: 75 },
];

export function StatsChart({ primaryColor }: ExampleComponentProps) {
  const size = 140;
  const strokeWidth = 18;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const opacities = [1, 0.5, 0.25];

  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-stats-chart"
    >
      <div className="flex items-center justify-between gap-2 mb-5">
        <h3
          className="font-semibold"
          style={{ fontSize: "var(--h2-font-size, 16px)", color: "var(--foreground-color)" }}
        >
          Stats
        </h3>
        <button
          className="flex items-center gap-1 px-3 py-1.5 transition-colors"
          style={{
            fontSize: "var(--small-font-size, 12px)",
            color: "var(--muted-fg)",
            backgroundColor: "var(--secondary-bg)",
            borderRadius: "calc(var(--card-radius, 20px) * 0.4)",
          }}
          data-testid="button-stats-period"
        >
          This year
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex items-center justify-center mb-5">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {segments.map((seg, i) => {
            const dashLength = (seg.value / 100) * circumference;
            const dashOffset = -((seg.offset / 100) * circumference);
            return (
              <circle
                key={seg.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={primaryColor}
                strokeWidth={strokeWidth}
                strokeDasharray={`${dashLength} ${circumference - dashLength}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                opacity={opacities[i]}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
              />
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-center gap-5">
        {segments.map((seg, i) => (
          <div key={seg.label} className="flex items-center gap-2" data-testid={`stat-legend-${seg.label.toLowerCase()}`}>
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: primaryColor, opacity: opacities[i] }}
            />
            <span style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}>
              {seg.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
