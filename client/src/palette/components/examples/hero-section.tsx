"use client";

import { ArrowRight } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

export function HeroSection({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="flex flex-col justify-between min-h-[200px]"
      style={{
        backgroundColor: primaryColor,
        borderRadius: "var(--card-radius, 8px)",
        padding: "var(--card-padding, 20px)",
      }}
      data-testid="example-hero-section"
    >
      <div>
        <h2
          className="font-bold mb-2"
          style={{ fontSize: "var(--h1-font-size, 24px)", color: "var(--contrast-high)" }}
        >
          Increase your revenue by 3x
        </h2>
        <p className="max-w-[280px]" style={{ fontSize: "var(--body-font-size, 14px)", color: "var(--contrast-high)", opacity: 0.8 }}>
          Our platform helps you close more deals and scale faster than ever.
        </p>
      </div>
      <div className="mt-6">
        <button
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-medium"
          style={{
            fontSize: "var(--body-font-size, 14px)",
            backgroundColor: "var(--contrast-high)",
            color: "var(--contrast-dark)",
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
