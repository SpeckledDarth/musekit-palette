interface ScheduleTimelineProps {
  primaryColor: string;
}

const events = [
  {
    time: "9:15 AM",
    title: "Weekly Team Sync",
    description: "Quick check-in to align priorities and share updates for the week.",
  },
  {
    time: "4:00 PM",
    title: "Client Pitch Rehearsal",
    description: "Run through tomorrow's presentation and refine messaging with the team.",
  },
  {
    time: "7:30 PM",
    title: "Product Design Review",
    description: "Collaborative session to go over latest UI/UX proposals and feedback.",
  },
];

export function ScheduleTimeline({ primaryColor }: ScheduleTimelineProps) {
  return (
    <div className="rounded-lg bg-card border border-card-border p-5" data-testid="example-schedule">
      <h3 className="text-sm font-semibold mb-4">Schedule</h3>
      <div className="space-y-0">
        {events.map((event, i) => (
          <div key={i} className="flex gap-4" data-testid={`schedule-event-${i}`}>
            <div className="flex flex-col items-center">
              <div
                className="w-2.5 h-2.5 rounded-full mt-1.5"
                style={{ backgroundColor: primaryColor }}
              />
              {i < events.length - 1 && (
                <div className="w-px flex-1 bg-border my-1" />
              )}
            </div>
            <div className="pb-5">
              <span className="text-xs text-muted-foreground">{event.time}</span>
              <h4 className="text-sm font-medium mt-0.5">{event.title}</h4>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
