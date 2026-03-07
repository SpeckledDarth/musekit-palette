import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarWidgetProps {
  primaryColor: string;
}

export function CalendarWidget({ primaryColor }: CalendarWidgetProps) {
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
    <div className="rounded-lg bg-card border border-card-border p-5" data-testid="example-calendar">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold">{monthName}</h3>
        <div className="flex items-center gap-1">
          <button className="p-1 rounded hover:bg-accent/50 transition-colors" data-testid="button-calendar-prev">
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-1 rounded hover:bg-accent/50 transition-colors" data-testid="button-calendar-next">
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-0">
        {dayNames.map((d) => (
          <div key={d} className="text-center text-[10px] text-muted-foreground font-medium py-1">
            {d}
          </div>
        ))}
        {days.map((d, i) => {
          const isToday = d.day === 15 && d.currentMonth;
          return (
            <button
              key={i}
              className={`text-center text-xs py-1.5 rounded-md transition-colors ${
                !d.currentMonth
                  ? "text-muted-foreground/40"
                  : isToday
                  ? "text-white font-semibold"
                  : "text-foreground hover:bg-accent/50"
              }`}
              style={isToday ? { backgroundColor: primaryColor } : undefined}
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
