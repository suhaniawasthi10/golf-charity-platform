/**
 * SUPABASE BROWSER CLIENT
 *
 * Think of this like your MongoDB connection, but for the browser.
 * In MERN, you connected to MongoDB from your Express server.
 * With Supabase, you can connect directly from the browser too!
 *
 * This client is used in React components (client-side).
 */

import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
