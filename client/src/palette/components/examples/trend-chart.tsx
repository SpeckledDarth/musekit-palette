"use client";

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { generateTailwindShades } from "../../lib/color-utils";
import type { ExampleComponentProps } from "../../types";

const data = [
  { month: "Jan", revenue: 32, expenses: 24 },
  { month: "Feb", revenue: 38, expenses: 28 },
  { month: "Mar", revenue: 35, expenses: 26 },
  { month: "Apr", revenue: 48, expenses: 30 },
  { month: "May", revenue: 52, expenses: 34 },
  { month: "Jun", revenue: 58, expenses: 32 },
  { month: "Jul", revenue: 62, expenses: 36 },
  { month: "Aug", revenue: 68, expenses: 38 },
];

export function TrendChart({ primaryColor }: ExampleComponentProps) {
  const shades = generateTailwindShades(primaryColor);
  const shadeMap = Object.fromEntries(shades.map((s) => [s.shade, `#${s.hex}`]));
  const lineSecondary = shadeMap[300] || `${primaryColor}80`;

  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-trend-chart"
    >
      <div className="flex items-center justify-between gap-2" style={{ marginBottom: "calc(var(--spacing-unit, 16px) * 0.25)" }}>
        <h3
          className="font-semibold"
          style={{
            fontSize: "var(--h3-font-size, 16px)",
            color: "var(--foreground-color)",
          }}
        >
          Growth
        </h3>
        <div
          className="flex items-center gap-4 flex-wrap"
          style={{
            fontSize: "var(--small-font-size, 12px)",
            color: "var(--muted-fg)",
          }}
        >
          <span className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: primaryColor }}
            />
            Revenue
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: lineSecondary }}
            />
            Expenses
          </span>
        </div>
      </div>

      <div className="flex items-baseline gap-2" style={{ marginBottom: "var(--spacing-unit, 16px)" }}>
        <span
          className="font-bold"
          style={{
            fontSize: "var(--h1-font-size, 40px)",
            color: "var(--text-accent)",
          }}
          data-testid="trend-value"
        >
          $84,254
        </span>
        <span
          style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}
          data-testid="trend-prev"
        >
          from $72,130
        </span>
        <span
          className="font-medium"
          style={{
            fontSize: "calc(var(--small-font-size, 12px) * 0.83)",
            backgroundColor: "color-mix(in srgb, var(--status-success) 10%, transparent)",
            color: "var(--status-success)",
            borderRadius: "var(--badge-radius, 999px)",
            padding: "var(--badge-padding-y, 2px) var(--badge-padding-x, 10px)",
          }}
          data-testid="trend-change"
        >
          +16.8%
        </span>
      </div>

      <div className="flex-1 min-h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--border-color)"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 10,
                fill: "var(--muted-fg)",
              }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--card-bg)",
                border: "1px solid var(--border-color)",
                borderRadius: "calc(var(--card-radius, 20px) * 0.4)",
                fontSize: "var(--small-font-size, 12px)",
              }}
              cursor={{ stroke: "var(--border-color)", strokeDasharray: "3 3" }}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke={primaryColor}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, fill: primaryColor }}
            />
            <Line
              type="monotone"
              dataKey="expenses"
              stroke={lineSecondary}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: lineSecondary }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
