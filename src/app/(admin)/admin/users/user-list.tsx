"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useConfirm } from "@/components/ui/confirm-modal";
import { Search, ChevronDown, ChevronUp, Shield, ShieldOff } from "lucide-react";

interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: string;
  handicap: number | null;
  charity_contribution_percent: number;
  created_at: string;
  subscriptions: { plan_type: string; status: string }[];
  scores: { score: number; played_date: string }[];
}

interface AdminUserListProps {
  users: UserProfile[];
}

export function AdminUserList({ users }: AdminUserListProps) {
  const [search, setSearch] = useState("");
  const [expandedUser, setExpandedUser] = useState<string | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const router = useRouter();
  const { confirm, alert } = useConfirm();

  const filtered = users.filter(
    (u) =>
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.full_name.toLowerCase().includes(search.toLowerCase())
  );

  const adminCount = users.filter((u) => u.role === "admin").length;

  const toggleRole = async (userId: string, currentRole: string) => {
    const newRole = currentRole === "admin" ? "subscriber" : "admin";

    // Prevent removing the last admin
    if (newRole === "subscriber" && adminCount <= 1) {
      await alert("Cannot remove the only admin", "Promote another user to admin first.");
      return;
    }

    if (newRole === "subscriber") {
      const ok = await confirm("Remove admin privileges?", "This user will lose access to the admin panel.", { confirmLabel: "Remove Admin", variant: "danger" });
      if (!ok) return;
    }

    setLoading(userId);
    const supabase = createClient();
    await supabase
      .from("profiles")
      .update({ role: newRole })
      .eq("id", userId);

    setLoading(null);
    router.refresh();
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f59e0b]/50 transition-all"
        />
      </div>

      <p className="text-sm text-gray-500">{filtered.length} users found</p>

      {/* User List */}
      <div className="space-y-2">
        {filtered.map((user) => {
          const isExpanded = expandedUser === user.id;
          const sub = user.subscriptions?.[0];

          return (
            <div key={user.id} className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
              {/* Header row */}
              <button
                onClick={() => setExpandedUser(isExpanded ? null : user.id)}
                className="w-full flex items-center justify-between p-4 text-left cursor-pointer hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#22c55e]/20 flex items-center justify-center text-[#22c55e] text-sm font-bold">
                    {user.full_name?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{user.full_name || "No name"}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    user.role === "admin"
                      ? "bg-[#f59e0b]/10 text-[#f59e0b]"
                      : "bg-[#3b82f6]/10 text-[#3b82f6]"
                  }`}>
                    {user.role}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    sub?.status === "active"
                      ? "bg-[#22c55e]/10 text-[#22c55e]"
                      : "bg-gray-500/10 text-gray-500"
                  }`}>
                    {sub?.status || "no sub"}
                  </span>
                  {isExpanded ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
                </div>
              </button>

              {/* Expanded details */}
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-white/5 pt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Handicap</p>
                      <p className="text-white">{user.handicap ?? "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Charity Contribution</p>
                      <p className="text-white">{user.charity_contribution_percent}%</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Joined</p>
                      <p className="text-white">
                        {new Date(user.created_at).toLocaleDateString("en-GB", {
                          day: "numeric", month: "short", year: "numeric",
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500">Subscription</p>
                      <p className="text-white capitalize">
                        {sub ? `${sub.plan_type} — ${sub.status}` : "None"}
                      </p>
                    </div>
                  </div>

                  {/* Scores */}
                  {user.scores.length > 0 && (
                    <div className="mt-4">
                      <p className="text-gray-500 text-sm mb-2">Scores</p>
                      <div className="flex flex-wrap gap-2">
                        {user.scores
                          .sort((a, b) => new Date(b.played_date).getTime() - new Date(a.played_date).getTime())
                          .slice(0, 5)
                          .map((s, i) => (
                          <span key={i} className="bg-white/10 text-white text-sm font-medium px-3 py-1 rounded-lg">
                            {s.score}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Role toggle button */}
                  <div className="mt-4 pt-4 border-t border-white/5">
                    {user.role === "admin" && adminCount <= 1 ? (
                      <p className="text-xs text-gray-500 italic">
                        Only admin — promote another user before removing
                      </p>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleRole(user.id, user.role);
                        }}
                        disabled={loading === user.id}
                        className={`flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg transition-all cursor-pointer disabled:opacity-50 ${
                          user.role === "admin"
                            ? "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                            : "bg-[#f59e0b]/10 text-[#f59e0b] hover:bg-[#f59e0b]/20"
                        }`}
                      >
                        {user.role === "admin" ? (
                          <>
                            <ShieldOff size={14} />
                            {loading === user.id ? "Removing..." : "Remove Admin"}
                          </>
                        ) : (
                          <>
                            <Shield size={14} />
                            {loading === user.id ? "Promoting..." : "Make Admin"}
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
