/**
 * SCORES MANAGER (Client Component)
 *
 * Handles all the interactive score logic:
 * - Add new score (replaces oldest if already 5)
 * - Delete a score
 * - Visual display of scores as "draw numbers"
 *
 * 'use client' because we need useState, form handling, and Supabase calls.
 *
 * In MERN, this would be a component with:
 *   const [scores, setScores] = useState([])
 *   const addScore = () => axios.post('/api/scores', {...})
 * Same logic here, just using Supabase client instead of axios.
 */

"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Target, AlertCircle, CheckCircle } from "lucide-react";

interface Score {
  id: string;
  score: number;
  played_date: string;
  user_id: string;
  created_at: string;
}

interface ScoresManagerProps {
  initialScores: Score[];
  userId: string;
}

export function ScoresManager({ initialScores, userId }: ScoresManagerProps) {
  const [scores, setScores] = useState<Score[]>(initialScores);
  const [newScore, setNewScore] = useState("");
  const [newDate, setNewDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAddScore = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const scoreNum = parseInt(newScore);
    if (isNaN(scoreNum) || scoreNum < 1 || scoreNum > 45) {
      setError("Score must be between 1 and 45");
      return;
    }
    if (!newDate) {
      setError("Please select a date");
      return;
    }

    setLoading(true);
    const supabase = createClient();

    // If already 5 scores, delete the oldest one first
    // This implements the PRD requirement: "new score replaces the oldest"
    if (scores.length >= 5) {
      const oldest = scores[scores.length - 1]; // last item = oldest (sorted desc)
      await supabase.from("scores").delete().eq("id", oldest.id);
    }

    // Insert the new score
    const { data, error: insertError } = await supabase
      .from("scores")
      .insert({
        user_id: userId,
        score: scoreNum,
        played_date: newDate,
      })
      .select()
      .single();

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
      return;
    }

    // Update local state: add new score, remove oldest if was 5, sort by date desc
    let updated = [...scores];
    if (updated.length >= 5) {
      // Remove the oldest score (last in the desc-sorted array)
      updated.pop();
    }
    updated = [data, ...updated];
    // Re-sort by played_date descending so display is always correct
    updated.sort((a, b) => new Date(b.played_date).getTime() - new Date(a.played_date).getTime());
    setScores(updated);
    setNewScore("");
    setNewDate("");
    setLoading(false);
    router.refresh(); // Refresh server components (dashboard will update too)
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    const { error } = await supabase.from("scores").delete().eq("id", id);

    if (!error) {
      setScores(scores.filter((s) => s.id !== id));
      router.refresh();
    }
  };

  return (
    <div className="space-y-6">
      {/* Score Entry Form */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Plus size={20} className="text-[#22c55e]" />
          Add New Score
        </h2>

        <form onSubmit={handleAddScore} className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg p-3">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Stableford Score (1–45)
              </label>
              <input
                type="number"
                min={1}
                max={45}
                value={newScore}
                onChange={(e) => setNewScore(e.target.value)}
                placeholder="e.g. 36"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Date Played
              </label>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                max={new Date().toISOString().split("T")[0]}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-6 py-2.5 rounded-lg transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Adding..." : scores.length >= 5 ? "Add Score (replaces oldest)" : "Add Score"}
          </button>

          {scores.length < 5 && (
            <p className="text-sm text-[#f59e0b] flex items-center gap-1">
              <AlertCircle size={14} />
              You need {5 - scores.length} more score{5 - scores.length > 1 ? "s" : ""} to enter the monthly draw
            </p>
          )}
        </form>
      </div>

      {/* Draw Entry Preview */}
      {scores.length > 0 && (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Target size={20} className="text-[#f59e0b]" />
            Your Draw Numbers
          </h2>
          <p className="text-sm text-gray-400 mb-4">
            These scores are your entry numbers for the monthly prize draw.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {scores.map((score) => (
              <div
                key={score.id}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-[#f59e0b]/20 to-[#f59e0b]/5 border-2 border-[#f59e0b]/30 flex items-center justify-center"
              >
                <span className="text-xl font-bold text-[#f59e0b]">{score.score}</span>
              </div>
            ))}
            {/* Empty slots */}
            {Array.from({ length: Math.max(0, 5 - scores.length) }).map((_, i) => (
              <div
                key={`empty-${i}`}
                className="w-16 h-16 rounded-full border-2 border-dashed border-white/10 flex items-center justify-center"
              >
                <span className="text-sm text-gray-600">?</span>
              </div>
            ))}
          </div>
          {scores.length === 5 && (
            <p className="text-sm text-[#22c55e] text-center mt-4 flex items-center justify-center gap-1">
              <CheckCircle size={14} />
              All 5 scores entered — you&apos;re in the next draw!
            </p>
          )}
        </div>
      )}

      {/* Score History */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Score History</h2>

        {scores.length > 0 ? (
          <div className="space-y-2">
            {scores.map((score, index) => (
              <div
                key={score.id}
                className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-3 group"
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs text-gray-500 w-6">#{index + 1}</span>
                  <span className="text-xl font-bold text-white">{score.score}</span>
                  <span className="text-sm text-gray-400">
                    {new Date(score.played_date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <button
                  onClick={() => handleDelete(score.id)}
                  className="text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                  title="Delete score"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-sm text-center py-4">
            No scores yet. Add your first score above!
          </p>
        )}
      </div>
    </div>
  );
}
