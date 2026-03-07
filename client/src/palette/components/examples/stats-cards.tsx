"use client";

import { TrendingUp } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const stats = [
  { title: "Total Subscribers", value: "14,283", prev: "13,829", change: "+3.2%", positive: true },
  { title: "Avg. Open Rate", value: "58.3%", prev: "52.4%", change: "+5.9%", positive: true },
  { title: "Avg. Click Rate", value: "24.7%", prev: "21.3%", change: "+3.4%", positive: true },
];

export function StatsCards({ primaryColor }: ExampleComponentProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" data-testid="example-stats">
      {stats.map((stat) => (
        <div
          key={stat.title}
          style={{
            backgroundColor: "var(--card-bg)",
            border: "var(--border-width, 1px) solid var(--border-color)",
            borderRadius: "var(--card-radius, 20px)",
            padding: "var(--card-padding, 24px)",
          }}
          data-testid={`stat-${stat.title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <p
            className="mb-3 font-medium"
            style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}
          >
            {stat.title}
          </p>
          <p
            className="font-bold"
            style={{ fontSize: "var(--h1-font-size, 40px)", color: "var(--foreground-color)" }}
          >
            {stat.value}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}>
              {stat.prev}
            </span>
            <span
              className="font-medium flex items-center gap-1"
              style={{
                fontSize: "var(--small-font-size, 12px)",
                color: stat.positive ? "var(--status-success)" : "var(--status-danger)",
              }}
            >
              <TrendingUp className="w-3 h-3" />
              {stat.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
