"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

export function CalendarWidget({ primaryColor }: ExampleComponentProps) {
  const [currentDate] = useState(new Date(2025, 6, 15));
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString("default", { month: "long" });
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const days: { day: number; currentMonth: boolean }[] = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    days.push({ day: daysInPrevMonth - i, currentMonth: false });
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ day: i, currentMonth: true });
  }
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    days.push({ day: i, currentMonth: false });
  }

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-calendar"
    >
      <div className="flex items-center justify-between gap-2 mb-5">
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "var(--secondary-bg)" }}
          data-testid="button-calendar-prev"
        >
          <ChevronLeft className="w-4 h-4" style={{ color: "var(--foreground-color)" }} />
        </button>
        <h3
          className="font-semibold"
          style={{ fontSize: "var(--h3-font-size, 16px)", color: "var(--foreground-color)" }}
        >
          {monthName}
        </h3>
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "var(--secondary-bg)" }}
          data-testid="button-calendar-next"
        >
          <ChevronRight className="w-4 h-4" style={{ color: "var(--foreground-color)" }} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-y-1">
        {dayNames.map((d) => (
          <div
            key={d}
            className="text-center font-medium py-1.5"
            style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}
          >
            {d}
          </div>
        ))}
        {days.map((d, i) => {
          const isToday = d.day === 15 && d.currentMonth;
          return (
            <button
              key={i}
              className="flex items-center justify-center mx-auto rounded-full transition-colors"
              style={{
                width: "32px",
                height: "32px",
                fontSize: "var(--small-font-size, 12px)",
                backgroundColor: isToday ? primaryColor : "transparent",
                color: !d.currentMonth
                  ? "var(--muted-fg)"
                  : isToday
                  ? "var(--contrast-high)"
                  : "var(--foreground-color)",
                fontWeight: isToday ? 600 : 400,
                opacity: !d.currentMonth ? 0.35 : 1,
              }}
              data-testid={`calendar-day-${d.day}-${d.currentMonth ? "current" : "other"}`}
            >
              {d.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
