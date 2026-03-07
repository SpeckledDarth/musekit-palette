"use client";

import type { ExampleComponentProps } from "../../types";

export function ProfileCard({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="flex flex-col items-center text-center"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 8px)",
        padding: "var(--card-padding, 20px)",
      }}
      data-testid="example-profile"
    >
      <div className="relative mb-3">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold"
          style={{ backgroundColor: "var(--secondary-bg)", color: "var(--muted-fg)" }}
        >
          SJ
        </div>
        <div
          className="absolute bottom-0 right-0 w-4 h-4 rounded-full"
          style={{ backgroundColor: "var(--status-success)", border: "2px solid var(--card-bg)" }}
        />
      </div>
      <h3 className="font-semibold" style={{ fontSize: "var(--body-font-size, 14px)", color: "var(--foreground-color)" }}>
        Sarah Jones
      </h3>
      <p className="mt-0.5" style={{ fontSize: "var(--small-font-size, 10px)", color: "var(--muted-fg)" }}>
        Product designer
      </p>
      <span
        className="mt-2 px-2 py-0.5 rounded-full font-medium"
        style={{
          fontSize: "var(--small-font-size, 10px)",
          backgroundColor: `${primaryColor}15`,
          color: primaryColor,
        }}
      >
        Online
      </span>
    </div>
  );
}
