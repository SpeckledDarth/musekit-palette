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
      <div className="flex-1 grid grid-cols-3 gap-3">
        {settings.map((item, i) => (
          <div
            key={item.title}
            className="flex-1 flex flex-col p-5 cursor-pointer"
            style={{
              borderRadius: "calc(var(--card-radius, 20px) * 0.6)",
              background: i === 0
                ? "linear-gradient(135deg, var(--palette-300), var(--palette-500))"
                : i === 1
                ? "linear-gradient(135deg, var(--palette-400), var(--palette-600))"
                : "linear-gradient(135deg, var(--palette-500), var(--palette-700))",
              color: "var(--text-on-primary)",
            }}
            data-testid={`setting-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: "color-mix(in srgb, var(--text-on-primary) 15%, transparent)" }}
            >
              <Heart className="w-5 h-5" style={{ color: "var(--text-on-primary)" }} />
            </div>
            <h4
              className="font-semibold mb-2"
              style={{ fontSize: "var(--h3-font-size, 16px)" }}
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
