let _client: any = null;
let _initPromise: Promise<any> | null = null;

const MUSEKIT_DB_MODULE = "@musekit/database";

async function initClient() {
  try {
    const mod = await import(/* @vite-ignore */ MUSEKIT_DB_MODULE);
    _client = mod.createBrowserClient();
  } catch {
    _client = null;
  }
  return _client;
}

export function getSupabaseClient() {
  if (_client) return _client;
  if (!_initPromise) _initPromise = initClient();
  return null;
}

export async function getSupabaseClientAsync() {
  if (_client) return _client;
  if (!_initPromise) _initPromise = initClient();
  return _initPromise;
}
