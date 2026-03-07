import { Users, Bell, Download } from "lucide-react";

interface SettingsCardsProps {
  primaryColor: string;
}

const settings = [
  {
    icon: Users,
    title: "Manage team access",
    description: "Control who can view, edit, and approve content across your organization. Great for admins.",
  },
  {
    icon: Bell,
    title: "Notifications settings",
    description: "Customize when and how you receive alerts for important updates and requests.",
  },
  {
    icon: Download,
    title: "Download reports",
    description: "Export activity summaries and detailed reports in multiple file formats, anytime.",
  },
];

export function SettingsCards({ primaryColor }: SettingsCardsProps) {
  return (
    <div className="space-y-2" data-testid="example-settings">
      {settings.map((item) => (
        <div
          key={item.title}
          className="rounded-lg bg-card border border-card-border p-4 flex items-start gap-3 cursor-pointer hover:bg-accent/30 transition-colors"
          data-testid={`setting-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <div
            className="w-9 h-9 rounded-md flex items-center justify-center shrink-0 mt-0.5"
            style={{ backgroundColor: `${primaryColor}15` }}
          >
            <item.icon className="w-4 h-4" style={{ color: primaryColor }} />
          </div>
          <div>
            <h4 className="text-sm font-medium">{item.title}</h4>
            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
