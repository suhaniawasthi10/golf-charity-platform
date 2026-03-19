import { Skeleton, SkeletonCard } from "@/components/ui/skeleton";

export default function DrawsLoading() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="h-8 w-48 bg-white/10 animate-pulse rounded-lg" />
        <div className="h-4 w-72 bg-white/10 animate-pulse rounded-lg mt-2" />
      </div>

      {/* User numbers skeleton */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
        <Skeleton className="h-5 w-40 mb-4" />
        <div className="flex gap-3 justify-center">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="w-14 h-14 rounded-full bg-white/10 animate-pulse" />
          ))}
        </div>
      </div>

      {/* How matching works skeleton */}
      <SkeletonCard className="mb-6" />

      {/* Draw results skeleton */}
      <Skeleton className="h-5 w-32 mb-4" />
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}
