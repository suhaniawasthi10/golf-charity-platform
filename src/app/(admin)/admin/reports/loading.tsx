import { Skeleton } from "@/components/ui/skeleton";

export default function AdminReportsLoading() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <div className="h-8 w-52 bg-white/10 animate-pulse rounded-lg" />
        <div className="h-4 w-64 bg-white/10 animate-pulse rounded-lg mt-2" />
      </div>

      {/* Stats sections */}
      {Array.from({ length: 4 }).map((_, section) => (
        <div key={section} className="mb-6">
          <Skeleton className="h-5 w-24 mb-3" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4">
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-3 w-24" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
