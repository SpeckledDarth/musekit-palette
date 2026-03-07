import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationPreviewProps {
  primaryColor: string;
}

export function PaginationPreview({ primaryColor }: PaginationPreviewProps) {
  return (
    <div className="rounded-lg bg-card border border-card-border p-5" data-testid="example-pagination">
      <p className="text-xs text-muted-foreground text-center mb-3">PAGE 22 OF 197</p>
      <div className="flex items-center justify-center gap-1">
        <button className="p-2 rounded-md hover:bg-accent/50 transition-colors" data-testid="button-pagination-prev">
          <ChevronLeft className="w-4 h-4 text-muted-foreground" />
        </button>
        {[20, 21, 22, 23, 24].map((page) => (
          <button
            key={page}
            className={`w-8 h-8 rounded-md text-xs font-medium transition-colors ${
              page === 22 ? "text-white" : "hover:bg-accent/50"
            }`}
            style={page === 22 ? { backgroundColor: primaryColor } : undefined}
            data-testid={`button-page-${page}`}
          >
            {page}
          </button>
        ))}
        <button className="p-2 rounded-md hover:bg-accent/50 transition-colors" data-testid="button-pagination-next">
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}
