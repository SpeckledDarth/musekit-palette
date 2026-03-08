"use client";

import { ChevronDown } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const segments = [
  { label: "Views", value: 55, displayPct: "55%" },
  { label: "Clicks", value: 30, displayPct: "30%" },
  { label: "Sales", value: 15, displayPct: "15%" },
];

export function StatsChart({ primaryColor }: ExampleComponentProps) {
  const size = 180;
  const strokeWidth = 28;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const opacities = [1, 0.6, 0.35];

  let cumulativeOffset = 0;
  const segmentData = segments.map((seg, i) => {
    const dashLength = (seg.value / 100) * circumference;
    const offset = cumulativeOffset;
    cumulativeOffset += seg.value;

    const midAngle = ((offset + seg.value / 2) / 100) * 360 - 90;
    const midRad = (midAngle * Math.PI) / 180;
    const bubbleRadius = radius + strokeWidth / 2 + 16;
    const bx = size / 2 + bubbleRadius * Math.cos(midRad);
    const by = size / 2 + bubbleRadius * Math.sin(midRad);

    return { ...seg, dashLength, dashOffset: -(offset / 100) * circumference, opacity: opacities[i], bx, by };
  });

  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-stats-chart"
    >
      <div className="flex items-center justify-between gap-2" style={{ marginBottom: "var(--spacing-unit, 16px)" }}>
        <h3
          className="font-semibold"
          style={{ fontSize: "var(--h3-font-size, 16px)", color: "var(--foreground-color)" }}
        >
          Stats
        </h3>
        <button
          className="flex items-center gap-1 px-3 py-1.5 transition-colors"
          style={{
            fontSize: "var(--small-font-size, 12px)",
            color: "var(--muted-fg)",
            backgroundColor: "var(--secondary-bg)",
            borderRadius: "var(--button-radius, 8px)",
            padding: "var(--button-padding-y, 8px) var(--button-padding-x, 16px)",
          }}
          data-testid="button-stats-period"
        >
          This year
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <svg
          width={size + 40}
          height={size + 40}
          viewBox={`-20 -20 ${size + 40} ${size + 40}`}
          style={{ maxWidth: "100%", height: "auto" }}
        >
          {segmentData.map((seg) => (
            <circle
              key={seg.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="var(--chart-primary)"
              strokeWidth={strokeWidth}
              strokeDasharray={`${seg.dashLength} ${circumference - seg.dashLength}`}
              strokeDashoffset={seg.dashOffset}
              strokeLinecap="round"
              opacity={seg.opacity}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          ))}

          <text
            x={size / 2}
            y={size / 2 - 10}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--muted-fg)"
            style={{ fontSize: "10px" }}
          >
            Total Count
          </text>
          <text
            x={size / 2}
            y={size / 2 + 12}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--foreground-color)"
            style={{ fontSize: "28px", fontWeight: 700 }}
            data-testid="stats-total-count"
          >
            1.7K
          </text>

          {segmentData.map((seg) => (
            <g key={`bubble-${seg.label}`}>
              <circle cx={seg.bx} cy={seg.by} r="14" fill="var(--secondary-bg)" stroke="var(--border-color)" strokeWidth="1.5" />
              <text
                x={seg.bx}
                y={seg.by}
                textAnchor="middle"
                dominantBaseline="central"
                fill="var(--foreground-color)"
                style={{ fontSize: "9px", fontWeight: 600 }}
                data-testid={`stats-pct-${seg.label.toLowerCase()}`}
              >
                {seg.displayPct}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="flex items-center justify-center gap-5 mt-2">
        {segments.map((seg, i) => (
          <div key={seg.label} className="flex items-center gap-2" data-testid={`stat-legend-${seg.label.toLowerCase()}`}>
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: "var(--chart-primary)", opacity: opacities[i] }}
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
