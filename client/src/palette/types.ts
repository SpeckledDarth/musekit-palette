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

export interface ExampleComponentProps {
  primaryColor: string;
}
