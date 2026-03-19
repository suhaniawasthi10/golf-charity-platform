/**
 * ADMIN — USER MANAGEMENT
 *
 * PRD Section 11: View/edit user profiles, edit golf scores, manage subscriptions
 */

import { createAdminClient } from "@/lib/supabase/admin";
import { AdminUserList } from "./user-list";

export default async function AdminUsersPage() {
  const supabase = createAdminClient();

  // Fetch profiles and subscriptions separately, then merge
  // This avoids join issues where the foreign key relationship
  // might not return subscriptions correctly
  const [{ data: profiles }, { data: subscriptions }, { data: allScores }] = await Promise.all([
    supabase.from("profiles").select("*").order("created_at", { ascending: false }),
    supabase.from("subscriptions").select("*"),
    supabase.from("scores").select("*").order("played_date", { ascending: false }),
  ]);

  // Merge subscriptions and scores into profiles
  const users = (profiles || []).map((profile) => ({
    ...profile,
    subscriptions: (subscriptions || []).filter((s) => s.user_id === profile.id),
    scores: (allScores || []).filter((s) => s.user_id === profile.id),
  }));

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">User Management</h1>
        <p className="text-gray-400 mt-1">View and manage all platform users</p>
      </div>

      <AdminUserList users={users} />
    </div>
  );
}
