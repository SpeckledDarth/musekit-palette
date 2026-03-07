"use client";

import { useState, useEffect, useCallback } from "react";
import type { DesignTokens, SettingsEntry } from "../types";
import { defaultDesignTokens } from "../types";
import { getSupabaseClient } from "../lib/supabase";

const SETTINGS_STORAGE_KEY = "palette-settings";

function tokenKeyToSettingsKey(tokenKey: string): string {
  return `palette.${tokenKey}`;
}

function settingsKeyToTokenKey(settingsKey: string): string {
  return settingsKey.replace("palette.", "");
}

export function useSettings() {
  const [tokens, setTokens] = useState<DesignTokens>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
        if (stored) {
          return { ...defaultDesignTokens, ...JSON.parse(stored) };
        }
      } catch {}
    }
    return { ...defaultDesignTokens };
  });

  const [loading, setLoading] = useState(false);
  const supabase = getSupabaseClient();

  useEffect(() => {
    if (!supabase) return;

    setLoading(true);
    supabase
      .from("settings")
      .select("key, value")
      .like("key", "palette.%")
      .then(({ data }: { data: SettingsEntry[] | null }) => {
        if (data && data.length > 0) {
          const parsed: Partial<DesignTokens> = {};
          const numericKeys = new Set(["accentRangeMin", "accentRangeMax"]);
          data.forEach((entry: SettingsEntry) => {
            const tokenKey = settingsKeyToTokenKey(entry.key);
            if (tokenKey in defaultDesignTokens) {
              (parsed as any)[tokenKey] = numericKeys.has(tokenKey) ? Number(entry.value) : entry.value;
            }
          });
          setTokens((prev) => ({ ...prev, ...parsed }));
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(tokens));
  }, [tokens]);

  const updateToken = useCallback(
    (key: keyof DesignTokens, value: string | number) => {
      setTokens((prev) => ({ ...prev, [key]: value }));

      if (supabase) {
        const settingsKey = tokenKeyToSettingsKey(key);
        supabase
          .from("settings")
          .upsert(
            { key: settingsKey, value },
            { onConflict: "key" }
          )
          .then(() => {});
      }
    },
    [supabase]
  );

  const resetTokens = useCallback(() => {
    setTokens({ ...defaultDesignTokens });
    localStorage.removeItem(SETTINGS_STORAGE_KEY);
  }, []);

  return { tokens, updateToken, resetTokens, loading };
}
