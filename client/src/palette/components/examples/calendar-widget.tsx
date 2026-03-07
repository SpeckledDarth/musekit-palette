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
        borderRadius: "var(--card-radius, 8px)",
        padding: "var(--card-padding, 20px)",
      }}
      data-testid="example-calendar"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold" style={{ fontSize: "var(--h2-font-size, 14px)", color: "var(--foreground-color)" }}>
          {monthName}
        </h3>
        <div className="flex items-center gap-1">
          <button className="p-1 rounded transition-colors" data-testid="button-calendar-prev">
            <ChevronLeft className="w-4 h-4" style={{ color: "var(--muted-fg)" }} />
          </button>
          <button className="p-1 rounded transition-colors" data-testid="button-calendar-next">
            <ChevronRight className="w-4 h-4" style={{ color: "var(--muted-fg)" }} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-0">
        {dayNames.map((d) => (
          <div key={d} className="text-center font-medium py-1" style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>
            {d}
          </div>
        ))}
        {days.map((d, i) => {
          const isToday = d.day === 15 && d.currentMonth;
          return (
            <button
              key={i}
              className="text-center py-1.5 rounded-md transition-colors"
              style={{
                fontSize: "var(--small-font-size, 10px)",
                backgroundColor: isToday ? primaryColor : "transparent",
                color: !d.currentMonth
                  ? "var(--muted-fg)"
                  : isToday
                  ? "var(--contrast-high)"
                  : "var(--foreground-color)",
                fontWeight: isToday ? 600 : 400,
                opacity: !d.currentMonth ? 0.4 : 1,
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
