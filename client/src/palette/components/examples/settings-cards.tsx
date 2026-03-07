"use client";

import { Users, Bell, Download, ChevronRight } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const settings = [
  {
    icon: Users,
    title: "Manage team access",
    description: "Control who can view, edit, and approve content across your organization.",
  },
  {
    icon: Bell,
    title: "Notifications settings",
    description: "Customize when and how you receive alerts for important updates and requests.",
  },
  {
    icon: Download,
    title: "Download reports",
    description: "Export activity summaries and detailed reports in multiple file formats.",
  },
];

export function SettingsCards({ primaryColor }: ExampleComponentProps) {
  return (
    <div className="space-y-3" data-testid="example-settings">
      {settings.map((item) => (
        <div
          key={item.title}
          className="flex items-center gap-4 cursor-pointer"
          style={{
            borderRadius: "var(--card-radius, 20px)",
            padding: "var(--card-padding, 24px)",
            backgroundColor: "var(--card-bg)",
            border: "var(--border-width, 1px) solid var(--border-color)",
          }}
          data-testid={`setting-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${primaryColor}15` }}
          >
            <item.icon className="w-5 h-5" style={{ color: primaryColor }} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold" style={{ fontSize: "var(--h3-font-size, 16px)", color: "var(--foreground-color)" }}>
              {item.title}
            </h4>
            <p className="mt-0.5 leading-relaxed" style={{ fontSize: "var(--body-font-size, 15px)", color: "var(--muted-fg)" }}>
              {item.description}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 shrink-0" style={{ color: "var(--muted-fg)" }} />
        </div>
      ))}
    </div>
  );
}
