/**
 * DONATION FORM MODAL
 *
 * Independent donation flow (PRD Section 08).
 * Shows charity name, amount input (min $1), and a Donate button.
 * Uses the shared ConfirmProvider context before processing.
 */

"use client";

import { useState } from "react";
import { useConfirm } from "@/components/ui/confirm-modal";
import { useRouter } from "next/navigation";
import { Heart, X, DollarSign } from "lucide-react";

interface DonationFormProps {
  charityId: string;
  charityName: string;
  onClose: () => void;
}

export function DonationForm({
  charityId,
  charityName,
  onClose,
}: DonationFormProps) {
  const [amount, setAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const { confirm } = useConfirm();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const parsedAmount = parseFloat(amount);
    if (!parsedAmount || parsedAmount < 1) {
      setError("Please enter an amount of at least $1.");
      return;
    }

    const ok = await confirm(
      `Donate $${parsedAmount.toFixed(2)} to ${charityName}?`,
      "This donation is independent of your gameplay contribution.",
      { confirmLabel: "Donate", variant: "info" }
    );

    if (!ok) return;

    setSubmitting(true);

    try {
      const res = await fetch("/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ charity_id: charityId, amount: parsedAmount }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setSubmitting(false);
        return;
      }

      setSuccess(true);
      router.refresh();
      setTimeout(() => onClose(), 1500);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const presetAmounts = [5, 10, 25, 50, 100];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-[#1a2e1a] border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#22c55e]/10 flex items-center justify-center">
            <Heart size={20} className="text-[#22c55e]" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              Donate to {charityName}
            </h3>
            <p className="text-xs text-gray-400">
              Independent donation — not tied to gameplay
            </p>
          </div>
        </div>

        {success ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full bg-[#22c55e]/10 flex items-center justify-center mx-auto mb-3">
              <Heart size={24} className="text-[#22c55e]" />
            </div>
            <p className="text-white font-medium">Thank you for your donation!</p>
            <p className="text-sm text-gray-400 mt-1">
              ${parseFloat(amount).toFixed(2)} to {charityName}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Amount input */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Donation Amount
              </label>
              <div className="relative">
                <DollarSign
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-9 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all"
                  autoFocus
                />
              </div>
            </div>

            {/* Preset amount buttons */}
            <div className="flex flex-wrap gap-2">
              {presetAmounts.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(String(preset))}
                  className={`px-3 py-1.5 text-sm rounded-lg border transition-all cursor-pointer ${
                    amount === String(preset)
                      ? "border-[#22c55e]/50 bg-[#22c55e]/10 text-[#22c55e]"
                      : "border-white/10 text-gray-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  ${preset}
                </button>
              ))}
            </div>

            {/* Error */}
            {error && (
              <p className="text-sm text-red-400">{error}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting || !amount}
              className="w-full py-3 bg-[#22c55e] hover:bg-[#16a34a] text-white font-medium rounded-xl transition-all disabled:opacity-50 cursor-pointer"
            >
              {submitting ? "Processing..." : "Donate"}
            </button>

            <p className="text-xs text-gray-500 text-center">
              Stripe payment integration coming soon
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
