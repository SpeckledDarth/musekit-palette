"use client";

import { Mail, Send, Clock } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const newsletters = [
  { title: "Newsletter", subtitle: "Last message sent an hour ago", icon: Mail },
  { title: "Existing customers", subtitle: "Last message sent 2 weeks ago", icon: Send },
  { title: "Trial users", subtitle: "Last message sent 4 days ago", icon: Clock },
];

export function NewsletterList({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="space-y-1"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 8px)",
        padding: "var(--card-padding, 20px)",
      }}
      data-testid="example-newsletter"
    >
      {newsletters.map((item, i) => (
        <div
          key={item.title}
          className="flex items-center gap-3 p-3 rounded-md cursor-pointer transition-colors"
          data-testid={`newsletter-item-${i}`}
        >
          <div
            className="w-9 h-9 rounded-md flex items-center justify-center"
            style={{ backgroundColor: `${primaryColor}15` }}
          >
            <item.icon className="w-4 h-4" style={{ color: primaryColor }} />
          </div>
          <div>
            <p className="font-medium" style={{ fontSize: "var(--body-font-size, 14px)", color: "var(--foreground-color)" }}>
              {item.title}
            </p>
            <p style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>
              {item.subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
