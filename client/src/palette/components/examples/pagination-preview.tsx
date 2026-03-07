"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

export function PaginationPreview({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 8px)",
        padding: "var(--card-padding, 20px)",
      }}
      data-testid="example-pagination"
    >
      <p className="text-center mb-3" style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>
        PAGE 22 OF 197
      </p>
      <div className="flex items-center justify-center gap-1">
        <button className="p-2 rounded-md transition-colors" data-testid="button-pagination-prev">
          <ChevronLeft className="w-4 h-4" style={{ color: "var(--muted-fg)" }} />
        </button>
        {[20, 21, 22, 23, 24].map((page) => (
          <button
            key={page}
            className="w-8 h-8 rounded-md font-medium transition-colors"
            style={{
              fontSize: "var(--small-font-size, 10px)",
              backgroundColor: page === 22 ? primaryColor : "transparent",
              color: page === 22 ? "var(--contrast-high)" : "var(--foreground-color)",
            }}
            data-testid={`button-page-${page}`}
          >
            {page}
          </button>
        ))}
        <button className="p-2 rounded-md transition-colors" data-testid="button-pagination-next">
          <ChevronRight className="w-4 h-4" style={{ color: "var(--muted-fg)" }} />
        </button>
      </div>
    </div>
  );
}
