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
  bodyFontSize: string;
  smallFontSize: string;
  spacingUnit: string;
  borderWidth: string;
}

export const defaultDesignTokens: DesignTokens = {
  cardPadding: "20px",
  cardRadius: "8px",
  h1FontSize: "24px",
  h2FontSize: "14px",
  bodyFontSize: "14px",
  smallFontSize: "10px",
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
