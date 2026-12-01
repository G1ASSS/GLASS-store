export default function OrdersLoading() {
  return (
    <div className="min-h-screen bg-[var(--g1-bg)] pt-16">
      <div className="mx-auto max-w-4xl px-4 py-6 md:px-8 md:py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 h-7 w-36 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          <div className="h-3 w-24 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
        </div>

        {/* Filter tabs */}
        <div className="mb-6 flex gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-8 w-20 animate-pulse rounded-full bg-[var(--g1-badge-bg)]" />
          ))}
        </div>

        {/* Order cards */}
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5"
            >
              {/* Order header */}
              <div className="mb-4 flex items-center justify-between">
                <div className="space-y-1.5">
                  <div className="h-3 w-32 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  <div className="h-2.5 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                </div>
                <div className="h-6 w-20 animate-pulse rounded-full bg-[var(--g1-badge-bg)]" />
              </div>

              {/* Order items */}
              <div className="space-y-3">
                {Array.from({ length: 2 }).map((_, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <div className="h-14 w-14 shrink-0 animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 w-40 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                      <div className="h-2.5 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                    </div>
                    <div className="h-3 w-16 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  </div>
                ))}
              </div>

              {/* Order footer */}
              <div className="mt-4 flex items-center justify-between border-t border-[var(--g1-border)] pt-4">
                <div className="h-3 w-24 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="h-4 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
