"use client";

import profileSarahPath from "../../assets/profile_sarah.png";
import type { ExampleComponentProps } from "../../types";

export function ProfileCard({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="h-full flex flex-col"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-profile"
    >
      <div
        className="flex-1 min-h-0 overflow-hidden"
        style={{
          borderRadius: "calc(var(--card-radius, 20px) * 0.5)",
          marginBottom: "var(--spacing-unit, 16px)",
        }}
      >
        <img
          src={profileSarahPath}
          alt="Sarah Jones"
          className="w-full h-full object-cover"
          data-testid="img-profile-sarah"
        />
      </div>
      <div className="flex items-end justify-between gap-2">
        <div>
          <h3
            className="font-semibold"
            style={{ fontSize: "var(--h3-font-size, 16px)", color: "var(--foreground-color)" }}
          >
            Sarah Jones
          </h3>
          <p
            className="mt-0.5"
            style={{ fontSize: "var(--small-font-size, 12px)", color: "var(--muted-fg)" }}
          >
            Product designer
          </p>
        </div>
        <span
          className="font-medium shrink-0"
          style={{
            fontSize: "var(--small-font-size, 12px)",
            backgroundColor: "var(--surface-primary)",
            color: "var(--text-accent)",
            borderRadius: "var(--badge-radius, 999px)",
            padding: "var(--badge-padding-y, 2px) var(--badge-padding-x, 10px)",
          }}
          data-testid="badge-online"
        >
          Online
        </span>
      </div>
    </div>
  );
}
