"use client";

import type { ExampleComponentProps } from "../../types";
import avatarAmy from "../../assets/avatar_amy.png";
import avatarSarahA from "../../assets/avatar_sarah_a.png";
import avatarJessica from "../../assets/avatar_jessica.png";
import avatarJames from "../../assets/avatar_james.png";

const tickets = [
  {
    name: "Amy P.",
    status: "Open",
    time: "1 hrs",
    avatar: avatarAmy,
    statusBg: "color-mix(in srgb, var(--status-info) 10%, transparent)",
    statusColor: "var(--status-info)",
  },
  {
    name: "Sarah A.",
    status: "Open",
    time: "20 mins",
    avatar: avatarSarahA,
    statusBg: "color-mix(in srgb, var(--status-info) 10%, transparent)",
    statusColor: "var(--status-info)",
  },
  {
    name: "Jessica P.",
    status: "Processing",
    time: "45 mins",
    avatar: avatarJessica,
    statusBg: "color-mix(in srgb, var(--status-warning) 10%, transparent)",
    statusColor: "var(--status-warning)",
  },
  {
    name: "James A.",
    status: "Closed",
    time: "2 days",
    avatar: avatarJames,
    statusBg: "color-mix(in srgb, var(--status-muted) 10%, transparent)",
    statusColor: "var(--status-muted)",
  },
];

export function TicketList({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-tickets"
    >
      <h3
        className="font-semibold"
        style={{
          fontSize: "var(--h3-font-size, 16px)",
          color: "var(--foreground-color)",
          marginBottom: "var(--spacing-unit, 16px)",
        }}
      >
        Tickets
      </h3>
      <div className="flex-1 flex flex-col" style={{ gap: "calc(var(--spacing-unit, 16px) * 0.25)" }}>
        {tickets.map((ticket, i) => (
          <div
            key={i}
            className="flex-1 flex items-center rounded-lg"
            style={{
              gap: "calc(var(--spacing-unit, 16px) * 0.75)",
              padding: "0 calc(var(--spacing-unit, 16px) * 0.5)",
              borderBottom: i < tickets.length - 1 ? "1px solid var(--border-color)" : "none",
            }}
            data-testid={`ticket-${i}`}
          >
            <img
              src={ticket.avatar}
              alt={ticket.name}
              className="w-9 h-9 rounded-full object-cover shrink-0"
              data-testid={`avatar-ticket-${i}`}
            />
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
              className="font-medium shrink-0"
              style={{
                fontSize: "var(--small-font-size, 12px)",
                backgroundColor: ticket.statusBg,
                color: ticket.statusColor,
                borderRadius: "var(--badge-radius, 999px)",
                padding: "var(--badge-padding-y, 2px) var(--badge-padding-x, 10px)",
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
