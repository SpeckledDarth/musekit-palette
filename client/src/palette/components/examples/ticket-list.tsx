"use client";

import type { ExampleComponentProps } from "../../types";

const tickets = [
  { name: "Amy P.", status: "Open", time: "1 hrs", avatar: "AP", statusBg: "color-mix(in srgb, var(--status-info) 10%, transparent)", statusText: "var(--status-info)" },
  { name: "Sarah A.", status: "Open", time: "20 mins", avatar: "SA", statusBg: "color-mix(in srgb, var(--status-info) 10%, transparent)", statusText: "var(--status-info)" },
  { name: "Jessica P.", status: "Processing", time: "45 mins", avatar: "JP", statusBg: "color-mix(in srgb, var(--status-warning) 10%, transparent)", statusText: "var(--status-warning)" },
  { name: "James A.", status: "Closed", time: "2 days", avatar: "JA", statusBg: "color-mix(in srgb, var(--status-muted) 10%, transparent)", statusText: "var(--status-muted)" },
];

export function TicketList({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 8px)",
        padding: "var(--card-padding, 20px)",
      }}
      data-testid="example-tickets"
    >
      <h3
        className="font-semibold mb-4"
        style={{ fontSize: "var(--h2-font-size, 14px)", color: "var(--foreground-color)" }}
      >
        Tickets
      </h3>
      <div className="space-y-2">
        {tickets.map((ticket, i) => (
          <div key={i} className="flex items-center gap-3 p-2 rounded-md" data-testid={`ticket-${i}`}>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-semibold"
              style={{ fontSize: "var(--small-font-size, 10px)", backgroundColor: "var(--secondary-bg)", color: "var(--muted-fg)" }}
            >
              {ticket.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate" style={{ fontSize: "var(--body-font-size, 14px)", color: "var(--foreground-color)" }}>
                {ticket.name}
              </p>
            </div>
            <span
              className="font-medium px-2 py-0.5 rounded-full"
              style={{ fontSize: "var(--small-font-size, 10px)", backgroundColor: ticket.statusBg, color: ticket.statusText }}
            >
              {ticket.status}
            </span>
            <span style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>
              {ticket.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
