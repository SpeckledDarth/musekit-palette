"use client";

import { User, Users, Building2 } from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const plans = [
  {
    name: "Individual",
    price: "$29",
    period: "/mo",
    description: "Perfect for freelancers or hobbyists starting out with essential tools.",
    cta: "Get started",
    featured: false,
    icon: User,
  },
  {
    name: "Team",
    price: "$49",
    period: "/mo",
    description: "Ideal for growing teams that need collaboration and management tools.",
    cta: "Get started",
    featured: true,
    icon: Users,
  },
  {
    name: "Enterprise",
    price: "Contact us",
    period: "",
    description: "Designed for large organizations with custom needs and dedicated support.",
    cta: "Contact us",
    featured: false,
    icon: Building2,
  },
];

export function PricingPlans({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-pricing"
    >
      <h3
        className="font-semibold"
        style={{
          fontSize: "var(--h3-font-size, 16px)",
          color: "var(--foreground-color)",
          marginBottom: "var(--spacing-unit, 16px)",
        }}
      >
        Pricing plans
      </h3>
      <div
        className="flex-1 grid grid-cols-1 sm:grid-cols-3"
        style={{ gap: "calc(var(--spacing-unit, 16px) * 0.75)" }}
      >
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <div
              key={plan.name}
              className="flex flex-col"
              style={{
                borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
                padding: "calc(var(--card-padding, 24px) * 0.65)",
                backgroundColor: plan.featured
                  ? "var(--surface-primary-strong)"
                  : "var(--secondary-bg)",
                border: plan.featured
                  ? "none"
                  : "var(--border-width, 1px) solid var(--border-color)",
                color: plan.featured
                  ? "var(--text-on-primary)"
                  : "var(--foreground-color)",
              }}
              data-testid={`pricing-${plan.name.toLowerCase()}`}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: plan.featured
                    ? "color-mix(in srgb, var(--text-on-primary) 20%, transparent)"
                    : "color-mix(in srgb, var(--accent-shade-b) 15%, transparent)",
                  marginBottom: "calc(var(--spacing-unit, 16px) * 0.75)",
                }}
              >
                <Icon
                  className="w-4 h-4"
                  style={{
                    color: plan.featured
                      ? "var(--icon-on-primary)"
                      : "var(--accent-shade-b)",
                  }}
                />
              </div>

              <h4
                className="font-semibold mb-1"
                style={{ fontSize: "var(--body-font-size, 15px)" }}
              >
                {plan.name}
              </h4>

              <div className="flex items-baseline gap-0.5 mb-2">
                <span className="text-xl font-bold">{plan.price}</span>
                {plan.period && (
                  <span
                    style={{
                      fontSize: "var(--small-font-size, 12px)",
                      opacity: 0.7,
                    }}
                  >
                    {plan.period}
                  </span>
                )}
              </div>

              <p
                className="flex-1 leading-relaxed"
                style={{
                  fontSize: "var(--small-font-size, 12px)",
                  opacity: 0.7,
                }}
              >
                {plan.description}
              </p>

              <button
                className="font-medium"
                style={{
                  fontSize: "var(--button-font-size, 14px)",
                  borderRadius: "var(--button-radius, 8px)",
                  padding: "var(--button-padding-y, 8px) var(--button-padding-x, 16px)",
                  marginTop: "var(--spacing-unit, 16px)",
                  backgroundColor: plan.featured
                    ? "var(--text-on-primary)"
                    : "transparent",
                  color: plan.featured
                    ? "var(--text-heading-primary)"
                    : "var(--foreground-color)",
                  border: plan.featured
                    ? "none"
                    : "var(--border-width, 1px) solid var(--border-color)",
                  transition: "all var(--transition-duration, 150ms) var(--transition-easing, ease-out)",
                }}
                data-testid={`button-pricing-${plan.name.toLowerCase()}`}
              >
                {plan.cta}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
