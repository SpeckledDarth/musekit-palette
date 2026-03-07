"use client";

import { ArrowRight } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

export function BookPreview({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-book"
    >
      <p
        className="font-semibold tracking-widest uppercase mb-3"
        style={{ fontSize: "calc(var(--small-font-size, 12px) * 0.83)", color: "var(--muted-fg)", letterSpacing: "0.1em" }}
      >
        PAGE 22 OF 197
      </p>
      <h3
        className="font-bold leading-tight mb-4"
        style={{ fontSize: "var(--h1-font-size, 40px)", color: "var(--foreground-color)" }}
      >
        Design Principles Handbook
      </h3>
      <a
        href="#"
        className="inline-flex items-center gap-1.5 font-medium transition-opacity hover:opacity-80"
        style={{ fontSize: "var(--body-font-size, 15px)", color: primaryColor }}
        data-testid="link-continue-reading"
      >
        Continue reading
        <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  );
}
