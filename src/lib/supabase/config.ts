// Public client settings. The publishable key is designed to ship to browsers;
// Row Level Security policies protect the data. Env vars override these defaults.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://tscswiaeudjmclsrcgbd.supabase.co";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_kstKVKic15sBQPsqzqhbJg_yzP8QvMp";
export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
