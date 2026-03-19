"use client";

import Link from "next/link";
import { Shuffle } from "lucide-react";

interface Draw {
  id: string;
  month: string;
  drawn_numbers: number[];
  status: string;
  total_prize_pool: number;
}

interface DrawsCardProps {
  draws: Draw[];
}

export function DrawsCard({ draws }: DrawsCardProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Shuffle size={20} className="text-[#f59e0b]" />
          Recent Draws
        </h2>
        <Link
          href="/draws"
          className="text-xs text-[#22c55e] hover:underline font-medium"
        >
          View All →
        </Link>
      </div>

      {draws.length > 0 ? (
        <div className="space-y-3">
          {draws.map((draw) => (
            <div key={draw.id} className="bg-white/5 rounded-lg px-4 py-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-white">
                  {new Date(draw.month + "-01").toLocaleDateString("en-GB", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                <span className="text-xs text-[#22c55e] font-medium">
                  Pool: ${Number(draw.total_prize_pool).toLocaleString()}
                </span>
              </div>
              <div className="flex gap-2">
                {draw.drawn_numbers.map((num, i) => (
                  <span
                    key={i}
                    className="w-8 h-8 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] text-sm font-bold flex items-center justify-center"
                  >
                    {num}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-gray-400 text-sm">
            No draws published yet. Stay tuned for the first monthly draw!
          </p>
        </div>
      )}
    </div>
  );
}
