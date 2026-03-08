"use client";

import type { ExampleComponentProps } from "../../types";

export function ButtonStates({ primaryColor }: ExampleComponentProps) {
  const states = ["Default", "Hover", "Active", "Disabled"];
  const variants = [
    { name: "Primary", bgColor: "var(--accent-shade-b)", textColor: "var(--text-on-primary)", border: false },
    { name: "Secondary", bgColor: "color-mix(in srgb, var(--accent-shade-a) 25%, transparent)", textColor: "var(--foreground-color)", border: false },
    { name: "Tertiary", bgColor: "color-mix(in srgb, var(--foreground-color) 6%, transparent)", textColor: "var(--foreground-color)", border: true },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-button-states"
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {states.map((state) => (
          <div
            key={state}
            className="text-center font-medium"
            style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}
          >
            {state}
          </div>
        ))}
      </div>
      {variants.map((variant) => (
        <div key={variant.name} className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3 last:mb-0">
          {states.map((state) => {
            const isDisabled = state === "Disabled";
            const isHover = state === "Hover";
            const isActive = state === "Active";
            return (
              <button
                key={state}
                disabled={isDisabled}
                className={`py-2.5 px-4 font-semibold transition-all ${
                  isDisabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"
                } ${isHover ? "brightness-110" : ""} ${isActive ? "brightness-90 scale-[0.97]" : ""}`}
                style={{
                  fontSize: "var(--small-font-size, 12px)",
                  borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
                  backgroundColor: variant.bgColor,
                  color: variant.textColor,
                  border: variant.border ? "var(--border-width, 1px) solid var(--border-color)" : "none",
                }}
                data-testid={`button-${variant.name.toLowerCase()}-${state.toLowerCase()}`}
              >
                {variant.name}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
