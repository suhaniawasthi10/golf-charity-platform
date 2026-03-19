"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, Loader2, AlertCircle } from "lucide-react";

export function SubscriptionVerifier({ sessionId }: { sessionId: string }) {
  const [status, setStatus] = useState<"verifying" | "success" | "error">("verifying");
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await fetch(`/api/stripe/verify?session_id=${sessionId}`);
        const data = await res.json();

        if (res.ok) {
          setStatus("success");
          setTimeout(() => {
            router.push("/dashboard");
            router.refresh();
          }, 2000);
        } else {
          setStatus("error");
          setErrorMsg(data.error || "Verification failed");
          console.error("Verify error:", data);
        }
      } catch (err) {
        setStatus("error");
        setErrorMsg("Network error");
        console.error("Fetch error:", err);
      }
    };

    verify();
  }, [sessionId, router]);

  if (status === "verifying") {
    return (
      <div className="mb-6 flex items-center gap-3 bg-[#3b82f6]/10 border border-[#3b82f6]/20 text-[#3b82f6] rounded-xl p-4">
        <Loader2 size={18} className="animate-spin" />
        <span className="text-sm">Verifying your subscription...</span>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="mb-6 flex items-center gap-3 bg-[#22c55e]/10 border border-[#22c55e]/20 text-[#22c55e] rounded-xl p-4">
        <CheckCircle size={18} />
        <span className="text-sm font-medium">Subscription activated! Welcome to GolfGives.</span>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="mb-6 flex items-center gap-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-4">
        <AlertCircle size={18} />
        <span className="text-sm">Failed to verify subscription: {errorMsg}</span>
      </div>
    );
  }

  return null;
}
