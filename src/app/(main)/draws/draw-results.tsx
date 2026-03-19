/**
 * DRAW RESULTS (Client Component)
 *
 * Shows the user's numbers vs drawn numbers with visual matching.
 * Think of it like checking a lottery ticket — green highlights
 * show which of your numbers matched the winning numbers.
 */

"use client";

import { Trophy, Target, AlertCircle, CheckCircle, Clock } from "lucide-react";

interface Draw {
  id: string;
  month: string;
  drawn_numbers: number[];
  total_prize_pool: number;
  jackpot_rollover: number;
  published_at: string;
}

interface Winner {
  id: string;
  draw_id: string;
  match_type: number;
  matched_numbers: number[];
  prize_amount: number;
  verification_status: string;
  payment_status: string;
  draws?: { month: string };
}

interface DrawResultsProps {
  userNumbers: number[];
  draws: Draw[];
  winners: Winner[];
}

export function DrawResults({ userNumbers, draws, winners }: DrawResultsProps) {
  return (
    <div className="space-y-6">
      {/* User's Current Numbers */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
          <Target size={20} className="text-[#3b82f6]" />
          Your Draw Numbers
        </h2>
        <p className="text-sm text-gray-400 mb-4">
          These are your current entry numbers based on your latest 5 scores.
        </p>

        {userNumbers.length === 5 ? (
          <div className="flex flex-wrap gap-3 justify-center">
            {userNumbers.map((num, i) => (
              <div
                key={i}
                className="w-14 h-14 rounded-full bg-gradient-to-br from-[#3b82f6]/20 to-[#3b82f6]/5 border-2 border-[#3b82f6]/30 flex items-center justify-center"
              >
                <span className="text-lg font-bold text-[#3b82f6]">{num}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2 bg-[#f59e0b]/10 border border-[#f59e0b]/20 rounded-lg p-3">
            <AlertCircle size={16} className="text-[#f59e0b]" />
            <span className="text-sm text-[#f59e0b]">
              You need {5 - userNumbers.length} more score{5 - userNumbers.length > 1 ? "s" : ""} to enter draws.
              Go to My Scores to add them.
            </span>
          </div>
        )}
      </div>

      {/* How Matching Works */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">How Matching Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { match: 5, share: "40%", label: "Jackpot", color: "text-[#f59e0b]", bg: "bg-[#f59e0b]/10" },
            { match: 4, share: "35%", label: "Major Prize", color: "text-[#22c55e]", bg: "bg-[#22c55e]/10" },
            { match: 3, share: "25%", label: "Prize", color: "text-[#3b82f6]", bg: "bg-[#3b82f6]/10" },
          ].map((tier) => (
            <div key={tier.match} className={`${tier.bg} rounded-xl p-4 text-center`}>
              <div className={`text-2xl font-bold ${tier.color}`}>{tier.match} Match</div>
              <div className="text-sm text-gray-400 mt-1">{tier.share} of pool</div>
              <div className="text-xs text-gray-500 mt-1">{tier.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Draw Results */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Trophy size={20} className="text-[#f59e0b]" />
          Draw Results
        </h2>

        {draws.length > 0 ? (
          <div className="space-y-4">
            {draws.map((draw) => {
              // Check how many of user's numbers match this draw
              const matched = userNumbers.filter((n) =>
                draw.drawn_numbers.includes(n)
              );
              const matchCount = matched.length;

              // Check if user won this draw
              const win = winners.find((w) => w.draw_id === draw.id);

              return (
                <div
                  key={draw.id}
                  className={`bg-white/5 border rounded-2xl p-6 ${
                    win
                      ? "border-[#22c55e]/30 bg-[#22c55e]/5"
                      : "border-white/10"
                  }`}
                >
                  {/* Draw Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-white font-semibold text-lg">
                        {new Date(draw.month + "-01").toLocaleDateString("en-GB", {
                          month: "long",
                          year: "numeric",
                        })}
                      </h3>
                      <p className="text-xs text-gray-500">
                        Published {new Date(draw.published_at).toLocaleDateString("en-GB")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Prize Pool</p>
                      <p className="text-lg font-bold text-[#22c55e]">
                        ${Number(draw.total_prize_pool).toLocaleString()}
                      </p>
                      {Number(draw.jackpot_rollover) > 0 && (
                        <p className="text-xs text-[#f59e0b]">
                          +${Number(draw.jackpot_rollover).toLocaleString()} rollover
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Winning Numbers */}
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-2">Winning Numbers</p>
                    <div className="flex flex-wrap gap-2">
                      {draw.drawn_numbers.map((num, i) => {
                        const isMatch = userNumbers.includes(num);
                        return (
                          <div
                            key={i}
                            className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold ${
                              isMatch
                                ? "bg-[#22c55e] text-white"
                                : "bg-white/10 text-gray-400"
                            }`}
                          >
                            {num}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Match Result */}
                  {userNumbers.length === 5 && (
                    <div className={`rounded-lg p-3 ${
                      matchCount >= 3
                        ? "bg-[#22c55e]/10 border border-[#22c55e]/20"
                        : "bg-white/5"
                    }`}>
                      {matchCount >= 3 ? (
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2 text-sm text-[#22c55e]">
                            <CheckCircle size={16} />
                            {matchCount}-Number Match! You won!
                          </span>
                          {win && (
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-white">
                                ${Number(win.prize_amount).toLocaleString()}
                              </span>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                win.payment_status === "paid"
                                  ? "bg-[#22c55e]/10 text-[#22c55e]"
                                  : "bg-[#f59e0b]/10 text-[#f59e0b]"
                              }`}>
                                {win.payment_status === "paid" ? "Paid" : "Pending"}
                              </span>
                            </div>
                          )}
                        </div>
                      ) : matchCount > 0 ? (
                        <span className="text-sm text-gray-400">
                          {matchCount} number{matchCount > 1 ? "s" : ""} matched — need at least 3 to win
                        </span>
                      ) : (
                        <span className="text-sm text-gray-500">
                          No matches this draw. Better luck next month!
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white/5 border border-white/10 rounded-2xl">
            <Clock size={40} className="text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">No draws published yet</p>
            <p className="text-gray-500 text-sm mt-1">
              The first monthly draw is coming soon. Make sure your 5 scores are entered!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
