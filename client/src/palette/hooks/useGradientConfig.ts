"use client";

import { useState, useCallback, useEffect } from "react";
import type { GradientConfig } from "../types";
import { defaultGradientConfig } from "../types";
import { getSupabaseClient, getSupabaseClientAsync } from "../lib/supabase";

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

  const supabaseSync = getSupabaseClient();

  useEffect(() => {
    async function fetchFromSupabase() {
      try {
        const client = await getSupabaseClientAsync();
        if (!client) return;

        const { data } = await client
          .from("settings")
          .select("key, value")
          .in("key", [
            "palette.gradientEnabled",
            "palette.gradientStops",
            "palette.gradientAngle",
          ]);

        if (data && data.length > 0) {
          const updates: Partial<GradientConfig> = {};
          for (const row of data) {
            if (row.key === "palette.gradientEnabled") {
              updates.enabled = row.value === "true";
            } else if (row.key === "palette.gradientStops") {
              try {
                updates.stops = JSON.parse(row.value);
              } catch {}
            } else if (row.key === "palette.gradientAngle") {
              updates.angle = Number(row.value);
            }
          }
          setGradientConfig((prev) => ({ ...prev, ...updates }));
        }
      } catch {}
    }
    fetchFromSupabase();
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gradientConfig));
  }, [gradientConfig]);

  const updateGradientConfig = useCallback(
    (updates: Partial<GradientConfig>) => {
      setGradientConfig((prev) => {
        const next = { ...prev, ...updates };

        if (supabaseSync) {
          const entries: { key: string; value: string }[] = [];
          if (updates.enabled !== undefined) {
            entries.push({ key: "palette.gradientEnabled", value: String(next.enabled) });
          }
          if (updates.stops !== undefined) {
            entries.push({ key: "palette.gradientStops", value: JSON.stringify(next.stops) });
          }
          if (updates.angle !== undefined) {
            entries.push({ key: "palette.gradientAngle", value: String(next.angle) });
          }
          if (entries.length > 0) {
            for (const entry of entries) {
              supabaseSync
                .from("settings")
                .upsert(entry, { onConflict: "key" })
                .then(() => {});
            }
          }
        }

        return next;
      });
    },
    [supabaseSync]
  );

  const resetGradientConfig = useCallback(() => {
    setGradientConfig({ ...defaultGradientConfig });
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return { gradientConfig, updateGradientConfig, resetGradientConfig };
}
