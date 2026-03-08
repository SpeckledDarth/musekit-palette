"use client";

import { useMemo } from "react";
import {
  ShoppingCart,
  Coffee,
  Zap,
  Dumbbell,
  Car,
  Pill,
  Phone,
  Laptop,
} from "lucide-react";
import type { ExampleComponentProps } from "../../types";

const accentRandTokens = [1, 2, 3, 4, 5];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const categories = [
  { name: "Grocery Stores", icon: ShoppingCart },
  { name: "Cafe and Restaurants", icon: Coffee },
  { name: "Utilities", icon: Zap },
  { name: "Sport", icon: Dumbbell },
  { name: "Taxi", icon: Car },
  { name: "Pharmacies", icon: Pill },
  { name: "Telecom service", icon: Phone },
  { name: "Gadgets", icon: Laptop },
];

export function CategoriesGrid({ primaryColor }: ExampleComponentProps) {
  const randomShades = useMemo(() => {
    const shuffled = shuffle(accentRandTokens);
    return categories.map((_, i) => `var(--accent-rand-${shuffled[i % shuffled.length]})`);
  }, []);

  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-categories"
    >
      <h3
        className="font-semibold"
        style={{
          fontSize: "var(--h3-font-size, 16px)",
          color: "var(--foreground-color)",
          marginBottom: "var(--spacing-unit, 16px)",
        }}
      >
        Categories
      </h3>
      <div
        className="flex-1 grid grid-cols-2 sm:grid-cols-4 content-center"
        style={{ gap: "var(--spacing-unit, 16px)" }}
      >
        {categories.map(({ name, icon: Icon }, i) => (
          <div
            key={name}
            className="flex flex-col items-center cursor-pointer"
            style={{ gap: "calc(var(--spacing-unit, 16px) * 0.5)" }}
            data-testid={`category-${name.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div
              className="flex items-center justify-center rounded-full w-12 h-12"
              style={{
                backgroundColor: randomShades[i],
              }}
            >
              <Icon className="w-6 h-6" style={{ color: "var(--contrast-high)" }} />
            </div>
            <span
              className="text-center font-medium leading-tight"
              style={{
                fontSize: "var(--small-font-size, 12px)",
                color: "var(--foreground-color)",
              }}
            >
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
