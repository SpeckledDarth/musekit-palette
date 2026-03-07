"use client";

import { useState, useCallback, useEffect } from "react";
import type { GradientConfig } from "../types";
import { defaultGradientConfig } from "../types";

const STORAGE_KEY = "palette-gradient";

export function useGradientConfig() {
  const [gradientConfig, setGradientConfig] = useState<GradientConfig>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          return { ...defaultGradientConfig, ...JSON.parse(stored) };
        }
      } catch {}
    }
    return { ...defaultGradientConfig };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gradientConfig));
  }, [gradientConfig]);

  const updateGradientConfig = useCallback(
    (updates: Partial<GradientConfig>) => {
      setGradientConfig((prev) => ({ ...prev, ...updates }));
    },
    []
  );

  const resetGradientConfig = useCallback(() => {
    setGradientConfig({ ...defaultGradientConfig });
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return { gradientConfig, updateGradientConfig, resetGradientConfig };
}
