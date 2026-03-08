"use client";

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { generateTailwindShades } from "../../lib/color-utils";
import type { ExampleComponentProps } from "../../types";

const data = [
  { month: "Jul", income: 50, expenses: 30, savings: 20 },
  { month: "Aug", income: 70, expenses: 40, savings: 30 },
  { month: "Sep", income: 65, expenses: 38, savings: 27 },
  { month: "Oct", income: 80, expenses: 45, savings: 35 },
  { month: "Nov", income: 75, expenses: 42, savings: 33 },
];

export function RevenueChart({ primaryColor }: ExampleComponentProps) {
  const shades = generateTailwindShades(primaryColor);
  const shadeMap = Object.fromEntries(shades.map((s) => [s.shade, `#${s.hex}`]));

  const barPrimary = shadeMap[500] || primaryColor;
  const barSecondary = shadeMap[300] || `${primaryColor}80`;
  const barTertiary = shadeMap[200] || `${primaryColor}50`;

  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-revenue-chart"
    >
      <div className="flex items-center justify-between gap-2" style={{ marginBottom: "calc(var(--spacing-unit, 16px) * 0.25)" }}>
        <h3
          className="font-semibold"
          style={{
            fontSize: "var(--h3-font-size, 16px)",
            color: "var(--foreground-color)",
          }}
        >
          Revenue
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
              style={{ backgroundColor: barPrimary }}
            />
            Income
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: barSecondary }}
            />
            Expenses
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: barTertiary }}
            />
            Savings
          </span>
        </div>
      </div>

      <div className="flex items-baseline gap-2" style={{ marginBottom: "var(--spacing-unit, 16px)" }}>
        <span
          className="font-bold"
          style={{
            fontSize: "var(--h1-font-size, 40px)",
            color: "var(--foreground-color)",
          }}
        >
          $213.000
        </span>
        <span
          className="font-medium flex items-center gap-0.5"
          style={{
            fontSize: "var(--small-font-size, 12px)",
            color: "var(--status-success)",
            backgroundColor: "color-mix(in srgb, var(--status-success) 10%, transparent)",
            borderRadius: "var(--badge-radius, 999px)",
            padding: "var(--badge-padding-y, 2px) var(--badge-padding-x, 10px)",
          }}
        >
          +20%
        </span>
      </div>

      <div className="flex-1 min-h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="20%">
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
              cursor={{ fill: "transparent" }}
            />
            <Bar
              dataKey="income"
              fill={barPrimary}
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="expenses"
              fill={barSecondary}
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="savings"
              fill={barTertiary}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
