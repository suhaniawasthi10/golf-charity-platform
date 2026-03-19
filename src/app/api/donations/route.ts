/**
 * DONATIONS API ROUTE
 *
 * POST: Creates a donation record (independent donation, not tied to gameplay)
 *
 * Uses createClient (server) for auth check, createAdminClient for the insert
 * to bypass RLS on the donations table.
 *
 * TODO: Integrate Stripe payment processing before recording the donation.
 */

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  // Auth check — get the logged-in user from the session cookie
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { charity_id, amount } = body;

  // Validate inputs
  if (!charity_id || typeof charity_id !== "string") {
    return NextResponse.json(
      { error: "charity_id is required" },
      { status: 400 }
    );
  }

  const parsedAmount = Number(amount);
  if (!parsedAmount || parsedAmount < 1) {
    return NextResponse.json(
      { error: "Amount must be at least $1" },
      { status: 400 }
    );
  }

  // TODO: Process payment via Stripe here, then store stripe_payment_id
  // For now we record the donation without actual payment processing.

  const admin = createAdminClient();

  const { data: donation, error } = await admin
    .from("donations")
    .insert({
      user_id: user.id,
      charity_id,
      amount: parsedAmount,
      stripe_payment_id: null, // TODO: Stripe payment integration
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ donation });
}
