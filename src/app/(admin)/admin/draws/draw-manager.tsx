/**
 * DRAW MANAGER (Client Component)
 *
 * The draw engine — admin can:
 * 1. Create a new monthly draw
 * 2. Choose draw type: random or algorithmic
 * 3. Run simulation (preview without publishing)
 * 4. Publish the draw (makes it visible to users + calculates winners)
 *
 * PRD Section 06 — Draw Logic:
 * - Random: standard lottery-style (5 random numbers 1-45)
 * - Algorithmic: weighted by most/least frequent user scores
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shuffle, Play, Eye, Send, Plus, Trash2 } from "lucide-react";

interface Draw {
  id: string;
  month: string;
  draw_type: string;
  drawn_numbers: number[];
  status: string;
  total_prize_pool: number;
  jackpot_rollover: number;
  published_at: string | null;
}

interface DrawManagerProps {
  draws: Draw[];
  scoreFrequency: Record<number, number>;
  activeSubscribers: number;
}

export function DrawManager({ draws, scoreFrequency, activeSubscribers }: DrawManagerProps) {
  const [drawType, setDrawType] = useState<"random" | "algorithmic">("random");
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  });
  const [prizePool, setPrizePool] = useState("1000");
  const [simNumbers, setSimNumbers] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  // Generate random numbers (1-45, no duplicates)
  const generateRandom = (): number[] => {
    const nums = new Set<number>();
    while (nums.size < 5) {
      nums.add(Math.floor(Math.random() * 45) + 1);
    }
    return Array.from(nums).sort((a, b) => a - b);
  };

  // Generate algorithmic numbers (weighted by least frequent scores)
  const generateAlgorithmic = (): number[] => {
    // Build weighted pool — less frequent scores get higher weight
    const maxFreq = Math.max(...Object.values(scoreFrequency), 1);
    const pool: number[] = [];

    for (let i = 1; i <= 45; i++) {
      const freq = scoreFrequency[i] || 0;
      // Inverse weight: less common scores are more likely to be drawn
      const weight = maxFreq - freq + 1;
      for (let j = 0; j < weight; j++) {
        pool.push(i);
      }
    }

    const nums = new Set<number>();
    while (nums.size < 5) {
      const idx = Math.floor(Math.random() * pool.length);
      nums.add(pool[idx]);
    }
    return Array.from(nums).sort((a, b) => a - b);
  };

  const handleSimulate = () => {
    const numbers = drawType === "random" ? generateRandom() : generateAlgorithmic();
    setSimNumbers(numbers);
  };

  const handleCreateDraw = async (status: "draft" | "simulated" | "published") => {
    if (simNumbers.length !== 5) {
      setError("Run a simulation first to generate numbers");
      return;
    }

    setLoading(true);
    setError("");

    // Find the last jackpot rollover
    const lastDraw = draws.find((d) => d.status === "published");
    const rollover = lastDraw ? Number(lastDraw.jackpot_rollover) : 0;

    const res = await fetch("/api/draws", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        month,
        draw_type: drawType,
        drawn_numbers: simNumbers,
        status,
        total_prize_pool: parseFloat(prizePool),
        jackpot_rollover: rollover,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Failed to create draw");
    } else {
      setSimNumbers([]);
      router.refresh();
    }
    setLoading(false);
  };

  const handlePublish = async (drawId: string) => {
    setLoading(true);
    const res = await fetch("/api/draws", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: drawId, status: "published" }),
    });

    if (res.ok) {
      router.refresh();
    }
    setLoading(false);
  };

  const handleDelete = async (drawId: string) => {
    setLoading(true);
    const res = await fetch(`/api/draws?id=${drawId}`, {
      method: "DELETE",
    });

    if (res.ok) {
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Create New Draw */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Plus size={20} className="text-[#22c55e]" />
          Create New Draw
        </h2>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg p-3 mb-4">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Month</label>
            <input
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#f59e0b]/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Draw Type</label>
            <select
              value={drawType}
              onChange={(e) => setDrawType(e.target.value as "random" | "algorithmic")}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#f59e0b]/50 transition-all cursor-pointer"
            >
              <option value="random" className="bg-[#1a1a1a]">Random</option>
              <option value="algorithmic" className="bg-[#1a1a1a]">Algorithmic (weighted)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Prize Pool ($)</label>
            <input
              type="number"
              value={prizePool}
              onChange={(e) => setPrizePool(e.target.value)}
              min={0}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#f59e0b]/50 transition-all"
            />
          </div>
        </div>

        <p className="text-xs text-gray-500 mb-4">
          Active subscribers: {activeSubscribers} | Draw type: {drawType === "random" ? "Standard lottery (equal probability)" : "Weighted by least frequent user scores"}
        </p>

        {/* Simulation Result */}
        {simNumbers.length > 0 && (
          <div className="mb-4 p-4 bg-[#f59e0b]/5 border border-[#f59e0b]/20 rounded-xl">
            <p className="text-sm text-[#f59e0b] mb-2 font-medium">Simulated Numbers:</p>
            <div className="flex gap-3 justify-center">
              {simNumbers.map((num, i) => (
                <div
                  key={i}
                  className="w-14 h-14 rounded-full bg-[#f59e0b] text-black text-lg font-bold flex items-center justify-center"
                >
                  {num}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleSimulate}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-medium px-4 py-2.5 rounded-lg transition-all cursor-pointer"
          >
            <Play size={16} />
            {simNumbers.length > 0 ? "Re-simulate" : "Simulate"}
          </button>

          {simNumbers.length > 0 && (
            <>
              <button
                onClick={() => handleCreateDraw("draft")}
                disabled={loading}
                className="flex items-center gap-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white font-medium px-4 py-2.5 rounded-lg transition-all disabled:opacity-50 cursor-pointer"
              >
                <Eye size={16} />
                Save as Draft
              </button>
              <button
                onClick={() => handleCreateDraw("published")}
                disabled={loading}
                className="flex items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white font-medium px-4 py-2.5 rounded-lg transition-all disabled:opacity-50 cursor-pointer"
              >
                <Send size={16} />
                Publish Draw
              </button>
            </>
          )}
        </div>
      </div>

      {/* Existing Draws */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Shuffle size={20} className="text-[#f59e0b]" />
          All Draws
        </h2>

        {draws.length > 0 ? (
          <div className="space-y-3">
            {draws.map((draw) => (
              <div key={draw.id} className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-white font-medium">
                      {new Date(draw.month + "-01").toLocaleDateString("en-GB", {
                        month: "long",
                        year: "numeric",
                      })}
                    </h3>
                    <p className="text-xs text-gray-500 capitalize">
                      {draw.draw_type} | Pool: ${Number(draw.total_prize_pool).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      draw.status === "published"
                        ? "bg-[#22c55e]/10 text-[#22c55e]"
                        : draw.status === "simulated"
                        ? "bg-[#f59e0b]/10 text-[#f59e0b]"
                        : "bg-white/10 text-gray-400"
                    }`}>
                      {draw.status}
                    </span>

                    {draw.status !== "published" && (
                      <>
                        <button
                          onClick={() => handlePublish(draw.id)}
                          disabled={loading}
                          className="text-xs bg-[#22c55e] hover:bg-[#16a34a] text-white px-3 py-1 rounded-lg transition-all cursor-pointer disabled:opacity-50"
                        >
                          Publish
                        </button>
                        <button
                          onClick={() => handleDelete(draw.id)}
                          disabled={loading}
                          className="text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  {draw.drawn_numbers.map((num, i) => (
                    <span
                      key={i}
                      className="w-10 h-10 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] text-sm font-bold flex items-center justify-center"
                    >
                      {num}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 bg-white/5 border border-white/10 rounded-2xl">
            <p className="text-gray-400">No draws created yet. Create your first one above!</p>
          </div>
        )}
      </div>
    </div>
  );
}
