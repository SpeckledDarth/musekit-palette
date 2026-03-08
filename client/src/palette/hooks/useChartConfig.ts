"use client";

import { useMemo } from "react";
import type { DesignTokens } from "../types";

export interface ChartConfig {
  barSize: number;
  barRadius: number;
  lineWidth: number;
  lineCurve: "monotone" | "linear" | "step";
  showDots: boolean;
  showGrid: boolean;
  gridDasharray: string;
  areaFill: boolean;
  areaOpacity: number;
  colorStrategy: "monochromatic" | "complementary" | "multi";
  colors: string[];
}

const BAR_SIZE_MAP: Record<string, number> = {
  thin: 12,
  default: 20,
  thick: 32,
};

const BAR_RADIUS_MAP: Record<string, number> = {
  none: 0,
  sm: 2,
  md: 4,
};

export function useChartConfig(tokens: DesignTokens): ChartConfig {
  return useMemo(() => ({
    barSize: BAR_SIZE_MAP[tokens.chartBarThickness] ?? 20,
    barRadius: BAR_RADIUS_MAP[tokens.chartBarRadius] ?? 2,
    lineWidth: Number(tokens.chartLineWidth) || 2,
    lineCurve: tokens.chartLineCurve,
    showDots: tokens.chartDots,
    showGrid: tokens.chartGridLines === "visible",
    gridDasharray: tokens.chartGridStyle === "dashed" ? "3 3" : "0",
    areaFill: tokens.chartAreaFill,
    areaOpacity: tokens.chartAreaOpacity,
    colorStrategy: tokens.chartColorStrategy,
    colors: [
      "var(--chart-primary)",
      "var(--chart-secondary)",
      "var(--chart-tertiary)",
      "var(--accent-rand-4)",
      "var(--accent-rand-5)",
    ],
  }), [
    tokens.chartBarThickness,
    tokens.chartBarRadius,
    tokens.chartLineWidth,
    tokens.chartLineCurve,
    tokens.chartDots,
    tokens.chartGridLines,
    tokens.chartGridStyle,
    tokens.chartAreaFill,
    tokens.chartAreaOpacity,
    tokens.chartColorStrategy,
  ]);
}
