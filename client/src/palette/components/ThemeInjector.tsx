"use client";

import { useEffect } from "react";
import { getSupabaseClientAsync } from "../lib/supabase";
import { generateTailwindShades, hexToHSL, generateSemanticColors, getContrastColor } from "../lib/color-utils";
import { findClosestShade } from "./color-palette";
import { SHADOW_MAP, defaultDesignTokens } from "../types";
import { loadGoogleFont } from "../lib/font-loader";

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
const DEPTH_MAP: Record<string, string> = {
  subtle: "2%", default: "4%", deep: "8%"
};
const ACCENT_SAT_MAP: Record<string, string> = {
  muted: "70%", default: "100%", vivid: "130%"
};
const DIVIDER_MAP: Record<string, string> = {
  line: "solid", gradient: "none", none: "none"
};

const VALID_SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const nearestShade = (n: number) => VALID_SHADES.reduce((prev, curr) =>
  Math.abs(curr - n) < Math.abs(prev - n) ? curr : prev
);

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

    const closest = findClosestShade(primaryColor, shades);
    shades.forEach(({ shade, hex }) => {
      const value = shade === closest ? primaryColor : `#${hex}`;
      style.setProperty(`--palette-${shade}`, value);
    });
    style.setProperty("--palette-primary", primaryColor);

    const semanticColors = generateSemanticColors(primaryColor);
    style.setProperty("--status-success", semanticColors.success);
    style.setProperty("--status-warning", semanticColors.warning);
    style.setProperty("--status-danger", semanticColors.danger);
    style.setProperty("--status-info", semanticColors.info);

    const primaryIsBright = getContrastColor(primaryColor) === "#000000";
    style.setProperty("--text-on-primary", primaryIsBright ? "var(--palette-950)" : "var(--palette-50)");
    style.setProperty("--icon-on-primary", primaryIsBright ? "var(--palette-950)" : "var(--palette-50)");
    style.setProperty("--text-heading-primary", primaryIsBright ? "var(--palette-50)" : "var(--palette-900)");
  }

  if (settings.h1FontSize) style.setProperty("--h1-font-size", settings.h1FontSize);
  if (settings.h2FontSize) style.setProperty("--h2-font-size", settings.h2FontSize);
  if (settings.h3FontSize) style.setProperty("--h3-font-size", settings.h3FontSize);
  if (settings.bodyFontSize) style.setProperty("--body-font-size", settings.bodyFontSize);
  if (settings.bodyLineHeight) style.setProperty("--line-height", settings.bodyLineHeight);
  if (settings.containerMaxWidth) style.setProperty("--container-max-width", settings.containerMaxWidth);
  style.setProperty("--small-font-size", settings.smallFontSize || defaultDesignTokens.smallFontSize);
  style.setProperty("--letter-spacing", settings.letterSpacing || defaultDesignTokens.letterSpacing);

  if (settings.bodyFont) {
    style.setProperty("--body-font", `'${settings.bodyFont}', sans-serif`);
    loadGoogleFont(settings.bodyFont);
  }
  if (settings.headingFont) {
    style.setProperty("--heading-font", `'${settings.headingFont}', sans-serif`);
    loadGoogleFont(settings.headingFont);
  }

  style.setProperty("--spacing-unit", settings.spacingUnit || defaultDesignTokens.spacingUnit);
  const shadowKey = settings.shadowStyle ?? settings.cardShadow ?? "subtle";
  style.setProperty("--shadow-style", SHADOW_MAP[shadowKey] || SHADOW_MAP.subtle);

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

  style.setProperty("--button-padding-x", settings.buttonPaddingX || defaultDesignTokens.buttonPaddingX);
  style.setProperty("--button-padding-y", settings.buttonPaddingY || defaultDesignTokens.buttonPaddingY);
  style.setProperty("--button-font-size", settings.buttonFontSize || defaultDesignTokens.buttonFontSize);

  style.setProperty("--input-radius", settings.inputRadius || defaultDesignTokens.inputRadius);
  style.setProperty("--input-border-width", settings.inputBorderWidth || defaultDesignTokens.inputBorderWidth);
  style.setProperty("--input-padding-x", settings.inputPaddingX || defaultDesignTokens.inputPaddingX);
  style.setProperty("--input-padding-y", settings.inputPaddingY || defaultDesignTokens.inputPaddingY);
  style.setProperty("--input-font-size", settings.inputFontSize || defaultDesignTokens.inputFontSize);

  style.setProperty("--badge-radius", settings.badgeRadius || defaultDesignTokens.badgeRadius);
  style.setProperty("--badge-padding-x", settings.badgePaddingX || defaultDesignTokens.badgePaddingX);
  style.setProperty("--badge-padding-y", settings.badgePaddingY || defaultDesignTokens.badgePaddingY);

  style.setProperty("--transition-easing", settings.transitionEasing || defaultDesignTokens.transitionEasing);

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

  const accentMin = Math.max(50, Number(settings.accentRangeMin) || 300);
  const accentMax = Math.min(950, Math.max(accentMin, Number(settings.accentRangeMax) || 700));
  const rangeSpan = accentMax - accentMin;
  for (let i = 0; i < 5; i++) {
    const target = accentMin + (rangeSpan * i) / 4;
    const shade = nearestShade(target);
    style.setProperty(`--accent-rand-${i + 1}`, `var(--palette-${shade})`);
  }
  const chartPrimary = nearestShade(accentMin + rangeSpan * 0.75);
  const chartSecondary = nearestShade(accentMin + rangeSpan * 0.5);
  const chartTertiary = nearestShade(accentMin + rangeSpan * 0.25);
  style.setProperty("--chart-primary", `var(--palette-${chartPrimary})`);
  style.setProperty("--chart-secondary", `var(--palette-${chartSecondary})`);
  style.setProperty("--chart-tertiary", `var(--palette-${chartTertiary})`);

  const gradientEnabled = settings.gradientEnabled === "true";
  const gradientStops: number[] = (() => {
    try { return JSON.parse(settings.gradientStops || "[]"); } catch { return [400, 600]; }
  })();
  const gradientAngle = Number(settings.gradientAngle) || 135;
  let gradFill: string;
  let gradFillText: string;
  if (gradientEnabled && gradientStops.length >= 2) {
    const stops = gradientStops.map(s => `var(--palette-${s})`).join(", ");
    gradFill = `linear-gradient(${gradientAngle}deg, ${stops})`;
    gradFillText = `linear-gradient(90deg, ${stops})`;
  } else {
    gradFill = "var(--surface-primary-strong)";
    gradFillText = "var(--surface-primary-strong)";
  }
  style.setProperty("--gradient-fill", gradFill);
  style.setProperty("--gradient-fill-text", gradFillText);

  const isDark = root.classList.contains("dark");
  style.setProperty("--background-color", isDark
    ? (settings.bgDark || defaultDesignTokens.bgDark)
    : (settings.bgLight || defaultDesignTokens.bgLight)
  );

  style.setProperty("--table-stripe-opacity", settings.tableStyle === "striped" ? "0.04" : "0");
  style.setProperty("--table-border-opacity", settings.tableRowBorders === "true" ? "1" : "0");

  style.setProperty("--dark-depth-offset", DEPTH_MAP[settings.darkCardDepth] || "4%");
  style.setProperty("--dark-accent-saturation", ACCENT_SAT_MAP[settings.darkAccentBrightness] || "100%");

  style.setProperty("--divider-style", DIVIDER_MAP[settings.dividerStyle] || "solid");
  if (settings.dividerStyle === "gradient" || settings.dividerStyle === "none") {
    style.setProperty("--divider-color", "transparent");
  } else {
    style.setProperty("--divider-color", "var(--border-color)");
  }

  style.setProperty("--skeleton-animation", settings.skeletonStyle || "pulse");

  if (settings.smoothScroll === "true") {
    root.classList.add("smooth-scroll");
  } else {
    root.classList.remove("smooth-scroll");
  }
  document.body.classList.add("ready");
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
