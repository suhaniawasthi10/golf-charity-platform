/**
 * SUPABASE SERVER CLIENT
 *
 * This is like your Express-side MongoDB connection.
 * Used in API routes and server components (code that runs on the server).
 *
 * In MERN: your Express routes used mongoose to talk to MongoDB
 * In Next.js: your server components/API routes use this to talk to Supabase
 */

import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // This can be ignored if you have middleware refreshing sessions
          }
        },
      },
    }
  )
}
