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

const accentRandTokens = [1, 2, 3, 4, 5, 6, 7, 8];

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
        className="font-semibold mb-5"
        style={{ fontSize: "var(--h3-font-size, 16px)", color: "var(--foreground-color)" }}
      >
        Categories
      </h3>
      <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4 content-center">
        {categories.map(({ name, icon: Icon }, i) => (
          <div
            key={name}
            className="flex flex-col items-center gap-2 cursor-pointer"
            data-testid={`category-${name.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div
              className="flex items-center justify-center rounded-full"
              style={{
                width: 60,
                height: 60,
                backgroundColor: randomShades[i],
              }}
            >
              <Icon style={{ width: 28, height: 28, color: "var(--icon-on-primary)" }} />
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
