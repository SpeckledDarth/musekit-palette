import { TrendingUp, TrendingDown } from "lucide-react";

interface StatsCardsProps {
  primaryColor: string;
}

const stats = [
  { title: "Total Subscribers", value: "71,842", subtext: "from 70,946", change: "+12%", positive: true },
  { title: "Avg. Open Rate", value: "58.16%", subtext: "from 56.14%", change: "+2.02%", positive: true },
  { title: "Avg. Click Rate", value: "24.57%", subtext: "from 28.62%", change: "-4.05%", positive: false },
];

export function StatsCards({ primaryColor }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-3 gap-3" data-testid="example-stats">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-lg bg-card border border-card-border p-4"
          data-testid={`stat-${stat.title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <p className="text-[10px] text-muted-foreground mb-2">{stat.title}</p>
          <p className="text-lg font-bold">{stat.value}</p>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-[10px] text-muted-foreground">{stat.subtext}</span>
            <span
              className={`text-[10px] font-medium flex items-center gap-0.5 ${
                stat.positive ? "text-green-500" : "text-red-500"
              }`}
            >
              {stat.positive ? (
                <TrendingUp className="w-2.5 h-2.5" />
              ) : (
                <TrendingDown className="w-2.5 h-2.5" />
              )}
              {stat.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
