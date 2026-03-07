"use client";

import { Users, Bell, Download } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const settings = [
  { icon: Users, title: "Manage team access", description: "Control who can view, edit, and approve content across your organization. Great for admins." },
  { icon: Bell, title: "Notifications settings", description: "Customize when and how you receive alerts for important updates and requests." },
  { icon: Download, title: "Download reports", description: "Export activity summaries and detailed reports in multiple file formats, anytime." },
];

export function SettingsCards({ primaryColor }: ExampleComponentProps) {
  return (
    <div className="space-y-2" data-testid="example-settings">
      {settings.map((item) => (
        <div
          key={item.title}
          className="flex items-start gap-3 cursor-pointer transition-colors"
          style={{
            backgroundColor: "var(--card-bg)",
            border: "var(--border-width, 1px) solid var(--border-color)",
            borderRadius: "var(--card-radius, 8px)",
            padding: "var(--card-padding, 20px)",
          }}
          data-testid={`setting-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <div
            className="w-9 h-9 rounded-md flex items-center justify-center shrink-0 mt-0.5"
            style={{ backgroundColor: `${primaryColor}15` }}
          >
            <item.icon className="w-4 h-4" style={{ color: primaryColor }} />
          </div>
          <div>
            <h4 className="font-medium" style={{ fontSize: "var(--body-font-size, 14px)", color: "var(--foreground-color)" }}>
              {item.title}
            </h4>
            <p className="mt-0.5 leading-relaxed" style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
