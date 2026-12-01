import { Skeleton } from "@/components/ui/skeleton";

export default function ProductLoading() {
  return (
    <div className="min-h-screen bg-[var(--g1-bg)] pt-16">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-12">
        {/* Breadcrumb skeleton */}
        <Skeleton className="mb-4 h-3 w-48" />

        <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* Gallery skeleton */}
          <div>
            <Skeleton className="aspect-square w-full rounded-3xl" />
            <div className="mt-4 flex gap-2">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="aspect-square w-20 rounded-xl" />
              ))}
            </div>
          </div>

          {/* Info skeleton */}
          <div className="space-y-4">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-6 w-32" />
            <Skeleton className="mt-4 h-20 w-full rounded-2xl" />
            <div className="flex gap-3 pt-4">
              <Skeleton className="h-12 flex-1 rounded-xl" />
              <Skeleton className="h-12 flex-1 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
