"use client";

import { CheckCircle, AlertTriangle, XCircle, Info } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const alerts = [
  {
    type: "success",
    title: "Payment successful",
    message: "Your transaction has been processed.",
    icon: CheckCircle,
    colorVar: "var(--status-success)",
  },
  {
    type: "warning",
    title: "Storage almost full",
    message: "You've used 90% of your storage.",
    icon: AlertTriangle,
    colorVar: "var(--status-warning)",
  },
  {
    type: "danger",
    title: "Connection failed",
    message: "Unable to reach the server.",
    icon: XCircle,
    colorVar: "var(--status-danger)",
  },
  {
    type: "info",
    title: "New update available",
    message: "Version 2.4 is ready to install.",
    icon: Info,
    colorVar: "var(--status-info)",
  },
];

export function SemanticColors({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-semantic-colors"
    >
      <h3
        className="font-semibold"
        style={{
          fontSize: "var(--h3-font-size, 16px)",
          color: "var(--foreground-color)",
          marginBottom: "var(--spacing-unit, 16px)",
        }}
      >
        Status Alerts
      </h3>
      <div className="flex-1 flex flex-col" style={{ gap: "calc(var(--spacing-unit, 16px) * 0.5)" }}>
        {alerts.map((alert) => {
          const Icon = alert.icon;
          return (
            <div
              key={alert.type}
              className="flex items-start"
              style={{
                padding: "calc(var(--card-padding, 24px) * 0.5)",
                borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
                backgroundColor: `color-mix(in srgb, ${alert.colorVar} 10%, transparent)`,
                border: `1px solid color-mix(in srgb, ${alert.colorVar} 25%, transparent)`,
                gap: "calc(var(--spacing-unit, 16px) * 0.5)",
                transition: "all var(--transition-duration, 150ms) var(--transition-easing, ease-out)",
              }}
              data-testid={`alert-${alert.type}`}
            >
              <Icon
                className="flex-shrink-0 mt-0.5"
                style={{
                  width: 16,
                  height: 16,
                  color: alert.colorVar,
                }}
              />
              <div className="min-w-0">
                <p
                  className="font-semibold"
                  style={{
                    fontSize: "var(--small-font-size, 12px)",
                    color: alert.colorVar,
                  }}
                >
                  {alert.title}
                </p>
                <p
                  style={{
                    fontSize: "calc(var(--small-font-size, 12px) * 0.9)",
                    color: "var(--muted-fg)",
                    marginTop: "2px",
                  }}
                >
                  {alert.message}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
