"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

export function PaginationPreview({ primaryColor }: ExampleComponentProps) {
  const pages = [20, 21, 22, 23, 24];

  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-pagination"
    >
      <p
        className="text-center mb-4 font-semibold tracking-widest uppercase"
        style={{ fontSize: "calc(var(--small-font-size, 12px) * 0.83)", color: "var(--muted-fg)", letterSpacing: "0.1em" }}
      >
        PAGE 22 OF 197
      </p>
      <div
        className="flex items-center justify-center gap-1.5 flex-wrap"
        style={{ borderRadius: "var(--card-radius, 20px)" }}
      >
        <button
          className="w-10 h-10 flex items-center justify-center transition-colors"
          style={{ borderRadius: "calc(var(--card-radius, 20px) * 0.5)", backgroundColor: "var(--secondary-bg)" }}
          data-testid="button-pagination-prev"
        >
          <ChevronLeft className="w-4 h-4" style={{ color: "var(--muted-fg)" }} />
        </button>
        {pages.map((page) => (
          <button
            key={page}
            className="w-10 h-10 flex items-center justify-center font-semibold transition-colors"
            style={{
              fontSize: "var(--small-font-size, 12px)",
              borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
              backgroundColor: page === 22 ? primaryColor : "var(--secondary-bg)",
              color: page === 22 ? "var(--contrast-high)" : "var(--foreground-color)",
            }}
            data-testid={`button-page-${page}`}
          >
            {page}
          </button>
        ))}
        <button
          className="w-10 h-10 flex items-center justify-center transition-colors"
          style={{ borderRadius: "calc(var(--card-radius, 20px) * 0.5)", backgroundColor: "var(--secondary-bg)" }}
          data-testid="button-pagination-next"
        >
          <ChevronRight className="w-4 h-4" style={{ color: "var(--muted-fg)" }} />
        </button>
      </div>
    </div>
  );
}
