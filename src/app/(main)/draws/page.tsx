/**
 * DRAWS PAGE (Server Component)
 *
 * PRD Section 06 — Draw & Reward System:
 * - Monthly draws with 5 winning numbers
 * - 3 match types: 5-number, 4-number, 3-number
 * - Users see published draws and their match results
 *
 * This page shows:
 * 1. The user's current draw numbers (their 5 scores)
 * 2. Published draw results
 * 3. Whether the user matched any numbers
 */

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { DrawResults } from "./draw-results";
import { SubscriptionGate } from "@/components/ui/subscription-gate";

export default async function DrawsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [{ data: scores }, { data: draws }, { data: winners }, { data: subscription }] = await Promise.all([
    supabase
      .from("scores")
      .select("*")
      .eq("user_id", user.id)
      .order("played_date", { ascending: false })
      .limit(5),
    supabase
      .from("draws")
      .select("*")
      .eq("status", "published")
      .order("month", { ascending: false }),
    supabase
      .from("winners")
      .select("*, draws(month)")
      .eq("user_id", user.id),
    supabase
      .from("subscriptions")
      .select("id")
      .eq("user_id", user.id)
      .eq("status", "active")
      .maybeSingle(),
  ]);

  const hasSubscription = !!subscription;

  // Extract just the score numbers for matching
  const userNumbers = (scores || []).map((s) => s.score);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Monthly Draws</h1>
        <p className="text-gray-400 mt-1">
          Your 5 scores are your draw numbers. Match 3, 4, or all 5 to win!
        </p>
      </div>

      <SubscriptionGate hasSubscription={hasSubscription}>
        <DrawResults
          userNumbers={userNumbers}
          draws={draws || []}
          winners={winners || []}
        />
      </SubscriptionGate>
    </div>
  );
}
