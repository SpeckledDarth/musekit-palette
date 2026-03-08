"use client";

import { useState, useCallback, useEffect } from "react";
import type { DesignTokens } from "../types";
import { defaultDesignTokens } from "../types";
import { stylePresets } from "../data/style-presets";

const STORAGE_KEY = "palette-style-preset";

export function useStylePreset(
  updateToken: (key: keyof DesignTokens, value: string | number | boolean) => void,
  resetTokens: () => void
) {
  const [activePresetId, setActivePresetId] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      try {
        return localStorage.getItem(STORAGE_KEY) || null;
      } catch {}
    }
    return null;
  });

  useEffect(() => {
    if (activePresetId) {
      localStorage.setItem(STORAGE_KEY, activePresetId);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [activePresetId]);

  const applyPreset = useCallback(
    (presetId: string) => {
      const preset = stylePresets.find((p) => p.id === presetId);
      if (!preset) return;

      const merged = { ...defaultDesignTokens, ...preset.tokens };
      (Object.keys(merged) as (keyof DesignTokens)[]).forEach((key) => {
        updateToken(key, merged[key]);
      });

      setActivePresetId(presetId);
    },
    [updateToken]
  );

  const clearPreset = useCallback(() => {
    resetTokens();
    setActivePresetId(null);
  }, [resetTokens]);

  return { activePresetId, applyPreset, clearPreset };
}
