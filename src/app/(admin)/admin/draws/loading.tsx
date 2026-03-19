import { Skeleton, SkeletonCard } from "@/components/ui/skeleton";

export default function AdminDrawsLoading() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="h-8 w-48 bg-white/10 animate-pulse rounded-lg" />
        <div className="h-4 w-72 bg-white/10 animate-pulse rounded-lg mt-2" />
      </div>

      <SkeletonCard className="mb-6" />

      <Skeleton className="h-5 w-24 mb-4" />
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4">
            <Skeleton className="h-5 w-32 mb-3" />
            <div className="flex gap-2">
              {Array.from({ length: 5 }).map((_, j) => (
                <div key={j} className="w-10 h-10 rounded-full bg-white/10 animate-pulse" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
