/**
 * STRIPE CHECKOUT API ROUTE
 *
 * In Express: app.post('/api/stripe/create-checkout', ...)
 * In Next.js: export async function POST() in route.ts
 *
 * Creates a Stripe Checkout Session — this is the page where users
 * enter their card details. Stripe hosts it (PCI compliant = secure).
 *
 * After payment, Stripe redirects back to our app and sends a webhook
 * to confirm the payment (next file).
 */

import { createClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { planType } = body; // 'monthly' or 'yearly'

  // Check if user already has a Stripe customer ID
  const { data: existingSub } = await supabase
    .from("subscriptions")
    .select("stripe_customer_id")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  let customerId = existingSub?.stripe_customer_id;

  // Create Stripe customer if doesn't exist
  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      metadata: { supabase_user_id: user.id },
    });
    customerId = customer.id;
  }

  // Define prices (in production, these would be Stripe Price IDs)
  // For now, we create prices inline
  const priceData = planType === "yearly"
    ? { unit_amount: 9900, recurring: { interval: "year" as const } }  // $99/year
    : { unit_amount: 999, recurring: { interval: "month" as const } };  // $9.99/month

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: `GolfGives ${planType === "yearly" ? "Yearly" : "Monthly"} Plan`,
            description: planType === "yearly"
              ? "Annual subscription — save 17%! Includes monthly draws + charity giving."
              : "Monthly subscription. Includes monthly draws + charity giving.",
          },
          ...priceData,
        },
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?subscription=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings?subscription=cancelled`,
    metadata: {
      supabase_user_id: user.id,
      plan_type: planType,
    },
  });

  return NextResponse.json({ url: session.url });
}
