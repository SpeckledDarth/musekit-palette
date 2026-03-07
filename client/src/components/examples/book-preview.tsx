import { BookOpen } from "lucide-react";

interface BookPreviewProps {
  primaryColor: string;
}

export function BookPreview({ primaryColor }: BookPreviewProps) {
  return (
    <div className="rounded-lg bg-card border border-card-border p-5" data-testid="example-book">
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-14 rounded flex items-center justify-center"
          style={{ backgroundColor: primaryColor }}
        >
          <BookOpen className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold">Design Principles Handbook</h3>
          <p className="text-[10px] text-muted-foreground mt-0.5">Continue reading</p>
        </div>
      </div>
      <div className="w-full h-1.5 rounded-full bg-secondary">
        <div
          className="h-full rounded-full"
          style={{ width: "45%", backgroundColor: primaryColor }}
        />
      </div>
      <p className="text-[10px] text-muted-foreground mt-2">Page 89 of 197</p>
    </div>
  );
}
