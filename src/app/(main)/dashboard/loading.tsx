/**
 * DASHBOARD LOADING STATE
 *
 * In Next.js, any loading.tsx file next to a page.tsx automatically
 * shows while that page's data is being fetched.
 *
 * No code needed to wire this up — Next.js does it automatically.
 * This is like wrapping your page in <Suspense fallback={<Loading />}>
 */

import { SkeletonCard } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Header skeleton */}
      <div className="mb-8">
        <div className="h-8 w-64 bg-white/10 animate-pulse rounded-lg" />
        <div className="h-4 w-48 bg-white/10 animate-pulse rounded-lg mt-2" />
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard className="lg:col-span-2" />
      </div>
    </div>
  );
}
