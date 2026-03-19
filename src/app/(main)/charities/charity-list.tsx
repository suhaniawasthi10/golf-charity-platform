/**
 * CHARITY LIST (Client Component)
 *
 * Handles:
 * - Search/filter charities
 * - Select a charity
 * - Adjust contribution percentage
 *
 * The select/contribution updates go directly to Supabase (profiles table).
 */

"use client";

import { useState, useRef, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Search, Heart, CheckCircle, Star, ExternalLink, DollarSign } from "lucide-react";
import Link from "next/link";
import { DonationForm } from "@/components/dashboard/donation-form";

interface Charity {
  id: string;
  name: string;
  description: string;
  image_url?: string;
  website_url?: string;
  is_featured: boolean;
}

interface CharityListProps {
  charities: Charity[];
  selectedCharityId: string | null;
  contributionPercent: number;
  userId: string;
}

export function CharityList({
  charities,
  selectedCharityId,
  contributionPercent,
  userId,
}: CharityListProps) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(selectedCharityId);
  const [contribution, setContribution] = useState(contributionPercent);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [donatingCharity, setDonatingCharity] = useState<Charity | null>(null);
  const router = useRouter();

  const filtered = charities.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase())
  );

  const featured = filtered.filter((c) => c.is_featured);
  const others = filtered.filter((c) => !c.is_featured);

  const handleSelect = async (charityId: string) => {
    setSaving(true);
    setMessage("");
    const supabase = createClient();

    const { error } = await supabase
      .from("profiles")
      .update({ selected_charity_id: charityId })
      .eq("id", userId);

    if (error) {
      setMessage("Failed to update. Please try again.");
    } else {
      setSelected(charityId);
      setMessage("Charity selected!");
      router.refresh();
    }
    setSaving(false);
    setTimeout(() => setMessage(""), 3000);
  };

  // Debounce: only saves after user stops sliding for 500ms
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleContributionChange = useCallback((value: number) => {
    setContribution(value);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      const supabase = createClient();
      await supabase
        .from("profiles")
        .update({ charity_contribution_percent: value })
        .eq("id", userId);
      router.refresh();
    }, 500);
  }, [userId, router]);

  return (
    <div className="space-y-6">
      {/* Contribution Slider */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-2">
          Your Contribution
        </h2>
        <p className="text-sm text-gray-400 mb-4">
          Adjust how much of your subscription goes to charity (minimum 10%)
        </p>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={10}
            max={100}
            value={contribution}
            onChange={(e) => handleContributionChange(parseInt(e.target.value))}
            className="flex-1 accent-[#22c55e] cursor-pointer"
          />
          <span className="text-2xl font-bold text-[#22c55e] w-16 text-right">
            {contribution}%
          </span>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>10% minimum</span>
          <span>100% max</span>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search charities..."
          className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all"
        />
      </div>

      {/* Status message */}
      {message && (
        <div className="flex items-center gap-2 bg-[#22c55e]/10 border border-[#22c55e]/20 text-[#22c55e] text-sm rounded-lg p-3">
          <CheckCircle size={16} />
          {message}
        </div>
      )}

      {/* Featured Charities */}
      {featured.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Star size={18} className="text-[#f59e0b] fill-[#f59e0b]" />
            Featured Charities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featured.map((charity) => (
              <CharityCard
                key={charity.id}
                charity={charity}
                isSelected={selected === charity.id}
                onSelect={handleSelect}
                onDonate={setDonatingCharity}
                saving={saving}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Charities */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">
          {featured.length > 0 ? "All Charities" : "Charities"}
          <span className="text-sm text-gray-500 font-normal ml-2">
            ({filtered.length} found)
          </span>
        </h2>

        {others.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {others.map((charity) => (
              <CharityCard
                key={charity.id}
                charity={charity}
                isSelected={selected === charity.id}
                onSelect={handleSelect}
                onDonate={setDonatingCharity}
                saving={saving}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white/5 border border-white/10 rounded-2xl">
            <Heart size={40} className="text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">
              {search ? "No charities match your search" : "No charities available yet"}
            </p>
          </div>
        )}
      </div>
      {/* Donation Modal */}
      {donatingCharity && (
        <DonationForm
          charityId={donatingCharity.id}
          charityName={donatingCharity.name}
          onClose={() => setDonatingCharity(null)}
        />
      )}
    </div>
  );
}

function CharityCard({
  charity,
  isSelected,
  onSelect,
  onDonate,
  saving,
}: {
  charity: Charity;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDonate: (charity: Charity) => void;
  saving: boolean;
}) {
  return (
    <div
      className={`relative bg-white/5 border rounded-2xl p-6 transition-all ${
        isSelected
          ? "border-[#22c55e]/50 bg-[#22c55e]/5"
          : "border-white/10 hover:border-white/20"
      }`}
    >
      {charity.is_featured && (
        <span className="absolute -top-2 right-4 bg-[#f59e0b] text-black text-xs font-bold px-2 py-0.5 rounded-full">
          FEATURED
        </span>
      )}

      {isSelected && (
        <span className="absolute -top-2 left-4 bg-[#22c55e] text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
          <CheckCircle size={10} />
          SELECTED
        </span>
      )}

      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-[#ec4899]/10 flex items-center justify-center flex-shrink-0">
          <Heart size={20} className="text-[#ec4899]" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold">{charity.name}</h3>
          <p className="text-sm text-gray-400 mt-1 line-clamp-2">
            {charity.description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-4">
        <button
          onClick={() => onSelect(charity.id)}
          disabled={saving || isSelected}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
            isSelected
              ? "bg-[#22c55e]/20 text-[#22c55e] cursor-default"
              : "bg-[#22c55e] hover:bg-[#16a34a] text-white"
          } disabled:opacity-50`}
        >
          {isSelected ? "Selected" : "Select Charity"}
        </button>

        <button
          onClick={() => onDonate(charity)}
          className="px-3 py-2 border border-[#22c55e]/30 rounded-lg text-sm text-[#22c55e] hover:bg-[#22c55e]/10 hover:border-[#22c55e]/50 transition-all cursor-pointer flex items-center gap-1"
          title="Donate"
        >
          <DollarSign size={16} />
        </button>

        <Link
          href={`/charities/${charity.id}`}
          className="px-3 py-2 border border-white/10 rounded-lg text-sm text-gray-400 hover:text-white hover:border-white/20 transition-all"
        >
          <ExternalLink size={16} />
        </Link>
      </div>
    </div>
  );
}
