"use client";

import type { ExampleComponentProps } from "../../types";

const items = [
  { title: "Home Renovation", total: "$10.000", spent: "$8.250", remaining: "$1.750", progress: 82 },
  { title: "Education & Courses", total: "$40.000", spent: "$19.500", remaining: "$20.500", progress: 49 },
  { title: "Health & Wellness", total: "$5.500", spent: "$3.000", remaining: "$2.500", progress: 55 },
];

export function FinanceCards({ primaryColor }: ExampleComponentProps) {
  return (
    <div className="space-y-3" data-testid="example-finance-cards">
      {items.map((item) => (
        <div
          key={item.title}
          style={{
            backgroundColor: "var(--card-bg)",
            border: "var(--border-width, 1px) solid var(--border-color)",
            borderRadius: "var(--card-radius, 8px)",
            padding: "var(--card-padding, 20px)",
          }}
          data-testid={`finance-card-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <h4 className="font-medium" style={{ fontSize: "var(--body-font-size, 14px)", color: "var(--foreground-color)" }}>
              {item.title}
            </h4>
            <span className="font-semibold" style={{ fontSize: "var(--body-font-size, 14px)", color: "var(--foreground-color)" }}>
              {item.total}
            </span>
          </div>
          <div
            className="w-full h-2 rounded-full mb-2"
            style={{ backgroundColor: "var(--secondary-bg)" }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${item.progress}%`, backgroundColor: primaryColor }}
            />
          </div>
          <div className="flex justify-between gap-2" style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>
            <span>{item.spent}</span>
            <span>{item.remaining}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
