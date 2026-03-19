import { Skeleton, SkeletonRow } from "@/components/ui/skeleton";

export default function AdminUsersLoading() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="h-8 w-48 bg-white/10 animate-pulse rounded-lg" />
        <div className="h-4 w-64 bg-white/10 animate-pulse rounded-lg mt-2" />
      </div>

      <Skeleton className="h-12 w-full rounded-xl mb-4" />
      <Skeleton className="h-4 w-24 mb-4" />

      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonRow key={i} />
        ))}
      </div>
    </div>
  );
}
