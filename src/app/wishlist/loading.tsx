export default function WishlistLoading() {
  return (
    <div className="min-h-screen bg-[var(--g1-bg)] pt-16">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-10">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="mb-2 h-7 w-32 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
            <div className="h-3 w-24 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          </div>
          <div className="flex gap-3">
            <div className="h-4 w-12 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
            <div className="h-4 w-24 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
            <div className="h-4 w-14 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          </div>
        </div>

        {/* Filter bar */}
        <div className="mb-4 flex items-center gap-2">
          <div className="flex gap-1">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-7 w-16 animate-pulse rounded-lg bg-[var(--g1-badge-bg)]" />
            ))}
          </div>
          <div className="ml-auto h-7 w-28 animate-pulse rounded-lg bg-[var(--g1-badge-bg)]" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3 md:p-4"
            >
              <div className="mb-3 aspect-square animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
              <div className="mb-1 h-2 w-12 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              <div className="mb-1 h-3 w-full animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              <div className="mb-2 h-2.5 w-10 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              <div className="mb-3 h-4 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              <div className="flex gap-2">
                <div className="h-9 flex-1 animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                <div className="h-9 w-9 animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
