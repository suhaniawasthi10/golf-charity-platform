/**
 * SETTINGS FORM (Client Component)
 *
 * Handles profile updates — name, handicap.
 * Also shows subscription status.
 */

"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { User, CreditCard, CheckCircle, Save } from "lucide-react";

interface SettingsFormProps {
  profile: {
    id: string;
    full_name: string;
    handicap: number | null;
    role: string;
  } | null;
  subscription: {
    plan_type: string;
    status: string;
    current_period_end: string;
  } | null;
  email: string;
}

export function SettingsForm({ profile, subscription, email }: SettingsFormProps) {
  const [fullName, setFullName] = useState(profile?.full_name || "");
  const [handicap, setHandicap] = useState(profile?.handicap?.toString() || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const supabase = createClient();
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName,
        handicap: handicap ? parseInt(handicap) : null,
      })
      .eq("id", profile?.id);

    if (error) {
      setMessage("Failed to save. Please try again.");
    } else {
      setMessage("Profile updated!");
      router.refresh();
    }
    setSaving(false);
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Profile */}
      <form onSubmit={handleSave} className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <User size={20} className="text-[#22c55e]" />
          Profile
        </h2>

        {message && (
          <div className="flex items-center gap-2 bg-[#22c55e]/10 border border-[#22c55e]/20 text-[#22c55e] text-sm rounded-lg p-3 mb-4">
            <CheckCircle size={16} />
            {message}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              disabled
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-gray-500 cursor-not-allowed"
            />
            <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Golf Handicap</label>
            <input
              type="number"
              value={handicap}
              onChange={(e) => setHandicap(e.target.value)}
              placeholder="e.g. 18"
              min={0}
              max={54}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Role</label>
            <input
              type="text"
              value={profile?.role || "subscriber"}
              disabled
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-gray-500 capitalize cursor-not-allowed"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-6 py-2.5 rounded-lg transition-all disabled:opacity-50 cursor-pointer"
          >
            <Save size={16} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>

      {/* Subscription */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <CreditCard size={20} className="text-[#f59e0b]" />
          Subscription
        </h2>

        {subscription ? (
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Plan</span>
              <span className="text-white capitalize">{subscription.plan_type}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Status</span>
              <span className={`capitalize ${
                subscription.status === "active" ? "text-[#22c55e]" : "text-[#f59e0b]"
              }`}>
                {subscription.status}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Renewal Date</span>
              <span className="text-white">
                {new Date(subscription.current_period_end).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-gray-400 text-sm">
              No active subscription. Choose a plan to enter draws and support charities.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SubscribeButton planType="monthly" label="Monthly — $9.99/mo" />
              <SubscribeButton planType="yearly" label="Yearly — $99/yr (save 17%)" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SubscribeButton({ planType, label }: { planType: string; label: string }) {
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    setLoading(true);
    const res = await fetch("/api/stripe/create-checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planType }),
    });

    const data = await res.json();

    if (data.url) {
      window.location.href = data.url;
    }
    setLoading(false);
  };

  return (
    <button
      onClick={handleSubscribe}
      disabled={loading}
      className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer disabled:opacity-50 ${
        planType === "yearly"
          ? "bg-[#22c55e] hover:bg-[#16a34a] text-white"
          : "bg-white/10 hover:bg-white/15 text-white border border-white/10"
      }`}
    >
      {loading ? "Loading..." : label}
    </button>
  );
}
