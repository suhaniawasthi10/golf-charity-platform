import { Skeleton, SkeletonRow } from "@/components/ui/skeleton";

export default function AdminCharitiesLoading() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="h-8 w-52 bg-white/10 animate-pulse rounded-lg" />
        <div className="h-4 w-64 bg-white/10 animate-pulse rounded-lg mt-2" />
      </div>

      <Skeleton className="h-10 w-32 rounded-lg mb-6" />

      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonRow key={i} />
        ))}
      </div>
    </div>
  );
}
