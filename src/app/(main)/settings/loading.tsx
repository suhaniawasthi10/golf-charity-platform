import { Skeleton } from "@/components/ui/skeleton";

export default function SettingsLoading() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="h-8 w-32 bg-white/10 animate-pulse rounded-lg" />
        <div className="h-4 w-56 bg-white/10 animate-pulse rounded-lg mt-2" />
      </div>

      {/* Profile form skeleton */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
        <Skeleton className="h-5 w-20 mb-4" />
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i}>
              <Skeleton className="h-3 w-20 mb-1.5" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          ))}
          <Skeleton className="h-10 w-32 rounded-lg" />
        </div>
      </div>

      {/* Subscription skeleton */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <Skeleton className="h-5 w-32 mb-4" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    </div>
  );
}
