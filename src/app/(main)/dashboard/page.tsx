/**
 * USER DASHBOARD
 *
 * PRD Section 10 requires:
 * ✓ Subscription status (active / inactive / renewal date)
 * ✓ Score entry and edit interface
 * ✓ Selected charity and contribution percentage
 * ✓ Participation summary (draws entered, upcoming draws)
 * ✓ Winnings overview: total won and current payment status
 *
 * This is a Server Component — it fetches ALL data on the server,
 * then passes it to client components as props.
 * In MERN, you'd have useEffect + axios calls. Here, we just await directly.
 */

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { SubscriptionCard } from "@/components/dashboard/subscription-card";
import { ScoresCard } from "@/components/dashboard/scores-card";
import { CharityCard } from "@/components/dashboard/charity-card";
import { DrawsCard } from "@/components/dashboard/draws-card";
import { WinningsCard } from "@/components/dashboard/winnings-card";
import { DonationsCard } from "@/components/dashboard/donations-card";
import { SubscriptionVerifier } from "@/components/dashboard/subscription-verifier";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // If returning from Stripe checkout, verify the session
  const sessionId = params.subscription === "success" ? params.session_id : null;

  // Fetch all dashboard data in parallel — like Promise.all with axios
  const [
    { data: profile },
    { data: subscription },
    { data: scores },
    { data: selectedCharity },
    { data: winners },
    { data: draws },
    { data: donations },
  ] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase.from("subscriptions").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(1).maybeSingle(),
    supabase.from("scores").select("*").eq("user_id", user.id).order("played_date", { ascending: false }).limit(5),
    supabase.from("charities").select("*").eq("id", user.id).maybeSingle(), // placeholder, will fix
    supabase.from("winners").select("*, draws(month, status)").eq("user_id", user.id).order("created_at", { ascending: false }),
    supabase.from("draws").select("*").eq("status", "published").order("created_at", { ascending: false }).limit(5),
    supabase.from("donations").select("*, charities(name)").eq("user_id", user.id).order("created_at", { ascending: false }).limit(10),
  ]);

  // Fetch the actual selected charity if profile has one
  let charity = null;
  if (profile?.selected_charity_id) {
    const { data } = await supabase
      .from("charities")
      .select("*")
      .eq("id", profile.selected_charity_id)
      .single();
    charity = data;
  }

  // Calculate winnings
  const totalWon = winners?.reduce((sum, w) => sum + Number(w.prize_amount), 0) || 0;
  const pendingPayments = winners?.filter((w) => w.payment_status === "pending") || [];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Verify subscription if returning from Stripe */}
      {sessionId && <SubscriptionVerifier sessionId={sessionId} />}

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Welcome back, {profile?.full_name || "Golfer"}
        </h1>
        <p className="text-gray-400 mt-1">
          Here&apos;s your GolfGives overview
        </p>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subscription Status */}
        <SubscriptionCard subscription={subscription} />

        {/* Scores */}
        <ScoresCard scores={scores || []} />

        {/* Selected Charity */}
        <CharityCard
          charity={charity}
          contributionPercent={profile?.charity_contribution_percent || 10}
        />

        {/* Draws */}
        <DrawsCard draws={draws || []} />

        {/* Donations */}
        <DonationsCard donations={donations || []} />

        {/* Winnings */}
        <WinningsCard
          totalWon={totalWon}
          winners={winners || []}
          pendingPayments={pendingPayments}
        />
      </div>
    </div>
  );
}
