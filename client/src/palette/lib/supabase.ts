let _client: any = null;

interface SupabaseConfig {
  url?: string;
  anonKey?: string;
}

export function configureSupabase(config: SupabaseConfig) {
  const { createClient } = require("@supabase/supabase-js");
  if (config.url && config.anonKey) {
    _client = createClient(config.url, config.anonKey);
  }
}

export function getSupabaseClient() {
  if (_client) return _client;

  let url: string | undefined;
  let key: string | undefined;

  if (typeof process !== "undefined" && process.env) {
    url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  }

  if (!url && typeof globalThis !== "undefined") {
    try {
      const meta = (globalThis as any).import?.meta?.env;
      if (meta) {
        url = meta.VITE_SUPABASE_URL || meta.NEXT_PUBLIC_SUPABASE_URL;
        key = meta.VITE_SUPABASE_ANON_KEY || meta.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      }
    } catch {}
  }

  if (!url || !key) return null;

  try {
    const { createClient } = require("@supabase/supabase-js");
    _client = createClient(url, key);
    return _client;
  } catch {
    return null;
  }
}
