import { createClient, SupabaseClient } from "@supabase/supabase-js";

let _client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (_client) return _client;
  let url = "";
  let key = "";
  try {
    url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
  } catch {
    return null;
  }
  if (!url || !key) return null;
  _client = createClient(url, key);
  return _client;
}
