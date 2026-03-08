"use client";

import { useRef, useState, useEffect } from "react";
import type { ExampleComponentProps } from "../../types";

function useIsDarkPreview(ref: React.RefObject<HTMLElement | null>) {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current.closest(".palette-preview-dark, .palette-preview-light") as HTMLElement | null;
    if (!el) return;
    setIsDark(el.classList.contains("palette-preview-dark"));

    const observer = new MutationObserver(() => {
      setIsDark(el.classList.contains("palette-preview-dark"));
    });
    observer.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [ref]);
  return isDark;
}

type CellStyle = {
  bg: string;
  border: string | null;
  text: string;
  opacity?: number;
};

function getLightStyles(variant: string, state: string): CellStyle {
  if (variant === "Primary") {
    const fills: Record<string, string> = {
      Default: "var(--palette-600)",
      Hover: "var(--palette-700)",
      Active: "var(--palette-800)",
      Disabled: "color-mix(in srgb, var(--palette-600) 50%, transparent)",
    };
    return {
      bg: fills[state],
      border: null,
      text: "#FFFFFF",
      opacity: state === "Disabled" ? 0.5 : 1,
    };
  }
  if (variant === "Secondary") {
    const fills: Record<string, string> = {
      Default: "var(--palette-100)",
      Hover: "var(--palette-200)",
      Active: "var(--palette-300)",
      Disabled: "color-mix(in srgb, var(--palette-100) 50%, transparent)",
    };
    return {
      bg: fills[state],
      border: null,
      text: "var(--palette-900)",
      opacity: state === "Disabled" ? 0.5 : 1,
    };
  }
  const fills: Record<string, string> = {
    Default: "transparent",
    Hover: "var(--palette-50)",
    Active: "var(--palette-100)",
    Disabled: "transparent",
  };
  const borders: Record<string, string> = {
    Default: "var(--palette-600)",
    Hover: "var(--palette-600)",
    Active: "var(--palette-700)",
    Disabled: "color-mix(in srgb, var(--palette-600) 50%, transparent)",
  };
  return {
    bg: fills[state],
    border: borders[state],
    text: "var(--palette-600)",
    opacity: state === "Disabled" ? 0.5 : 1,
  };
}

function getDarkStyles(variant: string, state: string): CellStyle {
  if (variant === "Primary") {
    const fills: Record<string, string> = {
      Default: "var(--palette-400)",
      Hover: "var(--palette-300)",
      Active: "var(--palette-200)",
      Disabled: "color-mix(in srgb, var(--palette-400) 50%, transparent)",
    };
    return {
      bg: fills[state],
      border: null,
      text: "#000000",
      opacity: state === "Disabled" ? 0.5 : 1,
    };
  }
  if (variant === "Secondary") {
    const fills: Record<string, string> = {
      Default: "var(--palette-900)",
      Hover: "var(--palette-800)",
      Active: "var(--palette-700)",
      Disabled: "color-mix(in srgb, var(--palette-900) 50%, transparent)",
    };
    return {
      bg: fills[state],
      border: null,
      text: "var(--palette-100)",
      opacity: state === "Disabled" ? 0.5 : 1,
    };
  }
  const fills: Record<string, string> = {
    Default: "transparent",
    Hover: "var(--palette-900)",
    Active: "var(--palette-900)",
    Disabled: "transparent",
  };
  const borders: Record<string, string> = {
    Default: "var(--palette-400)",
    Hover: "var(--palette-400)",
    Active: "var(--palette-400)",
    Disabled: "color-mix(in srgb, var(--palette-400) 50%, transparent)",
  };
  return {
    bg: fills[state],
    border: borders[state],
    text: "var(--palette-400)",
    opacity: state === "Disabled" ? 0.5 : 1,
  };
}

export function ButtonStates({ primaryColor }: ExampleComponentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDark = useIsDarkPreview(containerRef);
  const states = ["Default", "Hover", "Active", "Disabled"];
  const variants = ["Primary", "Secondary", "Tertiary"];

  return (
    <div
      ref={containerRef}
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-button-states"
    >
      <div
        className="grid grid-cols-4"
        style={{ gap: "calc(var(--spacing-unit, 16px) * 0.5)", marginBottom: "var(--spacing-unit, 16px)" }}
      >
        {states.map((state) => (
          <div
            key={state}
            className="text-center font-medium truncate min-w-0"
            style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}
          >
            {state}
          </div>
        ))}
      </div>
      {variants.map((variant) => (
        <div
          key={variant}
          className="grid grid-cols-4 last:mb-0"
          style={{ gap: "calc(var(--spacing-unit, 16px) * 0.5)", marginBottom: "calc(var(--spacing-unit, 16px) * 0.75)" }}
        >
          {states.map((state) => {
            const isDisabled = state === "Disabled";
            const cellStyle = isDark
              ? getDarkStyles(variant, state)
              : getLightStyles(variant, state);
            return (
              <button
                key={state}
                disabled={isDisabled}
                className={`font-semibold truncate min-w-0 ${
                  isDisabled ? "cursor-not-allowed" : "cursor-pointer"
                }`}
                style={{
                  fontSize: "var(--button-font-size, 14px)",
                  borderRadius: "var(--button-radius, 8px)",
                  padding: "var(--button-padding-y, 8px) var(--button-padding-x, 16px)",
                  backgroundColor: cellStyle.bg,
                  color: cellStyle.text,
                  border: cellStyle.border
                    ? `var(--border-width, 1px) solid ${cellStyle.border}`
                    : "none",
                  opacity: cellStyle.opacity,
                  transition: "all var(--transition-duration, 150ms) var(--transition-easing, ease-out)",
                }}
                data-testid={`button-${variant.toLowerCase()}-${state.toLowerCase()}`}
              >
                {variant}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
