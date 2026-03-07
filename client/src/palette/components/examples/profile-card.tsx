"use client";

import { ArrowRight } from "lucide-react";
import profileSarahPath from "../../assets/profile_sarah.png";
import type { ExampleComponentProps } from "../../types";

export function ProfileCard({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      className="flex flex-col items-center text-center"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "var(--border-width, 1px) solid var(--border-color)",
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="example-profile"
    >
      <div className="relative mb-4">
        <img
          src={profileSarahPath}
          alt="Sarah Jones"
          className="w-20 h-20 rounded-full object-cover"
          data-testid="img-profile-sarah"
        />
        <div
          className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full"
          style={{ backgroundColor: "var(--status-success)", border: "2.5px solid var(--card-bg)" }}
        />
      </div>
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
      <span
        className="mt-3 px-3 py-1 rounded-full font-medium"
        style={{
          fontSize: "var(--small-font-size, 12px)",
          backgroundColor: `${primaryColor}15`,
          color: primaryColor,
        }}
        data-testid="badge-online"
      >
        Online
      </span>
      <button
        className="mt-4 flex items-center justify-center rounded-full"
        style={{
          width: 36,
          height: 36,
          backgroundColor: `${primaryColor}15`,
          color: primaryColor,
        }}
        data-testid="button-profile-arrow"
      >
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
