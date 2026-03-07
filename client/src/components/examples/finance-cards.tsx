interface FinanceCardsProps {
  primaryColor: string;
}

const items = [
  { title: "Home Renovation", total: "$10.000", spent: "$8.250", remaining: "$1.750", progress: 82 },
  { title: "Education & Courses", total: "$40.000", spent: "$19.500", remaining: "$20.500", progress: 49 },
  { title: "Health & Wellness", total: "$5.500", spent: "$3.000", remaining: "$2.500", progress: 55 },
];

export function FinanceCards({ primaryColor }: FinanceCardsProps) {
  return (
    <div className="space-y-3" data-testid="example-finance-cards">
      {items.map((item) => (
        <div
          key={item.title}
          className="rounded-lg bg-card border border-card-border p-4"
          data-testid={`finance-card-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <h4 className="text-sm font-medium">{item.title}</h4>
            <span className="text-sm font-semibold">{item.total}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-secondary mb-2">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${item.progress}%`, backgroundColor: primaryColor }}
            />
          </div>
          <div className="flex justify-between gap-2 text-xs text-muted-foreground">
            <span>{item.spent}</span>
            <span>{item.remaining}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
