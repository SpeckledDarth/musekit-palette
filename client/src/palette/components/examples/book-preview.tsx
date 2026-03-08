"use client";

import { ArrowRight } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

export function BookPreview({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col"
      style={{
        background: "var(--gradient-fill)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
        position: "relative",
        overflow: "hidden",
        border: "var(--border-width, 1px) solid var(--border-color)",
      }}
      data-testid="example-book"
    >
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
        viewBox="0 0 300 400"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <circle cx="250" cy="60" r="80" fill="var(--surface-primary-strong)" opacity="0.2" />
        <circle cx="50" cy="350" r="60" fill="var(--surface-primary-strong)" opacity="0.15" />
        <circle cx="200" cy="300" r="40" fill="var(--surface-primary-strong)" opacity="0.25" />
        <ellipse cx="100" cy="80" rx="50" ry="50" fill="var(--surface-primary-strong)" opacity="0.1" />
        <circle cx="160" cy="180" r="55" fill="var(--contrast-high)" opacity="0.08" />
      </svg>

      <div className="flex-1" />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          backgroundColor: "var(--surface-primary-strong)",
          borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
          padding: "var(--card-padding, 24px)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
        data-testid="book-content-card"
      >
        <p
          className="font-semibold tracking-widest uppercase"
          style={{
            fontSize: "calc(var(--small-font-size, 12px) * 0.83)",
            color: "var(--text-on-primary)",
            opacity: 0.7,
            letterSpacing: "0.1em",
            marginBottom: "calc(var(--spacing-unit, 16px) * 0.5)",
          }}
        >
          PAGE 22 OF 197
        </p>
        <h3
          className="font-bold leading-tight"
          style={{
            fontSize: "var(--h2-font-size, 24px)",
            color: "var(--text-on-primary)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            marginBottom: "var(--spacing-unit, 16px)",
          }}
        >
          Design Principles Handbook
        </h3>
        <a
          href="#"
          className="inline-flex items-center gap-1.5 font-medium transition-opacity hover:opacity-80"
          style={{
            fontSize: "var(--body-font-size, 15px)",
            color: "var(--text-on-primary)",
            opacity: 0.9,
          }}
          data-testid="link-continue-reading"
        >
          Continue reading
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
