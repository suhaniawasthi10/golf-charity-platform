"use client";

import Link from "next/link";
import { Heart } from "lucide-react";

interface CharityCardProps {
  charity: {
    id: string;
    name: string;
    image_url?: string;
  } | null;
  contributionPercent: number;
}

export function CharityCard({ charity, contributionPercent }: CharityCardProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Heart size={20} className="text-[#ec4899]" />
          My Charity
        </h2>
        <Link
          href="/charities"
          className="text-xs text-[#22c55e] hover:underline font-medium"
        >
          Change →
        </Link>
      </div>

      {charity ? (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#ec4899]/10 flex items-center justify-center">
              <Heart size={20} className="text-[#ec4899]" />
            </div>
            <div>
              <p className="text-white font-medium">{charity.name}</p>
              <p className="text-xs text-gray-400">Your selected charity</p>
            </div>
          </div>

          <div className="bg-white/5 rounded-lg px-4 py-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Your contribution</span>
              <span className="text-lg font-bold text-[#22c55e]">{contributionPercent}%</span>
            </div>
            <div className="mt-2 w-full bg-white/10 rounded-full h-2">
              <div
                className="bg-[#22c55e] h-2 rounded-full transition-all"
                style={{ width: `${contributionPercent}%` }}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-gray-400 text-sm mb-4">
            No charity selected yet. Choose a cause to support.
          </p>
          <Link
            href="/charities"
            className="inline-block bg-[#ec4899] hover:bg-[#db2777] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Choose Charity
          </Link>
        </div>
      )}
    </div>
  );
}
