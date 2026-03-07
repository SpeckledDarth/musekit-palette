"use client";

import { ArrowRight } from "lucide-react";
import type { ExampleComponentProps } from "../../types";
import bookCoverGraphic from "../../assets/book_cover_graphic.png";

export function BookPreview({ primaryColor }: ExampleComponentProps) {
  return (
    <div
      style={{
        backgroundColor: primaryColor,
        borderRadius: "var(--card-radius, 20px)",
        padding: "var(--card-padding, 24px)",
        position: "relative",
        overflow: "hidden",
        minHeight: "220px",
      }}
      data-testid="example-book"
    >
      <img
        src={bookCoverGraphic}
        alt=""
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-10%",
          right: "-10%",
          width: "65%",
          height: "120%",
          objectFit: "contain",
          opacity: 0.25,
          mixBlendMode: "soft-light",
          pointerEvents: "none",
          filter: "brightness(1.5)",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        <p
          className="font-semibold tracking-widest uppercase mb-3"
          style={{
            fontSize: "calc(var(--small-font-size, 12px) * 0.83)",
            color: "rgba(255, 255, 255, 0.7)",
            letterSpacing: "0.1em",
          }}
        >
          PAGE 22 OF 197
        </p>
        <h3
          className="font-bold leading-tight mb-4"
          style={{
            fontSize: "var(--h1-font-size, 40px)",
            color: "#ffffff",
          }}
        >
          Design Principles Handbook
        </h3>
        <a
          href="#"
          className="inline-flex items-center gap-1.5 font-medium transition-opacity hover:opacity-80"
          style={{
            fontSize: "var(--body-font-size, 15px)",
            color: "rgba(255, 255, 255, 0.9)",
          }}
          data-testid="link-continue-reading"
        >
          Continue reading
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
