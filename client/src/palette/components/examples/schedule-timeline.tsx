"use client";

import { Plus } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const rowShades = ["var(--accent-shade-a)", "var(--accent-shade-b)", "var(--accent-shade-c)"];

const events = [
  { hour: "9:15", period: "AM", title: "Weekly Team Sync", description: "Quick check-in to align priorities and share updates for the week." },
  { hour: "4:00", period: "PM", title: "Client Pitch Rehearsal", description: "Run through tomorrow's presentation and refine messaging with the team." },
  { hour: "7:30", period: "PM", title: "Product Design Review", description: "Collaborative session to go over latest UI/UX proposals and feedback." },
];

export function ScheduleTimeline({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-schedule"
    >
      <div
        className="flex items-center justify-between gap-2"
        style={{ marginBottom: "calc(var(--spacing-unit, 16px) * 0.75)" }}
      >
        <h3
          className="font-semibold"
          style={{ fontSize: "var(--h3-font-size, 16px)", color: "var(--foreground-color)" }}
        >
          Schedule
        </h3>
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{
            backgroundColor: "var(--surface-primary-subtle)",
            transition: "all var(--transition-duration, 150ms) var(--transition-easing, ease-out)",
          }}
          data-testid="button-schedule-add"
        >
          <Plus className="w-4 h-4" style={{ color: "var(--text-accent)" }} />
        </button>
      </div>
      <div className="flex-1 flex flex-col" style={{ gap: "calc(var(--spacing-unit, 16px) * 0.5)" }}>
        {events.map((event, i) => (
          <div
            key={i}
            className="flex-1 flex items-center"
            style={{
              gap: "calc(var(--spacing-unit, 16px) * 0.75)",
              padding: "0 calc(var(--spacing-unit, 16px) * 0.75)",
              borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
              backgroundColor: `color-mix(in srgb, ${rowShades[i]} 12%, transparent)`,
            }}
            data-testid={`schedule-event-${i}`}
          >
            <div className="flex-shrink-0 text-center" style={{ minWidth: 48 }}>
              <span
                className="font-bold leading-none"
                style={{ fontSize: "var(--h3-font-size, 16px)", color: "var(--foreground-color)" }}
              >
                {event.hour}
              </span>
              <span
                className="block font-medium"
                style={{ fontSize: "calc(var(--small-font-size, 12px) * 0.83)", color: "var(--muted-fg)", marginTop: "2px" }}
              >
                {event.period}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold" style={{ fontSize: "var(--body-font-size, 15px)", color: "var(--foreground-color)" }}>
                {event.title}
              </h4>
              <p className="mt-0.5 leading-snug line-clamp-2" style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}>
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
