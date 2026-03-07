"use client";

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

const shadesBg = [
  "var(--accent-shade-a)", "var(--accent-shade-b)", "var(--accent-shade-c)", "var(--accent-shade-b)",
  "var(--accent-shade-c)", "var(--accent-shade-a)", "var(--accent-shade-b)", "var(--accent-shade-c)",
];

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
                backgroundColor: `color-mix(in srgb, ${shadesBg[i % shadesBg.length]} 15%, transparent)`,
              }}
            >
              <Icon style={{ width: 28, height: 28, color: shadesBg[i % shadesBg.length] }} />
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
