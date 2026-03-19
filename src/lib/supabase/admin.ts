/**
 * SUPABASE ADMIN CLIENT
 *
 * This uses the "service role" key — it bypasses all security rules.
 * Like having root access to your MongoDB.
 *
 * ONLY use this in server-side code (API routes), never in the browser!
 * Used for admin operations like managing users, running draws, etc.
 */

import { createClient } from '@supabase/supabase-js'

export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  )
}
