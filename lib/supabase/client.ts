import { createClient } from "@supabase/supabase-js";

// Client-safe by design: only the public anon key is ever used here.
// The service-role key (lib/supabase/server.ts) must never be imported
// into any file that ships to the browser.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // Intentionally not thrown at module scope in dev builds without envs yet;
  // components using this client should handle a null-ish client gracefully
  // until NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY are set.
  console.warn(
    "[supabase/client] Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY"
  );
}

export const supabaseBrowser = createClient(
  supabaseUrl ?? "",
  supabaseAnonKey ?? ""
);
