"use client";

import type { ExampleComponentProps } from "../../types";

const events = [
  { time: "9:15 AM", title: "Weekly Team Sync", description: "Quick check-in to align priorities and share updates for the week." },
  { time: "4:00 PM", title: "Client Pitch Rehearsal", description: "Run through tomorrow's presentation and refine messaging with the team." },
  { time: "7:30 PM", title: "Product Design Review", description: "Collaborative session to go over latest UI/UX proposals and feedback." },
];

export function ScheduleTimeline({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 8px)",
        padding: "var(--card-padding, 20px)",
      }}
      data-testid="example-schedule"
    >
      <h3
        className="font-semibold mb-4"
        style={{ fontSize: "var(--h2-font-size, 14px)", color: "var(--foreground-color)" }}
      >
        Schedule
      </h3>
      <div className="space-y-0">
        {events.map((event, i) => (
          <div key={i} className="flex gap-4" data-testid={`schedule-event-${i}`}>
            <div className="flex flex-col items-center">
              <div
                className="w-2.5 h-2.5 rounded-full mt-1.5"
                style={{ backgroundColor: primaryColor }}
              />
              {i < events.length - 1 && (
                <div className="w-px flex-1 my-1" style={{ backgroundColor: "var(--border-color)" }} />
              )}
            </div>
            <div className="pb-5">
              <span style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>{event.time}</span>
              <h4 className="font-medium mt-0.5" style={{ fontSize: "var(--body-font-size, 14px)", color: "var(--foreground-color)" }}>
                {event.title}
              </h4>
              <p className="mt-1 leading-relaxed" style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
