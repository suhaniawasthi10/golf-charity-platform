"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { CheckCircle, XCircle, DollarSign, Trophy, Image } from "lucide-react";

interface Winner {
  id: string;
  draw_id: string;
  user_id: string;
  match_type: number;
  matched_numbers: number[];
  prize_amount: number;
  proof_url: string | null;
  verification_status: string;
  payment_status: string;
  created_at: string;
  profiles: { full_name: string; email: string };
  draws: { month: string };
}

interface WinnersListProps {
  winners: Winner[];
}

export function WinnersList({ winners }: WinnersListProps) {
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "paid">("all");
  const [loading, setLoading] = useState<string | null>(null);
  const router = useRouter();

  const filtered = winners.filter((w) => {
    if (filter === "pending") return w.verification_status === "pending";
    if (filter === "approved") return w.verification_status === "approved" && w.payment_status === "pending";
    if (filter === "paid") return w.payment_status === "paid";
    return true;
  });

  const updateWinner = async (id: string, updates: Record<string, string>) => {
    setLoading(id);
    const supabase = createClient();
    await supabase.from("winners").update(updates).eq("id", id);
    router.refresh();
    setLoading(null);
  };

  return (
    <div className="space-y-4">
      {/* Filter tabs */}
      <div className="flex gap-2">
        {(["all", "pending", "approved", "paid"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize cursor-pointer ${
              filter === tab
                ? "bg-[#f59e0b] text-black"
                : "bg-white/5 text-gray-400 hover:text-white"
            }`}
          >
            {tab} {tab !== "all" && `(${winners.filter((w) => {
              if (tab === "pending") return w.verification_status === "pending";
              if (tab === "approved") return w.verification_status === "approved" && w.payment_status === "pending";
              if (tab === "paid") return w.payment_status === "paid";
              return false;
            }).length})`}
          </button>
        ))}
      </div>

      {/* Winners list */}
      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map((winner) => (
            <div key={winner.id} className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Trophy size={18} className="text-[#f59e0b]" />
                    <span className="text-white font-medium">
                      {winner.profiles?.full_name || winner.profiles?.email}
                    </span>
                    <span className="text-xs bg-[#f59e0b]/10 text-[#f59e0b] px-2 py-0.5 rounded-full">
                      {winner.match_type}-Match
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
                    <div>
                      <p className="text-gray-500">Draw</p>
                      <p className="text-white">
                        {new Date(winner.draws?.month + "-01").toLocaleDateString("en-GB", {
                          month: "short", year: "numeric",
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500">Prize</p>
                      <p className="text-[#22c55e] font-semibold">
                        ${Number(winner.prize_amount).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500">Verification</p>
                      <p className={`capitalize ${
                        winner.verification_status === "approved" ? "text-[#22c55e]" :
                        winner.verification_status === "rejected" ? "text-red-400" : "text-[#f59e0b]"
                      }`}>
                        {winner.verification_status}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500">Payment</p>
                      <p className={`capitalize ${
                        winner.payment_status === "paid" ? "text-[#22c55e]" : "text-[#f59e0b]"
                      }`}>
                        {winner.payment_status}
                      </p>
                    </div>
                  </div>

                  {/* Matched numbers */}
                  <div className="flex gap-1.5 mt-3">
                    {winner.matched_numbers.map((num, i) => (
                      <span key={i} className="w-7 h-7 rounded-full bg-[#22c55e]/10 text-[#22c55e] text-xs font-bold flex items-center justify-center">
                        {num}
                      </span>
                    ))}
                  </div>

                  {/* Proof */}
                  {winner.proof_url && (
                    <a
                      href={winner.proof_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-[#3b82f6] hover:underline mt-2"
                    >
                      <Image size={12} />
                      View Proof
                    </a>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2">
                  {winner.verification_status === "pending" && (
                    <>
                      <button
                        onClick={() => updateWinner(winner.id, { verification_status: "approved" })}
                        disabled={loading === winner.id}
                        className="flex items-center gap-1 bg-[#22c55e] hover:bg-[#16a34a] text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-all cursor-pointer disabled:opacity-50"
                      >
                        <CheckCircle size={14} />
                        Approve
                      </button>
                      <button
                        onClick={() => updateWinner(winner.id, { verification_status: "rejected" })}
                        disabled={loading === winner.id}
                        className="flex items-center gap-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium px-3 py-1.5 rounded-lg transition-all cursor-pointer disabled:opacity-50"
                      >
                        <XCircle size={14} />
                        Reject
                      </button>
                    </>
                  )}
                  {winner.verification_status === "approved" && winner.payment_status === "pending" && (
                    <button
                      onClick={() => updateWinner(winner.id, { payment_status: "paid" })}
                      disabled={loading === winner.id}
                      className="flex items-center gap-1 bg-[#22c55e] hover:bg-[#16a34a] text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-all cursor-pointer disabled:opacity-50"
                    >
                      <DollarSign size={14} />
                      Mark Paid
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 bg-white/5 border border-white/10 rounded-2xl">
          <Trophy size={40} className="text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400">
            {filter === "all" ? "No winners yet" : `No ${filter} winners`}
          </p>
        </div>
      )}
    </div>
  );
}
