"use client";

import type { ExampleComponentProps } from "../../types";

const categories = [
  "Grocery Stores",
  "Cafe and Restaurants",
  "Utilities",
  "Sport",
  "Taxi",
  "Pharmacies",
  "Telecom service",
  "Gadgets",
];

export function CategoriesGrid({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 8px)",
        padding: "var(--card-padding, 20px)",
      }}
      data-testid="example-categories"
    >
      <h3
        className="font-semibold mb-4"
        style={{ fontSize: "var(--h2-font-size, 14px)", color: "var(--foreground-color)" }}
      >
        Categories
      </h3>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <span
            key={cat}
            className="px-3 py-1.5 rounded-md font-medium cursor-pointer transition-opacity hover:opacity-90"
            style={{
              fontSize: "var(--small-font-size, 10px)",
              backgroundColor: primaryColor,
              color: "var(--contrast-high)",
            }}
            data-testid={`category-${cat.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {cat}
          </span>
        ))}
      </div>
    </div>
  );
}
