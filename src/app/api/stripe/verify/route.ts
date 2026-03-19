/**
 * STRIPE VERIFY ROUTE
 *
 * After Stripe Checkout, the user is redirected back to our app
 * with a session_id. This route verifies the payment and creates
 * the subscription in our database.
 */

import { stripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("session_id");

  if (!sessionId) {
    return NextResponse.json({ error: "Missing session_id" }, { status: 400 });
  }

  // Verify the user is authenticated
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Retrieve the checkout session from Stripe
    // Use expand to make sure subscription data is included
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["subscription"],
    });

    // Log the full session for debugging
    console.log("=== STRIPE SESSION ===");
    console.log(JSON.stringify(session, null, 2).slice(0, 2000));

    const adminSupabase = createAdminClient();

    // Get subscription ID - could be a string ID or expanded object
    let subscriptionId: string | null = null;
    let periodStart: Date = new Date();
    let periodEnd: Date = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    if (typeof session.subscription === "string") {
      subscriptionId = session.subscription;
      // Fetch full subscription details
      const sub = await stripe.subscriptions.retrieve(subscriptionId);
      console.log("=== STRIPE SUBSCRIPTION ===");
      console.log(JSON.stringify(sub, null, 2).slice(0, 1000));

      // Try to get period dates from the subscription object
      const subAny = sub as unknown as Record<string, unknown>;
      if (subAny.current_period_start) {
        periodStart = new Date((subAny.current_period_start as number) * 1000);
      }
      if (subAny.current_period_end) {
        periodEnd = new Date((subAny.current_period_end as number) * 1000);
      }
    } else if (session.subscription && typeof session.subscription === "object") {
      // Expanded subscription object
      const sub = session.subscription as unknown as Record<string, unknown>;
      subscriptionId = sub.id as string;
      if (sub.current_period_start) {
        periodStart = new Date((sub.current_period_start as number) * 1000);
      }
      if (sub.current_period_end) {
        periodEnd = new Date((sub.current_period_end as number) * 1000);
      }
    }

    if (!subscriptionId) {
      console.error("No subscription found in session");
      return NextResponse.json({ error: "No subscription found in checkout session" }, { status: 400 });
    }

    // Get plan type from metadata
    const metadata = session.metadata as Record<string, string> | null;
    const planType = metadata?.plan_type || "monthly";
    const customerId = (typeof session.customer === "string" ? session.customer : (session.customer as unknown as Record<string, unknown>)?.id as string) || "";

    // Upsert subscription in our database
    const { error: upsertError } = await adminSupabase.from("subscriptions").upsert(
      {
        user_id: user.id,
        stripe_customer_id: customerId,
        stripe_subscription_id: subscriptionId,
        plan_type: planType,
        status: "active",
        current_period_start: periodStart.toISOString(),
        current_period_end: periodEnd.toISOString(),
      },
      { onConflict: "user_id" }
    );

    if (upsertError) {
      console.error("Supabase upsert error:", upsertError);
      return NextResponse.json({ error: upsertError.message }, { status: 500 });
    }

    console.log("Subscription created successfully for user:", user.id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Stripe verify error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Verification failed" },
      { status: 500 }
    );
  }
}
