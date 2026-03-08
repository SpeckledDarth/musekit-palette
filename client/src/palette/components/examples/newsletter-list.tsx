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
  const [selected, setSelected] = useState(1);

  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-newsletter"
    >
      <div className="flex-1 flex flex-col" style={{ gap: "calc(var(--spacing-unit, 16px) * 0.5)" }}>
        {newsletters.map((item, i) => {
          const isSelected = selected === i;
          return (
            <div
              key={item.title}
              className="flex-1 flex items-center cursor-pointer"
              style={{
                gap: "calc(var(--spacing-unit, 16px) * 0.75)",
                padding: "0 var(--spacing-unit, 16px)",
                borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
                backgroundColor: isSelected ? "color-mix(in srgb, var(--accent-shade-b) 12%, transparent)" : "var(--secondary-bg)",
                border: isSelected
                  ? "2px solid var(--accent-shade-b)"
                  : "2px solid var(--border-color)",
                transition: "all var(--transition-duration, 150ms) var(--transition-easing, ease-out)",
              }}
              onClick={() => setSelected(i)}
              data-testid={`newsletter-item-${i}`}
            >
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate" style={{ fontSize: "var(--h3-font-size, 16px)", color: "var(--foreground-color)" }}>
                  {item.title}
                </p>
                <p className="truncate" style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}>
                  {item.subtitle}
                </p>
              </div>
              {isSelected && (
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "var(--accent-shade-b)" }}
                >
                  <Check className="w-3.5 h-3.5" style={{ color: "var(--icon-on-primary)" }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
