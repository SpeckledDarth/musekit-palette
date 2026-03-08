"use client";

import type { ExampleComponentProps } from "../../types";

const stats = [
  { title: "Total Subscribers", value: "71,842", prev: "70,946", change: "+12%", positive: true },
  { title: "Avg. Open Rate", value: "58.16%", prev: "56.14%", change: "+2.02%", positive: true },
  { title: "Avg. Click Rate", value: "24.57%", prev: "28.62%", change: "-4.05%", positive: false },
];

export function StatsCards({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-stats"
    >
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-3" style={{ gap: "var(--spacing-unit, 16px)" }}>
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="flex-1 flex flex-col justify-center"
            data-testid={`stat-${stat.title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <p
              className="font-medium"
              style={{
                fontSize: "var(--small-font-size, 12px)",
                color: "var(--muted-fg)",
                marginBottom: "calc(var(--spacing-unit, 16px) * 0.5)",
              }}
            >
              {stat.title}
            </p>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span
                className="font-bold"
                style={{ fontSize: "var(--h2-font-size, 30px)", color: "var(--accent-shade-b)" }}
              >
                {stat.value}
              </span>
              <span
                style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}
              >
                from {stat.prev}
              </span>
              <span
                className="font-medium"
                style={{
                  fontSize: "calc(var(--small-font-size, 12px) * 0.83)",
                  backgroundColor: stat.positive
                    ? "color-mix(in srgb, var(--status-success) 10%, transparent)"
                    : "color-mix(in srgb, var(--status-danger) 10%, transparent)",
                  color: stat.positive
                    ? "var(--status-success)"
                    : "var(--status-danger)",
                  borderRadius: "var(--badge-radius, 999px)",
                  padding: "var(--badge-padding-y, 2px) var(--badge-padding-x, 10px)",
                }}
              >
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
