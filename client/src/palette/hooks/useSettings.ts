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
          const numericKeys = new Set<string>(["accentRangeMin", "accentRangeMax", "chartAreaOpacity"]);
          data.forEach((entry: SettingsEntry) => {
            const tokenKey = settingsKeyToTokenKey(entry.key);
            if (tokenKey in defaultDesignTokens) {
              const defaultVal = (defaultDesignTokens as any)[tokenKey];
              let parsed_val: string | number | boolean = entry.value;
              if (numericKeys.has(tokenKey)) {
                parsed_val = Number(entry.value);
              } else if (typeof defaultVal === "boolean") {
                parsed_val = entry.value === "true";
              }
              (parsed as any)[tokenKey] = parsed_val;
            }
          });
          setTokens((prev) => ({ ...prev, ...parsed }));
        }
        setLoading(false);
      })
      .then(() => {}, () => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(tokens));
  }, [tokens]);

  const updateToken = useCallback(
    (key: keyof DesignTokens, value: string | number | boolean) => {
      setTokens((prev) => ({ ...prev, [key]: value }));

      if (supabase) {
        const settingsKey = tokenKeyToSettingsKey(key);
        supabase
          .from("settings")
          .upsert(
            { key: settingsKey, value: String(value) },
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
