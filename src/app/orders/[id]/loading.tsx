export default function OrderDetailLoading() {
  return (
    <div className="min-h-screen bg-[var(--g1-bg)] pt-16">
      <div className="mx-auto max-w-3xl px-4 py-6 md:px-8 md:py-10">
        {/* Back button */}
        <div className="mb-4 h-4 w-24 animate-pulse rounded bg-[var(--g1-badge-bg)]" />

        {/* Title */}
        <div className="mb-2 h-7 w-60 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
        <div className="mb-8 h-3 w-36 animate-pulse rounded bg-[var(--g1-badge-bg)]" />

        {/* Tracking timeline */}
        <div className="mb-8 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5">
          <div className="mb-5 h-3 w-32 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          <div className="space-y-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="h-8 w-8 shrink-0 animate-pulse rounded-full bg-[var(--g1-badge-bg)]" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 w-32 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  <div className="h-2.5 w-48 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  <div className="h-2 w-24 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-1 flex-1 animate-pulse rounded-full bg-[var(--g1-badge-bg)]" />
            ))}
          </div>
        </div>

        {/* Items */}
        <div className="mb-8 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5">
          <div className="mb-4 h-3 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          <div className="space-y-3">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl border border-[var(--g1-border)] p-3">
                <div className="h-14 w-14 shrink-0 animate-pulse rounded-lg bg-[var(--g1-badge-bg)]" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 w-40 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  <div className="h-2.5 w-16 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                </div>
                <div className="h-3 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              </div>
            ))}
          </div>
        </div>

        {/* Summary + Address */}
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5">
              <div className="mb-4 h-3 w-28 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              <div className="space-y-2">
                {Array.from({ length: 4 }).map((_, j) => (
                  <div key={j} className="h-3 w-full animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
