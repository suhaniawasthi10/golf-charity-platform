"use client";

import Link from "next/link";
import { CreditCard, CheckCircle, AlertCircle } from "lucide-react";

interface SubscriptionCardProps {
  subscription: {
    plan_type: string;
    status: string;
    current_period_end: string;
  } | null;
}

export function SubscriptionCard({ subscription }: SubscriptionCardProps) {
  const isActive = subscription?.status === "active";

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <CreditCard size={20} className="text-[#22c55e]" />
          Subscription
        </h2>
        {isActive ? (
          <span className="flex items-center gap-1 text-xs font-medium text-[#22c55e] bg-[#22c55e]/10 px-2.5 py-1 rounded-full">
            <CheckCircle size={12} />
            Active
          </span>
        ) : (
          <span className="flex items-center gap-1 text-xs font-medium text-[#f59e0b] bg-[#f59e0b]/10 px-2.5 py-1 rounded-full">
            <AlertCircle size={12} />
            {subscription?.status || "Inactive"}
          </span>
        )}
      </div>

      {subscription ? (
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Plan</span>
            <span className="text-white capitalize">{subscription.plan_type}</span>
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
        <div className="text-center py-4">
          <p className="text-gray-400 text-sm mb-4">
            No active subscription. Subscribe to enter draws and support charities.
          </p>
          <Link
            href="/settings"
            className="inline-block bg-[#22c55e] hover:bg-[#16a34a] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Subscribe Now
          </Link>
        </div>
      )}
    </div>
  );
}
