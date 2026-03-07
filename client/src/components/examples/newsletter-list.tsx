import { Mail, Send, Clock } from "lucide-react";

interface NewsletterListProps {
  primaryColor: string;
}

const newsletters = [
  { title: "Newsletter", subtitle: "Last message sent an hour ago", icon: Mail },
  { title: "Existing customers", subtitle: "Last message sent 2 weeks ago", icon: Send },
  { title: "Trial users", subtitle: "Last message sent 4 days ago", icon: Clock },
];

export function NewsletterList({ primaryColor }: NewsletterListProps) {
  return (
    <div className="rounded-lg bg-card border border-card-border p-4 space-y-1" data-testid="example-newsletter">
      {newsletters.map((item, i) => (
        <div
          key={item.title}
          className="flex items-center gap-3 p-3 rounded-md hover:bg-accent/50 transition-colors cursor-pointer"
          data-testid={`newsletter-item-${i}`}
        >
          <div
            className="w-9 h-9 rounded-md flex items-center justify-center"
            style={{ backgroundColor: `${primaryColor}15` }}
          >
            <item.icon className="w-4 h-4" style={{ color: primaryColor }} />
          </div>
          <div>
            <p className="text-sm font-medium">{item.title}</p>
            <p className="text-xs text-muted-foreground">{item.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
