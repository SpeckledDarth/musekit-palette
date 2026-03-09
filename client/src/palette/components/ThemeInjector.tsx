"use client";

import { useEffect } from "react";
import { getSupabaseClientAsync } from "../lib/supabase";
import { generateTailwindShades, hexToHSL } from "../lib/color-utils";

const CARD_RADIUS_MAP: Record<string, string> = {
  none: "0", sm: "0.25rem", md: "0.375rem", lg: "0.5rem", xl: "0.75rem", "2xl": "1rem", full: "9999px"
};
const CARD_PADDING_MAP: Record<string, string> = {
  compact: "1rem", default: "1.25rem", spacious: "1.5rem"
};
const BUTTON_RADIUS_MAP: Record<string, string> = {
  none: "0", sm: "0.25rem", rounded: "0.375rem", pill: "9999px"
};
const CONTENT_DENSITY_MAP: Record<string, string> = {
  compact: "0.5rem", default: "1rem", spacious: "1.5rem"
};
const SECTION_SPACING_MAP: Record<string, string> = {
  compact: "2rem", default: "3.5rem", spacious: "5rem"
};
const ANIMATION_SPEED_MAP: Record<string, string> = {
  slow: "300ms", normal: "150ms", fast: "75ms"
};
const CHART_BAR_THICKNESS_MAP: Record<string, string> = {
  thin: "12", default: "20", thick: "32"
};
const CHART_BAR_RADIUS_MAP: Record<string, string> = {
  none: "0", sm: "2", md: "4"
};
const HOVER_TRANSFORM_MAP: Record<string, string> = {
  lift: "translateY(-2px)", glow: "none", scale: "scale(1.02)", none: "none"
};

function getHoverShadow(effect: string, primaryColor: string): string {
  const map: Record<string, string> = {
    lift: "0 4px 12px rgba(0,0,0,0.1)",
    glow: `0 0 12px ${primaryColor}40`,
    scale: "none",
    none: "none",
  };
  return map[effect] || "none";
}

function applyTheme(settings: Record<string, string>) {
  const root = document.documentElement;
  const style = root.style;

  const primaryColor = settings.primaryColor;
  if (primaryColor) {
    const shades = generateTailwindShades(primaryColor);
    shades.forEach(({ shade, hex }) => {
      style.setProperty(`--primary-${shade}`, `#${hex}`);
    });

    const hsl = hexToHSL(primaryColor);
    const hslValue = `${hsl.h} ${hsl.s}% ${hsl.l}%`;
    style.setProperty("--primary", hslValue);
    style.setProperty("--ring", hslValue);
  }

  if (settings.h1FontSize) style.setProperty("--h1-font-size", settings.h1FontSize);
  if (settings.h2FontSize) style.setProperty("--h2-font-size", settings.h2FontSize);
  if (settings.h3FontSize) style.setProperty("--h3-font-size", settings.h3FontSize);
  if (settings.bodyFontSize) style.setProperty("--body-font-size", settings.bodyFontSize);
  if (settings.bodyLineHeight) style.setProperty("--line-height", settings.bodyLineHeight);
  if (settings.containerMaxWidth) style.setProperty("--container-max-width", settings.containerMaxWidth);

  if (settings.bodyFont) style.setProperty("--body-font", `'${settings.bodyFont}', sans-serif`);
  if (settings.headingFont) style.setProperty("--heading-font", `'${settings.headingFont}', sans-serif`);

  if (settings.cardBorderRadius && CARD_RADIUS_MAP[settings.cardBorderRadius]) {
    style.setProperty("--radius", CARD_RADIUS_MAP[settings.cardBorderRadius]);
  }
  if (settings.cardPadding && CARD_PADDING_MAP[settings.cardPadding]) {
    style.setProperty("--card-padding", CARD_PADDING_MAP[settings.cardPadding]);
  }
  if (settings.buttonRadius && BUTTON_RADIUS_MAP[settings.buttonRadius]) {
    style.setProperty("--button-radius", BUTTON_RADIUS_MAP[settings.buttonRadius]);
  }
  if (settings.contentDensity && CONTENT_DENSITY_MAP[settings.contentDensity]) {
    style.setProperty("--content-density-gap", CONTENT_DENSITY_MAP[settings.contentDensity]);
  }
  if (settings.sectionSpacing && SECTION_SPACING_MAP[settings.sectionSpacing]) {
    style.setProperty("--section-spacing-val", SECTION_SPACING_MAP[settings.sectionSpacing]);
  }
  if (settings.animationSpeed && ANIMATION_SPEED_MAP[settings.animationSpeed]) {
    style.setProperty("--transition-duration", ANIMATION_SPEED_MAP[settings.animationSpeed]);
  }

  if (settings.focusRingWidth) {
    style.setProperty("--focus-ring-width", `${settings.focusRingWidth}px`);
  }
  if (settings.cardBorderWidth) {
    style.setProperty("--border-width", `${settings.cardBorderWidth}px`);
  }

  if (settings.chartBarThickness && CHART_BAR_THICKNESS_MAP[settings.chartBarThickness]) {
    style.setProperty("--chart-bar-size", CHART_BAR_THICKNESS_MAP[settings.chartBarThickness]);
  }
  if (settings.chartBarRadius && CHART_BAR_RADIUS_MAP[settings.chartBarRadius]) {
    style.setProperty("--chart-bar-radius", CHART_BAR_RADIUS_MAP[settings.chartBarRadius]);
  }
  if (settings.chartLineWidth) {
    style.setProperty("--chart-line-width", settings.chartLineWidth);
  }

  if (settings.hoverEffect) {
    style.setProperty("--hover-transform", HOVER_TRANSFORM_MAP[settings.hoverEffect] || "none");
    style.setProperty("--hover-shadow", getHoverShadow(settings.hoverEffect, primaryColor || "#2200FF"));
  }
  if (settings.buttonClickFeedback) {
    style.setProperty("--click-scale", settings.buttonClickFeedback === "true" ? "0.97" : "1");
  }
}

export function ThemeInjector() {
  useEffect(() => {
    let observer: MutationObserver | null = null;
    let settingsCache: Record<string, string> | null = null;

    async function fetchAndApply() {
      try {
        const client = await getSupabaseClientAsync();
        if (!client) return;

        const { data, error } = await client
          .from("settings")
          .select("key, value")
          .like("key", "palette.%");

        if (error || !data || data.length === 0) return;

        const settings: Record<string, string> = {};
        for (const row of data) {
          const key = row.key.replace("palette.", "");
          settings[key] = row.value;
        }

        settingsCache = settings;
        applyTheme(settings);

        observer = new MutationObserver(() => {
          if (settingsCache) {
            applyTheme(settingsCache);
          }
        });
        observer.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["class"],
        });
      } catch {
        // Supabase unavailable — let globals.css defaults remain
      }
    }

    fetchAndApply();

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, []);

  return null;
}
