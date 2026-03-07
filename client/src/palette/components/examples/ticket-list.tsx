"use client";

import type { ExampleComponentProps } from "../../types";

const tickets = [
  {
    name: "Amy P.",
    status: "Open",
    time: "1 hrs",
    initials: "AP",
    statusBg: "color-mix(in srgb, var(--status-info) 10%, transparent)",
    statusColor: "var(--status-info)",
  },
  {
    name: "Sarah A.",
    status: "Open",
    time: "20 mins",
    initials: "SA",
    statusBg: "color-mix(in srgb, var(--status-info) 10%, transparent)",
    statusColor: "var(--status-info)",
  },
  {
    name: "Jessica P.",
    status: "Processing",
    time: "45 mins",
    initials: "JP",
    statusBg: "color-mix(in srgb, var(--status-warning) 10%, transparent)",
    statusColor: "var(--status-warning)",
  },
  {
    name: "James A.",
    status: "Closed",
    time: "2 days",
    initials: "JA",
    statusBg: "color-mix(in srgb, var(--status-muted) 10%, transparent)",
    statusColor: "var(--status-muted)",
  },
];

export function TicketList({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-tickets"
    >
      <h3
        className="font-semibold mb-4"
        style={{
          fontSize: "var(--h3-font-size, 16px)",
          color: "var(--foreground-color)",
        }}
      >
        Tickets
      </h3>
      <div className="space-y-1">
        {tickets.map((ticket, i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-2.5 rounded-lg"
            data-testid={`ticket-${i}`}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-semibold shrink-0"
              style={{
                fontSize: "var(--small-font-size, 12px)",
                backgroundColor: `${primaryColor}15`,
                color: primaryColor,
              }}
            >
              {ticket.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p
                className="font-medium truncate"
                style={{
                  fontSize: "var(--body-font-size, 15px)",
                  color: "var(--foreground-color)",
                }}
              >
                {ticket.name}
              </p>
            </div>
            <span
              className="font-medium px-2.5 py-0.5 rounded-full shrink-0"
              style={{
                fontSize: "var(--small-font-size, 12px)",
                backgroundColor: ticket.statusBg,
                color: ticket.statusColor,
              }}
            >
              {ticket.status}
            </span>
            <span
              className="shrink-0"
              style={{
                fontSize: "var(--small-font-size, 12px)",
                color: "var(--muted-fg)",
              }}
            >
              {ticket.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
