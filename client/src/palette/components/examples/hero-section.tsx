"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

export function HeroSection({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col justify-between min-h-[240px]"
      style={{
        background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}cc)`,
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-hero-section"
    >
      <div>
        <div
          className="flex items-center justify-center rounded-full mb-5"
          style={{
            width: 64,
            height: 64,
            backgroundColor: "rgba(255,255,255,0.2)",
          }}
        >
          <Sparkles style={{ width: 48, height: 48, color: "var(--contrast-high)" }} />
        </div>
        <h2
          className="font-bold mb-2"
          style={{ fontSize: "var(--h1-font-size, 40px)", color: "var(--contrast-high)", lineHeight: 1.15 }}
        >
          Increase your revenue by 3x
        </h2>
        <p
          className="max-w-[300px]"
          style={{ fontSize: "var(--body-font-size, 15px)", color: "var(--contrast-high)", opacity: 0.8, lineHeight: 1.5 }}
        >
          Our platform helps you close more deals and scale faster than ever.
        </p>
      </div>
      <div className="mt-6">
        <button
          className="inline-flex items-center gap-2 font-medium"
          style={{
            fontSize: "var(--body-font-size, 15px)",
            backgroundColor: "var(--contrast-high)",
            color: "var(--contrast-dark)",
            borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
            padding: "calc(var(--card-padding, 24px) * 0.42) calc(var(--card-padding, 24px) * 0.83)",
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
