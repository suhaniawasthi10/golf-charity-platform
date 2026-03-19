import { Skeleton, SkeletonCard } from "@/components/ui/skeleton";

export default function ScoresLoading() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="h-8 w-40 bg-white/10 animate-pulse rounded-lg" />
        <div className="h-4 w-80 bg-white/10 animate-pulse rounded-lg mt-2" />
      </div>

      {/* Score entry form skeleton */}
      <SkeletonCard className="mb-6" />

      {/* Draw numbers skeleton */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
        <Skeleton className="h-5 w-40 mb-4" />
        <div className="flex gap-3 justify-center">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="w-16 h-16 rounded-full bg-white/10 animate-pulse" />
          ))}
        </div>
      </div>

      {/* History skeleton */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <Skeleton className="h-5 w-32 mb-4" />
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
