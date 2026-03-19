/**
 * SIGNUP API ROUTE
 *
 * Handles user registration and auto-assigns admin role
 * if the email matches the ADMIN_EMAIL env variable.
 *
 * The database trigger (handle_new_user) creates the profile
 * with role='subscriber'. This route then upgrades to 'admin'
 * if the email matches.
 */

import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password, fullName } = body;

  const supabase = await createClient();

  // Sign up the user
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
    },
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  // Check if this email should be admin
  const adminEmails = (process.env.ADMIN_EMAIL || "")
    .split(",")
    .map((e) => e.trim().toLowerCase());

  if (data.user && adminEmails.includes(email.toLowerCase())) {
    const adminSupabase = createAdminClient();
    await adminSupabase
      .from("profiles")
      .update({ role: "admin" })
      .eq("id", data.user.id);
  }

  return NextResponse.json({ user: data.user });
}
