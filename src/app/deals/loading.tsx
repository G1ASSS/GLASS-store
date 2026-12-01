export default function DealsLoading() {
  return (
    <div className="min-h-screen bg-[var(--g1-bg)] pt-16">
      <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-10">
        {/* Back button */}
        <div className="mb-6 h-4 w-14 animate-pulse rounded bg-[var(--g1-badge-bg)]" />

        {/* Title */}
        <div className="mb-8 flex items-center gap-3">
          <div className="h-10 w-10 animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
          <div>
            <div className="mb-2 h-7 w-52 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
            <div className="h-3 w-40 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          </div>
        </div>

        {/* Flash sale banner */}
        <div className="mb-10 h-32 animate-pulse rounded-3xl bg-[var(--g1-badge-bg)]" />

        {/* Flash deal products */}
        <div className="mb-12">
          <div className="mb-4 h-3 w-32 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3"
              >
                <div className="mb-3 aspect-square animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                <div className="mb-1 h-2 w-12 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="mb-2 h-3 w-full animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="h-4 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              </div>
            ))}
          </div>
        </div>

        {/* Promo codes */}
        <div className="mb-12">
          <div className="mb-4 h-3 w-24 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-20 animate-pulse rounded-2xl bg-[var(--g1-badge-bg)]"
              />
            ))}
          </div>
        </div>

        {/* Category deals */}
        <div className="mb-12">
          <div className="mb-4 h-3 w-28 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-2xl bg-[var(--g1-badge-bg)]"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
