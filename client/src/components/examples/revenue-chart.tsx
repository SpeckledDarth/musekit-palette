import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { TrendingUp } from "lucide-react";

interface RevenueChartProps {
  primaryColor: string;
}

const data = [
  { month: "Jan", income: 40, expenses: 24, savings: 16 },
  { month: "Feb", income: 30, expenses: 18, savings: 12 },
  { month: "Mar", income: 45, expenses: 28, savings: 17 },
  { month: "Apr", income: 50, expenses: 30, savings: 20 },
  { month: "May", income: 35, expenses: 22, savings: 13 },
  { month: "Jun", income: 60, expenses: 35, savings: 25 },
  { month: "Jul", income: 55, expenses: 32, savings: 23 },
  { month: "Aug", income: 70, expenses: 40, savings: 30 },
  { month: "Sep", income: 65, expenses: 38, savings: 27 },
  { month: "Oct", income: 80, expenses: 45, savings: 35 },
  { month: "Nov", income: 75, expenses: 42, savings: 33 },
  { month: "Dec", income: 90, expenses: 50, savings: 40 },
];

export function RevenueChart({ primaryColor }: RevenueChartProps) {
  return (
    <div className="rounded-lg bg-card border border-card-border p-5" data-testid="example-revenue-chart">
      <div className="flex items-center justify-between gap-2 mb-1">
        <h3 className="text-sm font-semibold">Revenue</h3>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }} />
            Income
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            Expenses
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: `${primaryColor}60` }} />
            Savings
          </span>
        </div>
      </div>
      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-2xl font-bold">$213.000</span>
        <span className="text-xs font-medium text-green-500 flex items-center gap-0.5">
          <TrendingUp className="w-3 h-3" />
          +20%
        </span>
      </div>
      <div className="h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={primaryColor} stopOpacity={0.3} />
                <stop offset="100%" stopColor={primaryColor} stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "6px",
                fontSize: "12px",
              }}
            />
            <Area
              type="monotone"
              dataKey="income"
              stroke={primaryColor}
              strokeWidth={2}
              fill="url(#incomeGradient)"
            />
            <Area
              type="monotone"
              dataKey="expenses"
              stroke="hsl(var(--muted-foreground))"
              strokeWidth={1.5}
              fill="transparent"
              strokeDasharray="4 4"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
