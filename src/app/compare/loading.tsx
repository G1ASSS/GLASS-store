export default function CompareLoading() {
  return (
    <div className="min-h-screen bg-[var(--g1-bg)] pt-16">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 h-7 w-40 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          <div className="h-3 w-60 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
        </div>

        {/* Comparison table */}
        <div className="overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
          {/* Product headers */}
          <div className="grid grid-cols-4 gap-4 border-b border-[var(--g1-border)] p-6">
            <div className="h-3 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-20 w-full animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                <div className="h-3 w-24 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="h-2.5 w-16 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              </div>
            ))}
          </div>

          {/* Comparison rows */}
          <div className="divide-y divide-[var(--g1-border)]">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="grid grid-cols-4 gap-4 p-6">
                <div className="h-3 w-24 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                {Array.from({ length: 3 }).map((_, j) => (
                  <div key={j} className="h-3 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
