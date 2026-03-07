"use client";

import { useMemo } from "react";
import { Camera, MessageSquareQuote, Heart } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const accentRandTokens = [1, 2, 3, 4, 5, 6, 7, 8];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const items = [
  { title: "Home Renovation", total: "$10.000", spent: "$8.250", remaining: "$1.750", progress: 82, icon: Camera },
  { title: "Education & Courses", total: "$40.000", spent: "$19.500", remaining: "$20.500", progress: 49, icon: MessageSquareQuote },
  { title: "Health & Wellness", total: "$5.500", spent: "$3.000", remaining: "$2.500", progress: 55, icon: Heart },
];

export function FinanceCards({ primaryColor }: ExampleComponentProps) {
  const randomShades = useMemo(() => {
    const shuffled = shuffle(accentRandTokens);
    return items.map((_, i) => `var(--accent-rand-${shuffled[i % shuffled.length]})`);
  }, []);
  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-finance-cards"
    >
      <div className="flex-1 flex flex-col gap-3">
        {items.map((item, i) => (
          <div
            key={item.title}
            className="flex-1 flex flex-col justify-center"
            data-testid={`finance-card-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {i > 0 && (
              <div
                className="mb-3"
                style={{ borderTop: "1px solid var(--border-color)" }}
              />
            )}
            <div className="flex items-start gap-4">
              <div
                className="flex items-center justify-center flex-shrink-0"
                style={{
                  width: 60,
                  height: 60,
                  backgroundColor: randomShades[i],
                  borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
                }}
              >
                <item.icon style={{ width: 28, height: 28, color: "var(--icon-on-primary)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h4 className="font-semibold" style={{ fontSize: "var(--body-font-size, 15px)", color: "var(--foreground-color)" }}>
                    {item.title}
                  </h4>
                  <span className="font-bold" style={{ fontSize: "var(--body-font-size, 15px)", color: "var(--foreground-color)" }}>
                    {item.total}
                  </span>
                </div>
                <div
                  className="w-full h-2 rounded-full mb-2"
                  style={{ backgroundColor: "var(--secondary-bg)" }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${item.progress}%`, backgroundColor: randomShades[i] }}
                  />
                </div>
                <div className="flex justify-between gap-2" style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}>
                  <span>{item.spent}</span>
                  <span>{item.remaining}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
