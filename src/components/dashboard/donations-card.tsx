/**
 * DONATIONS CARD (Dashboard)
 *
 * Shows the user's independent donation history.
 * Displays total donated and recent donation records.
 */

"use client";

import { DollarSign, Heart } from "lucide-react";

interface Donation {
  id: string;
  amount: number;
  created_at: string;
  charities: {
    name: string;
  } | null;
}

interface DonationsCardProps {
  donations: Donation[];
}

export function DonationsCard({ donations }: DonationsCardProps) {
  const totalDonated = donations.reduce(
    (sum, d) => sum + Number(d.amount),
    0
  );

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <DollarSign size={20} className="text-[#22c55e]" />
          My Donations
        </h2>
        {totalDonated > 0 && (
          <span className="text-sm font-medium text-[#22c55e]">
            ${totalDonated.toFixed(2)} total
          </span>
        )}
      </div>

      {donations.length > 0 ? (
        <div className="space-y-3">
          {donations.map((donation) => (
            <div
              key={donation.id}
              className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#ec4899]/10 flex items-center justify-center">
                  <Heart size={14} className="text-[#ec4899]" />
                </div>
                <div>
                  <p className="text-sm text-white font-medium">
                    {donation.charities?.name || "Unknown charity"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(donation.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <span className="text-sm font-semibold text-[#22c55e]">
                ${Number(donation.amount).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-gray-400 text-sm">
            No donations yet. Visit the{" "}
            <a href="/charities" className="text-[#22c55e] hover:underline">
              charities page
            </a>{" "}
            to make a direct donation.
          </p>
        </div>
      )}
    </div>
  );
}
