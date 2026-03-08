"use client";

import type { ExampleComponentProps } from "../../types";

const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function getMonthDays(year: number, month: number) {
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
  return days;
}

const months = [
  { year: 2025, month: 6, todayDay: 15 },
  { year: 2025, month: 7, todayDay: null },
  { year: 2025, month: 8, todayDay: null },
];

export function CalendarWidget({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-calendar"
    >
      <h3
        className="font-semibold"
        style={{
          fontSize: "var(--h3-font-size, 16px)",
          color: "var(--foreground-color)",
          marginBottom: "var(--spacing-unit, 16px)",
        }}
      >
        Q3 2025
      </h3>

      <div className="flex-1 grid grid-cols-1 sm:grid-cols-3" style={{ gap: "var(--spacing-unit, 16px)" }}>
        {months.map((m) => {
          const days = getMonthDays(m.year, m.month);
          const monthName = new Date(m.year, m.month, 1).toLocaleString("default", { month: "long" });

          return (
            <div key={m.month} className="flex flex-col" data-testid={`calendar-month-${m.month}`}>
              <p
                className="text-center font-medium"
                style={{
                  fontSize: "var(--small-font-size, 12px)",
                  color: "var(--accent-shade-b)",
                  marginBottom: "calc(var(--spacing-unit, 16px) * 0.5)",
                }}
              >
                {monthName}
              </p>

              <div className="grid grid-cols-7 gap-y-0.5">
                {dayNames.map((d) => (
                  <div
                    key={d}
                    className="text-center font-medium py-1"
                    style={{ fontSize: "calc(var(--small-font-size, 12px) * 0.83)", color: "var(--muted-fg)" }}
                  >
                    {d}
                  </div>
                ))}
                {days.map((d, i) => {
                  const isToday = d.day === m.todayDay && d.currentMonth;
                  return (
                    <button
                      key={i}
                      className="flex items-center justify-center mx-auto rounded-full"
                      style={{
                        width: "calc(var(--small-font-size, 12px) * 2.2)",
                        height: "calc(var(--small-font-size, 12px) * 2.2)",
                        fontSize: "calc(var(--small-font-size, 12px) * 0.83)",
                        backgroundColor: isToday ? "var(--accent-shade-b)" : "transparent",
                        color: !d.currentMonth
                          ? "var(--muted-fg)"
                          : isToday
                          ? "var(--text-on-primary)"
                          : "var(--foreground-color)",
                        fontWeight: isToday ? 600 : 400,
                        opacity: !d.currentMonth ? 0.3 : 1,
                        transition: "all var(--transition-duration, 150ms) var(--transition-easing, ease-out)",
                      }}
                      data-testid={`calendar-day-${m.month}-${d.day}-${d.currentMonth ? "current" : "other"}`}
                    >
                      {d.day}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
