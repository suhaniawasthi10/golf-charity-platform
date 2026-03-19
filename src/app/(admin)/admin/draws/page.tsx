/**
 * ADMIN — DRAW MANAGEMENT
 *
 * PRD Section 11 — Draw Management:
 * - Configure draw logic (random vs algorithm)
 * - Run simulations
 * - Publish results
 */

import { createAdminClient } from "@/lib/supabase/admin";
import { DrawManager } from "./draw-manager";

export default async function AdminDrawsPage() {
  const supabase = createAdminClient();

  const [{ data: draws }, { data: allScores }, { count: activeSubCount }] = await Promise.all([
    supabase.from("draws").select("*").order("month", { ascending: false }),
    supabase.from("scores").select("score"),
    supabase.from("subscriptions").select("*", { count: "exact", head: true }).eq("status", "active"),
  ]);

  // Get score frequency for algorithmic draw
  const scoreFrequency: Record<number, number> = {};
  allScores?.forEach((s) => {
    scoreFrequency[s.score] = (scoreFrequency[s.score] || 0) + 1;
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Draw Management</h1>
        <p className="text-gray-400 mt-1">Configure, simulate, and publish monthly draws</p>
      </div>

      <DrawManager
        draws={draws || []}
        scoreFrequency={scoreFrequency}
        activeSubscribers={activeSubCount || 0}
      />
    </div>
  );
}
