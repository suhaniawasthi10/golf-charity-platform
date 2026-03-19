/**
 * ADMIN — REPORTS & ANALYTICS
 *
 * PRD Section 11: Total users, total prize pool, charity contribution totals, draw statistics
 */

import { createAdminClient } from "@/lib/supabase/admin";
import { Users, DollarSign, Heart, Shuffle, TrendingUp, Award } from "lucide-react";

export default async function AdminReportsPage() {
  const supabase = createAdminClient();

  const [
    { count: totalUsers },
    { data: subscriptions },
    { data: draws },
    { data: winners },
    { data: profiles },
    { data: donations },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("subscriptions").select("plan_type, status"),
    supabase.from("draws").select("*").order("month", { ascending: false }),
    supabase.from("winners").select("match_type, prize_amount, payment_status, verification_status"),
    supabase.from("profiles").select("charity_contribution_percent"),
    supabase.from("donations").select("amount"),
  ]);

  // Calculations
  const activeSubs = subscriptions?.filter((s) => s.status === "active").length || 0;
  const monthlySubs = subscriptions?.filter((s) => s.plan_type === "monthly" && s.status === "active").length || 0;
  const yearlySubs = subscriptions?.filter((s) => s.plan_type === "yearly" && s.status === "active").length || 0;

  const totalPrizePool = draws?.reduce((sum, d) => sum + Number(d.total_prize_pool), 0) || 0;
  const totalPaidOut = winners?.filter((w) => w.payment_status === "paid").reduce((sum, w) => sum + Number(w.prize_amount), 0) || 0;
  const totalPending = winners?.filter((w) => w.payment_status === "pending").reduce((sum, w) => sum + Number(w.prize_amount), 0) || 0;

  const avgContribution = profiles?.length
    ? (profiles.reduce((sum, p) => sum + p.charity_contribution_percent, 0) / profiles.length).toFixed(1)
    : 0;

  const totalDonations = donations?.reduce((sum, d) => sum + Number(d.amount), 0) || 0;

  const fiveMatchWins = winners?.filter((w) => w.match_type === 5).length || 0;
  const fourMatchWins = winners?.filter((w) => w.match_type === 4).length || 0;
  const threeMatchWins = winners?.filter((w) => w.match_type === 3).length || 0;

  const publishedDraws = draws?.filter((d) => d.status === "published").length || 0;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Reports & Analytics</h1>
        <p className="text-gray-400 mt-1">Platform performance overview</p>
      </div>

      {/* User Stats */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
          <Users size={18} className="text-[#3b82f6]" />
          Users
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total Users", value: totalUsers || 0, color: "text-[#3b82f6]" },
            { label: "Active Subscriptions", value: activeSubs, color: "text-[#22c55e]" },
            { label: "Monthly Plans", value: monthlySubs, color: "text-white" },
            { label: "Yearly Plans", value: yearlySubs, color: "text-white" },
          ].map((s, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-gray-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Prize Stats */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
          <DollarSign size={18} className="text-[#f59e0b]" />
          Prize Pool
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { label: "Total Prize Pool", value: `$${totalPrizePool.toLocaleString()}`, color: "text-[#f59e0b]" },
            { label: "Total Paid Out", value: `$${totalPaidOut.toLocaleString()}`, color: "text-[#22c55e]" },
            { label: "Pending Payouts", value: `$${totalPending.toLocaleString()}`, color: "text-[#f59e0b]" },
          ].map((s, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-gray-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Charity Stats */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
          <Heart size={18} className="text-[#ec4899]" />
          Charity
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { label: "Avg Contribution %", value: `${avgContribution}%`, color: "text-[#ec4899]" },
            { label: "Total Donations", value: `$${totalDonations.toLocaleString()}`, color: "text-[#22c55e]" },
          ].map((s, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-gray-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Draw Stats */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
          <Award size={18} className="text-[#8b5cf6]" />
          Draw Statistics
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Published Draws", value: publishedDraws, color: "text-[#8b5cf6]" },
            { label: "5-Match Winners", value: fiveMatchWins, color: "text-[#f59e0b]" },
            { label: "4-Match Winners", value: fourMatchWins, color: "text-[#22c55e]" },
            { label: "3-Match Winners", value: threeMatchWins, color: "text-[#3b82f6]" },
          ].map((s, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-gray-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
