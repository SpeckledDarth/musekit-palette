"use client";

import { Heart } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const settings = [
  {
    title: "Manage team access",
    description: "Control who can view, edit, and approve content across your organization. Great for admins.",
  },
  {
    title: "Notifications settings",
    description: "Customize when and how you receive alerts for important updates and requests.",
  },
  {
    title: "Download reports",
    description: "Export activity summaries and detailed reports in multiple file formats, anytime.",
  },
];

export function SettingsCards({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-settings"
    >
      <div
        className="flex-1 grid grid-cols-1 sm:grid-cols-3"
        style={{ gap: "calc(var(--spacing-unit, 16px) * 0.75)" }}
      >
        {settings.map((item) => (
          <div
            key={item.title}
            className="flex-1 flex flex-col cursor-pointer"
            style={{
              borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
              background: "var(--gradient-fill)",
              color: "var(--text-on-primary)",
              padding: "calc(var(--card-padding, 24px) * 0.65)",
              transition: "all var(--transition-duration, 150ms) var(--transition-easing, ease-out)",
            }}
            data-testid={`setting-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: "color-mix(in srgb, var(--text-on-primary) 15%, transparent)",
                marginBottom: "var(--spacing-unit, 16px)",
              }}
            >
              <Heart className="w-5 h-5" style={{ color: "var(--text-on-primary)" }} />
            </div>
            <h4
              className="font-semibold"
              style={{
                fontSize: "var(--h3-font-size, 16px)",
                marginBottom: "calc(var(--spacing-unit, 16px) * 0.5)",
              }}
            >
              {item.title}
            </h4>
            <p
              className="leading-relaxed flex-1"
              style={{ fontSize: "var(--small-font-size, 12px)", color: "color-mix(in srgb, var(--text-on-primary) 80%, transparent)" }}
            >
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
