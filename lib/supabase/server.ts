import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * SECURITY: this file must only ever be imported from server-side code
 * (API route handlers / server components) — the `server-only` import
 * above makes Next.js throw a build error if it's ever pulled into a
 * client bundle. The service-role key never reaches the browser.
 */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function getSupabaseServerClient() {
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Supabase server client is missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. " +
        "Add them to your environment before calling any endpoint that touches the database."
    );
  }
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });
}
