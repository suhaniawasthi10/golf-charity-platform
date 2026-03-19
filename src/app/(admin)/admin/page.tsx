/**
 * ADMIN DASHBOARD — Overview page
 *
 * PRD Section 11 — Reports & Analytics:
 * - Total users
 * - Total prize pool
 * - Charity contribution totals
 * - Draw statistics
 *
 * Uses the admin Supabase client (service role) to access all data.
 */

import { createAdminClient } from "@/lib/supabase/admin";
import { Users, DollarSign, Heart, Shuffle } from "lucide-react";

export default async function AdminDashboardPage() {
  const supabase = createAdminClient();

  // Fetch stats in parallel
  const [
    { count: totalUsers },
    { data: draws },
    { data: charities },
    { data: winners },
    { data: subscriptions },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("draws").select("*"),
    supabase.from("charities").select("id"),
    supabase.from("winners").select("prize_amount"),
    supabase.from("subscriptions").select("status"),
  ]);

  const totalPrizePool = draws?.reduce((sum, d) => sum + Number(d.total_prize_pool), 0) || 0;
  const totalPaidOut = winners?.reduce((sum, w) => sum + Number(w.prize_amount), 0) || 0;
  const activeSubscriptions = subscriptions?.filter((s) => s.status === "active").length || 0;
  const totalDraws = draws?.length || 0;
  const totalCharities = charities?.length || 0;

  const stats = [
    { icon: Users, label: "Total Users", value: totalUsers || 0, color: "text-[#3b82f6]", bg: "bg-[#3b82f6]/10" },
    { icon: Users, label: "Active Subscriptions", value: activeSubscriptions, color: "text-[#22c55e]", bg: "bg-[#22c55e]/10" },
    { icon: DollarSign, label: "Total Prize Pool", value: `$${totalPrizePool.toLocaleString()}`, color: "text-[#f59e0b]", bg: "bg-[#f59e0b]/10" },
    { icon: DollarSign, label: "Total Paid Out", value: `$${totalPaidOut.toLocaleString()}`, color: "text-[#22c55e]", bg: "bg-[#22c55e]/10" },
    { icon: Shuffle, label: "Total Draws", value: totalDraws, color: "text-[#8b5cf6]", bg: "bg-[#8b5cf6]/10" },
    { icon: Heart, label: "Charities Listed", value: totalCharities, color: "text-[#ec4899]", bg: "bg-[#ec4899]/10" },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Admin Dashboard</h1>
        <p className="text-gray-400 mt-1">Platform overview and management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon size={20} className={stat.color} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
