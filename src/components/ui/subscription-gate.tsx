/**
 * SUBSCRIPTION GATE
 *
 * PRD Section 04 — Non-subscribers receive restricted access.
 *
 * Wraps content and shows a paywall message when the user
 * has no active subscription. The gated content is still
 * rendered behind the overlay so the page layout stays intact.
 *
 * Usage:
 *   <SubscriptionGate hasSubscription={hasSubscription}>
 *     <ScoresManager ... />
 *   </SubscriptionGate>
 */

"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";

interface SubscriptionGateProps {
  hasSubscription: boolean;
  children: ReactNode;
}

export function SubscriptionGate({ hasSubscription, children }: SubscriptionGateProps) {
  if (hasSubscription) return <>{children}</>;

  return (
    <div className="relative">
      {/* Gated content — visible but non-interactive */}
      <div className="opacity-20 pointer-events-none select-none blur-[2px]" aria-hidden="true">
        {children}
      </div>

      {/* Paywall overlay card */}
      <div className="absolute inset-0 flex items-start justify-center pt-16">
        <div className="bg-[#1a2e1a] border border-[#f59e0b]/30 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl backdrop-blur-sm">
          <div className="w-12 h-12 rounded-xl bg-[#f59e0b]/10 flex items-center justify-center mx-auto mb-4">
            <Lock size={24} className="text-[#f59e0b]" />
          </div>

          <h3 className="text-lg font-semibold text-white mb-2">
            Subscribe to access this feature
          </h3>
          <p className="text-sm text-gray-400 mb-6">
            An active subscription is required to use this feature. Upgrade now to get full access to the platform.
          </p>

          <Link
            href="/settings"
            className="inline-block px-6 py-2.5 text-sm font-medium text-white bg-[#22c55e] hover:bg-[#16a34a] rounded-lg transition-all"
          >
            Go to Settings
          </Link>
        </div>
      </div>
    </div>
  );
}
