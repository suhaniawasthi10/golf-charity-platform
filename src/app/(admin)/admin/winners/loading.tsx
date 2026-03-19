import { Skeleton, SkeletonRow } from "@/components/ui/skeleton";

export default function AdminWinnersLoading() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <div className="h-8 w-52 bg-white/10 animate-pulse rounded-lg" />
        <div className="h-4 w-64 bg-white/10 animate-pulse rounded-lg mt-2" />
      </div>

      {/* Filter tabs skeleton */}
      <div className="flex gap-2 mb-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-9 w-24 rounded-lg" />
        ))}
      </div>

      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonRow key={i} />
        ))}
      </div>
    </div>
  );
}
