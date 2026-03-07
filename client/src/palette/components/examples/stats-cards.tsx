"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const stats = [
  { title: "Total Subscribers", value: "71,842", subtext: "from 70,946", change: "+12%", positive: true },
  { title: "Avg. Open Rate", value: "58.16%", subtext: "from 56.14%", change: "+2.02%", positive: true },
  { title: "Avg. Click Rate", value: "24.57%", subtext: "from 28.62%", change: "-4.05%", positive: false },
];

export function StatsCards({ primaryColor }: ExampleComponentProps) {
  return (
    <div className="grid grid-cols-3 gap-3" data-testid="example-stats">
      {stats.map((stat) => (
        <div
          key={stat.title}
          style={{
            backgroundColor: "var(--card-bg)",
            border: "var(--border-width, 1px) solid var(--border-color)",
            borderRadius: "var(--card-radius, 8px)",
            padding: "var(--card-padding, 20px)",
          }}
          data-testid={`stat-${stat.title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <p className="mb-2" style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>
            {stat.title}
          </p>
          <p className="text-lg font-bold" style={{ color: "var(--foreground-color)" }}>{stat.value}</p>
          <div className="flex items-center gap-1.5 mt-1">
            <span style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>{stat.subtext}</span>
            <span
              className="font-medium flex items-center gap-0.5"
              style={{
                fontSize: "var(--small-font-size, 10px)",
                color: stat.positive ? "var(--status-success)" : "var(--status-danger)",
              }}
            >
              {stat.positive ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
              {stat.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
