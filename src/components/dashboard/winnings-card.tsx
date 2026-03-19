"use client";

import { Trophy } from "lucide-react";
import { ProofUpload } from "./proof-upload";

interface Winner {
  id: string;
  match_type: number;
  prize_amount: number;
  payment_status: string;
  verification_status: string;
  proof_url?: string | null;
  draws?: { month: string };
}

interface WinningsCardProps {
  totalWon: number;
  winners: Winner[];
  pendingPayments: Winner[];
}

export function WinningsCard({ totalWon, winners, pendingPayments }: WinningsCardProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 lg:col-span-2">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Trophy size={20} className="text-[#f59e0b]" />
          Winnings Overview
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-[#22c55e]">
            ${totalWon.toLocaleString()}
          </p>
          <p className="text-xs text-gray-400 mt-1">Total Won</p>
        </div>
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-white">{winners.length}</p>
          <p className="text-xs text-gray-400 mt-1">Total Wins</p>
        </div>
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-[#f59e0b]">
            {pendingPayments.length}
          </p>
          <p className="text-xs text-gray-400 mt-1">Pending Payments</p>
        </div>
      </div>

      {winners.length > 0 ? (
        <div className="space-y-3">
          {winners.slice(0, 5).map((win) => (
            <div
              key={win.id}
              className="bg-white/5 rounded-lg px-4 py-3"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] text-sm font-bold flex items-center justify-center">
                    {win.match_type}
                  </span>
                  <span className="text-sm text-gray-300">
                    {win.match_type}-Number Match
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-white">
                    ${Number(win.prize_amount).toLocaleString()}
                  </span>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      win.payment_status === "paid"
                        ? "bg-[#22c55e]/10 text-[#22c55e]"
                        : "bg-[#f59e0b]/10 text-[#f59e0b]"
                    }`}
                  >
                    {win.payment_status === "paid" ? "Paid" : "Pending"}
                  </span>
                </div>
              </div>

              {/* Proof upload — only show if not yet paid */}
              {win.payment_status !== "paid" && (
                <ProofUpload
                  winnerId={win.id}
                  existingProofUrl={win.proof_url || null}
                  verificationStatus={win.verification_status}
                />
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-400 text-sm py-4">
          No winnings yet. Enter your scores and participate in monthly draws!
        </p>
      )}
    </div>
  );
}
