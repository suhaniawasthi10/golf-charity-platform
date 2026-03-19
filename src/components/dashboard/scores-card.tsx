"use client";

import Link from "next/link";
import { Target } from "lucide-react";

interface Score {
  id: string;
  score: number;
  played_date: string;
}

interface ScoresCardProps {
  scores: Score[];
}

export function ScoresCard({ scores }: ScoresCardProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Target size={20} className="text-[#3b82f6]" />
          My Scores
        </h2>
        <Link
          href="/scores"
          className="text-xs text-[#22c55e] hover:underline font-medium"
        >
          Manage →
        </Link>
      </div>

      {scores.length > 0 ? (
        <div className="space-y-2">
          {scores.map((score) => (
            <div
              key={score.id}
              className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-2.5"
            >
              <span className="text-2xl font-bold text-white">{score.score}</span>
              <span className="text-xs text-gray-400">
                {new Date(score.played_date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          ))}
          {scores.length < 5 && (
            <p className="text-xs text-[#f59e0b] mt-2">
              {5 - scores.length} more score{5 - scores.length > 1 ? "s" : ""} needed to enter draws
            </p>
          )}
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-gray-400 text-sm mb-4">
            No scores entered yet. Add your 5 Stableford scores to enter draws.
          </p>
          <Link
            href="/scores"
            className="inline-block bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Enter Scores
          </Link>
        </div>
      )}
    </div>
  );
}
