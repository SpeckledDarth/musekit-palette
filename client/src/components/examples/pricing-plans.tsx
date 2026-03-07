import { Check } from "lucide-react";

interface PricingPlansProps {
  primaryColor: string;
}

const plans = [
  {
    name: "Individual",
    price: "$0",
    period: "per month",
    description: "Perfect for freelancers or hobbyists starting out.",
    cta: "Get started",
    featured: false,
  },
  {
    name: "Team",
    price: "$99",
    period: "per month",
    description: "Ideal for growing teams that need collaboration tools.",
    cta: "Get started",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "per month",
    description: "Designed for large organizations with custom needs.",
    cta: "Contact us",
    featured: false,
  },
];

export function PricingPlans({ primaryColor }: PricingPlansProps) {
  return (
    <div className="rounded-lg bg-card border border-card-border p-5" data-testid="example-pricing">
      <h3 className="text-sm font-semibold mb-4">Pricing plans</h3>
      <div className="grid grid-cols-3 gap-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-lg p-4 flex flex-col ${
              plan.featured
                ? "text-white"
                : "bg-background border border-border"
            }`}
            style={plan.featured ? { backgroundColor: primaryColor } : undefined}
            data-testid={`pricing-${plan.name.toLowerCase()}`}
          >
            <h4 className="text-xs font-semibold mb-2">{plan.name}</h4>
            <div className="flex items-baseline gap-0.5 mb-1">
              <span className="text-xl font-bold">{plan.price}</span>
              <span className={`text-[10px] ${plan.featured ? "text-white/70" : "text-muted-foreground"}`}>
                {plan.period}
              </span>
            </div>
            <p className={`text-[10px] mb-4 leading-relaxed ${plan.featured ? "text-white/70" : "text-muted-foreground"}`}>
              {plan.description}
            </p>
            <button
              className={`mt-auto text-xs font-medium py-2 rounded-md transition-colors ${
                plan.featured
                  ? "bg-white text-gray-900"
                  : "border border-border text-foreground"
              }`}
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
