// Supabase project settings.
// The anon/publishable key is intended for browser use when Row Level Security is enabled.
// NEVER put the service_role/secret key in this file.
export const SUPABASE_URL = "https://idzsxjrekfijvzaxrzyg.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable__Pf-RbUAWPQmx0ypOYAISQ_T5pWAYhn";
export const isSupabaseConfigured =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("PASTE_YOUR") &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_ANON_KEY.includes("PASTE_YOUR");
