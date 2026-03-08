"use client";

export interface PaletteShade {
  shade: number;
  hex: string;
}

export interface DesignTokens {
  cardPadding: string;
  cardRadius: string;
  h1FontSize: string;
  h2FontSize: string;
  h3FontSize: string;
  bodyFontSize: string;
  smallFontSize: string;
  spacingUnit: string;
  borderWidth: string;
  bgLight: string;
  bgDark: string;
  bodyFont: string;
  headingFont: string;
  shadowStyle: "none" | "subtle" | "medium" | "strong";
  letterSpacing: string;
  lineHeight: string;
  accentRangeMin: number;
  accentRangeMax: number;
  buttonRadius: string;
  buttonPaddingX: string;
  buttonPaddingY: string;
  buttonFontSize: string;
  inputRadius: string;
  inputBorderWidth: string;
  inputPaddingX: string;
  inputPaddingY: string;
  inputFontSize: string;
  badgeRadius: string;
  badgePaddingX: string;
  badgePaddingY: string;
  transitionDuration: string;
  transitionEasing: string;
  hoverEffect: "lift" | "glow" | "scale" | "none";
  focusRingWidth: "1" | "2" | "3";
  buttonClickFeedback: boolean;
  cardClickFeedback: boolean;
  pageTransitionFade: boolean;
  darkModeOption: "user-choice" | "force-light" | "force-dark";
  darkCardDepth: "subtle" | "default" | "deep";
  darkAccentBrightness: "muted" | "default" | "vivid";
  chartBarThickness: "thin" | "default" | "thick";
  chartBarRadius: "none" | "sm" | "md";
  chartLineWidth: "1" | "2" | "3";
  chartLineCurve: "monotone" | "linear" | "step";
  chartDots: boolean;
  chartGridLines: "visible" | "hidden";
  chartGridStyle: "solid" | "dashed";
  chartAreaFill: boolean;
  chartAreaOpacity: number;
  chartColorStrategy: "monochromatic" | "complementary" | "multi";
  tableStyle: "striped" | "clean";
  tableRowBorders: boolean;
  tableHeaderStyle: "bold" | "subtle";
  labelPosition: "above" | "floating";
  requiredFieldIndicator: "asterisk" | "text" | "border";
  errorMessageStyle: "inline" | "tooltip";
  skeletonStyle: "pulse" | "shimmer" | "static";
  emptyStateStyle: "illustration" | "icon-only";
  toastPosition: "top-right" | "top-center" | "bottom-right" | "bottom-center";
  contrastEnforcement: boolean;
  respectReducedMotion: boolean;
  printStyles: boolean;
  smoothScroll: boolean;
  scrollToTopButton: boolean;
  contentDensity: "compact" | "default" | "spacious";
  sectionSpacing: "compact" | "default" | "spacious";
  containerMaxWidth: string;
  pageHeaderStyle: "large" | "compact";
  stickyHeader: boolean;
  dividerStyle: "line" | "gradient" | "none";
}

export const defaultDesignTokens: DesignTokens = {
  cardPadding: "24px",
  cardRadius: "20px",
  h1FontSize: "40px",
  h2FontSize: "30px",
  h3FontSize: "16px",
  bodyFontSize: "15px",
  smallFontSize: "12px",
  spacingUnit: "16px",
  borderWidth: "1px",
  bgLight: "#FFFFFF",
  bgDark: "#000000",
  bodyFont: "Inter",
  headingFont: "Inter",
  shadowStyle: "subtle",
  letterSpacing: "0px",
  lineHeight: "1.5",
  accentRangeMin: 300,
  accentRangeMax: 700,
  buttonRadius: "8px",
  buttonPaddingX: "16px",
  buttonPaddingY: "8px",
  buttonFontSize: "14px",
  inputRadius: "6px",
  inputBorderWidth: "1px",
  inputPaddingX: "12px",
  inputPaddingY: "8px",
  inputFontSize: "14px",
  badgeRadius: "999px",
  badgePaddingX: "10px",
  badgePaddingY: "2px",
  transitionDuration: "150ms",
  transitionEasing: "ease-out",
  hoverEffect: "lift",
  focusRingWidth: "2",
  buttonClickFeedback: true,
  cardClickFeedback: false,
  pageTransitionFade: true,
  darkModeOption: "user-choice",
  darkCardDepth: "default",
  darkAccentBrightness: "default",
  chartBarThickness: "default",
  chartBarRadius: "sm",
  chartLineWidth: "2",
  chartLineCurve: "monotone",
  chartDots: true,
  chartGridLines: "visible",
  chartGridStyle: "dashed",
  chartAreaFill: false,
  chartAreaOpacity: 0.3,
  chartColorStrategy: "monochromatic",
  tableStyle: "striped",
  tableRowBorders: true,
  tableHeaderStyle: "bold",
  labelPosition: "above",
  requiredFieldIndicator: "asterisk",
  errorMessageStyle: "inline",
  skeletonStyle: "pulse",
  emptyStateStyle: "illustration",
  toastPosition: "top-right",
  contrastEnforcement: true,
  respectReducedMotion: true,
  printStyles: true,
  smoothScroll: true,
  scrollToTopButton: true,
  contentDensity: "default",
  sectionSpacing: "default",
  containerMaxWidth: "1280px",
  pageHeaderStyle: "large",
  stickyHeader: true,
  dividerStyle: "line",
};

export interface StylePreset {
  id: string;
  name: string;
  description: string;
  tokens: Partial<DesignTokens>;
}

export interface GradientConfig {
  enabled: boolean;
  stops: number[];
  angle: number;
}

export const defaultGradientConfig: GradientConfig = {
  enabled: true,
  stops: [400, 600],
  angle: 135,
};

export interface SettingsEntry {
  key: string;
  value: string;
}

export const SHADOW_MAP: Record<string, string> = {
  none: "none",
  subtle: "0 1px 3px rgba(0,0,0,0.08)",
  medium: "0 4px 12px rgba(0,0,0,0.12)",
  strong: "0 8px 24px rgba(0,0,0,0.16)",
};

export interface ExampleComponentProps {
  primaryColor: string;
}
