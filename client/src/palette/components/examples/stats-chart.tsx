"use client";

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import type { ExampleComponentProps } from "../../types";

const data = [
  { month: "Jan", views: 4000, clicks: 2400, sales: 1200 },
  { month: "Feb", views: 3000, clicks: 1398, sales: 900 },
  { month: "Mar", views: 5000, clicks: 3200, sales: 1600 },
  { month: "Apr", views: 4500, clicks: 2800, sales: 1400 },
  { month: "May", views: 6000, clicks: 3600, sales: 1800 },
  { month: "Jun", views: 5500, clicks: 3400, sales: 1700 },
  { month: "Jul", views: 7000, clicks: 4200, sales: 2100 },
  { month: "Aug", views: 6500, clicks: 3900, sales: 1950 },
  { month: "Sep", views: 8000, clicks: 4800, sales: 2400 },
  { month: "Oct", views: 7500, clicks: 4500, sales: 2250 },
  { month: "Nov", views: 9000, clicks: 5400, sales: 2700 },
  { month: "Dec", views: 8500, clicks: 5100, sales: 2550 },
];

export function StatsChart({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 8px)",
        padding: "var(--card-padding, 20px)",
      }}
      data-testid="example-stats-chart"
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <h3 className="font-semibold" style={{ fontSize: "var(--h2-font-size, 14px)", color: "var(--foreground-color)" }}>
          Stats
        </h3>
        <span style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>This year</span>
      </div>
      <div className="h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "var(--muted-fg)" }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--card-bg)",
                border: "1px solid var(--border-color)",
                borderRadius: "6px",
                fontSize: "12px",
              }}
            />
            <Line type="monotone" dataKey="views" stroke={primaryColor} strokeWidth={2} dot={false} name="Views" />
            <Line type="monotone" dataKey="clicks" stroke={`${primaryColor}80`} strokeWidth={1.5} dot={false} name="Clicks" />
            <Line type="monotone" dataKey="sales" stroke={`${primaryColor}40`} strokeWidth={1.5} dot={false} name="Sales" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
