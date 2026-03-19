/**
 * PROOF UPLOAD COMPONENT
 *
 * PRD Section 09 — Winner Verification:
 * Winners upload a screenshot of their scores as proof.
 * Admin then reviews and approves/rejects.
 *
 * Uses Supabase Storage — like uploading to S3 in MERN,
 * but built right into Supabase.
 */

"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Upload, CheckCircle, AlertCircle, Image } from "lucide-react";

interface ProofUploadProps {
  winnerId: string;
  existingProofUrl: string | null;
  verificationStatus: string;
}

export function ProofUpload({ winnerId, existingProofUrl, verificationStatus }: ProofUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file (PNG, JPG, etc.)");
      return;
    }

    // Max 5MB
    if (file.size > 5 * 1024 * 1024) {
      setError("File must be under 5MB");
      return;
    }

    setUploading(true);
    setError("");

    const supabase = createClient();

    // Upload to Supabase Storage
    const fileName = `${winnerId}-${Date.now()}.${file.name.split(".").pop()}`;
    const { error: uploadError } = await supabase.storage
      .from("proofs")
      .upload(fileName, file);

    if (uploadError) {
      setError(uploadError.message);
      setUploading(false);
      return;
    }

    // Get the public URL
    const { data: urlData } = supabase.storage
      .from("proofs")
      .getPublicUrl(fileName);

    // Update the winner record with the proof URL
    await supabase
      .from("winners")
      .update({ proof_url: urlData.publicUrl })
      .eq("id", winnerId);

    setUploading(false);
    router.refresh();
  };

  if (verificationStatus === "approved") {
    return (
      <div className="flex items-center gap-2 text-[#22c55e] text-sm">
        <CheckCircle size={14} />
        Proof verified
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {existingProofUrl ? (
        <div className="flex items-center gap-2">
          <a
            href={existingProofUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm text-[#3b82f6] hover:underline"
          >
            <Image size={14} />
            View uploaded proof
          </a>
          <span className="text-xs text-[#f59e0b]">
            ({verificationStatus === "pending" ? "Awaiting review" : verificationStatus})
          </span>
        </div>
      ) : (
        <div>
          <label className="flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all cursor-pointer w-fit">
            <Upload size={16} />
            {uploading ? "Uploading..." : "Upload Score Proof"}
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
          <p className="text-xs text-gray-500 mt-1">
            Upload a screenshot of your scores (PNG, JPG — max 5MB)
          </p>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1 text-red-400 text-xs">
          <AlertCircle size={12} />
          {error}
        </div>
      )}
    </div>
  );
}
