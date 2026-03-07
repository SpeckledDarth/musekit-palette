"use client";

import { Plus } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const events = [
  { hour: "9:15", period: "AM", title: "Weekly Team Sync", description: "Quick check-in to align priorities and share updates for the week." },
  { hour: "4:00", period: "PM", title: "Client Pitch Rehearsal", description: "Run through tomorrow's presentation and refine messaging with the team." },
  { hour: "7:30", period: "PM", title: "Product Design Review", description: "Collaborative session to go over latest UI/UX proposals and feedback." },
];

export function ScheduleTimeline({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-schedule"
    >
      <div className="flex items-center justify-between gap-2 mb-5">
        <h3
          className="font-semibold"
          style={{ fontSize: "var(--h3-font-size, 16px)", color: "var(--foreground-color)" }}
        >
          Schedule
        </h3>
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${primaryColor}15` }}
          data-testid="button-schedule-add"
        >
          <Plus className="w-4 h-4" style={{ color: primaryColor }} />
        </button>
      </div>
      <div className="space-y-4">
        {events.map((event, i) => (
          <div key={i} className="flex gap-4" data-testid={`schedule-event-${i}`}>
            <div className="flex-shrink-0 w-16 text-right">
              <span
                className="font-bold leading-none"
                style={{ fontSize: "var(--h1-font-size, 40px)", color: "var(--foreground-color)" }}
              >
                {event.hour.split(":")[0]}
                <span style={{ fontSize: "calc(var(--h1-font-size, 40px) * 0.65)" }}>
                  :{event.hour.split(":")[1]}
                </span>
              </span>
              <span
                className="block font-medium"
                style={{ fontSize: "calc(var(--small-font-size, 12px) * 0.83)", color: "var(--muted-fg)", marginTop: "2px" }}
              >
                {event.period}
              </span>
            </div>
            <div className="flex flex-col items-center pt-2">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: primaryColor }}
              />
              {i < events.length - 1 && (
                <div className="w-px flex-1 mt-1" style={{ backgroundColor: "var(--border-color)" }} />
              )}
            </div>
            <div className="pb-2 flex-1">
              <h4 className="font-semibold" style={{ fontSize: "var(--body-font-size, 15px)", color: "var(--foreground-color)" }}>
                {event.title}
              </h4>
              <p className="mt-1 leading-relaxed" style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}>
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
