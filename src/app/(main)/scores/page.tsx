/**
 * SCORES PAGE (Server Component)
 *
 * Fetches the user's scores on the server, then passes them
 * to the client component for interactive editing.
 *
 * PRD Section 05 — Score Management:
 * - Users enter last 5 golf scores (Stableford, 1-45)
 * - Each score must include a date
 * - Only latest 5 retained, new score replaces oldest
 * - Displayed in reverse chronological order
 */

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ScoresManager } from "./scores-manager";
import { SubscriptionGate } from "@/components/ui/subscription-gate";

export default async function ScoresPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [{ data: scores }, { data: subscription }] = await Promise.all([
    supabase
      .from("scores")
      .select("*")
      .eq("user_id", user.id)
      .order("played_date", { ascending: false }),
    supabase
      .from("subscriptions")
      .select("id")
      .eq("user_id", user.id)
      .eq("status", "active")
      .maybeSingle(),
  ]);

  const hasSubscription = !!subscription;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">My Scores</h1>
        <p className="text-gray-400 mt-1">
          Enter your latest Stableford scores. Your 5 most recent scores are your draw entry numbers.
        </p>
      </div>

      <SubscriptionGate hasSubscription={hasSubscription}>
        <ScoresManager initialScores={scores || []} userId={user.id} />
      </SubscriptionGate>
    </div>
  );
}
