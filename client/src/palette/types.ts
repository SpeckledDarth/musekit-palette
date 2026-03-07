"use client";

export interface PaletteShade {
  shade: number;
  hex: string;
}

export interface PaletteSlot {
  name: string;
  baseColor: string;
  active: boolean;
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
};

export interface SettingsEntry {
  key: string;
  value: string;
}

export interface ExampleComponentProps {
  primaryColor: string;
}
