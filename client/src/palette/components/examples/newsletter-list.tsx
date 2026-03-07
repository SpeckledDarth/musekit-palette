"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const newsletters = [
  { title: "Newsletter", subtitle: "Last message sent an hour ago" },
  { title: "Existing customers", subtitle: "Last message sent 2 weeks ago" },
  { title: "Trial users", subtitle: "Last message sent 4 days ago" },
];

export function NewsletterList({ primaryColor }: ExampleComponentProps) {
  const [selected, setSelected] = useState(0);

  return (
    <div
      className="space-y-2"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-newsletter"
    >
      {newsletters.map((item, i) => {
        const isSelected = selected === i;
        return (
          <div
            key={item.title}
            className="flex items-center gap-3 p-3 cursor-pointer transition-colors"
            style={{
              borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
              backgroundColor: isSelected ? `${primaryColor}10` : "transparent",
              border: isSelected
                ? `2px solid ${primaryColor}`
                : "2px solid var(--border-color)",
            }}
            onClick={() => setSelected(i)}
            data-testid={`newsletter-item-${i}`}
          >
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                backgroundColor: isSelected ? primaryColor : "transparent",
                border: isSelected ? "none" : "2px solid var(--border-color)",
              }}
            >
              {isSelected && <Check className="w-3 h-3" style={{ color: "var(--contrast-high)" }} />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium" style={{ fontSize: "var(--h3-font-size, 16px)", color: "var(--foreground-color)" }}>
                {item.title}
              </p>
              <p style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}>
                {item.subtitle}
              </p>
            </div>
            {isSelected && (
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: primaryColor }}
              >
                <Check className="w-3.5 h-3.5" style={{ color: "var(--contrast-high)" }} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
