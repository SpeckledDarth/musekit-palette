"use client";

import { Users, Bell, Download } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const settings = [
  {
    icon: Users,
    title: "Manage team access",
    description: "Control who can view, edit, and approve content across your organization. Great for admins.",
  },
  {
    icon: Bell,
    title: "Notifications settings",
    description: "Customize when and how you receive alerts for important updates and requests.",
  },
  {
    icon: Download,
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
      <div className="flex-1 flex flex-col gap-3">
        {settings.map((item, i) => (
          <div
            key={item.title}
            className="flex-1 flex items-center gap-4 p-5 cursor-pointer"
            style={{
              borderRadius: "calc(var(--card-radius, 20px) * 0.6)",
              background: `linear-gradient(135deg, ${primaryColor}${i === 0 ? "88" : i === 1 ? "aa" : "dd"}, ${primaryColor})`,
              color: "var(--contrast-high)",
            }}
            data-testid={`setting-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: `color-mix(in srgb, var(--contrast-high) 15%, transparent)` }}
            >
              <item.icon className="w-5 h-5" style={{ color: "var(--contrast-high)" }} />
            </div>
            <div className="flex-1 min-w-0">
              <h4
                className="font-semibold"
                style={{ fontSize: "var(--h3-font-size, 16px)" }}
              >
                {item.title}
              </h4>
              <p
                className="leading-relaxed mt-1"
                style={{ fontSize: "var(--small-font-size, 12px)", color: "color-mix(in srgb, var(--contrast-high) 80%, transparent)" }}
              >
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
