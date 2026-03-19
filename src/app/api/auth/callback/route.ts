/**
 * AUTH CALLBACK ROUTE
 *
 * In MERN: After email verification, your Express server would handle the callback URL.
 * Same thing here — when a user clicks the confirmation email link,
 * this route exchanges the code for a session and redirects them.
 *
 * This is a Next.js "Route Handler" — the equivalent of an Express route.
 * The file path IS the URL: /api/auth/callback
 */

import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // If something went wrong, redirect to login with error
  return NextResponse.redirect(`${origin}/login?error=Could not authenticate`);
}
