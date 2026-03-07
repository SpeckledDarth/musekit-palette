"use client";

import type { ExampleComponentProps } from "../../types";

const plans = [
  { name: "Individual", price: "$0", period: "per month", description: "Perfect for freelancers or hobbyists starting out.", cta: "Get started", featured: false },
  { name: "Team", price: "$99", period: "per month", description: "Ideal for growing teams that need collaboration tools.", cta: "Get started", featured: true },
  { name: "Enterprise", price: "$199", period: "per month", description: "Designed for large organizations with custom needs.", cta: "Contact us", featured: false },
];

export function PricingPlans({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 8px)",
        padding: "var(--card-padding, 20px)",
      }}
      data-testid="example-pricing"
    >
      <h3
        className="font-semibold mb-4"
        style={{ fontSize: "var(--h2-font-size, 14px)", color: "var(--foreground-color)" }}
      >
        Pricing plans
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="flex flex-col"
            style={{
              borderRadius: "var(--card-radius, 8px)",
              padding: "var(--card-padding, 20px)",
              backgroundColor: plan.featured ? primaryColor : "var(--background-color)",
              border: plan.featured ? "none" : "var(--border-width, 1px) solid var(--border-color)",
              color: plan.featured ? "var(--contrast-high)" : "var(--foreground-color)",
            }}
            data-testid={`pricing-${plan.name.toLowerCase()}`}
          >
            <h4 className="font-semibold mb-2" style={{ fontSize: "var(--small-font-size, 10px)" }}>
              {plan.name}
            </h4>
            <div className="flex items-baseline gap-0.5 mb-1">
              <span className="text-xl font-bold">{plan.price}</span>
              <span style={{ fontSize: "var(--small-font-size, 10px)", opacity: 0.7 }}>
                {plan.period}
              </span>
            </div>
            <p className="mb-4 leading-relaxed" style={{ fontSize: "var(--small-font-size, 10px)", opacity: 0.7 }}>
              {plan.description}
            </p>
            <button
              className="mt-auto py-2 rounded-md transition-colors font-medium"
              style={{
                fontSize: "var(--small-font-size, 10px)",
                backgroundColor: plan.featured ? "var(--contrast-high)" : "transparent",
                color: plan.featured ? "var(--contrast-dark)" : "var(--foreground-color)",
                border: plan.featured ? "none" : "var(--border-width, 1px) solid var(--border-color)",
              }}
              data-testid={`button-pricing-${plan.name.toLowerCase()}`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
