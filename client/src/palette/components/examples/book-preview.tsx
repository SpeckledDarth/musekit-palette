"use client";

import { BookOpen } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

export function BookPreview({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 8px)",
        padding: "var(--card-padding, 20px)",
      }}
      data-testid="example-book"
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-14 rounded flex items-center justify-center"
          style={{ backgroundColor: primaryColor }}
        >
          <BookOpen className="w-5 h-5" style={{ color: "var(--contrast-high)" }} />
        </div>
        <div>
          <h3 className="font-semibold" style={{ fontSize: "var(--body-font-size, 14px)", color: "var(--foreground-color)" }}>
            Design Principles Handbook
          </h3>
          <p className="mt-0.5" style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>
            Continue reading
          </p>
        </div>
      </div>
      <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: "var(--secondary-bg)" }}>
        <div
          className="h-full rounded-full"
          style={{ width: "45%", backgroundColor: primaryColor }}
        />
      </div>
      <p className="mt-2" style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>
        Page 89 of 197
      </p>
    </div>
  );
}
