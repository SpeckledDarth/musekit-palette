"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import type { DesignTokens } from "../types";

interface CssOutputProps {
  tokens: DesignTokens;
  baseColor: string;
  semanticColors: {
    success: string;
    warning: string;
    danger: string;
    info: string;
  };
}

export function CssOutput({ tokens, baseColor, semanticColors }: CssOutputProps) {
  const [copied, setCopied] = useState(false);

  const SHADOW_MAP: Record<string, string> = {
    none: "none",
    subtle: "0 1px 3px rgba(0,0,0,0.08)",
    medium: "0 4px 12px rgba(0,0,0,0.12)",
    strong: "0 8px 24px rgba(0,0,0,0.16)",
  };

  const resolvedShadow = SHADOW_MAP[tokens.shadowStyle] || SHADOW_MAP.subtle;

  const cssBlock = `:root {
  /* Primary Color */
  --palette-primary: ${baseColor};

  /* Typography */
  --body-font: '${tokens.bodyFont}', sans-serif;
  --heading-font: '${tokens.headingFont}', sans-serif;
  --h1-font-size: ${tokens.h1FontSize};
  --h2-font-size: ${tokens.h2FontSize};
  --h3-font-size: ${tokens.h3FontSize};
  --body-font-size: ${tokens.bodyFontSize};
  --small-font-size: ${tokens.smallFontSize};
  --letter-spacing: ${tokens.letterSpacing};
  --line-height: ${tokens.lineHeight};

  /* Cards & Containers */
  --card-padding: ${tokens.cardPadding};
  --card-radius: ${tokens.cardRadius};
  --border-width: ${tokens.borderWidth};
  --shadow-style: ${resolvedShadow};

  /* Buttons */
  --button-radius: ${tokens.buttonRadius};
  --button-padding-x: ${tokens.buttonPaddingX};
  --button-padding-y: ${tokens.buttonPaddingY};
  --button-font-size: ${tokens.buttonFontSize};

  /* Inputs */
  --input-radius: ${tokens.inputRadius};
  --input-border-width: ${tokens.inputBorderWidth};
  --input-padding-x: ${tokens.inputPaddingX};
  --input-padding-y: ${tokens.inputPaddingY};
  --input-font-size: ${tokens.inputFontSize};

  /* Badges */
  --badge-radius: ${tokens.badgeRadius};
  --badge-padding-x: ${tokens.badgePaddingX};
  --badge-padding-y: ${tokens.badgePaddingY};

  /* Spacing */
  --spacing-unit: ${tokens.spacingUnit};

  /* Transitions */
  --transition-duration: ${tokens.transitionDuration};
  --transition-easing: ${tokens.transitionEasing};

  /* Surfaces */
  --background-color: ${tokens.bgLight};

  /* Semantic Colors (harmonized) */
  --status-success: ${semanticColors.success};
  --status-warning: ${semanticColors.warning};
  --status-danger: ${semanticColors.danger};
  --status-info: ${semanticColors.info};
}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cssBlock);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = cssBlock;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: "var(--muted-fg)" }}>
          Generated CSS
        </p>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 px-2 py-1 rounded text-[10px] font-medium transition-colors cursor-pointer"
          style={{
            backgroundColor: copied ? "color-mix(in srgb, var(--status-success) 15%, transparent)" : "var(--secondary-bg)",
            color: copied ? "var(--status-success)" : "var(--muted-fg)",
            border: "1px solid var(--border-color)",
          }}
          data-testid="btn-copy-css"
        >
          {copied ? <Check style={{ width: 10, height: 10 }} /> : <Copy style={{ width: 10, height: 10 }} />}
          {copied ? "Copied!" : "Copy All"}
        </button>
      </div>
      <pre
        className="text-[10px] leading-relaxed overflow-auto max-h-[300px] p-3 rounded-lg font-mono"
        style={{
          backgroundColor: "var(--secondary-bg)",
          color: "var(--foreground-color)",
          border: "1px solid var(--border-color)",
          whiteSpace: "pre-wrap",
          wordBreak: "break-all",
        }}
        data-testid="css-output-block"
      >
        {cssBlock}
      </pre>
    </div>
  );
}
