interface TicketListProps {
  primaryColor: string;
}

const tickets = [
  { name: "Amy P.", status: "Open", time: "1 hrs", avatar: "AP", statusBg: "rgba(59,130,246,0.1)", statusText: "#3b82f6" },
  { name: "Sarah A.", status: "Open", time: "20 mins", avatar: "SA", statusBg: "rgba(59,130,246,0.1)", statusText: "#3b82f6" },
  { name: "Jessica P.", status: "Processing", time: "45 mins", avatar: "JP", statusBg: "rgba(245,158,11,0.1)", statusText: "#f59e0b" },
  { name: "James A.", status: "Closed", time: "2 days", avatar: "JA", statusBg: "rgba(156,163,175,0.1)", statusText: "#9ca3af" },
];

export function TicketList({ primaryColor }: TicketListProps) {
  return (
    <div className="rounded-lg bg-card border border-card-border p-5" data-testid="example-tickets">
      <h3 className="text-sm font-semibold mb-4">Tickets</h3>
      <div className="space-y-2">
        {tickets.map((ticket, i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-2 rounded-md"
            data-testid={`ticket-${i}`}
          >
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-[10px] font-semibold text-muted-foreground">
              {ticket.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{ticket.name}</p>
            </div>
            <span
              className="text-[10px] font-medium px-2 py-0.5 rounded-full"
              style={{ backgroundColor: ticket.statusBg, color: ticket.statusText }}
            >
              {ticket.status}
            </span>
            <span className="text-xs text-muted-foreground">{ticket.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
