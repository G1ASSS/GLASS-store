import { Skeleton } from "@/components/ui/skeleton";

export default function CartLoading() {
  return (
    <div className="min-h-screen bg-[var(--g1-bg)] pt-16">
      <div className="mx-auto max-w-4xl px-4 py-6 md:px-8 md:py-10">
        <Skeleton className="mb-8 h-8 w-40" />
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="space-y-3 lg:col-span-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex gap-4 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-glass-bg)] p-4"
              >
                <Skeleton className="h-20 w-20 shrink-0 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-2">
            <Skeleton className="h-64 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
