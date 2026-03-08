"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

export function HeroSection({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col justify-between min-h-[240px]"
      style={{
        background: "var(--gradient-fill)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-hero-section"
    >
      <div>
        <div
          className="flex items-center justify-center rounded-full"
          style={{
            width: 64,
            height: 64,
            backgroundColor: "color-mix(in srgb, var(--text-on-primary) 20%, transparent)",
            marginBottom: "var(--spacing-unit, 16px)",
          }}
        >
          <Sparkles style={{ width: 48, height: 48, color: "var(--text-on-primary)" }} />
        </div>
        <h2
          className="font-bold"
          style={{
            fontSize: "var(--h1-font-size, 40px)",
            color: "var(--text-on-primary)",
            lineHeight: 1.15,
            marginBottom: "calc(var(--spacing-unit, 16px) * 0.5)",
          }}
        >
          Increase your revenue by 3x
        </h2>
        <p
          className="max-w-[300px]"
          style={{ fontSize: "var(--body-font-size, 15px)", color: "var(--text-on-primary)", opacity: 0.8, lineHeight: 1.5 }}
        >
          Our platform helps you close more deals and scale faster than ever.
        </p>
      </div>
      <div style={{ marginTop: "var(--spacing-unit, 16px)" }}>
        <button
          className="inline-flex items-center gap-2 font-medium"
          style={{
            fontSize: "var(--button-font-size, 14px)",
            backgroundColor: "var(--text-on-primary)",
            color: "var(--text-heading-primary)",
            borderRadius: "var(--button-radius, 8px)",
            padding: "var(--button-padding-y, 8px) var(--button-padding-x, 16px)",
            transition: "all var(--transition-duration, 150ms) var(--transition-easing, ease-out)",
          }}
          data-testid="button-hero-cta"
        >
          Start growing
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
