/**
 * ADMIN — WINNERS MANAGEMENT
 *
 * PRD Section 09 — Winner Verification:
 * - View winners list
 * - Verify proof submissions (approve/reject)
 * - Mark payouts as completed
 */

import { createAdminClient } from "@/lib/supabase/admin";
import { WinnersList } from "./winners-list";

export default async function AdminWinnersPage() {
  const supabase = createAdminClient();

  const { data: winners } = await supabase
    .from("winners")
    .select("*, profiles(full_name, email), draws(month)")
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Winners Management</h1>
        <p className="text-gray-400 mt-1">Verify submissions and manage payouts</p>
      </div>

      <WinnersList winners={winners || []} />
    </div>
  );
}
